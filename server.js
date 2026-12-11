require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const { createLead, updateLead, listLeads, getLeadById } = require('./src/leadStore');
const { generateContentGamePlan } = require('./src/aiEngine');
const { deliverGamePlanEmail } = require('./src/emailService');
const { syncLeadToGoogleSheets } = require('./src/sheetsSync');

const app = express();
const PORT = Number(process.env.PORT) || 3400;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'scalewithhuzaif';

app.use(express.json({ limit: '1mb' }));

const ALLOWED_STATIC = new Set([
  'styles.css',
  'app.js',
  'reels-player.js',
  'admin.js',
  'index.html',
  'services.html',
  'reels.html',
  'about.html',
  'admin.html'
]);

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/:file', (req, res, next) => {
  if (ALLOWED_STATIC.has(req.params.file)) {
    return res.sendFile(path.join(__dirname, req.params.file));
  }
  return next();
});

function validatePayload(body) {
  const required = [
    ['businessName', 'Business name'],
    ['offer', 'Products or services'],
    ['industry', 'Industry or niche'],
    ['targetAudience', 'Target audience'],
    ['goals', 'Business goals'],
    ['currentRevenue', 'Current revenue'],
    ['targetRevenue', 'Target revenue'],
    ['fullName', 'Full name'],
    ['email', 'Email address']
  ];

  const cleaned = {};
  for (const [key, label] of required) {
    const val = typeof body?.[key] === 'string' ? body[key].trim() : '';
    if (!val) {
      return { error: `${label} is required.` };
    }
    cleaned[key] = val;
  }

  const optionalFields = ['websiteOrIg', 'currentPlatforms', 'biggestBottleneck', 'phoneOrWhatsapp'];
  for (const key of optionalFields) {
    cleaned[key] = typeof body?.[key] === 'string' ? body[key].trim() : '';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(cleaned.email)) {
    return { error: 'Please enter a valid email address.' };
  }

  return { data: cleaned };
}

function requireAdmin(req, res, next) {
  const provided = req.headers['x-admin-password'] || req.query.password || '';
  if (provided !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized. Valid agency admin password required.' });
  }
  return next();
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() });
});

app.post('/api/game-plan/generate', async (req, res) => {
  const { error, data } = validatePayload(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  // Persist lead immediately so contact + responses are never lost
  const lead = createLead(data);

  try {
    const { plan, provider } = await generateContentGamePlan(data);
    let emailResult = { status: 'failed', file: null };

    try {
      emailResult = await deliverGamePlanEmail(lead, plan);
    } catch (emailErr) {
      console.error('Email delivery error:', emailErr.message);
    }

    const updated = updateLead(lead.id, {
      generatedPlan: plan,
      aiProvider: provider,
      emailStatus: emailResult.status,
      emailFile: emailResult.file
    });

    // Non-blocking optional Google Sheets sync
    syncLeadToGoogleSheets(updated).catch(() => {});

    return res.status(201).json({
      leadId: updated.id,
      emailStatus: updated.emailStatus,
      aiProvider: updated.aiProvider,
      plan: updated.generatedPlan
    });
  } catch (err) {
    console.error('Game plan generation error:', err);
    return res.status(500).json({
      error: 'We saved your details, but hit an error generating your game plan. Please try again.'
    });
  }
});

app.get('/api/admin/leads', requireAdmin, (req, res) => {
  const { status, revenue, search } = req.query;
  const leads = listLeads({ status, revenue, search });
  res.json({
    total: leads.length,
    leads
  });
});

app.get('/api/admin/leads.csv', requireAdmin, (_req, res) => {
  const leads = listLeads();
  const headers = [
    'id',
    'createdAt',
    'fullName',
    'email',
    'phoneOrWhatsapp',
    'businessName',
    'websiteOrIg',
    'industry',
    'offer',
    'targetAudience',
    'currentPlatforms',
    'biggestBottleneck',
    'goals',
    'currentRevenue',
    'targetRevenue',
    'leadStatus',
    'emailStatus'
  ];
  const csvEscape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = [
    headers.join(','),
    ...leads.map((l) => headers.map((h) => csvEscape(l[h])).join(','))
  ];
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="agency-leads.csv"');
  res.send(rows.join('\n'));
});

app.patch('/api/admin/leads/:id', requireAdmin, (req, res) => {
  const allowed = ['new', 'contacted', 'qualified'];
  const nextStatus = req.body?.leadStatus;
  if (!allowed.includes(nextStatus)) {
    return res.status(400).json({ error: 'Invalid lead status.' });
  }
  const updated = updateLead(req.params.id, { leadStatus: nextStatus });
  if (!updated) {
    return res.status(404).json({ error: 'Lead not found.' });
  }
  return res.json({ lead: updated });
});

app.get('/api/admin/leads/:id/email', requireAdmin, (req, res) => {
  const lead = getLeadById(req.params.id);
  if (!lead || !lead.emailFile) {
    return res.status(404).send('Email preview not found.');
  }
  const filePath = path.join(__dirname, 'data', 'emails', path.basename(lead.emailFile));
  if (!fs.existsSync(filePath)) {
    return res.status(404).send('Email file missing.');
  }
  return res.sendFile(filePath);
});

app.get('/services', (_req, res) => {
  res.sendFile(path.join(__dirname, 'services.html'));
});

app.get('/reels', (_req, res) => {
  res.sendFile(path.join(__dirname, 'reels.html'));
});

app.get('/about', (_req, res) => {
  res.sendFile(path.join(__dirname, 'about.html'));
});

app.get('/admin', (_req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Content Game Plan Platform running at http://localhost:${PORT}`);
  });
}

module.exports = app;
