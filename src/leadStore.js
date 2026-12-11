const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_DIR = path.join(__dirname, '..', 'data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');

function ensureStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, '[]', 'utf8');
  }
}

function readAll() {
  ensureStore();
  try {
    const raw = fs.readFileSync(LEADS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(leads) {
  ensureStore();
  const tmpFile = `${LEADS_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(leads, null, 2), 'utf8');
  fs.renameSync(tmpFile, LEADS_FILE);
}

function createLead(input) {
  const leads = readAll();
  const now = new Date().toISOString();
  const record = {
    id: crypto.randomUUID(),
    fullName: input.fullName,
    email: input.email,
    phoneOrWhatsapp: input.phoneOrWhatsapp || '',
    businessName: input.businessName,
    websiteOrIg: input.websiteOrIg || '',
    offer: input.offer,
    industry: input.industry,
    targetAudience: input.targetAudience,
    currentPlatforms: input.currentPlatforms || '',
    biggestBottleneck: input.biggestBottleneck || '',
    goals: input.goals,
    currentRevenue: input.currentRevenue,
    targetRevenue: input.targetRevenue,
    rawResponses: input,
    generatedPlan: null,
    aiProvider: null,
    emailStatus: 'pending',
    emailFile: null,
    leadStatus: 'new',
    createdAt: now,
    updatedAt: now
  };
  leads.unshift(record);
  writeAll(leads);
  return record;
}

function updateLead(id, patch) {
  const leads = readAll();
  const idx = leads.findIndex((item) => item.id === id);
  if (idx === -1) return null;
  leads[idx] = {
    ...leads[idx],
    ...patch,
    updatedAt: new Date().toISOString()
  };
  writeAll(leads);
  return leads[idx];
}

function listLeads({ status, revenue, search } = {}) {
  let leads = readAll();
  if (status && status !== 'all') {
    leads = leads.filter((l) => l.leadStatus === status);
  }
  if (revenue && revenue !== 'all') {
    leads = leads.filter((l) => l.currentRevenue === revenue);
  }
  if (search) {
    const q = search.toLowerCase();
    leads = leads.filter(
      (l) =>
        l.fullName.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.businessName.toLowerCase().includes(q) ||
        l.industry.toLowerCase().includes(q)
    );
  }
  return leads;
}

function getLeadById(id) {
  return readAll().find((item) => item.id === id) || null;
}

module.exports = {
  createLead,
  updateLead,
  listLeads,
  getLeadById
};
