/**
 * Optional Google Sheets Webhook Sync (via Google Apps Script Web App URL)
 * If GOOGLE_SHEETS_WEBHOOK_URL is configured in .env, each new lead is
 * automatically appended as a row in Google Sheets.
 */
async function syncLeadToGoogleSheets(lead) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (!webhookUrl) {
    return { synced: false, reason: 'not_configured' };
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: lead.id,
        createdAt: lead.createdAt,
        fullName: lead.fullName,
        email: lead.email,
        phoneOrWhatsapp: lead.phoneOrWhatsapp || '',
        businessName: lead.businessName,
        websiteOrIg: lead.websiteOrIg || '',
        industry: lead.industry,
        offer: lead.offer,
        targetAudience: lead.targetAudience,
        currentPlatforms: lead.currentPlatforms || '',
        biggestBottleneck: lead.biggestBottleneck || '',
        goals: lead.goals,
        currentRevenue: lead.currentRevenue,
        targetRevenue: lead.targetRevenue,
        leadStatus: lead.leadStatus,
        emailStatus: lead.emailStatus
      })
    });
    return { synced: res.ok, status: res.status };
  } catch (err) {
    console.warn('Google Sheets sync warning:', err.message);
    return { synced: false, reason: err.message };
  }
}

module.exports = { syncLeadToGoogleSheets };
