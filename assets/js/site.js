(() => {
  const D = window.PORTFOLIO_DATA;
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];

  function icon(name) {
    const icons = {
      arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
      external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M10 14 19 5M19 13v6H5V5h6"/></svg>',
      menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
      close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
    };
    return icons[name] || '';
  }

  function renderHeader() {
    const host = $('#site-header');
    if (!host) return;
    const current = location.pathname.replace(/index\.html$/, '');
    host.innerHTML = `
      <header class="site-header">
        <a class="brand" href="/" aria-label="${D.site.name} home"><span class="brand-mark">LC</span><span>${D.site.name}</span></a>
        <button class="nav-toggle" aria-expanded="false" aria-label="Open navigation">${icon('menu')}</button>
        <nav class="site-nav" aria-label="Primary navigation">
          ${D.nav.map(item => {
            const active = item.href === '/' ? current === '/' : current.startsWith(item.href);
            return `<a class="${active ? 'active' : ''}" href="${item.href}">${item.label}</a>`;
          }).join('')}
          <a class="button button-small" href="mailto:${D.site.email}">Contact</a>
        </nav>
      </header>`;
    const toggle = $('.nav-toggle', host);
    const nav = $('.site-nav', host);
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.innerHTML = icon(open ? 'menu' : 'close');
      nav.classList.toggle('open', !open);
    });
  }

  function renderFooter() {
    const host = $('#site-footer');
    if (!host) return;
    const year = new Date().getFullYear();
    host.innerHTML = `
      <footer class="footer">
        <div>
          <div class="footer-name">${D.site.name}</div>
          <p>AI × Medicine × Translational Research</p>
        </div>
        <div class="footer-links">
          <a href="mailto:${D.site.email}">Email</a>
          <a href="${D.site.github}" target="_blank" rel="noreferrer">GitHub</a>
          <a href="${D.site.linkedin}" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="${D.site.scholar}" target="_blank" rel="noreferrer">Scholar</a>
        </div>
        <div class="footer-meta">© ${year} ${D.site.fullName}</div>
      </footer>`;
  }

  function projectCard(item, type='research') {
    const href = `/${type}/${item.id}/`;
    return `
      <article class="project-card" data-categories="${item.categories.join('|')}">
        <a class="project-image" href="${href}" aria-label="View ${item.title}">
          <img src="${item.image}" alt="" loading="lazy">
        </a>
        <div class="project-card-body">
          <div class="eyebrow">${item.year}${item.institution ? ` · ${item.institution}` : ''}</div>
          <h3><a href="${href}">${item.title}</a></h3>
          <p>${item.summary}</p>
          <div class="tags">${item.categories.map(t => `<span>${t}</span>`).join('')}</div>
          <a class="text-link" href="${href}">View ${type === 'research' ? 'research' : 'build'} ${icon('arrow')}</a>
        </div>
      </article>`;
  }

  function publicationRow(p) {
    return `<article class="publication-row">
      <div class="publication-year">${p.year}</div>
      <div class="publication-main">
        <h3>${p.title}</h3>
        <p>${p.authors}</p>
        <div class="publication-venue">${p.venue}</div>
      </div>
      <div class="publication-links">${(p.links||[]).map(l => `<a href="${l.href}" target="_blank" rel="noreferrer">${l.label} ${icon('external')}</a>`).join('')}</div>
    </article>`;
  }

  function setupFilters(containerSelector, items) {
    const wrap = $(containerSelector);
    if (!wrap) return;
    const categories = ['All', ...new Set(items.flatMap(i => i.categories))];
    const filters = $('.filters', wrap);
    const grid = $('.project-grid', wrap);
    if (!filters || !grid) return;
    filters.innerHTML = categories.map((c,i) => `<button class="filter-button ${i===0?'active':''}" data-filter="${c}">${c}</button>`).join('');
    filters.addEventListener('click', (e) => {
      const btn = e.target.closest('button'); if (!btn) return;
      $$('.filter-button', filters).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      $$('.project-card', grid).forEach(card => {
        const cats = card.dataset.categories.split('|');
        card.hidden = f !== 'All' && !cats.includes(f);
      });
    });
  }

  function renderHome() {
    if (!document.body.classList.contains('page-home')) return;
    $('#hero-title').textContent = D.site.name;
    $('#hero-tagline').textContent = D.site.tagline;
    $('#hero-intro').textContent = D.site.intro;
    $('#hero-subintro').textContent = D.site.subintro;
    $('#research-grid').innerHTML = D.research.filter(x=>x.featured).slice(0,3).map(x=>projectCard(x,'research')).join('');
    $('#builds-grid').innerHTML = D.builds.filter(x=>x.featured).slice(0,3).map(x=>projectCard(x,'builds')).join('');
    $('#interests-grid').innerHTML = D.researchInterests.map(x=>`<article class="interest-card"><span class="interest-dot"></span><h3>${x.title}</h3><p>${x.text}</p></article>`).join('');
    $('#highlights-grid').innerHTML = D.highlights.map(x=>`<article class="highlight-card"><div class="eyebrow">${x.kicker}</div><h3>${x.title}</h3><p>${x.text}</p></article>`).join('');
    const pubs = [...D.publications.peerReviewed, ...D.publications.preprints].slice(0,3);
    $('#publications-preview').innerHTML = pubs.map(publicationRow).join('');
    $('#latest-list').innerHTML = D.latest.map(x=>`<div class="news-row"><div>${x.date}</div><p>${x.text}</p></div>`).join('');
  }

  function renderResearch() {
    const host = $('#research-page'); if (!host) return;
    $('.project-grid', host).innerHTML = D.research.map(x=>projectCard(x,'research')).join('');
    setupFilters('#research-page', D.research);
  }

  function renderBuilds() {
    const host = $('#builds-page'); if (!host) return;
    $('.project-grid', host).innerHTML = D.builds.map(x=>projectCard(x,'builds')).join('');
    setupFilters('#builds-page', D.builds);
  }

  function renderPublications() {
    const host = $('#publications-page'); if (!host) return;
    const sections = [
      ['peer-reviewed','Peer-reviewed publications',D.publications.peerReviewed],
      ['preprints','Preprints',D.publications.preprints],
      ['resources','Datasets & research resources',D.publications.resources],
      ['theses','Theses & dissertations',D.publications.theses]
    ];
    host.innerHTML = sections.map(([id,title,items]) => `<section class="publication-section" id="${id}"><div class="section-kicker">${title}</div>${items.map(publicationRow).join('')}</section>`).join('');
  }

  function renderExperience() {
    const host = $('#experience-page'); if (!host) return;
    host.innerHTML = D.experience.map(x=>`<article class="timeline-item"><div class="timeline-period">${x.period}</div><div class="timeline-content"><div class="eyebrow">${x.location}</div><h3>${x.role}</h3><h4>${x.organization}</h4><p>${x.text}</p></div></article>`).join('');
  }

  function renderAbout() {
    const awards = $('#awards-grid'); if (awards) awards.innerHTML = D.awards.map(x=>`<article class="highlight-card"><h3>${x.title}</h3><p>${x.text}</p></article>`).join('');
    const interests = $('#about-interests'); if (interests) interests.innerHTML = D.researchInterests.map(x=>`<div class="mini-interest"><h3>${x.title}</h3><p>${x.text}</p></div>`).join('');
  }

  function renderCV() {
    const exp = $('#cv-experience'); if (exp) exp.innerHTML = D.experience.map(x=>`<article class="cv-entry"><div class="cv-period">${x.period}</div><div><h3>${x.role}</h3><div class="cv-org">${x.organization} · ${x.location}</div><p>${x.text}</p></div></article>`).join('');
    const pubs = $('#cv-publications'); if (pubs) pubs.innerHTML = [...D.publications.peerReviewed, ...D.publications.preprints].map(publicationRow).join('');
    const skills = $('#cv-skills'); if (skills) skills.innerHTML = D.skills.map(g=>`<div class="skill-group"><h3>${g.group}</h3><p>${g.items.join(' · ')}</p></div>`).join('');
  }

  function renderDetail() {
    const host = $('#project-detail'); if (!host) return;
    const type = document.body.dataset.projectType;
    const id = document.body.dataset.projectId;
    const source = type === 'research' ? D.research : D.builds;
    const item = source.find(x => x.id === id);
    if (!item) { host.innerHTML = '<p>Project not found.</p>'; return; }
    if (type === 'research') {
      host.innerHTML = `
        <div class="detail-hero">
          <div><div class="eyebrow">${item.year} · ${item.institution}</div><h1>${item.title}</h1><p class="lead">${item.subtitle}</p><div class="tags">${item.categories.map(t=>`<span>${t}</span>`).join('')}</div></div>
          <img src="${item.image}" alt="" class="detail-image">
        </div>
        <div class="detail-layout">
          <main class="detail-main">
            <section><div class="section-kicker">Overview</div><p class="large-copy">${item.summary}</p></section>
            <section><div class="section-kicker">Clinical / scientific problem</div><p>${item.problem}</p></section>
            <section><div class="section-kicker">Research question</div><blockquote>${item.question}</blockquote></section>
            <section><div class="section-kicker">Approach</div><ol class="approach-list">${item.approach.map(x=>`<li>${x}</li>`).join('')}</ol></section>
            <section class="result-callout"><div class="section-kicker">Key result</div><p>${item.result}</p></section>
            <section><div class="section-kicker">My contribution</div><p>${item.contribution}</p></section>
          </main>
          <aside class="detail-aside"><div class="sticky-card"><div class="section-kicker">Outputs</div>${item.outputs.map(o=>o.href==='#'?`<span class="disabled-link">${o.label}</span>`:`<a href="${o.href}" target="_blank" rel="noreferrer">${o.label} ${icon('external')}</a>`).join('')}<hr><a href="/research/">← All research</a></div></aside>
        </div>`;
    } else {
      host.innerHTML = `
        <div class="detail-hero">
          <div><div class="eyebrow">${item.year}</div><h1>${item.title}</h1><p class="lead">${item.subtitle}</p><div class="tags">${item.categories.map(t=>`<span>${t}</span>`).join('')}</div></div>
          <img src="${item.image}" alt="" class="detail-image">
        </div>
        <div class="detail-layout">
          <main class="detail-main">
            <section><div class="section-kicker">What I built</div><p class="large-copy">${item.summary}</p></section>
            <section><div class="section-kicker">Selected elements</div><ul class="approach-list">${item.details.map(x=>`<li>${x}</li>`).join('')}</ul></section>
            <section class="note-callout"><div class="section-kicker">Portfolio note</div><p>${item.note}</p></section>
          </main>
          <aside class="detail-aside"><div class="sticky-card"><div class="section-kicker">Next edit</div><p>Add 2–4 photos, renders or screenshots and one concrete result once you decide what can be public.</p><hr><a href="/builds/">← All builds</a></div></aside>
        </div>`;
    }
    document.title = `${item.title} — ${D.site.name}`;
  }

  renderHeader(); renderFooter(); renderHome(); renderResearch(); renderBuilds(); renderPublications(); renderExperience(); renderAbout(); renderCV(); renderDetail();
})();
