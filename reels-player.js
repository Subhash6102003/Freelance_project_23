(() => {
  const REELS_DATA = [
    {
      code: 'DbYKFFrJ0Hq',
      views: '372K views',
      likes: '6,233 likes',
      comments: '63 comments',
      cat: 'hooks',
      overlayTag: 'Title hook',
      title: 'Title Hook Packaging',
      desc: 'Next time before you post keep this in mind. High-contrast yellow highlight pills + tight 1.2s opening frame.'
    },
    {
      code: 'DblG8mTpmi6',
      views: '143K views',
      likes: '2,116 likes',
      comments: '123 comments',
      cat: 'settings',
      overlayTag: 'Instagram cheatcode',
      title: 'Trial Reel Secret Setting',
      desc: 'If you are not using this secret Trial Reel setting, you are already DOOMED! A/B test hooks with non-followers first.'
    },
    {
      code: 'Dge8B4mRZUY',
      views: '105K views',
      likes: '3,166 likes',
      comments: '536 comments',
      cat: 'funnels',
      overlayTag: 'You’ll never Struggle',
      title: '360+ Content Ideas System',
      desc: 'Break your niche into 12 topics, find 30 searched questions under each, and turn them into 360+ ready-to-film ideas. Comment "GUIDE" for the PDF.'
    },
    {
      code: 'DZaOVvFpk6G',
      views: '85.5K views',
      likes: '3,727 likes',
      comments: '2,384 comments',
      cat: 'funnels',
      overlayTag: '20 Viral Fonts',
      title: 'Steal Creator Fonts Vault',
      desc: 'This is how you steal the exact fonts used by your favourite creator — paired with our free Notion font database.'
    },
    {
      code: 'DbNwCxYpCFv',
      views: '35.2K views',
      likes: '672 likes',
      comments: '33 comments',
      cat: 'settings',
      overlayTag: '4 IG Settings',
      title: 'Never Post Without These Settings',
      desc: 'Account Status, Flag for Review, Target Audience & Personal Brand toggles you must configure before posting.'
    },
    {
      code: 'DdJWXR2pbxK',
      views: '10.7K views',
      likes: '310+ likes',
      comments: '24 comments',
      cat: 'hooks',
      overlayTag: 'If You Posting',
      title: 'Stop Posting Blindly on IG',
      desc: 'White & yellow high-contrast kinetic hook paired with native Instagram UI cues for instant scroll-stop.'
    },
    {
      code: 'Danefetp_4a',
      views: '9,208 views',
      likes: '240+ likes',
      comments: '18 comments',
      cat: 'settings',
      overlayTag: 'Never Post on IG',
      title: 'Reels vs Carousels vs Stories',
      desc: 'How to balance Reels for reach, Carousels for authority, and Stories for daily DM conversions.'
    },
    {
      code: 'DbA__uwJ7qu',
      views: '8,864 views',
      likes: '215+ likes',
      comments: '19 comments',
      cat: 'hooks',
      overlayTag: 'Get Millions',
      title: 'Now You Can Get Millions of Views',
      desc: 'Packaging repeatable frameworks so the Instagram algorithm pushes your expertise to cold buyers.'
    },
    {
      code: 'DbGSrAzp14V',
      views: '5,150 views',
      likes: '180+ likes',
      comments: '14 comments',
      cat: 'hooks',
      overlayTag: 'Trust Me',
      title: 'Organic Brand Authority',
      desc: 'Why trust-building talking-head Reels outperform over-edited trend chasing for service businesses.'
    },
    {
      code: 'DghkLF1xla3',
      views: '4,458 views',
      likes: '144 likes',
      comments: '12 comments',
      cat: 'funnels',
      overlayTag: '5 Years Sales Psychology',
      title: 'Adapt Your Buying Triggers',
      desc: 'Different audiences, different buying triggers. Understand your buyer and make your content more persuasive.'
    },
    {
      code: 'Dgcd8RFS2tU',
      views: '3,744 views',
      likes: '120+ likes',
      comments: '11 comments',
      cat: 'hooks',
      overlayTag: 'More Cuts',
      title: 'More Cuts = Higher Engagement',
      desc: 'Timeline pacing breakdown showing how tighter visual cuts hold retention past the 3-second mark.'
    },
    {
      code: 'DYnAXPcylj5',
      views: '2,961 views',
      likes: '98+ likes',
      comments: '9 comments',
      cat: 'hooks',
      overlayTag: '5 Viral Hooks',
      title: 'Steal These 5 Viral Hooks',
      desc: 'Five proven opening lines to turn cold Instagram scrollers into engaged profile visitors.'
    }
  ];

  function esc(str) {
    const d = document.createElement('div');
    d.textContent = str || '';
    return d.innerHTML;
  }

  function ensureModal() {
    let modal = document.getElementById('reel-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'reel-modal';
    modal.className = 'reel-modal-backdrop';
    modal.hidden = true;
    modal.innerHTML = `
      <div class="reel-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="reel-modal-title">
        <button type="button" class="reel-modal-close" id="reel-modal-close" aria-label="Close Reel player">✕</button>
        <div class="reel-modal-flex">
          <div class="reel-embed-wrap" id="reel-embed-wrap"></div>
          <div class="reel-modal-info">
            <div>
              <span class="pill-tag" id="reel-modal-tag">@scalewithhuzaif</span>
              <h2 id="reel-modal-title" style="margin:12px 0 10px;font-size:28px;"></h2>
              <p id="reel-modal-desc" style="color:var(--ink-soft);font-size:15px;margin:0 0 16px;"></p>
              <div class="reel-modal-stats" id="reel-modal-stats"></div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <a id="reel-modal-ig-link" href="#" target="_blank" rel="noopener noreferrer" class="hbtn hbtn-primary">Watch on Instagram ↗</a>
              <a href="./#generator" class="hbtn hbtn-ghost" id="reel-modal-cta">Get Your Game Plan</a>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = document.getElementById('reel-modal-close');
    function close() {
      modal.hidden = true;
      document.getElementById('reel-embed-wrap').innerHTML = '';
    }
    closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) close();
    });
    document.getElementById('reel-modal-cta').addEventListener('click', close);
    return modal;
  }

  function openReelModal(reel) {
    const modal = ensureModal();
    document.getElementById('reel-modal-tag').textContent = reel.overlayTag;
    document.getElementById('reel-modal-title').textContent = reel.title;
    document.getElementById('reel-modal-desc').textContent = reel.desc;
    document.getElementById('reel-modal-stats').innerHTML = `
      <span class="reel-views-pill tnum">${esc(reel.views)}</span>
      <span class="reel-views-pill tnum" style="background:var(--cream);">${esc(reel.likes)}</span>
      <span class="reel-views-pill tnum" style="background:var(--peach);color:var(--peach-ink);">${esc(reel.comments)}</span>
    `;
    document.getElementById('reel-modal-ig-link').href = `https://www.instagram.com/scalewithhuzaif/reel/${reel.code}/`;
    document.getElementById('reel-embed-wrap').innerHTML = `
      <iframe
        src="https://www.instagram.com/reel/${encodeURIComponent(reel.code)}/embed/"
        title="${esc(reel.title)}"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    `;
    modal.hidden = false;
  }

  function renderReelsInto(container, list) {
    if (!container) return;
    container.innerHTML = list
      .map(
        (r) => `
      <article class="reel-player-card" data-reel-code="${esc(r.code)}" data-cat="${esc(r.cat)}">
        <div class="reel-screen">
          <iframe
            class="reel-card-iframe"
            src="https://www.instagram.com/reel/${encodeURIComponent(r.code)}/embed/"
            title="${esc(r.title)}"
            loading="lazy"
            scrolling="no"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          ></iframe>
          <button type="button" class="reel-click-layer" data-open-reel="${esc(r.code)}" aria-label="Play ${esc(r.title)}"></button>
        </div>
        <div class="reel-card-body" data-open-reel="${esc(r.code)}">
          <h3 class="reel-card-title">${esc(r.title)}</h3>
          <p class="reel-card-desc">${esc(r.desc)}</p>
          <div class="reel-card-stats tnum">
            <span>${esc(r.views)} · ${esc(r.likes)}</span>
            <span>${esc(r.comments)}</span>
          </div>
        </div>
      </article>`
      )
      .join('');

    container.querySelectorAll('[data-open-reel]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const found = REELS_DATA.find((x) => x.code === trigger.dataset.openReel);
        if (found) openReelModal(found);
      });
    });
  }

  const featuredGrid = document.getElementById('featured-reels-grid');
  if (featuredGrid) {
    renderReelsInto(featuredGrid, REELS_DATA.slice(0, 4));
  }

  const vaultGrid = document.getElementById('reels-vault-grid');
  if (vaultGrid) {
    renderReelsInto(vaultGrid, REELS_DATA);

    document.querySelectorAll('#reel-filters .step-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#reel-filters .step-pill').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const filter = btn.dataset.filter;
        const filtered = filter === 'all' ? REELS_DATA : REELS_DATA.filter((r) => r.cat === filter);
        renderReelsInto(vaultGrid, filtered);
      });
    });
  }
})();
