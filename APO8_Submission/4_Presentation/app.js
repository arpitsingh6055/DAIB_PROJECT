/* APO8 · Kashi deck — navigation: one slide per scroll, keys, swipe, speaking points */
(function () {
  const stage = document.getElementById('stage');
  const slides = [...document.querySelectorAll('.slide')];
  const tabs = document.getElementById('tabs');
  const dots = document.getElementById('dots');
  const counter = document.getElementById('counter');
  const progress = document.getElementById('progress');
  const notes = document.getElementById('notes');
  const notesBody = document.getElementById('notesBody');
  const notesTitle = document.getElementById('notesTitle');
  let cur = -1;

  /* model table on the "Choosing the model" slide */
  const tb = document.querySelector('#modelTable tbody');
  if (tb) {
    const rows = window.DATA.models.slice().sort((a, b) => b.all - a.all);
    const P = (ph, m) => window.DATA.metrics.find(r => r.task === 'traffic' && r.phase === ph && r.model === m).MAE_6m;
    rows.push({ m: '50:50 blend (Ridge + last year)', sel: P('selection', 'Blend'), chk: P('check', 'Blend'), all: P('all_pre', 'Blend'), blend: true });
    const f = v => Math.round(v).toLocaleString('en-IN');
    tb.innerHTML = rows.map(r => `<tr class="${r.m.startsWith('Ridge') || r.blend ? 'hl' : ''}"><td>${r.m}</td><td class="r">${f(r.chk)}</td><td class="r">${f(r.all)}</td></tr>`).join('');
  }

  /* fit the 1600×900 stage to the window */
  function fit() {
    const s = Math.min(innerWidth / 1600, innerHeight / 900);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  }
  addEventListener('resize', fit); fit();


  /* ---------- motion: stagger blocks, draw charts, count numbers up ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  slides.forEach(sl => {
    const blocks = sl.querySelectorAll('.eyebrow, h1, h2, .pill, .lede, .card, .float, .stat');
    blocks.forEach((b, i) => { b.classList.add('anim'); b.style.setProperty('--d', Math.min(i * 0.07, 0.9).toFixed(2) + 's'); });
  });
  function indexSvg(sl) {
    sl.querySelectorAll('svg.c').forEach(svg => {
      let a = 0, b = 0, c = 0;
      svg.querySelectorAll('.draw').forEach(e => e.style.setProperty('--i', a++));
      svg.querySelectorAll('.gl,.gr,.gu,.gd').forEach(e => e.style.setProperty('--i', b++));
      svg.querySelectorAll('.mk,.pop').forEach(e => e.style.setProperty('--i', Math.min(c++, 40)));
    });
  }
  function countUp(sl) {
    if (reduce) return;
    sl.querySelectorAll('.v, .count').forEach(e => {
      const orig = e.dataset.orig || (e.dataset.orig = e.textContent);
      const m = orig.match(/^([^0-9]*?)([0-9][0-9,]*(?:\.[0-9]+)?)([^0-9]*)$/);
      if (!m) return;
      const target = parseFloat(m[2].replace(/,/g, '')), dec = (m[2].split('.')[1] || '').length, comma = m[2].includes(',');
      const t0 = performance.now() + 250, dur = 1100;
      const fmt = v => comma ? v.toLocaleString('en-IN', { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec);
      const step = now => {
        const k = Math.min(1, Math.max(0, (now - t0) / dur)), ease = 1 - Math.pow(1 - k, 3);
        e.textContent = m[1] + fmt(target * ease) + m[3];
        if (k < 1 && e.isConnected) requestAnimationFrame(step); else e.textContent = orig;
      };
      requestAnimationFrame(step);
    });
  }
  function play(sl) {
    slides.forEach(x => x !== sl && x.classList.remove('play'));
    sl.classList.remove('play'); void sl.offsetWidth; sl.classList.add('play');
    indexSvg(sl); countUp(sl);
  }


  /* title slide: traffic on the highway band */
  const cg = document.querySelector('.hwy .cars');
  if (cg && !reduce) {
    const NS = 'http://www.w3.org/2000/svg', cols = ['#4f46e5', '#f47230', '#4f46e5', '#a3a8bb', '#4f46e5', '#f47230', '#a3a8bb', '#4f46e5'];
    cols.forEach((c, i) => {
      const r = document.createElementNS(NS, 'rect');
      Object.entries({ x: -9, y: -4, width: 18, height: 8, rx: 3, fill: c }).forEach(([k, v]) => r.setAttribute(k, v));
      const a = document.createElementNS(NS, 'animateMotion');
      Object.entries({ dur: (9 + (i % 3) * 2.5) + 's', repeatCount: 'indefinite', begin: (-i * 1.7) + 's', rotate: 'auto' }).forEach(([k, v]) => a.setAttribute(k, v));
      const mp = document.createElementNS(NS, 'mpath'); mp.setAttribute('href', '#lane'); a.appendChild(mp); r.appendChild(a); cg.appendChild(r);
    });
  }

  /* ---------- map card: our map or live Google Maps ---------- */
  document.querySelectorAll('.map-card').forEach(card => {
    const fr = card.querySelector('iframe');
    card.querySelectorAll('.mtabs button').forEach(b => b.addEventListener('click', () => {
      card.querySelectorAll('.mtabs button').forEach(x => x.classList.toggle('on', x === b));
      if (b.dataset.src) { if (fr.getAttribute('src') !== b.dataset.src) fr.src = b.dataset.src; card.classList.add('live'); }
      else { card.classList.remove('live'); b.blur(); }
    }));
  });

  /* section tabs + dots */
  const sections = [...new Set(slides.map(s => s.dataset.section))];
  sections.forEach(sec => {
    const b = document.createElement('button'); b.textContent = sec;
    b.addEventListener('click', () => go(slides.findIndex(s => s.dataset.section === sec)));
    tabs.appendChild(b);
  });
  slides.forEach((s, i) => {
    const b = document.createElement('button'); b.title = (i + 1) + ' · ' + s.dataset.title;
    b.addEventListener('click', () => go(i)); dots.appendChild(b);
  });

  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === cur) return;
    const down = i > cur;
    slides.forEach((s, k) => {
      s.classList.toggle('active', k === i);
      s.classList.toggle('up', k !== i && (down ? k < i : k < i));
    });
    cur = i;
    const s = slides[i];
    stage.classList.toggle('dark', s.classList.contains('dark'));
    [...tabs.children].forEach(b => b.classList.toggle('on', b.textContent === s.dataset.section));
    [...dots.children].forEach((b, k) => b.classList.toggle('on', k === i));
    counter.textContent = (i + 1) + ' / ' + slides.length;
    progress.style.width = (100 * (i + 1) / slides.length) + '%';
    history.replaceState(null, '', '#' + (i + 1));
    const n = s.querySelector('.notes');
    notesTitle.textContent = 'Speaking points · ' + (i + 1) + ' ' + s.dataset.title;
    notesBody.innerHTML = n ? n.innerHTML : '';
    requestAnimationFrame(() => { window.renderCharts(s); play(s); });
  }

  /* wheel / trackpad: one gesture = one slide */
  let acc = 0, busyUntil = 0, quiet;
  addEventListener('wheel', e => {
    if (notes.contains(e.target)) return;
    e.preventDefault();
    const now = performance.now();
    clearTimeout(quiet); quiet = setTimeout(() => { acc = 0; }, 180);
    if (now < busyUntil) { busyUntil = Math.max(busyUntil, now + 120); return; }
    acc += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(acc) > 40) { go(cur + (acc > 0 ? 1 : -1)); acc = 0; busyUntil = now + 650; }
  }, { passive: false });

  /* keys */
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); go(cur - 1); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(slides.length - 1);
    else if (k === 'n' || k === 'N') notes.classList.toggle('on');
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); }
  });

  /* touch swipe */
  let ty = null, tx = null;
  addEventListener('touchstart', e => { ty = e.touches[0].clientY; tx = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', e => {
    if (ty == null) return;
    const dy = ty - e.changedTouches[0].clientY, dx = tx - e.changedTouches[0].clientX;
    const d = Math.abs(dy) > Math.abs(dx) ? dy : dx;
    if (Math.abs(d) > 40) go(cur + (d > 0 ? 1 : -1));
    ty = null;
  });

  /* hide the key hint after a while */
  setTimeout(() => { const h = document.getElementById('hint'); if (h) h.style.opacity = .35; }, 6000);

  window.deckGo = n => go(n - 1);
  addEventListener('hashchange', () => { const n = parseInt(location.hash.slice(1), 10); if (!isNaN(n)) go(n - 1); });

  /* start at #n if given */
  const start = parseInt(location.hash.slice(1), 10);
  go(isNaN(start) ? 0 : start - 1);

  /* print: draw every chart first */
  addEventListener('beforeprint', () => slides.forEach(s => window.renderCharts(s)));
})();
