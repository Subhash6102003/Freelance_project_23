(() => {
  let adminPassword = sessionStorage.getItem('agency_admin_pw') || '';
  let cachedLeads = [];
  let selectedId = null;

  const authBox = document.getElementById('auth-box');
  const dashboard = document.getElementById('dashboard');
  const authForm = document.getElementById('auth-form');
  const authError = document.getElementById('auth-error');
  const leadList = document.getElementById('lead-list');
  const detailPanel = document.getElementById('detail-panel');

  function esc(str) {
    const d = document.createElement('div');
    d.textContent = str || '';
    return d.innerHTML;
  }

  async function fetchLeads() {
    const status = document.getElementById('status-filter').value;
    const revenue = document.getElementById('revenue-filter').value;
    const search = document.getElementById('search-input').value.trim();
    const qs = new URLSearchParams({ status, revenue, search });

    const res = await fetch(`/api/admin/leads?${qs}`, {
      headers: { 'x-admin-password': adminPassword }
    });
    if (res.status === 401) {
      sessionStorage.removeItem('agency_admin_pw');
      authBox.hidden = false;
      dashboard.hidden = true;
      throw new Error('Invalid admin password.');
    }
    const data = await res.json();
    cachedLeads = data.leads || [];
    renderList();
    if (selectedId) {
      const found = cachedLeads.find((l) => l.id === selectedId);
      if (found) renderDetail(found);
    }
  }

  function renderList() {
    if (!cachedLeads.length) {
      leadList.innerHTML = '<div class="lead-item">No leads match the current filters yet.</div>';
      return;
    }
    leadList.innerHTML = cachedLeads
      .map(
        (l) => `
      <button type="button" class="lead-item ${l.id === selectedId ? 'is-active' : ''}" data-id="${esc(l.id)}">
        <div class="lead-item-top">
          <strong>${esc(l.businessName)}</strong>
          <span class="status-badge ${esc(l.leadStatus)}">${esc(l.leadStatus)}</span>
        </div>
        <div style="font-size:13px;color:var(--ink-soft);">${esc(l.fullName)} · ${esc(l.email)}</div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px;">${esc(l.industry)} · ${esc(l.currentRevenue)} → ${esc(l.targetRevenue)}</div>
      </button>`
      )
      .join('');

    leadList.querySelectorAll('[data-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedId = btn.dataset.id;
        renderList();
        const lead = cachedLeads.find((x) => x.id === selectedId);
        if (lead) renderDetail(lead);
      });
    });
  }

  function renderDetail(lead) {
    const plan = lead.generatedPlan || {};
    const pillars = (plan.contentPillars || [])
      .map((p) => `<li><strong>${esc(p.name)}</strong> — ${esc(p.purpose)}</li>`)
      .join('');
    const topics = (plan.topicIdeas || [])
      .map((t) => `<li><strong>${esc(t.hook)}</strong> (${esc(t.cta)})</li>`)
      .join('');

    detailPanel.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
        <div>
          <h2 style="margin:0;font-size:28px;">${esc(lead.businessName)}</h2>
          <div style="color:var(--amber);font-weight:700;font-size:13.5px;">${esc(lead.fullName)} · ${esc(lead.email)}</div>
        </div>
        <select id="detail-status-select" style="padding:8px 12px;border-radius:999px;border:1.5px solid var(--line-strong);font-weight:700;">
          <option value="new" ${lead.leadStatus === 'new' ? 'selected' : ''}>New</option>
          <option value="contacted" ${lead.leadStatus === 'contacted' ? 'selected' : ''}>Contacted</option>
          <option value="qualified" ${lead.leadStatus === 'qualified' ? 'selected' : ''}>Qualified</option>
        </select>
      </div>

      <div class="detail-meta">
        <div><strong>Industry:</strong> ${esc(lead.industry)}</div>
        <div><strong>Revenue:</strong> ${esc(lead.currentRevenue)} → ${esc(lead.targetRevenue)}</div>
        <div><strong>Offer:</strong> ${esc(lead.offer)}</div>
        <div><strong>Audience:</strong> ${esc(lead.targetAudience)}</div>
        ${lead.websiteOrIg ? `<div><strong>Website / IG:</strong> ${esc(lead.websiteOrIg)}</div>` : ''}
        ${lead.currentPlatforms ? `<div><strong>Platforms:</strong> ${esc(lead.currentPlatforms)}</div>` : ''}
        ${lead.biggestBottleneck ? `<div><strong>Bottleneck:</strong> ${esc(lead.biggestBottleneck)}</div>` : ''}
        ${lead.phoneOrWhatsapp ? `<div><strong>Phone / WhatsApp:</strong> ${esc(lead.phoneOrWhatsapp)}</div>` : ''}
        <div style="grid-column:1/-1;"><strong>Goals:</strong> ${esc(lead.goals)}</div>
        <div><strong>Email Status:</strong> ${esc(lead.emailStatus)}</div>
        <div><strong>Submitted:</strong> ${new Date(lead.createdAt).toLocaleString()}</div>
      </div>

      ${
        lead.emailFile
          ? `<p><a class="hbtn hbtn-ghost" target="_blank" rel="noopener noreferrer" href="/api/admin/leads/${encodeURIComponent(lead.id)}/email?password=${encodeURIComponent(adminPassword)}">Preview Formatted Email ↗</a></p>`
          : ''
      }

      <h3 style="font-family:var(--font-serif);margin-bottom:6px;">Generated Strategy Summary</h3>
      <p style="font-size:14.5px;color:var(--ink-soft);margin-top:0;">${esc(plan.executiveSummary || 'No plan generated.')}</p>
      ${pillars ? `<h4>Content Pillars</h4><ul>${pillars}</ul>` : ''}
      ${topics ? `<h4>Topic Hooks</h4><ul>${topics}</ul>` : ''}
    `;

    document.getElementById('detail-status-select').addEventListener('change', async (e) => {
      await fetch(`/api/admin/leads/${encodeURIComponent(lead.id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': adminPassword
        },
        body: JSON.stringify({ leadStatus: e.target.value })
      });
      await fetchLeads();
    });
  }

  authForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    authError.hidden = true;
    adminPassword = document.getElementById('admin-password').value;
    try {
      await fetchLeads();
      sessionStorage.setItem('agency_admin_pw', adminPassword);
      authBox.hidden = true;
      dashboard.hidden = false;
    } catch (err) {
      authError.hidden = false;
      authError.textContent = err.message;
    }
  });

  ['status-filter', 'revenue-filter'].forEach((id) => {
    document.getElementById(id).addEventListener('change', fetchLeads);
  });
  document.getElementById('search-input').addEventListener('input', fetchLeads);

  const exportBtn = document.getElementById('export-csv-btn');
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      window.open(`/api/admin/leads.csv?password=${encodeURIComponent(adminPassword)}`, '_blank');
    });
  }

  if (adminPassword) {
    fetchLeads()
      .then(() => {
        authBox.hidden = true;
        dashboard.hidden = false;
      })
      .catch(() => {});
  }
})();
