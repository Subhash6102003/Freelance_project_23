(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // =========================================================
  // 0. MOBILE NAVIGATION MENU
  // =========================================================
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function setMobileMenu(open) {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute('aria-expanded', String(open));
    mobileMenu.hidden = !open;
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        setMobileMenu(false);
      }
    });
  }

  // =========================================================
  // 1. HERO INTERACTIVE IG REEL STAGE
  // =========================================================
  const campaigns = [
    {
      badge: '372K VIEWS',
      hookTag: 'Title hook',
      hookColor: '#e2b841',
      title: 'Title Hook Packaging',
      sub: '6,233 likes · Yellow highlight pill',
      stat1: '♥ 6,233',
      stat2: '💬 63',
      cta: 'DM “Scale” →',
      signal: '1.2s Visual Anchor',
      conversion: 'Inbound “Scale” Leads',
      dist: 'Main Grid Winner'
    },
    {
      badge: '143K VIEWS',
      hookTag: 'Trial reel',
      hookColor: '#e8955c',
      title: 'Trial Reel Cheatcode',
      sub: '2,116 likes · A/B hook validation',
      stat1: '♥ 2,116',
      stat2: '💬 123',
      cta: 'Save & DM →',
      signal: '4.2× Non-Follower Reach',
      conversion: 'IG Settings Curiosity',
      dist: 'Trial Reel A/B Test'
    },
    {
      badge: '105K VIEWS',
      hookTag: 'Comment “GUIDE”',
      hookColor: '#d97a54',
      title: '360+ Content Ideas',
      sub: '3,166 likes · 12 topics × 30 questions',
      stat1: '♥ 3,166',
      stat2: '💬 536',
      cta: 'GUIDE → PDF',
      signal: 'Buyer-Intent Matrix',
      conversion: '536 Auto-DM Leads',
      dist: 'Evergreen Search'
    },
    {
      badge: '85.5K VIEWS',
      hookTag: 'Notion Vault',
      hookColor: '#8fae6e',
      title: 'Steal Creator Fonts',
      sub: '3,727 likes · 20 Viral Fonts pack',
      stat1: '♥ 3,727',
      stat2: '💬 2,384',
      cta: 'Steal Fonts ↗',
      signal: 'Typography Packaging',
      conversion: '2,384 Vault Requests',
      dist: 'Bio Lead Magnet'
    }
  ];

  let activeCampaign = 0;
  const stageChips = document.querySelectorAll('.stage-chip');

  function setCampaign(idx) {
    activeCampaign = idx % campaigns.length;
    const c = campaigns[activeCampaign];

    stageChips.forEach((chip, i) => {
      chip.classList.toggle('is-active', i === activeCampaign);
    });

    const badgeEl = document.getElementById('reel-badge');
    const hookEl = document.getElementById('reel-hook-pill');
    const titleEl = document.getElementById('reel-title');
    const subEl = document.getElementById('reel-sub');
    const stat1El = document.getElementById('reel-stat-1');
    const stat2El = document.getElementById('reel-stat-2');
    const ctaEl = document.getElementById('reel-cta-chip');
    const signalEl = document.getElementById('reel-signal');
    const convEl = document.getElementById('reel-conversion');
    const distEl = document.getElementById('reel-dist');

    if (badgeEl) badgeEl.textContent = c.badge;
    if (hookEl) {
      hookEl.textContent = c.hookTag;
      hookEl.style.backgroundColor = c.hookColor;
    }
    if (titleEl) titleEl.textContent = c.title;
    if (subEl) subEl.textContent = c.sub;
    if (stat1El) stat1El.textContent = c.stat1;
    if (stat2El) stat2El.textContent = c.stat2;
    if (ctaEl) ctaEl.textContent = c.cta;
    if (signalEl) signalEl.textContent = c.signal;
    if (convEl) convEl.textContent = c.conversion;
    if (distEl) distEl.textContent = c.dist;
  }

  stageChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      setCampaign(Number(chip.dataset.campaign));
    });
  });

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  // =========================================================
  // 3. INTERACTIVE SYSTEM WORKSPACE (#system)
  // =========================================================
  const workspaceTabs = {
    hooks: {
      crumb: 'Active Campaign · @scalewithhuzaif',
      title: 'Hook & Trial Reel Testing',
      metric: 'Top Reel: 372K views',
      banner: '<strong>2 conversion triggers</strong> are live on your latest reel (<span class="tnum">Comment “GUIDE”</span> &amp; <span class="tnum">DM “Scale”</span>).',
      stand: [
        { text: 'Yellow “Title hook” pill tested against 3 variants', pill: '372K views', green: true },
        { text: 'Trial Reel “Instagram cheatcode” toggle', pill: '143K views', green: true },
        { text: 'Next: Push winning hook to main grid', pill: 'Queued', green: false }
      ],
      timeline: [
        'Trial Reel A outperformed control by 4.2× in first 6 hours',
        '6,233 likes &amp; 63 comments captured on Title Hook reel',
        'Auto-saved winning opener to Hook Swipe File'
      ],
      prompt: '> Hook: "Next time before you post keep this in mind ✅" + yellow Title Hook pill',
      answer: 'Pair a contrarian IG settings reveal with a clean 1-line title pill in the first 1.2s, then test 2–3 Trial Reel variants before pushing to the main grid.'
    },
    ideation: {
      crumb: 'Content Engine · 12 Topics × 30 Questions',
      title: '360+ Buyer-Intent Ideas',
      metric: '536 “GUIDE” comments',
      banner: '<strong>360+ ready-to-film prompts</strong> mapped to your ideal client’s buying triggers.',
      stand: [
        { text: '12 core niche pillars locked with client ICP', pill: 'Done', green: true },
        { text: '30 searchable questions mapped per pillar', pill: '360 ideas', green: true },
        { text: 'Weekly Reels vs. Carousels vs. Stories mix', pill: 'In rotation', green: false }
      ],
      timeline: [
        '360+ Content Ideas reel hit 105K views &amp; 3,166 likes',
        '536 viewers commented “GUIDE” for the step-by-step PDF',
        'Sales psychology script tagged for Gen-Z &amp; founder buyers'
      ],
      prompt: '> Framework: 12 niche topics × 30 questions people already search = 360+ reels',
      answer: 'Never stare at a blank script doc again. Every reel answers a high-intent question and points naturally to a free lead magnet.'
    },
    dmfunnel: {
      crumb: 'Conversion Pipeline · Bio & Comment Triggers',
      title: 'DM “Scale” & Lead Vault',
      metric: '2,384 Font Requests',
      banner: '<strong>Comment-to-DM automation</strong> routes engaged viewers straight into qualification.',
      stand: [
        { text: 'Bio CTA: DM “Scale” to Work With Me', pill: 'Active', green: true },
        { text: 'Notion Vault: 20 Viral Fonts — STEAL IT', pill: '2,384 comments', green: true },
        { text: 'Inbound DM qualification &amp; calendar handoff', pill: 'Booking', green: false }
      ],
      timeline: [
        'Comment “GUIDE” delivered PDF + soft offer prompt in DMs',
        'Bio Notion vault clicked by high-intent creators &amp; founders',
        'Qualified leads routed to strategy call without cold outreach'
      ],
      prompt: '> Trigger: Comment "GUIDE" -> Instant DM delivery -> 2-question qualifier -> Book call',
      answer: 'Give away an undeniably useful asset first (fonts, templates, breakdowns), then start real DM conversations with people who already raised their hand.'
    },
    editing: {
      crumb: 'Retention Lab · Pacing & Visual Packaging',
      title: 'More Cuts & Timeline Polish',
      metric: 'Avg 68% 3s hold rate',
      banner: '<strong>Visual pacing</strong> keeps viewers locked through the CTA without cheap gimmicks.',
      stand: [
        { text: 'Tighten intro cut cadence every 1.4–2.0 seconds', pill: 'Standard', green: true },
        { text: 'High-contrast yellow/white/red kinetic captions', pill: 'Applied', green: true },
        { text: 'Dark studio lighting + crisp boom mic audio', pill: 'Verified', green: false }
      ],
      timeline: [
        'Multi-color timeline edit boosted watch-through on “More Cuts”',
        'Red-X contrarian overlays lifted share rate on sales reels',
        '20 Viral Fonts pack standardized across all client reels'
      ],
      prompt: '> Edit rule: Cut dead air, anchor key phrases with yellow/red overlays, end on clear CTA',
      answer: 'Attention is earned frame by frame. Clean studio contrast + intentional typography makes your brand recognizable on mute.'
    }
  };

  const tabOrder = ['hooks', 'ideation', 'dmfunnel', 'editing'];
  let currentTabIdx = 0;

  function renderWorkspaceTab(key) {
    const data = workspaceTabs[key];
    if (!data) return;

    document.querySelectorAll('.app-nav-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === key);
    });

    document.getElementById('demo-crumb').textContent = data.crumb;
    document.getElementById('demo-title').textContent = data.title;
    document.getElementById('demo-metric').textContent = data.metric;
    document.getElementById('demo-banner').querySelector('span').innerHTML = data.banner;

    const standList = document.getElementById('demo-stand-list');
    standList.innerHTML = data.stand
      .map(
        (item) => `
        <li class="stand-item">
          <span>${item.text}</span>
          <span class="ask-pill ${item.green ? 'is-green' : ''}">${item.pill}</span>
        </li>`
      )
      .join('');

    const tlList = document.getElementById('demo-timeline-list');
    tlList.innerHTML = data.timeline
      .map(
        (text) => `
        <li class="timeline-item">
          <span class="tl-dot" aria-hidden="true"></span>
          <span>${text}</span>
        </li>`
      )
      .join('');

    document.getElementById('demo-prompt').textContent = data.prompt;
    document.getElementById('demo-answer').textContent = data.answer;
  }

  document.querySelectorAll('.app-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTabIdx = tabOrder.indexOf(btn.dataset.tab);
      renderWorkspaceTab(btn.dataset.tab);
    });
  });

  const cycleBtn = document.getElementById('cycle-demo-btn');
  if (cycleBtn) {
    cycleBtn.addEventListener('click', () => {
      currentTabIdx = (currentTabIdx + 1) % tabOrder.length;
      renderWorkspaceTab(tabOrder[currentTabIdx]);
    });
  }

  renderWorkspaceTab('hooks');

  // =========================================================
  // 4. DARK ESPRESSO SHOWCASE (#together)
  // =========================================================
  const storySteps = [
    {
      heading: 'Something far stronger than random viral luck.',
      body: 'Instead of guessing what to film every Monday, you get a repeatable machine: 360+ buyer-intent topics, high-contrast visual hooks, Trial Reel validation, and comment-to-DM workflows.'
    },
    {
      heading: 'Test hooks quietly before they hit your main grid.',
      body: 'Using Instagram Trial Reels, we A/B test openers, overlays, and angles with non-followers—so only your proven winners scale to your core audience.'
    },
    {
      heading: 'Retention editing that commands attention on mute.',
      body: 'Strategic jump cuts, custom font hierarchy, and color-coded visual cues hold viewers past the 3-second mark and carry them straight to your CTA.'
    },
    {
      heading: 'Every view has a direct path to DM “Scale”.',
      body: 'From Notion lead magnets to automated “GUIDE” comment triggers, your content turns passive scrollers into warm, pre-sold inbound conversations.'
    }
  ];

  let activeStory = 0;
  const togetherCanvas = document.getElementById('together');

  function setStoryStep(idx) {
    activeStory = idx % storySteps.length;
    document.getElementById('story-heading').textContent = storySteps[activeStory].heading;
    document.getElementById('story-body').textContent = storySteps[activeStory].body;

    document.querySelectorAll('.sprog-seg, .story-step-btn').forEach((el) => {
      el.classList.toggle('is-active', Number(el.dataset.step) === activeStory);
    });
  }

  document.querySelectorAll('.sprog-seg, .story-step-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setStoryStep(Number(btn.dataset.step));
    });
  });

  function drawTogether(now) {
    if (!togetherCanvas) return;
    const ctx = togetherCanvas.getContext('2d');
    const w = togetherCanvas.width;
    const h = togetherCanvas.height;
    const t = prefersReducedMotion ? 0 : now * 0.0015;

    ctx.clearRect(0, 0, w, h);

    // Dashed isometric target grid
    ctx.strokeStyle = 'rgba(246, 216, 122, 0.28)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    roundRect(ctx, 52, 46, w - 104, h - 92, 20);
    ctx.stroke();
    ctx.setLineDash([]);

    const blocks = [
      { label: '01 · Title Hook', color: '#f6d87a', ink: '#3e2f1f', x: 86, y: 80 },
      { label: '02 · Trial Reel', color: '#e8955c', ink: '#fffdf7', x: 294, y: 80 },
      { label: '03 · More Cuts', color: '#fbe3d2', ink: '#3e2f1f', x: 86, y: 204 },
      { label: '04 · DM “Scale”', color: '#e5edd8', ink: '#334724', x: 294, y: 204 }
    ];

    blocks.forEach((b, idx) => {
      const isActive = idx === activeStory;
      const offset = isActive ? Math.sin(t * 2.5) * 4 - 4 : 0;

      ctx.fillStyle = isActive ? b.color : 'rgba(255, 253, 247, 0.1)';
      ctx.strokeStyle = isActive ? '#fffdf7' : 'rgba(246, 216, 122, 0.35)';
      ctx.lineWidth = isActive ? 3 : 1.5;

      roundRect(ctx, b.x, b.y + offset, 180, 96, 16);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isActive ? b.ink : '#f8f5ec';
      ctx.font = '700 15px Inter, sans-serif';
      ctx.fillText(b.label, b.x + 20, b.y + 48 + offset);

      ctx.font = '600 12px Inter, sans-serif';
      ctx.fillStyle = isActive ? b.ink : 'rgba(248, 245, 236, 0.65)';
      ctx.fillText(isActive ? 'Active pillar ●' : 'Click to inspect', b.x + 20, b.y + 72 + offset);
    });

    if (!prefersReducedMotion) {
      requestAnimationFrame(drawTogether);
    }
  }

  // =========================================================
  // 5. HANGING GALLERY FLIP (CLICK + KEYBOARD)
  // =========================================================
  document.querySelectorAll('.frame-wrap').forEach((wrap) => {
    wrap.addEventListener('click', () => {
      wrap.classList.toggle('is-flipped');
    });
    wrap.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        wrap.classList.toggle('is-flipped');
      }
    });
  });

  // =========================================================
  // 6. MODAL & FORM INTERACTIONS
  // =========================================================
  const modal = document.getElementById('scale-modal');
  const openModalBtns = document.querySelectorAll('[data-open-modal]');
  const closeModalBtns = document.querySelectorAll('[data-close-modal]');

  function openModal() {
    if (!modal) return;
    modal.hidden = false;
    const input = document.getElementById('modal-handle');
    if (input) input.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
  }

  openModalBtns.forEach((btn) => btn.addEventListener('click', openModal));
  closeModalBtns.forEach((btn) => btn.addEventListener('click', closeModal));

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeModal();
    }
  });

  document.querySelectorAll('.sel-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.sel-chip').forEach((c) => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
    });
  });

  const modalForm = document.getElementById('modal-form');
  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const handle = document.getElementById('modal-handle').value.trim();
      const rev = document.querySelector('.sel-chip.is-selected')?.dataset.rev || '';
      const status = document.getElementById('modal-status');
      status.textContent = `Audit request noted for ${handle} (${rev}). For fastest reply, DM “Scale” to @scalewithhuzaif on Instagram.`;
      modalForm.reset();
    });
  }

  const waitlistForm = document.getElementById('waitlist-form');
  if (waitlistForm) {
    waitlistForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('ig-handle-input').value.trim();
      const feedback = document.getElementById('waitlist-feedback');
      feedback.innerHTML = `Got it, <strong>${val}</strong>! Jump straight into DMs with “Scale” at <a href="https://ig.me/m/scalewithhuzaif" target="_blank" rel="noopener noreferrer">ig.me/m/scalewithhuzaif ↗</a>.`;
      waitlistForm.reset();
    });
  }

  // Kick off remaining canvas render
  drawTogether(performance.now());
})();
