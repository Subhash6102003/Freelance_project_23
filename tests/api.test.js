const assert = require('assert');
const http = require('http');
const app = require('../server');

function request(server, method, path, body, headers = {}) {
  return new Promise((resolve, reject) => {
    const addr = server.address();
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port: addr.port,
        path,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers
        }
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(data) });
          } catch {
            resolve({ status: res.statusCode, body: data });
          }
        });
      }
    );
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

(async () => {
  const server = app.listen(0);
  try {
    // 1. Validation check
    const bad = await request(server, 'POST', '/api/game-plan/generate', { businessName: 'Test' });
    assert.strictEqual(bad.status, 400);

    // 2. End-to-end generation + persistence + email rendering
    const payload = {
      businessName: 'PeakForm Coaching',
      industry: 'Fitness Coaching for Founders',
      offer: '1:1 Executive Recomposition ($3K/12 wks)',
      targetAudience: 'Busy tech founders aged 28-45',
      goals: 'Book 20 inbound calls/month from Instagram',
      currentRevenue: '$200K–$500K',
      targetRevenue: '$1 Million+',
      fullName: 'Alex Rivera',
      email: 'alex@peakform.test'
    };
    const created = await request(server, 'POST', '/api/game-plan/generate', payload);
    assert.strictEqual(created.status, 201);
    assert.ok(created.body.leadId);
    assert.ok(created.body.plan.executiveSummary.includes('PeakForm Coaching'));
    assert.strictEqual(created.body.plan.contentPillars.length >= 3, true);

    // 3. Admin auth check
    const unauth = await request(server, 'GET', '/api/admin/leads');
    assert.strictEqual(unauth.status, 401);

    const auth = await request(server, 'GET', '/api/admin/leads', null, {
      'x-admin-password': process.env.ADMIN_PASSWORD || 'scalewithhuzaif'
    });
    assert.strictEqual(auth.status, 200);
    assert.ok(auth.body.leads.some((l) => l.id === created.body.leadId));

    // 4. Status update check
    const patched = await request(
      server,
      'PATCH',
      `/api/admin/leads/${created.body.leadId}`,
      { leadStatus: 'qualified' },
      { 'x-admin-password': process.env.ADMIN_PASSWORD || 'scalewithhuzaif' }
    );
    assert.strictEqual(patched.status, 200);
    assert.strictEqual(patched.body.lead.leadStatus, 'qualified');

    console.log('ALL API TESTS PASSED');
  } finally {
    server.close();
  }
})();
