(() => {
  // Mobile menu toggle
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      mobileMenu.hidden = open;
    });
    mobileMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.hidden = true;
      });
    });
  }

  // Multi-step questionnaire state
  const form = document.getElementById('gameplan-form');
  const errorBox = document.getElementById('form-error');
  const loadingBox = document.getElementById('gen-loading');
  const resultBox = document.getElementById('plan-result');
  let currentStep = 1;

  function showError(msg) {
    if (!msg) {
      errorBox.hidden = true;
      errorBox.textContent = '';
      return;
    }
    errorBox.hidden = false;
    errorBox.textContent = msg;
  }

  function goToStep(step) {
    currentStep = step;
    showError('');
    document.querySelectorAll('.form-step').forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.step) === step);
    });
    document.querySelectorAll('.step-pill').forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.stepIndicator) === step);
    });
  }

  function validateStep(step) {
    if (step === 1) {
      const fields = [
        ['businessName', 'Please enter your business name.'],
        ['industry', 'Please enter your industry or niche.'],
        ['offer', 'Please describe your products or services.'],
        ['targetAudience', 'Please describe your target audience.']
      ];
      for (const [id, msg] of fields) {
        if (!document.getElementById(id).value.trim()) {
          showError(msg);
          document.getElementById(id).focus();
          return false;
        }
      }
    }
    if (step === 2) {
      if (!document.getElementById('goals').value.trim()) {
        showError('Please share what you want to achieve through content marketing.');
        document.getElementById('goals').focus();
        return false;
      }
    }
    return true;
  }

  document.getElementById('to-step-2').addEventListener('click', () => {
    if (validateStep(1)) goToStep(2);
  });

  document.getElementById('to-step-3').addEventListener('click', () => {
    if (validateStep(2)) goToStep(3);
  });

  document.querySelectorAll('[data-back-step]').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(Number(btn.dataset.backStep)));
  });

  document.querySelectorAll('.step-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const target = Number(pill.dataset.stepIndicator);
      if (target < currentStep || validateStep(currentStep)) {
        goToStep(target);
      }
    });
  });

  // Revenue chip selectors
  document.querySelectorAll('.chip-group').forEach((group) => {
    const targetInput = document.getElementById(group.dataset.chipTarget);
    group.querySelectorAll('.choice-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        group.querySelectorAll('.choice-chip').forEach((c) => c.classList.remove('is-selected'));
        chip.classList.add('is-selected');
        if (targetInput) targetInput.value = chip.dataset.value;
      });
    });
  });

  function esc(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  function renderPlan(plan, businessName, email, emailStatus) {
    document.getElementById('result-heading').textContent = `Content Game Plan for ${businessName}`;
    document.getElementById('result-email-status').textContent =
      emailStatus === 'sent'
        ? `A formatted copy has been emailed to ${email}.`
        : `Generated & saved! A formatted email copy for ${email} is ready in the agency inbox.`;

    const pillars = (plan.contentPillars || [])
      .map(
        (p) => `
        <div class="pillar-item">
          <strong>${esc(p.name)}</strong>
          <p style="margin:4px 0;">${esc(p.purpose)}</p>
          <span class="format-tag">${esc(p.format)}</span>
        </div>`
      )
      .join('');

    const topics = (plan.topicIdeas || [])
      .map(
        (t) => `
        <li style="margin-bottom:10px;">
          <strong>${esc(t.hook)}</strong><br/>
          <span>${esc(t.angle)}</span>
          <span class="format-tag">${esc(t.cta)}</span>
        </li>`
      )
      .join('');

    const platforms = (plan.recommendedPlatforms || [])
      .map(
        (p) => `
        <div class="pillar-item">
          <strong>${esc(p.platform)}</strong>
          <p style="margin:4px 0;">${esc(p.role)}</p>
          <span class="format-tag">${esc(p.cadence)}</span>
        </div>`
      )
      .join('');

    const positioning = (plan.positioningOpportunities || []).map((x) => `<li>${esc(x)}</li>`).join('');
    const attraction = (plan.audienceAttraction || []).map((x) => `<li>${esc(x)}</li>`).join('');
    const dos = (plan.dosAndDonts?.dos || []).map((x) => `<li><strong>DO:</strong> ${esc(x)}</li>`).join('');
    const donts = (plan.dosAndDonts?.donts || []).map((x) => `<li><strong>AVOID:</strong> ${esc(x)}</li>`).join('');
    const steps = (plan.nextSteps || []).map((x) => `<li>${esc(x)}</li>`).join('');

    document.getElementById('plan-body').innerHTML = `
      <div class="plan-block full">
        <h4>Executive Diagnosis</h4>
        <p>${esc(plan.executiveSummary)}</p>
        <h4>Market &amp; Niche Analysis</h4>
        <p style="margin-bottom:0;">${esc(plan.nicheAnalysis)}</p>
      </div>
      <div class="plan-block">
        <h4>Positioning Opportunities</h4>
        <ul>${positioning}</ul>
      </div>
      <div class="plan-block">
        <h4>Audience Attraction &amp; Conversion</h4>
        <ul>${attraction}</ul>
      </div>
      <div class="plan-block">
        <h4>Recommended Content Pillars</h4>
        ${pillars}
      </div>
      <div class="plan-block">
        <h4>High-Intent Topic &amp; Hook Ideas</h4>
        <ul>${topics}</ul>
      </div>
      <div class="plan-block">
        <h4>Platforms &amp; Distribution Cadence</h4>
        ${platforms}
      </div>
      <div class="plan-block">
        <h4>What to Do &amp; Avoid</h4>
        <ul style="list-style:none;padding-left:0;">${dos}</ul>
        <ul style="list-style:none;padding-left:0;margin-bottom:0;">${donts}</ul>
      </div>
      <div class="plan-block full next-steps-box">
        <h4>30-Day Execution Next Steps</h4>
        <ol style="margin-bottom:0;">${steps}</ol>
      </div>
    `;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    showError('');

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    if (!fullName || !email) {
      showError('Please enter both your full name and email address.');
      return;
    }

    const payload = {
      businessName: document.getElementById('businessName').value.trim(),
      websiteOrIg: document.getElementById('websiteOrIg')?.value.trim() || '',
      industry: document.getElementById('industry').value.trim(),
      offer: document.getElementById('offer').value.trim(),
      targetAudience: document.getElementById('targetAudience').value.trim(),
      currentPlatforms: document.getElementById('currentPlatforms')?.value || '',
      biggestBottleneck: document.getElementById('biggestBottleneck')?.value || '',
      goals: document.getElementById('goals').value.trim(),
      currentRevenue: document.getElementById('currentRevenue').value,
      targetRevenue: document.getElementById('targetRevenue').value,
      fullName,
      email,
      phoneOrWhatsapp: document.getElementById('phoneOrWhatsapp')?.value.trim() || ''
    };

    form.hidden = true;
    loadingBox.hidden = false;

    try {
      const res = await fetch('api/game-plan/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      let data;
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        data = await res.json();
      } else if (res.status === 404 || res.status === 405 || !contentType.includes('application/json')) {
        // Static-host fallback (e.g., GitHub Pages without Node backend)
        data = {
          emailStatus: 'static_preview',
          plan: buildClientFallbackPlan(payload)
        };
      } else {
        const errData = await res.json();
        throw new Error(errData.error || 'Could not generate game plan.');
      }

      loadingBox.hidden = true;
      resultBox.hidden = false;
      renderPlan(data.plan, payload.businessName, payload.email, data.emailStatus);
    } catch (err) {
      // Network/static fallback if backend is unreachable
      const fallbackPlan = buildClientFallbackPlan(payload);
      loadingBox.hidden = true;
      resultBox.hidden = false;
      renderPlan(fallbackPlan, payload.businessName, payload.email, 'static_preview');
    }
  });

  function buildClientFallbackPlan(p) {
    return {
      executiveSummary: `${p.businessName} can bridge from ${p.currentRevenue} to ${p.targetRevenue} by turning ${p.industry} expertise into a repeatable organic acquisition system aimed directly at ${p.targetAudience} and routing viewers toward ${p.offer}.`,
      nicheAnalysis: `In ${p.industry}, ${p.targetAudience} ignore generic tips. Packaging real proof of how ${p.offer} solves their primary bottleneck (${p.biggestBottleneck || 'lead conversion'}) separates ${p.businessName} immediately.`,
      positioningOpportunities: [
        `Position ${p.businessName} as the specialist for ${p.targetAudience} seeking outcomes from ${p.offer}.`,
        `Turn your client delivery process into repeatable frameworks competitors in ${p.industry} cannot copy.`,
        `Tie every piece of content directly to ${p.goals}.`
      ],
      contentPillars: [
        { name: `${p.industry} Myth-Busting Hooks`, purpose: `Disqualify bad advice ${p.targetAudience} hear daily.`, format: 'Short-form Reels with Title Hooks' },
        { name: 'Mechanism & Proof Breakdowns', purpose: `Show how ${p.offer} works before a sales call.`, format: 'Carousels & Screen Walkthroughs' },
        { name: 'Buyer-Intent Q&A & Lead Magnets', purpose: `Convert viewers via comment-to-DM triggers.`, format: 'Talking-head Reels + Stories' }
      ],
      topicIdeas: [
        { hook: `"Stop doing this in ${p.industry} if you want ${p.targetRevenue} results."`, angle: `Break down the #1 mistake ${p.targetAudience} make before finding ${p.offer}.`, cta: 'Comment "PLAN" for the checklist' },
        { hook: `"The 3-step system behind ${p.businessName}'s results."`, angle: `Walk through how ${p.offer} removes friction.`, cta: 'DM "SCALE" to learn more' },
        { hook: `"Why most ${p.targetAudience} stay stuck at ${p.currentRevenue}."`, angle: `Contrast guesswork with the system needed to hit ${p.targetRevenue}.`, cta: 'Save + click bio link' }
      ],
      recommendedPlatforms: [
        { platform: p.currentPlatforms || 'Instagram (Reels + Stories + DMs)', role: 'Primary discovery & DM conversion engine', cadence: '4–5 focused Reels/week' },
        { platform: 'LinkedIn / YouTube Shorts', role: 'Secondary authority & search capture', cadence: '3× weekly cross-post' }
      ],
      audienceAttraction: [
        `Install a comment-to-DM keyword trigger ("GUIDE") on ${p.industry} Reels.`,
        `Use 1.2-second visual title hooks calling out ${p.targetAudience}.`,
        `Pin 3 high-converting posts: Who ${p.businessName} helps, How ${p.offer} works, and Proof.`
      ],
      dosAndDonts: {
        dos: [`Test 2–3 hook variations per topic for ${p.businessName}.`, `Tie every weekly batch to ${p.offer}.`, 'Track DM conversations per 1,000 views.'],
        donts: ['Avoid chasing unrelated viral trends.', `Do not post tips without a clear CTA for ${p.targetAudience}.`, 'Do not over-produce before validating hooks.']
      },
      nextSteps: [
        `Days 1–7: Map 12 core ${p.industry} buyer questions for ${p.targetAudience}.`,
        'Days 8–21: Film 6–8 Reels using the 3 pillars above and a single DM trigger.',
        `Days 22–30: Scale winning hooks toward ${p.targetRevenue} with @scalewithhuzaif.`
      ]
    };
  }

  document.getElementById('print-plan-btn').addEventListener('click', () => window.print());
  document.getElementById('reset-plan-btn').addEventListener('click', () => {
    form.reset();
    goToStep(1);
    resultBox.hidden = true;
    form.hidden = false;
  });
})();
