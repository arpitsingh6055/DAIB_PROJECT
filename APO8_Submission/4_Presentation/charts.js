/* APO8 · Kashi deck — charts. Plain SVG, no external libraries.
   Every number drawn here comes from window.DATA (data.js), which is generated from the project dataset. */
(function () {
  const D = window.DATA;
  const NS = 'http://www.w3.org/2000/svg';
  const C = { indigo: '#4f46e5', indigoL: '#c7c9fb', orange: '#f47230', teal: '#00a884', grey: '#a3a8bb', greyL: '#e3e5ee', red: '#d03b3b', ink: '#2b3050' };
  const PL = { kashi: 'Kashi', dasna: 'Dasna', bhojpur: 'Bhojpur', ganeshpur: 'Ganeshpur', rajadhok: 'Rajadhok', sikandra: 'Sikandra', bhandaraj: 'Bhandaraj', bagrana: 'Bagrana', arjunalli: 'Arjunalli', ghoti: 'Ghoti', shahjahanpur: 'Shahjahanpur', manoharpura: 'Manoharpura' };
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const mlabel = m => MON[+m.slice(5) - 1] + ' ' + m.slice(0, 4);
  const inr = n => Math.round(n).toLocaleString('en-IN');
  const lakh = n => (n / 1e5).toFixed(2) + ' lakh';
  const pct = (v, d = 1) => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d) + '%';

  /* ---------- tiny helpers ---------- */
  function el(tag, attrs, parent) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs || {}) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function txt(parent, x, y, s, attrs) { const t = el('text', Object.assign({ x, y }, attrs || {}), parent); t.textContent = s; return t; }
  function scale(d0, d1, r0, r1) { const f = v => r0 + (v - d0) / (d1 - d0) * (r1 - r0); f.inv = p => d0 + (p - r0) / (r1 - r0) * (d1 - d0); return f; }
  function ticks(lo, hi, n) {
    const span = hi - lo, step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0)));
    const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= step0);
    const out = []; for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(+v.toFixed(10));
    return out;
  }
  function svgFor(host) {
    host.innerHTML = '';
    const w = host.clientWidth, h = host.clientHeight;
    const s = el('svg', { class: 'c', viewBox: `0 0 ${w} ${h}`, role: 'img' }, host);
    return { s, w, h };
  }
  // rounded-top bar path (4px data-end radius, anchored at baseline)
  function barV(x, y0, y1, w, r = 4) {
    const top = Math.min(y0, y1), bot = Math.max(y0, y1), hgt = bot - top; r = Math.min(r, hgt, w / 2);
    if (y1 <= y0) return `M${x},${bot}V${top + r}Q${x},${top} ${x + r},${top}H${x + w - r}Q${x + w},${top} ${x + w},${top + r}V${bot}Z`;
    return `M${x},${top}V${bot - r}Q${x},${bot} ${x + r},${bot}H${x + w - r}Q${x + w},${bot} ${x + w},${bot - r}V${top}Z`;
  }
  function barH(x0, x1, y, h, r = 4) {
    const l = Math.min(x0, x1), rt = Math.max(x0, x1), wd = rt - l; r = Math.min(r, wd, h / 2);
    if (x1 >= x0) return `M${l},${y}H${rt - r}Q${rt},${y} ${rt},${y + r}V${y + h - r}Q${rt},${y + h} ${rt - r},${y + h}H${l}Z`;
    return `M${rt},${y}H${l + r}Q${l},${y} ${l},${y + r}V${y + h - r}Q${l},${y + h} ${l + r},${y + h}H${rt}Z`;
  }

  /* ---------- tooltip ---------- */
  const tip = document.getElementById('tip');
  function showTip(e, html) { tip.innerHTML = html; tip.classList.add('on'); moveTip(e); }
  function moveTip(e) {
    const r = tip.getBoundingClientRect();
    let x = e.clientX + 14, y = e.clientY + 14;
    if (x + r.width > innerWidth - 8) x = e.clientX - r.width - 14;
    if (y + r.height > innerHeight - 8) y = e.clientY - r.height - 14;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  }
  function hideTip() { tip.classList.remove('on'); }
  function hover(node, fn) {
    node.addEventListener('mouseenter', e => showTip(e, fn()));
    node.addEventListener('mousemove', moveTip);
    node.addEventListener('mouseleave', hideTip);
  }

  function yAxis(s, y, tks, x0, x1, fmt) {
    const g = el('g', { class: 'grid' }, s);
    tks.forEach(v => { el('line', { x1: x0, x2: x1, y1: y(v), y2: y(v), class: v === 0 ? 'zero' : '' }, g); txt(g, x0 - 8, y(v) + 4, fmt(v), { 'text-anchor': 'end' }); });
  }

  /* ---------- line chart with crosshair ---------- */
  function lineChart(host, o) {
    const { s, w, h } = svgFor(host);
    const m = Object.assign({ l: 64, r: 24, t: 18, b: 34 }, o.margin || {});
    const n = o.x.length;
    const x = scale(0, n - 1, m.l, w - m.r);
    const all = o.series.flatMap(sr => sr.v.filter(v => v != null));
    const lo = o.yMin != null ? o.yMin : Math.min(...all), hi = o.yMax != null ? o.yMax : Math.max(...all);
    const tk = ticks(lo, hi, o.nt || 5);
    const y = scale(tk[0], tk[tk.length - 1], h - m.b, m.t);
    yAxis(s, y, tk, m.l, w - m.r, o.yfmt || (v => v));
    // x labels
    o.x.forEach((d, i) => { if (o.xtick(d, i)) txt(s, x(i), h - m.b + 20, o.xlab(d, i), { 'text-anchor': 'middle' }); });
    // shaded bands
    (o.bands || []).forEach(b => {
      const i0 = o.x.indexOf(b.from), i1 = o.x.indexOf(b.to);
      el('rect', { x: x(i0) - 4, y: m.t, width: x(i1) - x(i0) + 8, height: h - m.b - m.t, fill: b.fill || '#f1f0ff', rx: 6 }, s);
      if (b.label) txt(s, (x(i0) + x(i1)) / 2, m.t + 14, b.label, { 'text-anchor': 'middle', class: 'lbl-s' });
    });
    // events
    (o.events || []).forEach(ev => {
      const i = o.x.indexOf(ev.at); if (i < 0) return;
      const xx = x(i) + (ev.frac || 0) * (x(1) - x(0));
      const g = el('g', { class: 'ev' }, s);
      el('line', { x1: xx, x2: xx, y1: m.t, y2: h - m.b }, g);
      txt(g, xx + (ev.left ? -6 : 6), m.t + (ev.dy || 12), ev.label, { 'text-anchor': ev.left ? 'end' : 'start' });
    });
    // series
    o.series.forEach(sr => {
      let d = '', pen = false;
      sr.v.forEach((v, i) => { if (v == null) { pen = false; return; } d += (pen ? 'L' : 'M') + x(i).toFixed(1) + ',' + y(v).toFixed(1); pen = true; });
      el('path', Object.assign({ d, fill: 'none', stroke: sr.color, 'stroke-width': sr.w || 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, sr.dash ? { 'stroke-dasharray': sr.dash, class: 'fade' } : { class: 'draw', pathLength: 1 }), s);
      if (sr.dots) sr.v.forEach((v, i) => v != null && el('circle', { cx: x(i), cy: y(v), r: 4, fill: sr.color, class: 'mk' }, s));
      if (sr.end) { const i = sr.v.length - 1; txt(s, x(i) + 8, y(sr.v[i]) + 4, sr.end, { class: 'lbl', 'text-anchor': 'start' }); }
    });
    (o.notes || []).forEach(nt => {
      const i = o.x.indexOf(nt.at); const v = nt.v;
      el('circle', { cx: x(i), cy: y(v), r: 5, fill: nt.color || C.ink, class: 'mk' }, s);
      txt(s, x(i) + (nt.dx || 0), y(v) + (nt.dy || -12), nt.text, { class: 'lbl', 'text-anchor': nt.anchor || 'middle' });
    });
    // crosshair
    const cross = el('line', { y1: m.t, y2: h - m.b, stroke: '#0f1222', 'stroke-opacity': .25, visibility: 'hidden' }, s);
    const dots = o.series.map(sr => el('circle', { r: 5, fill: sr.color, class: 'mk', visibility: 'hidden' }, s));
    const hit = el('rect', { x: m.l, y: m.t, width: w - m.l - m.r, height: h - m.t - m.b, class: 'hit' }, s);
    hit.addEventListener('mousemove', e => {
      const r = s.getBoundingClientRect(); const px = (e.clientX - r.left) * (w / r.width);
      const i = Math.max(0, Math.min(n - 1, Math.round(x.inv(px))));
      cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.setAttribute('visibility', 'visible');
      o.series.forEach((sr, k) => { const v = sr.v[i]; if (v == null) { dots[k].setAttribute('visibility', 'hidden'); return; } dots[k].setAttribute('cx', x(i)); dots[k].setAttribute('cy', y(v)); dots[k].setAttribute('visibility', 'visible'); });
      showTip(e, o.tip(i));
    });
    hit.addEventListener('mouseleave', () => { cross.setAttribute('visibility', 'hidden'); dots.forEach(d => d.setAttribute('visibility', 'hidden')); hideTip(); });
  }

  /* ---------- charts ---------- */
  const charts = {};

  // 1. Coverage heatmap

  /* ---------- corridor map: towns at their real latitude/longitude; road lines simplified ---------- */
  charts.corridorMap = host => {
    const { s, w, h } = svgFor(host);
    const T = { // [lat, lon] of town centres
      Delhi: [28.613, 77.209], Noida: [28.535, 77.391], Ghaziabad: [28.669, 77.438], Meerut: [28.984, 77.706], Hapur: [28.730, 77.776],
      Muzaffarnagar: [29.473, 77.704], Roorkee: [29.854, 77.888], Haridwar: [29.945, 78.164], Dehradun: [30.316, 78.032],
      Saharanpur: [29.964, 77.546], Shamli: [29.449, 77.309], Baraut: [29.101, 77.263], Baghpat: [28.944, 77.218], Panipat: [29.391, 76.968] };
    const DME = [[28.588, 77.256], [28.640, 77.340], [28.662, 77.440], [28.677, 77.523], [28.780, 77.590], [28.930, 77.655], T.Meerut];
    const OLD = DME.concat([T.Muzaffarnagar, T.Roorkee, [30.05, 77.92], T.Dehradun]);
    const NEW = [[28.613, 77.277], [28.752, 77.288], T.Baghpat, T.Baraut, T.Shamli, T.Saharanpur, [30.10, 77.74], [30.20, 77.90], T.Dehradun];
    const K = Math.cos(29.4 * Math.PI / 180);
    const proj = (bb, r) => { // bb: [lat0, lat1, lon0, lon1]; r: [x, y, w, h]
      const sc = Math.min(r[2] / ((bb[3] - bb[2]) * K), r[3] / (bb[1] - bb[0]));
      const ox = r[0] + (r[2] - (bb[3] - bb[2]) * K * sc) / 2, oy = r[1] + (r[3] - (bb[1] - bb[0]) * sc) / 2;
      const f = ([la, lo]) => [ox + (lo - bb[2]) * K * sc, oy + (bb[1] - la) * sc]; f.sc = sc; return f;
    };
    const defs = el('defs', {}, s);
    const pat = el('pattern', { id: 'mdots', width: 18, height: 18, patternUnits: 'userSpaceOnUse' }, defs);
    el('circle', { cx: 2, cy: 2, r: 1, fill: '#d9dbea' }, pat);
    el('rect', { x: 0, y: 0, width: w, height: h, fill: 'url(#mdots)' }, s);
    const path = (P, pts) => pts.map((q, i) => { const [x, y] = P(q); return (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1); }).join('');
    let uid = 0;
    const road = (g, P, pts, col, wd, cars, dur) => {
      const d = path(P, pts), id = 'rd' + (uid++);
      el('path', { d, fill: 'none', stroke: '#fff', 'stroke-width': wd + 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
      el('path', { id, d, fill: 'none', stroke: col, 'stroke-width': wd, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', class: 'draw', pathLength: 1 }, g);
      for (let i = 0; i < cars; i++) {
        const c = el('circle', { r: 3.4, fill: '#fff', stroke: col, 'stroke-width': 2, class: 'car' }, g);
        const an = el('animateMotion', { dur: dur + 's', repeatCount: 'indefinite', begin: (-i * dur / cars).toFixed(2) + 's' }, c);
        el('mpath', { href: '#' + id }, an);
      }
    };
    const town = (g, P, n, o = {}) => {
      const [x, y] = P(T[n]), big = n === 'Delhi' || n === 'Dehradun';
      el('circle', { cx: x, cy: y, r: big ? 7 : 3.5, fill: big ? C.ink : '#8a8fa8', stroke: '#fff', 'stroke-width': 2, class: 'pop' }, g);
      const L = o.left; txt(g, x + (L ? -10 : 10), y + (o.dy || 4), n, { 'text-anchor': L ? 'end' : 'start', class: big ? 'map-b' : 'map-t' });
    };
    const plaza = (g, P, ll, name, col, o = {}) => {
      const [x, y] = P(ll);
      if (o.pulse) { const r = el('circle', { cx: x, cy: y, r: 9, fill: 'none', stroke: col, 'stroke-width': 2 }, g);
        el('animate', { attributeName: 'r', values: '9;26', dur: '2s', repeatCount: 'indefinite' }, r);
        el('animate', { attributeName: 'opacity', values: '.9;0', dur: '2s', repeatCount: 'indefinite' }, r); }
      const gg = el('g', { class: 'pop' }, g);
      el('rect', { x: x - 7, y: y - 7, width: 14, height: 14, rx: 4, fill: col, stroke: '#fff', 'stroke-width': 2 }, gg);
      if (name) txt(gg, x + (o.left ? -13 : 13), y + (o.dy || 5), name, { 'text-anchor': o.left ? 'end' : 'start', class: o.big ? 'map-p' : 'map-q' });
      return [x, y];
    };

    /* left: whole corridor, Delhi to Dehradun */
    const split = Math.round(w * 0.47);
    const A = proj([28.45, 30.40, 76.88, 78.30], [14, 34, split - 20, h - 56]);
    const ga = el('g', {}, s);
    const f1 = A([30.12, 77.66]), f2 = A([30.27, 77.98]);
    el('rect', { x: f1[0], y: f2[1], width: f2[0] - f1[0], height: f1[1] - f2[1], rx: 24, fill: '#dff3ea', class: 'fade' }, ga);
    txt(ga, f1[0] - 4, f1[1] + 2, 'Rajaji forest', { class: 'map-s', fill: '#1f7a5c', 'text-anchor': 'end' });
    road(ga, A, OLD, C.indigo, 5, 6, 16); road(ga, A, NEW, C.orange, 5, 6, 14);
    ['Delhi', 'Baghpat', 'Baraut', 'Shamli', 'Saharanpur', 'Panipat'].forEach(n => town(ga, A, n, { left: true }));
    ['Meerut', 'Muzaffarnagar', 'Roorkee', 'Haridwar', 'Dehradun'].forEach(n => town(ga, A, n));
    plaza(ga, A, [30.10, 77.74], 'Ganeshpur', C.orange, { left: true, dy: 18 });
    plaza(ga, A, [28.930, 77.655], '', C.indigo, { pulse: true });
    // zoom box
    const IB = [28.52, 29.06, 77.15, 77.84];
    const z0 = A([IB[1], IB[2]]), z1 = A([IB[0], IB[3]]);
    el('rect', { x: z0[0], y: z0[1], width: z1[0] - z0[0], height: z1[1] - z0[1], fill: 'none', stroke: C.ink, 'stroke-opacity': .45, 'stroke-dasharray': '4 3', rx: 6 }, ga);
    const km = A.sc / 111;
    el('path', { d: `M24,${h - 26}h${50 * km}`, stroke: C.ink, 'stroke-width': 2 }, ga);
    txt(ga, 24 + 25 * km, h - 32, '50 km', { 'text-anchor': 'middle', class: 'map-s' });
    txt(ga, 24, 26, 'Delhi to Dehradun', { class: 'map-q' });

    /* right: zoom on the Delhi–Meerut Expressway */
    const R = [split + 8, 12, w - split - 20, h - 24];
    el('rect', { x: R[0], y: R[1], width: R[2], height: R[3], rx: 14, fill: '#fff', stroke: '#e3e5ee', filter: 'drop-shadow(0 8px 18px rgba(20,20,60,.08))' }, s);
    el('path', { d: `M${z1[0]},${z0[1]}L${R[0]},${R[1] + 14}M${z1[0]},${z1[1]}L${R[0]},${R[1] + R[3] - 14}`, stroke: C.ink, 'stroke-opacity': .25, 'stroke-dasharray': '4 3', fill: 'none' }, s);
    const B = proj(IB, [R[0] + 14, R[1] + 40, R[2] - 28, R[3] - 60]);
    const gb = el('g', {}, s);
    txt(gb, R[0] + 16, R[1] + 26, 'Zoom: Delhi–Meerut Expressway', { class: 'map-q' });
    road(gb, B, DME, C.indigo, 6, 7, 10);
    road(gb, B, NEW.slice(0, 3), C.orange, 6, 3, 8);
    town(gb, B, 'Delhi', { left: true }); town(gb, B, 'Baghpat', { left: true });
    town(gb, B, 'Noida', { dy: 16 }); town(gb, B, 'Ghaziabad', { dy: -10, left: true }); town(gb, B, 'Hapur'); town(gb, B, 'Meerut');
    plaza(gb, B, [28.677, 77.523], 'Dasna', C.indigo, { dy: 18 });
    plaza(gb, B, [28.780, 77.590], 'Bhojpur', C.indigo);
    const [cx, cy] = plaza(gb, B, [28.930, 77.655], 'Kashi plaza', C.indigo, { pulse: true, big: true, left: true });
    const kmB = B.sc / 111;
    el('path', { d: `M${R[0] + R[2] - 24 - 10 * kmB},${R[1] + R[3] - 18}h${10 * kmB}`, stroke: C.ink, 'stroke-width': 2 }, gb);
    txt(gb, R[0] + R[2] - 24 - 5 * kmB, R[1] + R[3] - 24, '10 km', { 'text-anchor': 'middle', class: 'map-s' });
    // Kashi callout
    const bx = R[0] + R[2] - 214, by = R[1] + 44;
    const g = el('g', { class: 'pop late' }, s);
    el('path', { d: `M${cx + 9},${cy - 6}L${bx},${by + 56}`, stroke: C.ink, 'stroke-width': 1, fill: 'none', 'stroke-dasharray': '3 3' }, g);
    el('rect', { x: bx, y: by, width: 198, height: 64, rx: 10, fill: '#fff', stroke: '#e3e5ee', filter: 'drop-shadow(0 6px 14px rgba(20,20,60,.14))' }, g);
    txt(g, bx + 12, by + 18, 'Kashi, May–Oct 2026 vs 2025', { class: 'map-s' });
    txt(g, bx + 12, by + 39, '−11.7% crossings', { class: 'map-k', fill: C.red });
    txt(g, bx + 12, by + 55, '−35.3% toll money', { class: 'map-k2', fill: '#b04a17' });
    hover(g, () => '<b>Kashi plaza</b><br>Crossings: 43.82 → 38.69 lakh<br>Toll money: ₹44.85 cr → ₹29.00 cr<br>May–Oct 2025 vs May–Oct 2026');
  };

  charts.coverage = host => {
    const { s, w, h } = svgFor(host);
    const cv = D.coverage, rows = cv.rows, months = cv.months;
    const m = { l: 108, r: 8, t: 8, b: 26 };
    const cw = (w - m.l - m.r) / months.length, ch = (h - m.t - m.b) / rows.length;
    const col = { '1': '#c9ccf8', m: C.orange, a: C.red, '0': 'transparent' };
    rows.forEach((r, j) => {
      txt(s, m.l - 10, m.t + j * ch + ch / 2 + 4, PL[r.p], { 'text-anchor': 'end', class: r.p === 'kashi' ? 'lbl' : '' });
      [...r.row].forEach((c, i) => {
        if (c === '0') { el('circle', { cx: m.l + i * cw + cw / 2, cy: m.t + j * ch + ch / 2, r: 1.2, fill: '#d4d6e2' }, s); return; }
        const rect = el('rect', { x: m.l + i * cw + 1, y: m.t + j * ch + 1.5, width: cw - 2, height: ch - 3, rx: 2.5, fill: r.p === 'kashi' && c === '1' ? C.indigo : col[c] }, s);
        hover(rect, () => `<b>${PL[r.p]} · ${mlabel(months[i])}</b><br>${c === '1' ? 'Data present' : c === 'm' ? 'Month missing inside the series (kept as missing, not zero)' : 'Extreme value: needs a source check'}`);
      });
    });
    months.forEach((mo, i) => { if (mo.endsWith('-01')) txt(s, m.l + i * cw + cw / 2, h - 8, mo.slice(0, 4), { 'text-anchor': 'start' }); });
  };

  // 2. Kashi daily crossings
  charts.kashiDaily = host => {
    const k = D.kashi;
    const med = k.map(r => r.daily).slice().sort((a, b) => a - b);
    lineChart(host, {
      x: k.map(r => r.m), yMin: 14000, yMax: 30000, nt: 4,
      yfmt: v => (v / 1000) + 'k',
      xtick: (d) => d.endsWith('-01') || d === k[0].m, xlab: d => d.endsWith('-01') ? d.slice(0, 4) : 'Apr 2022',
      events: [{ at: '2025-08', label: 'Annual Pass starts (15 Aug 2025)', frac: .45, left: true, dy: 14 }, { at: '2026-04', label: 'New expressway opens (14 Apr 2026)', frac: .43, dy: 34, left: true }],
      bands: [{ from: '2026-05', to: '2026-10', fill: '#fdecec' }],
      series: [{ v: k.map(r => r.daily), color: C.indigo, w: 2.5 }],
      tip: i => `<b>${mlabel(k[i].m)}</b><br>${inr(k[i].daily)} crossings a day<br><span class="tk">${inr(k[i].t)} in the month</span>`
    });
  };

  // 3. Nine openings: crossings vs money
  charts.events = host => {
    const { s, w, h } = svgFor(host);
    const ev = D.events; const m = { l: 250, r: 70, t: 12, b: 28 };
    const lo = -50, hi = 35, x = scale(lo, hi, m.l, w - m.r);
    const rowH = (h - m.t - m.b) / ev.length, bh = Math.min(12, rowH / 3.2);
    [-40, -20, 0, 20].forEach(v => { el('line', { x1: x(v), x2: x(v), y1: m.t, y2: h - m.b, stroke: v === 0 ? '#b9bccd' : '#eceef5' }, s); txt(s, x(v), h - 8, (v > 0 ? '+' : '') + v + '%', { 'text-anchor': 'middle' }); });
    let last = '';
    ev.forEach((e, j) => {
      const y0 = m.t + j * rowH + rowH / 2;
      if (e.ev !== last) { txt(s, 6, y0 - 4, e.ev, { class: 'lbl-s' }); txt(s, 6, y0 + 12, e.date, { class: 'lbl-s', 'fill-opacity': .7 }); last = e.ev; if (j) el('line', { x1: 0, x2: w - m.r, y1: m.t + j * rowH, y2: m.t + j * rowH, stroke: '#eceef5' }, s); }
      txt(s, m.l - 14, y0 + 4, PL[e.p], { 'text-anchor': 'end', class: e.p === 'kashi' ? 'lbl' : '' });
      [[e.t, C.indigo, 'Crossings', -bh - 1], [e.r, C.orange, 'Toll money', 1]].forEach(([v, c, nm, off]) => {
        const p = el('path', { d: barH(x(0), x(v), y0 + off, bh), fill: c, class: v >= 0 ? 'gl' : 'gr' }, s);
        txt(s, x(v) + (v >= 0 ? 6 : -6), y0 + off + bh - 2, pct(v), { 'text-anchor': v >= 0 ? 'start' : 'end', class: 'lbl-s', 'font-size': 11.5 });
        hover(p, () => `<b>${PL[e.p]}</b> · ${e.ev}<br>${nm}: ${pct(v)} vs same six months a year earlier`);
      });
    });
  };

  // 4. Waterfall ₹44.85 → ₹29.00 cr
  charts.waterfall = host => {
    const { s, w, h } = svgFor(host);
    const d = D.decomp; const m = { l: 44, r: 8, t: 24, b: 50 };
    const steps = [
      { n: '2025', v: d.start, type: 'total' },
      { n: 'Fewer crossings', v: d.vol },
      { n: 'Vehicle mix', v: d.mix },
      { n: 'Cars pay less', v: d.carrate, sub: `₹${d.carp[0]} → ₹${d.carp[1]}` },
      { n: 'Other rates', v: d.otherrate },
      { n: '2026', v: d.end, type: 'total' }];
    const y = scale(0, 50, h - m.b, m.t); const tk = [0, 10, 20, 30, 40, 50];
    yAxis(s, y, tk, m.l, w - m.r, v => '₹' + v);
    const bw = (w - m.l - m.r) / steps.length; let run = 0;
    steps.forEach((st, i) => {
      const x0 = m.l + i * bw + bw * .18, ww = bw * .64; let a, b, col;
      if (st.type === 'total') { a = 0; b = st.v; run = st.v; col = i ? C.indigo : '#8b86f0'; }
      else { a = run; b = run + st.v; run = b; col = st.v < 0 ? (Math.abs(st.v) > 5 ? C.red : C.orange) : C.teal; }
      const p = el('path', { d: st.type === 'total' ? barV(x0, y(0), y(b), ww) : `M${x0},${y(Math.max(a, b))}h${ww}V${y(Math.min(a, b))}h${-ww}Z`, fill: col, rx: 3, class: 'gu' }, s);
      if (i < steps.length - 1) el('line', { x1: x0 + ww, x2: x0 + bw, y1: y(run), y2: y(run), stroke: '#9aa0b4', 'stroke-dasharray': '2 3' }, s);
      const val = st.type === 'total' ? '₹' + st.v.toFixed(2) + ' cr' : (st.v < 0 ? '−₹' : '+₹') + Math.abs(st.v).toFixed(2) + ' cr';
      txt(s, x0 + ww / 2, y(Math.max(a, b)) - 8, val, { 'text-anchor': 'middle', class: 'lbl' });
      txt(s, x0 + ww / 2, h - m.b + 18, st.n, { 'text-anchor': 'middle', class: 'lbl', 'font-size': 11.5 });
      if (st.sub) txt(s, x0 + ww / 2, h - m.b + 34, st.sub, { 'text-anchor': 'middle', class: 'lbl-s', 'font-size': 11.5 });
      hover(p, () => `<b>${st.n}</b><br>${val}`);
    });
  };

  // 5. Kashi ₹ per crossing: cars vs heavy trucks (indexed)
  charts.carYield = host => {
    const k = D.kashi.filter(r => r.m >= '2024-01');
    const base = arr => { const b = D.kashi.filter(r => r.m >= '2024-09' && r.m <= '2025-07'); return b.reduce((a, r) => a + r[arr], 0) / b.length; };
    const bc = base('car'), ba = base('ax');
    lineChart(host, {
      x: k.map(r => r.m), yMin: 40, yMax: 120, nt: 4, margin: { l: 48, r: 92 },
      yfmt: v => v,
      xtick: d => d.endsWith('-01') || d.endsWith('-07'), xlab: d => MON[+d.slice(5) - 1] + ' ’' + d.slice(2, 4),
      events: [{ at: '2025-08', label: 'Annual Pass (15 Aug 2025)', frac: .45, left: true, dy: 14 }, { at: '2026-04', label: 'New road opens', frac: .43, dy: 14 }],
      series: [
        { v: k.map(r => +(100 * r.ax / ba).toFixed(1)), color: C.grey, w: 2.5, end: '4–6 axle trucks' },
        { v: k.map(r => +(100 * r.car / bc).toFixed(1)), color: C.indigo, w: 3, end: 'Cars & jeeps' }],
      tip: i => `<b>${mlabel(k[i].m)}</b><br>Cars: ₹${k[i].car.toFixed(2)} per crossing <span class="tk">(index ${(100 * k[i].car / bc).toFixed(0)})</span><br>4–6 axle: ₹${k[i].ax.toFixed(2)} <span class="tk">(index ${(100 * k[i].ax / ba).toFixed(0)})</span>`
    });
  };

  // 6. Car vs heavy ₹/crossing change across plazas
  charts.network = host => {
    const { s, w, h } = svgFor(host);
    const rows = D.caryield.slice().sort((a, b) => a.car - b.car);
    const m = { l: 108, r: 50, t: 6, b: 26 }; const x = scale(-72, 25, m.l, w - m.r);
    const rowH = (h - m.t - m.b) / rows.length, bh = Math.min(10, rowH / 3.2);
    [-60, -40, -20, 0, 20].forEach(v => { el('line', { x1: x(v), x2: x(v), y1: m.t, y2: h - m.b, stroke: v ? '#eceef5' : '#b9bccd' }, s); txt(s, x(v), h - 8, (v > 0 ? '+' : '') + v + '%', { 'text-anchor': 'middle' }); });
    rows.forEach((r, j) => {
      const y0 = m.t + j * rowH + rowH / 2;
      txt(s, m.l - 12, y0 + 4, PL[r.p], { 'text-anchor': 'end', class: r.p === 'kashi' ? 'lbl' : '' });
      [[r.car, C.indigo, 'Cars & jeeps', -bh - 1], [r.ax, C.grey, '4–6 axle trucks', 1]].forEach(([v, c, nm, off]) => {
        const p = el('path', { d: barH(x(0), x(v), y0 + off, bh), fill: c, class: v >= 0 ? 'gl' : 'gr' }, s);
        if (nm[0] === 'C') txt(s, x(v) + (v >= 0 ? 6 : -6), y0 + off + bh - 1, pct(v), { 'text-anchor': v >= 0 ? 'start' : 'end', class: 'lbl-s', 'font-size': 11 });
        hover(p, () => `<b>${PL[r.p]}</b><br>${nm}: ${pct(v)} money per crossing<br><span class="tk">Sep 2025–Jul 2026 vs Sep 2024–Jul 2025</span>`);
      });
    });
  };

  // 7. Pass share vs car ₹/crossing
  charts.passFit = host => {
    const { s, w, h } = svgFor(host);
    const m = { l: 52, r: 18, t: 14, b: 40 };
    const x = scale(0, 40, m.l, w - m.r), y = scale(40, 160, h - m.b, m.t);
    yAxis(s, y, [40, 70, 100, 130, 160], m.l, w - m.r, v => '₹' + v);
    [0, 10, 20, 30, 40].forEach(v => txt(s, x(v), h - m.b + 18, v + '%', { 'text-anchor': 'middle' }));
    txt(s, (m.l + w - m.r) / 2, h - 4, 'Annual Pass crossings as % of car crossings', { 'text-anchor': 'middle', class: 'lbl-s' });
    D.passfit.forEach((f, k) => {
      const c = k ? C.teal : C.indigo;
      const xs = f.pts.map(p => p[0]); const a = Math.min(...xs), b = Math.max(...xs);
      el('line', { x1: x(a), x2: x(b), y1: y(f.icpt + f.slope * a / 100), y2: y(f.icpt + f.slope * b / 100), stroke: c, 'stroke-width': 2, 'stroke-dasharray': '5 4', 'stroke-opacity': .8 }, s);
      f.pts.forEach(p => { const dot = el('circle', { cx: x(p[0]), cy: y(p[1]), r: 6, fill: c, class: 'mk' }, s); hover(dot, () => `<b>${PL[f.p]} · ${mlabel(p[2])}</b><br>Pass share ${p[0].toFixed(1)}% of car crossings<br>₹${p[1].toFixed(2)} per car crossing`); });
      txt(s, x(a) + 14, y(f.icpt + f.slope * a / 100) - 14, `${PL[f.p]} · r = −${Math.abs(f.r).toFixed(3)}`, { class: 'lbl', 'text-anchor': 'start' });
    });
  };

  // 8. Pre vs post YoY slope
  charts.prepost = host => {
    const { s, w, h } = svgFor(host);
    const m = { l: 56, r: 140, t: 58, b: 12 };
    const xa = m.l + 30, xb = w - m.r; const y = scale(-30, 15, h - m.b, m.t);
    yAxis(s, y, [-30, -20, -10, 0, 10], m.l, w - m.r + 10, v => (v > 0 ? '+' : '') + v + '%');
    txt(s, xa, m.t - 34, 'Before the opening', { 'text-anchor': 'middle', class: 'lbl' });
    txt(s, xa, m.t - 20, 'Oct 2025–Mar 2026', { 'text-anchor': 'middle', class: 'lbl-s', 'font-size': 11 });
    txt(s, xb, m.t - 34, 'After the opening', { 'text-anchor': 'middle', class: 'lbl' });
    txt(s, xb, m.t - 20, 'May–Oct 2026', { 'text-anchor': 'middle', class: 'lbl-s', 'font-size': 11 });
    const dme = { kashi: 1, dasna: 1, bhojpur: 1 };
    const pos = { kashi: 0, dasna: 0, bhojpur: 0, sikandra: 0, rajadhok: 0 };
    D.prepost.forEach(r => {
      const c = r.p === 'kashi' ? C.indigo : r.p === 'dasna' ? '#8b86f0' : r.p === 'bhojpur' ? '#b8b4f7' : C.grey;
      const ln = el('line', { x1: xa, x2: xb, y1: y(r.pre), y2: y(r.post), stroke: c, 'stroke-width': r.p === 'kashi' ? 3.5 : 2.2 }, s);
      [[xa, r.pre], [xb, r.post]].forEach(([xx, v]) => el('circle', { cx: xx, cy: y(v), r: 6, fill: c, class: 'mk' }, s));
      const dy = { kashi: 13, dasna: 6, bhojpur: -3, sikandra: 12, rajadhok: -3 }[r.p];
      txt(s, xb + 12, y(r.post) + dy, `${PL[r.p]} ${pct(r.post)}`, { class: 'lbl', 'text-anchor': 'start', 'font-weight': r.p === 'kashi' ? 700 : 500 });
      hover(ln, () => `<b>${PL[r.p]}</b><br>Before: ${pct(r.pre)} vs a year earlier<br>After: ${pct(r.post)} vs a year earlier<br>Swing: ${(r.post - r.pre > 0 ? '+' : '−') + Math.abs(r.post - r.pre).toFixed(1)} points`);
    });
  };

  // 9. Before / after bars
  function pairBars(host, items, fmt, max) {
    const { s, w, h } = svgFor(host);
    const m = { l: 150, r: 110, t: 6, b: 6 };
    const x = scale(0, max, m.l, w - m.r);
    const rowH = (h - m.t - m.b) / items.length, bh = Math.min(30, rowH * .62);
    items.forEach((it, j) => {
      const y0 = m.t + j * rowH + (rowH - bh) / 2;
      txt(s, m.l - 12, y0 + bh / 2 + 5, it.n, { 'text-anchor': 'end', class: 'lbl' });
      const p = el('path', { d: barH(x(0), x(it.v), y0, bh), fill: it.c, class: it.v >= 0 ? 'gl' : 'gr' }, s);
      txt(s, x(it.v) + 8, y0 + bh / 2 + 5, fmt(it.v), { class: 'lbl' });
      hover(p, () => `<b>${it.n}</b><br>Average six-month miss: ${fmt(it.v)}`);
    });
  }
  const P = (task, phase, model) => D.metrics.find(r => r.task === task && r.phase === phase && r.model === model);
  charts.baTraffic = host => pairBars(host, [
    { n: 'Ridge · 24 tests', v: P('traffic', 'all_pre', 'Ridge').MAE_6m, c: C.grey },
    { n: 'Blend · 24 tests', v: P('traffic', 'all_pre', 'Blend').MAE_6m, c: C.indigo },
    { n: 'Ridge · last 6', v: P('traffic', 'check', 'Ridge').MAE_6m, c: C.grey },
    { n: 'Blend · last 6', v: P('traffic', 'check', 'Blend').MAE_6m, c: C.indigo }], v => inr(v), 120000);
  charts.baRev = host => pairBars(host, [
    { n: 'Last year · 24 tests', v: P('receipts_cr', 'all_pre', 'Seasonal').MAE_6m, c: C.grey },
    { n: 'New · 24 tests', v: P('receipts_cr', 'all_pre', 'LastRate').MAE_6m, c: C.indigo },
    { n: 'Last year · last 6', v: P('receipts_cr', 'check', 'Seasonal').MAE_6m, c: C.grey },
    { n: 'New · last 6', v: P('receipts_cr', 'check', 'LastRate').MAE_6m, c: C.orange }], v => '₹' + v.toFixed(2) + ' cr', 7.5);

  // 10. Signed error per test window, Ridge vs Blend
  charts.windows = host => {
    const { s, w, h } = svgFor(host);
    const t = D.windows.filter(r => r.task === 'traffic');
    const cut = [...new Set(t.map(r => r.as_of))];
    const get = (mo, md) => t.find(r => r.as_of === mo && r.model === md).signed_error;
    const m = { l: 56, r: 10, t: 10, b: 30 };
    const y = scale(-250000, 250000, h - m.b, m.t);
    yAxis(s, y, [-200000, -100000, 0, 100000, 200000], m.l, w - m.r, v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v / 1000) + 'k');
    const gw = (w - m.l - m.r) / cut.length, bw = Math.max(3, gw * .34);
    cut.forEach((c, i) => {
      const x0 = m.l + i * gw + gw / 2;
      [['Ridge', C.grey, -bw - 1], ['Blend', C.indigo, 1]].forEach(([md, col, off]) => {
        const v = get(c, md);
        const p = el('path', { d: barV(x0 + off, y(0), y(v), bw, 2.5), fill: col, class: v >= 0 ? 'gu' : 'gd' }, s);
        hover(p, () => `<b>Forecast made after ${mlabel(c)}</b><br>${md}: ${v > 0 ? 'guessed too high by ' : 'guessed too low by '}${inr(Math.abs(v))}<br><span class="tk">six-month total</span>`);
      });
      if (i % 3 === 0) txt(s, x0, h - 10, MON[+c.slice(5) - 1] + ' ’' + c.slice(2, 4), { 'text-anchor': 'middle' });
    });
    txt(s, m.l + 6, y(220000), 'Guessed too high ↑', { class: 'lbl-s' });
    txt(s, m.l + 6, y(-235000), 'Guessed too low ↓', { class: 'lbl-s' });
  };

  // 11. Opening period: forecasts vs actual
  charts.opening = host => {
    const r = D.evmonthly;
    lineChart(host, {
      x: r.map(d => d.target), yMin: 500000, yMax: 900000, nt: 4, margin: { l: 56, r: 30 },
      yfmt: v => (v / 1e5).toFixed(0) + 'L',
      xtick: () => true, xlab: d => MON[+d.slice(5) - 1] + ' ’' + d.slice(2, 4),
      series: [
        { v: r.map(d => d.Ridge), color: C.grey, w: 2, dash: '5 4', dots: true },
        { v: r.map(d => d.Seasonal), color: C.teal, w: 2, dash: '2 4', dots: true },
        { v: r.map(d => d.Blend), color: C.indigo, w: 2.5, dots: true },
        { v: r.map(d => d.actual), color: C.red, w: 3, dots: true }],
      tip: i => `<b>${mlabel(r[i].target)}</b><br>Actual: ${inr(r[i].actual)}<br>Blend: ${inr(r[i].Blend)}<br>Ridge: ${inr(r[i].Ridge)}<br>Same month last year: ${inr(r[i].Seasonal)}`
    });
  };

  /* ---------- render on demand (slides are hidden until shown) ---------- */
  const done = new WeakSet();
  window.renderCharts = function (slide, force) {
    slide.querySelectorAll('[data-chart]').forEach(hst => {
      if (done.has(hst) && !force) return;
      const f = charts[hst.dataset.chart]; if (!f) return;
      f(hst); done.add(hst);
    });
  };
  window.FMT = { inr, lakh, pct };
})();
