const fs = require('fs');
const path = require('path');

const EMAIL_DIR = path.join(__dirname, '..', 'data', 'emails');

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderGamePlanEmailHtml(lead, plan) {
  const pillarsHtml = (plan.contentPillars || [])
    .map(
      (p) => `
      <div style="background:#fffdf7;border:1px solid #e5ddca;border-radius:12px;padding:14px 16px;margin-bottom:10px;">
        <div style="font-weight:700;color:#3e2f1f;font-size:15px;">${escapeHtml(p.name)}</div>
        <div style="color:#5a3b2e;font-size:13.5px;margin:4px 0;">${escapeHtml(p.purpose)}</div>
        <div style="color:#8a5a00;font-size:12px;font-weight:700;">Format: ${escapeHtml(p.format)}</div>
      </div>`
    )
    .join('');

  const topicsHtml = (plan.topicIdeas || [])
    .map(
      (t) => `
      <li style="margin-bottom:10px;color:#3e2f1f;font-size:14px;">
        <strong>${escapeHtml(t.hook)}</strong><br/>
        <span style="color:#5a3b2e;">${escapeHtml(t.angle)}</span>
        <span style="display:inline-block;background:#fbf0cc;color:#8a5a00;font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:999px;margin-left:6px;">${escapeHtml(t.cta)}</span>
      </li>`
    )
    .join('');

  const dosHtml = (plan.dosAndDonts?.dos || [])
    .map((d) => `<li style="margin-bottom:6px;"><strong>DO:</strong> ${escapeHtml(d)}</li>`)
    .join('');
  const dontsHtml = (plan.dosAndDonts?.donts || [])
    .map((d) => `<li style="margin-bottom:6px;"><strong>AVOID:</strong> ${escapeHtml(d)}</li>`)
    .join('');
  const stepsHtml = (plan.nextSteps || [])
    .map((s) => `<li style="margin-bottom:8px;">${escapeHtml(s)}</li>`)
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>Your Personalized Content Game Plan</title></head>
<body style="margin:0;padding:24px;background:#f8f5ec;font-family:Inter,Arial,sans-serif;color:#3e2f1f;">
  <div style="max-width:640px;margin:0 auto;background:#fffdf7;border:1px solid #e5ddca;border-radius:20px;overflow:hidden;">
    <div style="background:#f6d87a;padding:28px 28px 24px;">
      <div style="display:inline-block;background:#3e2f1f;color:#f8f5ec;font-size:11px;font-weight:700;padding:4px 12px;border-radius:999px;margin-bottom:12px;">
        PERSONALIZED CONTENT GAME PLAN
      </div>
      <h1 style="margin:0 0 8px;font-family:Georgia,serif;font-size:28px;font-weight:400;color:#3e2f1f;">
        Growth Roadmap for ${escapeHtml(lead.businessName)}
      </h1>
      <p style="margin:0;color:#5a3b2e;font-size:14px;">
        Prepared for <strong>${escapeHtml(lead.fullName)}</strong> · ${escapeHtml(lead.industry)} · ${escapeHtml(lead.currentRevenue)} → ${escapeHtml(lead.targetRevenue)}
      </p>
    </div>

    <div style="padding:26px 28px;">
      <h2 style="font-family:Georgia,serif;font-size:20px;margin:0 0 8px;">Executive Diagnosis</h2>
      <p style="color:#5a3b2e;font-size:14.5px;line-height:1.6;margin:0 0 18px;">${escapeHtml(plan.executiveSummary)}</p>

      <h2 style="font-family:Georgia,serif;font-size:20px;margin:0 0 8px;">Market &amp; Niche Analysis</h2>
      <p style="color:#5a3b2e;font-size:14.5px;line-height:1.6;margin:0 0 20px;">${escapeHtml(plan.nicheAnalysis)}</p>

      <h2 style="font-family:Georgia,serif;font-size:20px;margin:0 0 10px;">Recommended Content Pillars</h2>
      ${pillarsHtml}

      <h2 style="font-family:Georgia,serif;font-size:20px;margin:20px 0 10px;">High-Intent Topic &amp; Hook Ideas</h2>
      <ul style="padding-left:18px;margin:0 0 20px;">${topicsHtml}</ul>

      <h2 style="font-family:Georgia,serif;font-size:20px;margin:0 0 10px;">What to Do &amp; What to Avoid</h2>
      <ul style="list-style:none;padding:0;margin:0 0 10px;color:#334724;font-size:14px;">${dosHtml}</ul>
      <ul style="list-style:none;padding:0;margin:0 0 20px;color:#9c431c;font-size:14px;">${dontsHtml}</ul>

      <div style="background:#3e2f1f;color:#f8f5ec;border-radius:14px;padding:18px 20px;">
        <h2 style="font-family:Georgia,serif;font-size:20px;margin:0 0 10px;color:#f6d87a;">Your 30-Day Next Steps</h2>
        <ol style="padding-left:18px;margin:0 0 14px;font-size:14px;line-height:1.55;color:#e3d3bc;">${stepsHtml}</ol>
        <p style="margin:0;font-size:13.5px;color:#f6d87a;font-weight:700;">
          Want our agency team to execute this system with you? Reply directly to this email or DM “Scale” to @scalewithhuzaif.
        </p>
      </div>
    </div>
  </div>
</body>
</html>`;
}

async function deliverGamePlanEmail(lead, plan) {
  if (!fs.existsSync(EMAIL_DIR)) {
    fs.mkdirSync(EMAIL_DIR, { recursive: true });
  }
  const html = renderGamePlanEmailHtml(lead, plan);
  const filePath = path.join(EMAIL_DIR, `${lead.id}.html`);
  fs.writeFileSync(filePath, html, 'utf8');

  const resendKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.EMAIL_FROM || 'Scale With Huzaif <onboarding@resend.dev>';

  if (resendKey) {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendKey}`
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [lead.email],
        subject: `${lead.fullName}, your Personalized Content Game Plan for ${lead.businessName}`,
        html
      })
    });
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Resend failed (${res.status}): ${errText}`);
    }
    return { status: 'sent', file: `${lead.id}.html` };
  }

  return { status: 'logged_locally', file: `${lead.id}.html` };
}

module.exports = {
  renderGamePlanEmailHtml,
  deliverGamePlanEmail
};
