(function () {
  const S = window.SITE;
  const main = document.getElementById('main');
  let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || 'ko';
  if (!['ko', 'en'].includes(lang)) lang = 'ko';

  const ARROW = '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const BACK = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const PLUS = '<svg class="arrow plus" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14"/><path class="v" d="M12 5v14"/></svg>';
  const DL = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>';
  const ICON = {
    mail: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    gh: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    book: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 5.5A1.5 1.5 0 0 1 4.5 4H10a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H3zM21 5.5A1.5 1.5 0 0 0 19.5 4H14a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h7z"/></svg>'
  };
  const t = (k) => S.ui[lang][k] || k;
  const P = (id) => S.projects[id][lang];
  const esc = (s) => s;

  function setChrome() {
    document.documentElement.lang = lang;
    document.getElementById('langLabel').textContent = lang === 'ko' ? 'EN' : '한국어';
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelector('.skip').textContent = lang === 'ko' ? '본문으로 이동' : 'Skip to content';
  }

  function latencyVisual() {
    return `<div class="lat" aria-hidden="true">
      <div class="cap"><span>${t('latCap')}</span><span>ScentSmart</span></div>
      <div class="row"><span>${t('before')}</span><div class="track"><div class="fill" style="width:100%"></div></div><span class="v">1.0s</span></div>
      <div class="row"><span>${t('after')}</span><div class="track"><div class="fill good" style="width:10%"></div></div><span class="v">0.1s</span></div>
      <div class="foot"><span class="ok"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>${t('latOk')}</span><span class="muted">· Serial(COM) · ATmega</span></div>
    </div>`;
  }

  function batchVisual() {
    const chk = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>';
    return `<div class="lat batch" aria-hidden="true">
      <div class="cap"><span>${t('batchCap')}</span><span>TALENCE</span></div>
      <div class="brow"><span class="k">${t('batch1')}</span><span>${t('batch1v')}</span></div>
      <div class="brow"><span class="k">${t('batch2')}</span><span class="ok">${chk}${t('batch2v')}</span></div>
      <div class="foot"><span class="k">${t('reanalysis')}</span><span class="num"><s>38s</s> → <b>5s</b></span></div>
    </div>`;
  }

  function home() {
    const h = S.hero[lang], c = S.contact;
    const feat = S.featured.map(id => {
      const p = P(id), pr = S.projects[id];
      const visual = pr.visual === 'latency' ? `<div class="visual">${latencyVisual()}</div>`
        : pr.visual === 'batch' ? `<div class="visual">${batchVisual()}</div>`
        : `<div class="visual framed"><img src="${pr.cardImg || pr.img}" alt="${p.figCap || p.name}" loading="lazy"></div>`;
      return `<a class="card" href="#project/${id}">${visual}<div class="body"><div class="ttl"><h3>${p.name}</h3>${ARROW}</div><p>${p.card}</p><div class="stack">${p.stack}</div></div></a>`;
    }).join('');
    const others = S.others.map(id => { const p = P(id); return `<a class="rowl" href="#project/${id}"><b>${p.name}</b><span class="d">${p.line}</span><span></span>${ARROW}</a>`; }).join('');
    const exp = S.experience[lang].map((e, i) => `<div class="acc" data-acc="${i}">
        <button class="rowl" type="button" aria-expanded="false"><b>${e.org}</b><span class="d">${e.role}</span><span class="date">${e.date}</span>${PLUS}</button>
        <div class="panel"><ul>${e.items.map(x => `<li>${x}</li>`).join('')}</ul>${e.stack ? `<div class="stk">${e.stack}</div>` : ''}</div></div>`).join('');
    const ed = S.education[lang];
    main.innerHTML = `
      <div class="wrap">
        <section class="hero" aria-label="${h.name}">
          <div><h1>${h.name}</h1><div class="role">${h.role}</div></div>
          <div>
            <p class="lead">${h.lead}</p>
            <div class="btns">
              <a class="btn primary" href="${c.resume}" download="서수영_이력서.pdf">${DL}${t('resume')}</a>
              <a class="btn" href="${c.cover}" download="서수영_자기소개서.pdf">${DL}${t('cover')}</a>
              <a class="btn" href="${c.portfolio}" download="서수영_포트폴리오.pdf">${DL}${t('portfolio')}</a>
            </div>
            <div class="links">
              <a href="mailto:${c.email}">${ICON.mail}Email</a>
              <a href="${c.github}" target="_blank" rel="noopener">${ICON.gh}GitHub</a>
              <a href="${c.blog}" target="_blank" rel="noopener">${ICON.book}${t('blog')}</a>
            </div>
          </div>
        </section>

        <section class="sec" id="projects">
          <h2>${t('featured')}</h2>
          <div class="feat">${feat}</div>
          <h3 class="sub">${t('others')}</h3>
          <div class="rows">${others}</div>
        </section>

        <section class="sec" id="experience">
          <h2>${t('experience')}</h2>
          <div class="rows">${exp}</div>
        </section>

        <section class="sec" id="education">
          <h2>${t('education')}</h2>
          <div class="box"><div><h4>${ed.skala.name}</h4><p>${ed.skala.desc}</p></div>
            <button class="more" type="button" id="skalaMore">${t('more')} ${ARROW}</button></div>
          <div class="acc" id="skalaAcc"><div class="panel" style="padding-left:32px"><ul>${ed.skala.items.map(x => `<li>${x}</li>`).join('')}</ul></div></div>
          <div class="certs">${ed.other.map(o => `<div><span>${o[0].slice(0, 7)}</span><span>${o[1]}</span></div>`).join('')}
            ${ed.certs.map(o => `<div><span>${o[0]}</span><span>${o[1]}</span></div>`).join('')}</div>
        </section>
      </div>`;
    main.querySelectorAll('.acc[data-acc] > button').forEach(b => b.addEventListener('click', () => {
      const a = b.parentElement; a.classList.toggle('open'); b.setAttribute('aria-expanded', a.classList.contains('open'));
    }));
    const sm = document.getElementById('skalaMore');
    sm.addEventListener('click', () => document.getElementById('skalaAcc').classList.toggle('open'));
    document.title = t('title');
  }

  function detailShell(inner) {
    main.innerHTML = `<div class="wrap"><article class="detail">
      <a class="back" href="#projects">${BACK}${t('list')}</a>${inner}</article></div>`;
  }

  function project(id) {
    const pr = S.projects[id]; if (!pr) return home();
    const p = pr[lang];
    const order = [...S.featured, ...S.others];
    const i = order.indexOf(id);
    const prev = order[(i - 1 + order.length) % order.length], next = order[(i + 1) % order.length];
    let html = `<header><div class="crumb">${p.crumb}</div><h1>${p.name}</h1><div class="role">${p.role}</div><p class="sum">${p.sum}</p></header>`;
    let s1 = '';
    if (p.problemTitle) {
      s1 += `<h2>${p.problemTitle}</h2>${p.problem.map(x => `<p>${x}</p>`).join('')}`;
      if (pr.visual === 'latency') {
        s1 += `<div class="figure"><div class="toggle" role="group"><button type="button" class="on" data-l="before">${t('before')}</button><button type="button" data-l="after">${t('after')}</button></div>
          <div class="lat" id="latBox"></div></div><div class="figcap">${t('latCap')}</div>`;
      }
    }
    const gal = p.gallery || (pr.img ? [[pr.img, p.figCap]] : []);
    gal.forEach(([src, cap]) => { s1 += `<div class="figure"><img src="${src}" alt="${cap}" loading="lazy"></div><div class="figcap">${cap}</div>`; });
    if (p.flow) s1 += `<h3>${p.flowTitle}</h3><div class="flow">${p.flow.map((f, k) => `${k ? `<span class="ar">${ARROW}</span>` : ''}<div class="st"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}</div>`;
    if (p.table) s1 += `<h3>${p.tableTitle}</h3><div class="tbl">${p.table.map(r => `<div><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}</div>`;
    if (s1) html += `<section>${s1}</section>`;
    html += `<section class="impl"><h2>${t('built')}</h2>${p.items.map((it, k) => `<div class="item"><h3><span class="n">${String(k + 1).padStart(2, '0')}</span>${it[0]}</h3><p>${it[1]}</p></div>`).join('')}</section>`;
    if (p.results || p.lesson) {
      html += `<section><h2>${t('results')}</h2>`;
      if (p.results) html += `<div class="result">${p.results.map(r => `<div><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}</div>`;
      if (p.lesson) html += `<p class="lesson">${p.lesson}</p>`;
      html += `</section>`;
    }
    html += `<dl class="meta">${p.meta.map(m => `<dt>${m[0]}</dt><dd>${m[1]}</dd>`).join('')}</dl>`;
    html += `<nav class="pnav" aria-label="project"><a href="#project/${prev}">${BACK}${P(prev).name}</a><a href="#project/${next}">${P(next).name}${ARROW}</a></nav>`;
    detailShell(html);
    const lb = document.getElementById('latBox');
    if (lb) {
      const draw = (mode) => {
        const after = mode === 'after';
        lb.innerHTML = `<div class="cap"><span>${t('latCap')}</span><span>${after ? t('after') : t('before')}</span></div>
          <div class="row"><span>${t('before')}</span><div class="track"><div class="fill" style="width:100%"></div></div><span class="v">1.0s</span></div>
          <div class="row"><span>${t('after')}</span><div class="track"><div class="fill ${after ? 'good' : ''}" style="width:${after ? 10 : 0}%"></div></div><span class="v">${after ? '0.1s' : '–'}</span></div>
          <div class="foot">${after ? `<span class="ok"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>${t('latOk')}</span>` : '<span>Sync IPC · memory bottleneck</span>'}</div>`;
      };
      draw('before');
      main.querySelectorAll('.toggle button').forEach(b => b.addEventListener('click', () => {
        main.querySelectorAll('.toggle button').forEach(x => x.classList.toggle('on', x === b)); draw(b.dataset.l);
      }));
    }
    document.title = `${p.name} · ${t('title')}`;
  }

  function about() {
    const a = S.about[lang];
    let html = `<header><div class="crumb">${a.crumb}</div><h1>${a.title}</h1><p class="sum">${a.sum}</p></header>`;
    html += a.paras.map(p => `<section><h2>${p[0]}</h2><p>${p[1]}</p></section>`).join('');
    html += `<section><h2>${a.skillsTitle}</h2><div class="tbl">${a.skills.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div></section>`;
    detailShell(html);
    main.querySelector('.back').setAttribute('href', '#');
    main.querySelector('.back').innerHTML = `${BACK}${t('home')}`;
    document.title = `${a.title} · ${t('title')}`;
  }

  function route() {
    setChrome();
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith('project/')) { project(h.split('/')[1]); window.scrollTo(0, 0); return; }
    if (h === 'about') { about(); window.scrollTo(0, 0); return; }
    home();
    if (h && document.getElementById(h)) document.getElementById(h).scrollIntoView();
    else window.scrollTo(0, 0);
  }

  document.getElementById('langBtn').addEventListener('click', () => {
    lang = lang === 'ko' ? 'en' : 'ko'; localStorage.setItem('lang', lang); route();
  });
  document.querySelector('[data-home]').addEventListener('click', (e) => { e.preventDefault(); history.pushState(null, '', location.pathname + location.search); route(); });
  document.querySelector('[data-totop]').addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  window.addEventListener('hashchange', route);
  route();
})();
