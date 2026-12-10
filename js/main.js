/* Hanif Shaikh — portfolio behaviour. Content lives in js/data.js. */
(() => {
const D = window.SITE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = () => innerWidth < 900;
const S = 'media/shots/';
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* ---------- NAV, MODE, CLOCK ---------- */
const nav = $('.nav');
const onNav = () => nav.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onNav, { passive: true }); onNav();
const setMode = m => { document.body.dataset.mode = m; $$('.mode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === m)); try { localStorage.setItem('hs-mode', m); } catch (e) {} };
$$('.mode button').forEach(b => b.onclick = () => setMode(b.dataset.set));
let saved = null; try { saved = localStorage.getItem('hs-mode'); } catch (e) {}
setMode(new URLSearchParams(location.search).get('for') || saved || 'client');
const clock = $('#clock');
const tick = () => { clock.textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date()); };
tick(); setInterval(tick, 20000);
$('#yr').textContent = new Date().getFullYear();

/* ---------- STATS + TICKER ---------- */
$('#facts').insertAdjacentHTML('afterbegin', D.STATS.map(s => `<div><dd data-val="${s.value}">${s.value || '—'}</dd><dt>${s.label}</dt></div>`).join(''));
$('#ticker').innerHTML = [...D.TICKER, ...D.TICKER].map(t => `<span>${t}</span><span class="s">✦</span>`).join('');

/* ---------- ABOUT: certs ---------- */
$('#certs').innerHTML = D.CERTS.map(([i, n, s]) => `<li><span class="ci">${i}</span><span><strong>${n}</strong><small>${s}</small></span></li>`).join('');

/* ---------- BRANDS: flip cards ---------- */
$('#flips').innerHTML = D.BRANDS.map(b => `<button class="flip reveal" type="button" style="--bc:${b.color}" aria-label="${b.name}, ${b.sector}: ${b.did.join(', ')}"><span class="flip-in">
  <span class="face front">
    <span class="f-ghost" aria-hidden="true">${b.ini}</span>
    <span class="f-top"><span class="ini">${b.ini}</span></span>
    <span class="f-sec">${b.sector}</span>
    <strong class="wm wm-${b.look}">${b.name}</strong>
    <span class="f-did">${b.did.slice(0, 2).map(d => `<i>${d}</i>`).join('')}</span>
    <span class="f-foot"><span>${b.site || ''}</span><span class="f-hint">${b.did.length} things I did ↻</span></span>
  </span>
  <span class="face back"><small class="mono">WHAT I DID</small><ul>${b.did.map(d => `<li>${d}</li>`).join('')}</ul><strong>${b.name}</strong>${b.site ? `<span class="b-site">${b.site}</span>` : ''}</span>
</span></button>`).join('');
$$('.flip').forEach(f => f.onclick = () => f.classList.toggle('on'));

/* ---------- WHAT I BRING ---------- */
$('#bringList').innerHTML = D.BRING.map(([h, p, href, cta], i) => `<li class="reveal"><a href="${href}"><span class="mono n">0${i + 1}</span><span class="bt"><strong>${h}</strong><small>${p}</small></span><span class="go">${cta} ↘</span></a></li>`).join('');

/* ---------- CASE STUDIES ---------- */
$('#caseList').innerHTML = D.CASES.map((c, i) => `<article class="cs reveal">
  <div class="cs-head"><span class="mono">${String(i + 1).padStart(2, '0')} · ${c.tag}</span><h3>${c.title}</h3></div>
  <div class="cs-body">
    <div><p class="mono">CHALLENGE</p><p>${c.challenge}</p></div>
    <div><p class="mono">STRATEGY</p><p>${c.strategy}</p></div>
    <div><p class="mono">EXECUTION</p><p>${c.execution}</p></div>
  </div>
  <ul class="cs-res">${c.results.map(([v, k]) => `<li><b data-val="${v}">${v}</b><span>${k}</span></li>`).join('')}</ul>
  ${c.link ? `<a class="cs-link" href="${c.link[0]}" target="_blank" rel="noopener">${c.link[1]} ↗</a>` : ''}
</article>`).join('');

/* ---------- LEAD OPS ---------- */
if (D.RESULTS.some(r => /XX/.test(r.value))) {
  // no real numbers yet: show what changed, without figures
  $('#results').classList.add('points');
  $('#results').innerHTML = D.RESULT_POINTS.map(t => `<li>${t}</li>`).join('');
  $('.res .demo')?.remove();
} else $('#results').innerHTML = D.RESULTS.map(r => `<li><b data-val="${r.value}">${r.value || '—'}</b>${r.label}</li>`).join('');
const steps = $('#caseSteps'), shots = $('#caseShots');
D.LEADOPS.forEach(([h, p, img], i) => {
  steps.append(el('li', i ? '' : 'on', `<span class="mono n">0${i + 1} / 0${D.LEADOPS.length}</span><h3>${h}</h3><p>${p}</p><img src="${S}${img}.webp" alt="${h} — Lead Ops screen, figures blurred" loading="lazy">`));
  const im = el('img', i ? '' : 'on'); im.src = S + img + '.webp'; im.decoding = 'async'; im.alt = h; im.loading = 'lazy'; shots.append(im);
});
const caseIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const i = [...steps.children].indexOf(e.target);
  $$('li', steps).forEach((l, j) => l.classList.toggle('on', j === i));
  $$('img', shots).forEach((m, j) => m.classList.toggle('on', j === i));
}), { rootMargin: '-45% 0px -45% 0px' });
[...steps.children].forEach(l => caseIO.observe(l));

/* ---------- COUNT UP (React Bits style: spring physics, staggered) ---------- */
$$('[data-val]').forEach(dd => {
  const raw = dd.dataset.val; const m = raw && raw.match(/^(\D*)([\d,.]+)(.*)$/);
  if (!m || reduce) return;
  const [, pre, num, post] = m, to = parseFloat(num.replace(/,/g, '')), dec = (num.split('.')[1] || '').length, commas = num.includes(',');
  const show = v => pre + (commas ? Math.round(v).toLocaleString('en-IN') : v.toFixed(dec)) + post;
  const group = dd.parentElement && dd.parentElement.parentElement;
  const order = group ? [...group.querySelectorAll('[data-val]')].indexOf(dd) : 0;
  dd.textContent = show(0);
  dd.classList.add('cu');
  // critically damped spring: fast start, soft landing, no overshoot past the real number
  const K = 16, C = 8;
  let x = 0, v = 0, last = 0;
  const step = now => {
    let dt = Math.min(0.25, (now - last) / 1000); last = now;
    for (let i = 0; i < 12; i++) { const h = dt / 12; v += (K * (to - x) - C * v) * h; x = Math.min(to, x + v * h); }
    if (to - x < Math.max(0.5, to * 0.002)) { dd.textContent = raw; dd.classList.add('cu-done'); return; }
    dd.textContent = show(dec ? x : Math.floor(x));
    requestAnimationFrame(step);
  };
  new IntersectionObserver(([e], o) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    setTimeout(() => { last = performance.now(); requestAnimationFrame(step); }, Math.max(0, order) * 140);
  }, { threshold: .4 }).observe(dd);
});

/* ---------- LOGO LOOP (React Bits style: endless brand strip, slows on hover) ---------- */
(() => {
  const host = $('#logoLoop'); if (!host) return;
  const view = host.querySelector('.ll-view'), track = host.querySelector('.ll-track');
  const item = b => `<a class="ll-item" href="#brands" style="--bc:${b.color}" title="${b.name} · ${b.sector}"><i>${b.ini}</i><strong class="wm wm-${b.look}">${b.name}</strong></a>`;
  track.innerHTML = `<div class="ll-seq" role="list">${D.BRANDS.map(b => `<span role="listitem">${item(b)}</span>`).join('')}</div>`;
  const first = track.firstElementChild;
  const fill = () => {
    const need = Math.ceil(view.clientWidth / Math.max(1, first.offsetWidth)) + 1;
    while (track.children.length < need + 1) {
      const c = first.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.querySelectorAll('a').forEach(a => { a.tabIndex = -1; });
      track.appendChild(c);
    }
  };
  fill();
  addEventListener('resize', fill);
  if (reduce) { host.classList.add('ll-static'); return; }
  const SPEED = small() ? 38 : 55, SLOW = 8;
  let x = 0, v = SPEED, target = SPEED, last = 0, on = false;
  const slow = () => { target = SLOW; }, go = () => { target = SPEED; };
  view.addEventListener('mouseenter', slow); view.addEventListener('mouseleave', go);
  view.addEventListener('focusin', slow); view.addEventListener('focusout', go);
  const tick = now => {
    if (!on) return;
    const dt = Math.min(0.2, (now - last) / 1000); last = now;
    v += (target - v) * (1 - Math.exp(-dt / 0.3));
    const w = first.offsetWidth;
    x = (x + v * dt) % w;
    track.style.transform = `translate3d(${-x.toFixed(2)}px,0,0)`;
    requestAnimationFrame(tick);
  };
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && !on) { on = true; last = performance.now(); requestAnimationFrame(tick); }
    else if (!e.isIntersecting) on = false;
  }).observe(host);
})();

/* ---------- SCROLL FILM ---------- */
const film = $('#film'), fv = $('#filmVideo'), scenes = $$('.scene'), bar = $('#filmBar'), sceneNo = $('#sceneNo');
let shown = 0, seeking = false, curScene = 0;
fv.addEventListener('seeked', () => { seeking = false; });
// load the full film only when it's about two screens away
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { fv.preload = 'auto'; fv.load(); o.disconnect(); } }, { rootMargin: '25% 0px' }).observe(film);
const sectionProgress = sec => { const r = sec.getBoundingClientRect(); return clamp(-r.top / (sec.offsetHeight - innerHeight)); };

/* ---------- VORTEX → RING → ARCH ---------- */
const world = $('#vxWorld'), vx = $('#reels'), vxPct = $('#vxPct');
const vxItems = [];
D.REELS.forEach(([f, t], i) => {
  vxItems.push({ html: `<img src="media/poster/${f}.webp" alt="" loading="lazy" decoding="async"><span class="vx-cap">${t}</span><span class="vx-play">▶</span>`, video: `media/reels/${f}.mp4`, title: t });
  const shot = D.VORTEX_SHOTS[i];
  if (shot) vxItems.push({ html: `<img src="${S}${shot}.webp" alt="" loading="lazy" decoding="async" class="land">` });
});
const cards = vxItems.map(it => {
  const c = el(it.video ? 'button' : 'div', 'vx-card' + (it.video ? ' is-reel' : ''), it.html);
  if (it.video) { c.type = 'button'; c.dataset.video = it.video; c.dataset.title = it.title; c.setAttribute('aria-label', 'Play reel: ' + it.title); }
  world.append(c); return c;
});
const N = cards.length;
const layouts = (i, p) => {
  const sm = small(), k = sm ? .62 : 1;
  const spin = p * 140;
  // vortex: a spiral that pulls inward
  const va = i * 0.62 + spin * Math.PI / 180, vr = (70 + i * 16) * k;
  const vortex = { x: Math.cos(va) * vr, y: Math.sin(va) * vr * .55, z: -i * 22, ry: 0, rz: va * 57.3 + 90, s: .55 + i * .02 };
  // ring: cards stand around a 3D circle
  const ra = (i / N) * 360 + spin, R = 430 * k;
  const ring = { x: Math.sin(ra * Math.PI / 180) * R, y: 0, z: Math.cos(ra * Math.PI / 180) * R - R, ry: ra, rz: 0, s: .8 };
  // arch: a flat rainbow facing the viewer
  const aa = Math.PI - (i / (N - 1)) * Math.PI, AX = 520 * k, AY = 300 * k;
  const arch = { x: Math.cos(aa) * AX, y: -Math.sin(aa) * AY + AY * .45, z: 0, ry: 0, rz: (aa - Math.PI / 2) * -57.3, s: .62 };
  return { vortex, ring, arch };
};
const mix = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), z: lerp(a.z, b.z, t), ry: lerp(a.ry, b.ry, t), rz: lerp(a.rz, b.rz, t), s: lerp(a.s, b.s, t) });
let vxShown = 0;
const drawVortex = p => {
  vxShown += (p - vxShown) * .12;
  const q = vxShown;
  const stage = q < .42 ? 0 : q < .78 ? 1 : 2;
  $$('.vx-stages span').forEach(s => s.classList.toggle('on', +s.dataset.s === stage));
  vxPct.textContent = String(Math.round(q * 100)).padStart(3, '0');
  cards.forEach((c, i) => {
    const L = layouts(i, q);
    const t = q < .5 ? mix(L.vortex, L.ring, ease(clamp(q / .5))) : mix(L.ring, L.arch, ease(clamp((q - .5) / .4)));
    c.style.transform = `translate3d(${t.x}px,${t.y}px,${t.z}px) rotateY(${t.ry}deg) rotateZ(${t.rz}deg) scale(${t.s})`;
    c.style.zIndex = Math.round(1000 + t.z);
  });
};

/* one animation loop for the scroll-driven pieces */
const loop = () => {
  // film
  const fp = sectionProgress(film);
  bar.style.width = (fp * 100).toFixed(1) + '%';
  const s = Math.min(scenes.length - 1, Math.floor(fp * scenes.length));
  if (s !== curScene) { scenes[curScene].classList.remove('on'); scenes[s].classList.add('on'); curScene = s; sceneNo.textContent = String(s + 1).padStart(2, '0'); }
  if (fv.duration) {
    shown += (0.4 + fp * (fv.duration - .45) - shown) * .18;
    if (!seeking && Math.abs(fv.currentTime - shown) > .03) { seeking = true; fv.currentTime = shown; }
  }
  // vortex (only while near the viewport)
  const vr = vx.getBoundingClientRect();
  if (vr.top < innerHeight && vr.bottom > 0) drawVortex(sectionProgress(vx));
  requestAnimationFrame(loop);
};
drawVortex(0);
requestAnimationFrame(loop);

/* ---------- WORK GRID ---------- */
const grid = $('#grid'), chips = $('#chips');
const counts = D.PROJECTS.reduce((a, p) => (a[p.cat] = (a[p.cat] || 0) + 1, a), {});
[['all', 'All', D.PROJECTS.length], ...Object.entries(D.CATS).map(([k, v]) => [k, v, counts[k] || 0])].forEach(([k, label, n], i) => {
  const b = el('button', 'chip', `${label}<b>${n}</b>`); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', i === 0); b.dataset.cat = k;
  b.onclick = () => { $$('.chip').forEach(c => c.setAttribute('aria-selected', c === b)); $$('.proj').forEach(p => p.classList.toggle('hide', k !== 'all' && p.dataset.cat !== k)); if (k !== 'all') showAllWork(); };
  chips.append(b);
});
/* show the first 6 builds; the rest open with one button (keeps the page shorter) */
const WORK_FIRST = small() ? 3 : 6;
const showAllWork = () => { grid.classList.add('all'); const m = $('.work-more'); if (m) m.hidden = true; };
D.PROJECTS.forEach((p, idx) => {
  const card = el('article', 'proj reveal' + (idx >= WORK_FIRST ? ' more' : '')); card.dataset.cat = p.cat;
  const th = el('div', 'thumb' + (p.phone ? ' phoneish' : ''));
  if (p.chat) th.innerHTML = `<div class="chat"><i>Hi! Do you have seats for the Dubai trip in March?</i><i class="me">Yes — 6 seats left for 12 March. Want the itinerary and price?</i><i>Yes please</i><i class="me">Sent ✅ I've also booked a callback for 5 pm.</i></div>`;
  else if (p.poster) th.innerHTML = `<div class="scr" style="background-image:url(${p.poster});background-size:cover;background-position:center"></div>`;
  else th.innerHTML = `<div class="scr${p.tall ? ' tall' : ''}" style="background-image:url(${p.img})${p.phone ? ';background-size:cover' : ''}"></div>`;
  const badge = p.badge || (p.url ? 'Live' : '');
  if (badge) th.insertAdjacentHTML('beforeend', `<span class="badge mono${p.url && !p.badge ? ' live' : ''}">${badge}</span>`);
  if (p.video) th.insertAdjacentHTML('beforeend', `<button class="play" type="button" data-video="${p.video}" data-title="${p.title}">▶ Watch</button>`);
  card.append(th);
  card.append(el('div', 'proj-body', `<span class="mono for">${D.CATS[p.cat]} · ${p.for}</span><h3>${p.title}</h3><p>${p.text}</p>
    <ul>${p.points.map(x => `<li>${x}</li>`).join('')}</ul>
    <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
    <div class="proj-links">${p.url ? `<a href="${p.url}" target="_blank" rel="noopener">Open live ↗</a>` : ''}${p.video ? `<button type="button" data-video="${p.video}" data-title="${p.title}">Watch video ▶</button>` : ''}</div>`));
  grid.append(card);
});
if (D.PROJECTS.length > WORK_FIRST) {
  const more = el('div', 'work-more', `<button class="btn ghost" type="button">Show all ${D.PROJECTS.length} builds ↓</button>`);
  grid.after(more);
  $('button', more).onclick = showAllWork;
}

/* ---------- PROCESS: a roadmap of seven stops ---------- */
const ICON = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  pen: '<path d="M4 20l4-1 10.5-10.5a2.1 2.1 0 0 0-3-3L5 16z"/><path d="M13.5 6.5l3 3"/>',
  rocket: '<path d="M12 15l-3-3c1.5-5 5-8 10-8 0 5-3 8.5-8 10z"/><path d="M9 12H5l2-3h4M12 15v4l3-2v-4"/><path d="M6 18c-1 1-1.5 2-1.5 2s1 0 2-1"/>',
  sliders: '<path d="M5 6h9M18 6h1M5 12h3M12 12h7M5 18h11M20 18h-1"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  chart: '<path d="M4 20h16"/><path d="M7 16v-4M12 16V8M17 16v-7"/>',
  trend: '<path d="M4 17l5.5-5.5 4 4L20 9"/><path d="M15 9h5v5"/>',
};
$('#codeCards').className = 'roadmap';
$('#codeCards').innerHTML = D.PROCESS.map(([h, lead, gets, ic], i) => `<article class="stop reveal" style="--i:${i}">
  <div class="stop-dot"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[ic] || ''}</svg><b>${String(i + 1).padStart(2, '0')}</b></div>
  <h3>${h}</h3><p>${lead}</p>
  <ul>${gets.map(g => `<li>${g}</li>`).join('')}</ul>
</article>`).join('');

/* ---------- TOOLKIT SPHERE ---------- */
const sphere = $('#sphere'), groupsEl = $('#tkGroups');
const tags = [];
D.TOOLGROUPS.forEach(([g, sub, list], gi) => {
  groupsEl.append(el('li', 'reveal', `<button type="button" data-g="${gi}"><span class="mono">0${gi + 1}</span><span><strong>${g}</strong><small>${sub}</small></span></button>`));
  list.forEach(t => { const s = el('span', 'sp', t); s.dataset.g = gi; sphere.append(s); tags.push(s); });
});
const TN = tags.length;
const pts = tags.map((_, i) => { const y = 1 - (i / (TN - 1)) * 2, r = Math.sqrt(1 - y * y), th = Math.PI * (3 - Math.sqrt(5)) * i; return [Math.cos(th) * r, y, Math.sin(th) * r]; });
let ax = .3, ay = 0, vxs = .004, vys = .002, drag = null, sphOn = false;
const lightGroup = g => { sphere.classList.toggle('focus', g != null); tags.forEach(t => t.classList.toggle('lit', g != null && t.dataset.g == g)); $$('button', groupsEl).forEach(b => b.classList.toggle('on', b.dataset.g == g)); };
$$('button', groupsEl).forEach(b => { b.onmouseenter = b.onfocus = () => lightGroup(b.dataset.g); b.onmouseleave = b.onblur = () => lightGroup(null); b.onclick = () => lightGroup(b.dataset.g); });
const drawSphere = () => {
  if (!sphOn) return;
  if (!drag) { ay += vys; ax += vxs * .3; vys += (.002 - vys) * .02; vxs += (.004 - vxs) * .02; }
  const R = sphere.clientWidth * .38, ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay);
  pts.forEach(([x, y, z], i) => {
    const x1 = x * cb + z * sb, z1 = -x * sb + z * cb, y2 = y * ca - z1 * sa, z2 = y * sa + z1 * ca;
    const s = (z2 + 2) / 3;
    tags[i].style.transform = `translate(-50%,-50%) translate3d(${x1 * R}px,${y2 * R}px,0) scale(${.6 + s * .55})`;
    tags[i].style.opacity = (.25 + s * .75).toFixed(2);
    tags[i].style.zIndex = Math.round(s * 100);
  });
  requestAnimationFrame(drawSphere);
};
new IntersectionObserver(([e]) => { const was = sphOn; sphOn = e.isIntersecting; if (sphOn && !was) requestAnimationFrame(drawSphere); }).observe(sphere);
sphere.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY }; sphere.setPointerCapture(e.pointerId); });
sphere.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; ay += dx * .008; ax -= dy * .008; vys = dx * .002; vxs = -dy * .002; drag = { x: e.clientX, y: e.clientY }; });
const endDrag = () => { drag = null; };
sphere.addEventListener('pointerup', endDrag); sphere.addEventListener('pointercancel', endDrag);

/* ---------- TESTIMONIALS + FAQ ---------- */
$('#quotes').innerHTML = D.TESTIMONIALS.map(t => `<figure class="quote reveal"><span class="qm" aria-hidden="true">“</span><blockquote>${t.quote}</blockquote><figcaption><span class="av" aria-hidden="true">${t.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</span><span><strong>${t.name}</strong><small>${t.role}</small></span></figcaption></figure>`).join('');
if (!D.TESTIMONIALS.length) { $('#quotes').remove(); $('#clients > .sec-head').remove(); }
/* review wall: real reviews always; the 50 samples only on localhost or ?demo=reviews */
const demoReviews = /[?&]demo=reviews/.test(location.search);
const wallItems = demoReviews ? D.TESTIMONIALS.concat(D.SAMPLE_REVIEWS || []) : [];
if (wallItems.length > 6) {
  const card = t => `<figure class="wq"><div class="stars" aria-hidden="true">★★★★★</div><blockquote>${t.quote}</blockquote><figcaption><span class="av">${t.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</span><span><strong>${t.name}</strong><small>${t.role}</small></span></figcaption></figure>`;
  const rows = $$('#wall .wall-track');
  rows.forEach((r, k) => { const part = wallItems.filter((_, i) => i % rows.length === k).map(card).join(''); r.innerHTML = part + part; });
  $('#wall').hidden = false;
  $('#wallNote').textContent = `${wallItems.length} reviews · preview with sample placeholders (only visible locally)`;
} else {
  /* until real reviews come in: what I did for each client (facts only, no quotes) */
  const card = b => `<figure class="wq wq-did" style="--bc:${b.color}"><p class="mono wq-lab">WHAT I DID</p><ul>${b.did.map(d => `<li>${d}</li>`).join('')}</ul><figcaption><span class="av" style="background:${b.color}">${b.ini}</span><span><strong>${b.name}</strong><small>${b.sector}</small></span></figcaption></figure>`;
  const rows = $$('#wall .wall-track');
  rows.forEach((r, k) => { const part = D.BRANDS.filter((_, i) => i % rows.length === k).map(card).join(''); r.innerHTML = part + part + part; });
  $('#wall').hidden = false;
  $('#wallNote').textContent = `${D.BRANDS.length} brands · what I did for each`;
}
$('#reviewWa').href = `https://wa.me/${D.CONTACT.wa}?text=${encodeURIComponent('Hi Hanif, here is my review of working with you:\n\n')}`;
$('#faqList').innerHTML = D.FAQ.map(([q, a], i) => `<details class="reveal"${i ? '' : ' open'}><summary>${q}<i aria-hidden="true">+</i></summary><p>${a}</p></details>`).join('');

/* ---------- CONTACT ---------- */
const C = D.CONTACT;
$('#ctLinks').innerHTML = [
  ['Email', C.email, `mailto:${C.email}`], ['Phone', C.phone, `tel:${C.phone.replace(/\s/g, '')}`],
  ['WhatsApp', 'Message me directly', `https://wa.me/${C.wa}`], ['LinkedIn', 'hanifshaikh268', C.linkedin],
].map(([k, v, h]) => `<li><a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}><span class="mono">${k}</span><strong>${v}</strong><i>↗</i></a></li>`).join('');
const form = $('#ctForm'), status = $('#ctStatus'); let via = 'mail';
const toCrm = !!(C.leadApi && C.leadKey);
if (toCrm) { const b = $('[data-send=mail]', form); b.dataset.send = 'crm'; b.textContent = 'Send message →'; }
$$('[data-send]', form).forEach(b => b.onclick = () => { via = b.dataset.send; });
const say = (t, ok) => { status.textContent = t; status.className = 'ct-status' + (ok === true ? ' ok' : ok === false ? ' bad' : ''); };
form.addEventListener('submit', async e => {
  e.preventDefault();
  const f = new FormData(form);
  if (f.get('website')) return; // a bot filled the hidden field
  const body = `Hi Hanif,

${f.get('msg')}

— ${f.get('name')} (${f.get('email')}${f.get('phone') ? ', ' + f.get('phone') : ''})
Need: ${f.get('need')}`;
  if (via === 'wa') { window.open(`https://wa.me/${C.wa}?text=${encodeURIComponent(body)}`, '_blank', 'noopener'); return; }
  if (via !== 'crm') { location.href = `mailto:${C.email}?subject=${encodeURIComponent('Portfolio enquiry — ' + f.get('need'))}&body=${encodeURIComponent(body)}`; return; }
  const btn = $('[data-send=crm]', form); btn.disabled = true; say('Sending…');
  try {
    // text/plain keeps this a simple request, so Apps Script answers without a CORS preflight
    const r = await fetch(C.leadApi, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({
      leadKey: C.leadKey, name: f.get('name'), email: f.get('email'), phone: f.get('phone'), source: 'website', campaign: 'portfolio',
      notes: `${f.get('need')}

${f.get('msg')}` }) });
    const j = await r.json();
    if (!j.ok || !j.received && !(j.results || []).some(x => x.duplicate)) throw new Error(j.e || 'not saved');
    form.reset(); say(`Thanks — got it. I'll reply within a day.`, true);
  } catch (err) {
    say('That didn’t go through. Please send it on WhatsApp instead, or email ' + C.email + '.', false);
  } finally { btn.disabled = false; }
});

/* ---------- CURVED REEL WALL (hero) ---------- */
(() => {
  const wall = $('#rwall'), ring = $('#rwallRing'); if (!wall) return;
  const extra = ['leadops-campaigns', 'punch', 'leadops-team-hub', 'fitgym', 'leadops-landing-pages', 'cricket', 'leadops-wa-templates', 'leadops-applications'];
  const shots = D.VORTEX_SHOTS.concat(extra);
  const items = [];
  D.REELS.forEach(([f, t], i) => {
    items.push({ html: `<img src="media/poster/${f}.webp" alt="" draggable="false" loading="lazy" decoding="async"><span>${t}</span>`, video: `media/reels/${f}.mp4`, title: t });
    [shots[i * 2], shots[i * 2 + 1]].forEach(sh => sh && items.push({ html: `<img src="${S}${sh}.webp" alt="" class="land" draggable="false" loading="lazy" decoding="async">` }));
  });
  const wc = items.slice(0, 24).map(it => {
    const c = el(it.video ? 'button' : 'div', 'rwall-c' + (it.video ? ' is-reel' : ''), it.html);
    if (it.video) { c.type = 'button'; c.dataset.video = it.video; c.dataset.title = it.title; c.setAttribute('aria-label', 'Play reel: ' + it.title); }
    ring.append(c); return c;
  });
  const STEP = 360 / wc.length;
  let rot = 0, vel = reduce ? 0 : -5, drag = null, moved = 0, live = true, last = performance.now();
  const stage = $('#rwallStage');
  const geo = () => small() ? { R: 620, tilt: -10, d: 560 } : { R: 1000, tilt: -12, d: 800 };
  const draw = () => {
    const { R, tilt, d } = geo(); stage.style.perspective = d + 'px';
    wc.forEach((c, i) => {
      let a = ((i * STEP + rot) % 360 + 540) % 360 - 180; // -180..180, 0 = straight ahead
      const vis = Math.abs(a) < 72;
      c.style.opacity = vis ? Math.min(1, (72 - Math.abs(a)) / 14) : 0;
      c.style.visibility = vis ? 'visible' : 'hidden';
      c.style.transform = `translateY(${R * Math.sin(-tilt * Math.PI / 180) * .9}px) translateZ(${R * .5}px) rotateX(${tilt}deg) rotateY(${a}deg) translateZ(${-R}px)`;
    });
  };
  const tick = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (!drag) { rot += vel * dt; if (!reduce) vel += ((-5) - vel) * Math.min(1, dt * 1.5); }
    draw();
    if (live) requestAnimationFrame(tick);
  };
  new IntersectionObserver(([e]) => { const was = live; live = e.isIntersecting; if (live && !was) { last = performance.now(); requestAnimationFrame(tick); } }).observe(wall);
  requestAnimationFrame(tick);
  wall.addEventListener('pointerdown', e => { drag = { x: e.clientX, r: rot, t: performance.now() }; moved = 0; wall.classList.add('drag'); });
  addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx));
    const nr = drag.r + dx * .16, now = performance.now();
    vel = (nr - rot) / Math.max(.016, (now - drag.t) / 1000) * .6; drag.t = now;
    rot = nr; drag.x = e.clientX; drag.r = rot;
  });
  addEventListener('pointerup', () => { if (drag) { drag = null; wall.classList.remove('drag'); vel = Math.max(-120, Math.min(120, vel)); } });
  wall.addEventListener('click', e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);
  // silk: flowing lines behind the wall
  const cv = $('#silk'); if (!cv) return;
  const cx = cv.getContext('2d'); let W = 0, H = 0, silkOn = true, t0 = 0;
  const size = () => { const d = Math.min(1.5, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); };
  size(); addEventListener('resize', size);
  const silk = t => {
    cx.clearRect(0, 0, W, H);
    const L = small() ? 26 : 44;
    for (let i = 0; i < L; i++) {
      const k = i / L, base = H * (.12 + k * .8);
      const sheen = .5 + .5 * Math.sin(k * 7 - t * .6);
      cx.strokeStyle = `rgba(${Math.round(47 + 70 * sheen)},${Math.round(107 + 40 * sheen)},255,${(.06 + .2 * sheen * sheen).toFixed(3)})`;
      cx.lineWidth = 1 + sheen * .8;
      cx.beginPath();
      for (let x = -20; x <= W + 20; x += 18) {
        const y = base + Math.sin(x * .0042 + t * .5 + k * 3.2) * 38 + Math.sin(x * .0011 - t * .25 + k * 5) * 60 * (1 - k * .4);
        x < 0 ? cx.moveTo(x, y) : cx.lineTo(x, y);
      }
      cx.stroke();
    }
  };
  const sl = now => { silk(reduce ? 0 : now / 1000); if (silkOn && !reduce) requestAnimationFrame(sl); };
  new IntersectionObserver(([e]) => { const was = silkOn; silkOn = e.isIntersecting; if (silkOn && !was) requestAnimationFrame(sl); }).observe(cv);
  requestAnimationFrame(sl);
})();

/* ---------- LIGHTBOX ---------- */
const lb = $('#lightbox'), lbv = $('#lbVideo'), heroV = $('.hero-reel video');
document.addEventListener('click', e => {
  const t = e.target.closest('[data-video]'); if (!t) return;
  e.preventDefault();
  $('#lbTitle').textContent = t.dataset.title || '';
  $$('video').forEach(v => { if (v !== lbv) v.pause(); });
  lbv.src = t.dataset.video; lbv.muted = false;
  lb.showModal(); lbv.play().catch(() => {});
});
const closeLb = () => { lbv.pause(); lbv.removeAttribute('src'); lbv.load(); lb.close(); heroV.play().catch(() => {}); };
$('#lbClose').onclick = closeLb;
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
lb.addEventListener('cancel', e => { e.preventDefault(); closeLb(); });

/* ---------- AI AGENTS ---------- */
const layer = $('#agents'), hud = $('#hud');
const arrow = c => `<svg width="18" height="20" viewBox="0 0 18 20"><path d="M1 1l15 7-6.5 2L7 18z" fill="${c}" stroke="#070A16" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
const agentCount = () => small() ? 0 : 8;
if ($('#agN')) $('#agN').textContent = D.AGENTS.length;
$('#hudAvs').innerHTML = D.AGENTS.map(a => `<i style="background:${a.color}" title="${a.name}"></i>`).join('');
let tasks = 0, paused = reduce;
const agents = D.AGENTS.map((a, i) => {
  const n = el('div', 'agent', `${arrow(a.color)}<span class="ag-name" style="background:${a.color}">${a.name}</span><span class="ag-task"></span>`);
  layer.append(n);
  return { ...a, node: n, x: innerWidth * (.15 + .7 * Math.random()), y: innerHeight * (.2 + .6 * Math.random()), i, timer: 0 };
});
// visual cards only, never headings, buttons or body text, so agents don't cover what people read
const TARGETS = '.rwall-c, .vx-card, .proj, .sp';
const pickTarget = self => {
  // each agent takes its own element, away from where the other agents are
  const taken = new Set(agents.filter(o => o !== self && o.t).map(o => o.t));
  const others = agents.filter(o => o !== self && !o.node.classList.contains('off'));
  const vis = $$(TARGETS).filter(e => {
    if (taken.has(e)) return false;
    if (e.classList.contains('rwall-c') && !(+e.style.opacity > .9)) return false;
    const r = e.getBoundingClientRect();
    if (!(r.width > 0 && r.top > 70 && r.bottom < innerHeight - 70 && r.left >= 0 && r.right <= innerWidth)) return false;
    const cx = r.left + r.width / 2, cy = r.top + Math.min(r.height, 60) / 2;
    return others.every(o => Math.hypot(o.x - cx, o.y - cy) > 170);
  });
  return vis.length ? vis[Math.floor(Math.random() * vis.length)] : null;
};
const place = a => { a.node.style.transform = `translate3d(${a.x}px,${a.y}px,0)`; };
/* selection box with handles + label, follows its element while the page scrolls */
const boxes = new Set();
const fitBox = b => { const r = b._t.getBoundingClientRect(); b.style.transform = `translate3d(${r.left - 6}px,${r.top - 6}px,0)`; b.style.width = r.width + 12 + 'px'; b.style.height = r.height + 12 + 'px'; };
const boxLoop = () => { boxes.forEach(fitBox); if (boxes.size) requestAnimationFrame(boxLoop); };
const selectBox = (t, a, task) => {
  const short = a.name.replace(' agent', '');
  const b = el('div', 'sel', `<span class="sel-tag" style="background:${a.color}">${short} · ${task}</span><i></i><i></i><i></i><i></i><span class="sel-done" style="background:${a.color}">✓ done</span>`);
  b.style.setProperty('--c', a.color); b._t = t;
  layer.append(b); fitBox(b);
  if (!boxes.size) requestAnimationFrame(boxLoop);
  boxes.add(b);
  return b;
};
const ripple = a => { const r = el('span', 'ag-ripple'); r.style.cssText = `left:${a.x}px;top:${a.y}px;border-color:${a.color}`; layer.append(r); setTimeout(() => r.remove(), 900); };
/* activity log under the HUD: last 3 tasks with the section they happened in */
const log = el('ul', 'hud-log'); hud.append(log);
const logTask = (a, task, t) => {
  const sec = t && t.closest('section');
  const where = sec ? ($('h2', sec)?.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30) : 'Hero';
  const li = el('li', '', `<i style="background:${a.color}"></i><b>${a.name}</b> · ${task.toLowerCase()} <span>— ${where}</span>`);
  log.prepend(li);
  while (log.children.length > 3) log.lastChild.remove();
};
const act = a => {
  if (paused || a.i >= agentCount()) { a.node.classList.add('off'); a.timer = setTimeout(() => act(a), 1500); return; }
  a.node.classList.remove('off');
  const t = pickTarget(a);
  a.t = t;
  if (!t) {  // nothing visual on screen: rest instead of floating over text
    a.node.classList.add('off'); a.timer = setTimeout(() => act(a), 1200 + Math.random() * 1500); return; }
  if (t) {
    const r = t.getBoundingClientRect();
    a.x = clamp(r.left + r.width * (.2 + Math.random() * .6), 10, innerWidth - 160);
    a.y = clamp(r.top + Math.min(r.height, 60) * (.3 + Math.random() * .5), 70, innerHeight - 90);
  } else { a.x = innerWidth * Math.random(); a.y = innerHeight * (.2 + Math.random() * .6); }
  place(a);
  a.timer = setTimeout(() => {
    if (paused) return act(a);
    const task = a.tasks[Math.floor(Math.random() * a.tasks.length)];
    const bub = $('.ag-task', a.node); bub.textContent = task; a.node.classList.add('busy');
    ripple(a);
    const box = t ? selectBox(t, a, task) : null;
    $('#hudTasks').textContent = ++tasks;
    logTask(a, task, t);
    a.timer = setTimeout(() => {
      a.node.classList.remove('busy');
      if (box) { box.classList.add('done'); setTimeout(() => { boxes.delete(box); box.remove(); }, 900); }
      act(a);
    }, 2200 + Math.random() * 1400);
  }, 1500);
};
agents.forEach((a, k) => { place(a); a.timer = setTimeout(() => act(a), 600 + k * 450); });
/* agents stay put on screen while the page moves, so they'd end up over text: fade them out while scrolling */
let scrollQuiet = 0;
addEventListener('scroll', () => { layer.classList.add('scrolling'); clearTimeout(scrollQuiet); scrollQuiet = setTimeout(() => { layer.classList.remove('scrolling'); boxes.forEach(b => b.remove()); boxes.clear(); agents.forEach(a => { clearTimeout(a.timer); a.node.classList.remove('busy'); a.timer = setTimeout(() => act(a), 200 + a.i * 120); }); }, 450); }, { passive: true });
const pauseBtn = $('#hudPause');
const setPaused = p => { paused = p; hud.classList.toggle('paused', p); pauseBtn.textContent = p ? 'Resume' : 'Pause'; pauseBtn.setAttribute('aria-pressed', p); layer.classList.toggle('hidden', p); $('#hudCount').textContent = p ? 0 : agentCount(); };
pauseBtn.onclick = () => setPaused(!paused);
setPaused(paused);
/* Recruiter mode: agents off by default (they can still press Resume) */
const agentsForMode = () => { if (reduce) return; setPaused(document.body.dataset.mode === 'recruiter'); };
$$('.mode button').forEach(b => b.addEventListener('click', agentsForMode));
agentsForMode();

/* ---------- GREETING BUBBLE ---------- */
const hi = el('div', 'hi', `
  <div class="hi-card" role="dialog" aria-label="Welcome">
    <button class="hi-x" type="button" aria-label="Close">×</button>
    <p class="hi-t">Hi! I'm Hanif 👋</p>
    <p class="hi-p" data-for="client">Performance marketer, working with ${D.AGENTS.length} AI agents. Want the 1-minute tour?</p>
    <p class="hi-p" data-for="recruiter">Performance marketer with 6+ years in paid media and growth systems. Want the 1-minute tour?</p>
    <div class="hi-b"><button class="btn primary sm" type="button" data-hi="film">Watch the film</button><a class="btn ghost sm" href="#contact" data-hi="hire" data-for="client">Hire me</a><a class="btn ghost sm" href="${D.CONTACT.linkedin}" target="_blank" rel="noopener" data-for="recruiter">LinkedIn</a></div>
  </div>
  <button class="hi-av" type="button" aria-label="Say hi"><img src="media/me/hanif-avatar.webp" alt=""><span class="hi-on"></span></button>`);
document.body.append(hi);
const openHi = o => hi.classList.toggle('open', o);
$('.hi-av', hi).onclick = () => openHi(!hi.classList.contains('open'));
$('.hi-x', hi).onclick = () => openHi(false);
$('[data-hi=film]', hi).onclick = () => { openHi(false); $('.hero-reel').click(); };
$$('a', hi).forEach(x => x.addEventListener('click', () => openHi(false)));
// greet once per visitor, desktop only, and close on its own; the avatar stays as a quiet button
let hiSeen = null; try { hiSeen = localStorage.getItem('hs-hi'); } catch (e) {}
if (!hiSeen && !small()) setTimeout(() => {
  openHi(true); try { localStorage.setItem('hs-hi', '1'); } catch (e) {}
  const auto = setTimeout(() => openHi(false), 9000);
  hi.addEventListener('pointerenter', () => clearTimeout(auto), { once: true });
}, 4000);
addEventListener('resize', () => { if (!paused) $('#hudCount').textContent = agentCount(); });

/* ---------- ANALYTICS (off until IDs are set in data.js) ---------- */
const A = D.ANALYTICS || {};
const addScript = src => { const sc = document.createElement('script'); sc.async = true; sc.src = src; document.head.append(sc); };
if (A.ga4) {
  addScript(`https://www.googletagmanager.com/gtag/js?id=${A.ga4}`);
  window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date()); gtag('config', A.ga4);
}
if (A.metaPixel) {
  !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', A.metaPixel); fbq('track', 'PageView');
}
const track = (name, meta = {}) => {
  if (window.gtag) gtag('event', name, meta);
  if (window.fbq) { const std = { generate_lead: 'Lead', contact: 'Contact' }[name]; std ? fbq('track', std, meta) : fbq('trackCustom', name, meta); }
};
document.addEventListener('click', e => {
  const t = e.target.closest('a,button'); if (!t) return;
  const h = t.getAttribute('href') || '';
  if (t.dataset.track) track(t.dataset.track);
  else if (h.startsWith('https://wa.me')) track('contact', { method: 'whatsapp' });
  else if (h.startsWith('mailto:') || h.startsWith('tel:')) track('contact', { method: h.split(':')[0] });
  else if (h.includes('linkedin.com')) track('linkedin_click');
  else if (t.dataset.hi === 'film' || t.closest('[data-video]')) track('video_play');
});
$('#ctForm').addEventListener('submit', () => track('generate_lead', { method: via }));

/* ---------- REVEAL ---------- */
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rio.unobserve(e.target); } }), { threshold: .1 });
$$('.reveal').forEach(r => rio.observe(r));
/* ---------- MOBILE MENU ---------- */
(() => {
  const btn = $('#menuBtn'), nav = $('.nav');
  if (!btn) return;
  const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  btn.addEventListener('click', e => { e.stopPropagation(); set(!nav.classList.contains('open')); });
  $$('#navMenu a').forEach(a => a.addEventListener('click', () => set(false)));
  document.addEventListener('click', e => { if (!nav.contains(e.target)) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
})();


/* ---------- SCROLL PROGRESS ---------- */
(() => {
  const pb = $('#prog'); if (!pb) return;
  let q = false;
  const up = () => { q = false; const h = document.documentElement.scrollHeight - innerHeight; pb.style.transform = `scaleX(${h > 0 ? clamp(scrollY / h) : 0})`; };
  addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(up); } }, { passive: true }); up();
})();

/* ---------- HERO: "what do you need?" → WhatsApp ---------- */
const waLink = t => `https://wa.me/${D.CONTACT.wa}?text=${encodeURIComponent(t)}`;
(() => {
  const host = $('#needChips'); if (!host) return;
  const NEEDS = [
    ['More leads', 'Hi Hanif, I need more leads for my business.'],
    ['Personal brand', 'Hi Hanif, I want to grow my personal brand.'],
    ['Real estate', 'Hi Hanif, I sell property and want more serious buyers and site visits.'],
    ['Website', 'Hi Hanif, I need a website or landing page that gets enquiries.'],
    ['CRM & follow-up', 'Hi Hanif, I need a CRM and follow-up so no lead is lost.'],
  ];
  host.innerHTML = NEEDS.map(([l, t]) => `<a class="need-chip" href="${waLink(t)}" target="_blank" rel="noopener">${l} <span aria-hidden="true">↗</span></a>`).join('');
})();

/* ---------- SECTORS ---------- */
(() => {
  const tabs = $('#sxTabs'), panel = $('#sxPanel'); if (!tabs) return;
  const by = names => names.map(n => D.BRANDS.find(b => b.name === n)).filter(Boolean);
  const SX = [
    { k: 'Real estate', h: 'Serious buyers, not window-shoppers.', p: 'High-ticket property needs a different funnel: ads that filter for budget and intent, a site-visit booking flow, and follow-up until the deal closes.', pts: ['Lead ads that qualify by budget and location', 'Site-visit booking on WhatsApp', 'Follow-up on every enquiry until it closes'], brands: by(['Saquib Realtors']), img: 'media/shots/akbar-site.webp', cap: '', hideImg: true },
    { k: 'Education', h: 'Students in, counsellors busy.', p: 'Study-abroad and training brands across India and the Gulf: lead campaigns per country and course, tracked landing pages and a CRM that routes every lead to the right branch.', pts: ['Meta & Google lead campaigns', 'Landing pages per course and country', 'Lead Ops CRM and WhatsApp follow-up'], brands: by(['Akbar Study Abroad', 'Akbar Academy', 'Akbar Training Center', 'Scholar Academy']), img: 'media/shots/akbar-site.webp', cap: 'Akbar Study Abroad website' },
    { k: 'D2C & food', h: 'Creatives that sell, tested fast.', p: 'For product brands: test many creatives, keep the winners, and bring buyers back after the first order.', pts: ['UGC and creative testing', 'Campaign structure that scales', 'Post-purchase emails and offers'], brands: by(['Auroflair', 'Flavourzy']), img: 'media/shots/perfume-site.webp', cap: 'Luxury perfume brand website' },
    { k: 'Travel & hospitality', h: 'Seasons that fill up early.', p: 'Umrah, tours, travel and catering: seasonal offers, group-package campaigns and fast replies on WhatsApp, because travellers book whoever answers first.', pts: ['Seasonal and group-package campaigns', 'Offer creatives', 'Fast enquiry handling on WhatsApp'], brands: by(['Akbar Umrah', 'Akbar Travels', 'Al Sabahat Tours', 'Allahrakha Catering']), img: 'media/poster/05-umrah-travel-winter.webp', cap: 'AdKaizen Reel on travel ads', tall: true },
    { k: 'Personal brands', h: 'Get known for what you know.', p: 'For founders, coaches and experts: a clear point of view, Reels and carousels every week, and a simple site that turns followers into calls. I run the same system for my own brand, AdKaizen.', pts: ['Positioning and content pillars', 'Weekly Reels and carousels', 'Profile, site and DM flow that books calls'], brands: [], own: 'AdKaizen · my own brand', img: 'media/shots/adkaizen-cover.webp', cap: 'AdKaizen weekly Reel cover', tall: true },
  ];
  tabs.innerHTML = SX.map((x, i) => `<button type="button" role="tab" class="sx-tab" aria-selected="${i === 0}" data-i="${i}">${x.k}</button>`).join('');
  const show = i => {
    const x = SX[i];
    $$('.sx-tab', tabs).forEach(b => b.setAttribute('aria-selected', +b.dataset.i === i));
    const chips = x.brands.map(b => `<span class="sx-brand" style="--bc:${b.color}"><i>${b.ini}</i>${b.name}<small>${b.sector}</small></span>`).join('') || (x.own ? `<span class="sx-brand" style="--bc:#2F6BFF"><i>AK</i>${x.own}</span>` : '');
    panel.innerHTML = `<div class="sx-copy"><h3>${x.h}</h3><p>${x.p}</p><ul>${x.pts.map(t => `<li>${t}</li>`).join('')}</ul>
      <p class="mono sx-lab">${x.brands.length ? 'WORKED WITH' : 'PROOF'}</p><div class="sx-brands">${chips}</div>
      <a class="btn primary" href="${waLink(`Hi Hanif, I'm in ${x.k.toLowerCase()} and want to grow. Can we talk?`)}" target="_blank" rel="noopener">Talk about ${x.k.toLowerCase()} ↗</a></div>
      ${x.hideImg ? `<div class="sx-shot sx-empty"><b>${x.brands[0] ? x.brands[0].ini : ''}</b><span>${x.brands[0] ? x.brands[0].name : ''}</span><small>${x.brands[0] ? x.brands[0].sector : ''}</small></div>` : `<figure class="sx-shot${x.tall ? ' tall' : ''}"><img src="${x.img}" alt="${x.cap}" loading="lazy" decoding="async"><figcaption class="mono">${x.cap}</figcaption></figure>`}`;
    panel.classList.remove('sx-in'); void panel.offsetWidth; panel.classList.add('sx-in');
  };
  tabs.addEventListener('click', e => { const b = e.target.closest('.sx-tab'); if (b) show(+b.dataset.i); });
  show(0);
})();

/* ---------- GROWTH PLAN QUIZ ---------- */
(() => {
  const q = $('#quiz'); if (!q) return;
  const QS = [
    ['Who are you?', ['A business', 'A personal brand (founder, coach, expert)', 'A high-ticket seller (real estate, education, luxury)']],
    ['What do you want most?', ['More enquiries', 'Close more of my leads', 'Get known in my field']],
    ['Monthly ad budget?', ['Under ₹50k', '₹50k – ₹2 lakh', '₹2 lakh+', 'Not sure yet']],
  ];
  const PLANS = [
    { n: 'The Lead Engine', s: ['Meta & Google lead campaigns aimed at buyers, not browsers', 'A landing page built to convert', 'Tracking so you see cost per real lead'] },
    { n: 'The Closer', s: ['A CRM so every lead has an owner', 'WhatsApp follow-up that runs on its own', 'A weekly report: which ad brought which sale'] },
    { n: 'The Brand Builder', s: ['Your positioning and 3–4 content pillars', 'Reels and carousels every week', 'A profile and site that turn followers into calls'] },
  ];
  let step = 0; const ans = [];
  const render = () => {
    if (step < QS.length) {
      const [h, opts] = QS[step];
      q.innerHTML = `<div class="qz-top mono"><span>STEP ${step + 1} OF 3</span><span class="qz-bar"><i style="width:${(step / 3) * 100}%"></i></span></div>
        <h3>${h}</h3><div class="qz-opts">${opts.map((o, i) => `<button type="button" class="qz-opt" data-i="${i}">${o}</button>`).join('')}</div>
        ${step ? '<button type="button" class="qz-back mono">← BACK</button>' : ''}`;
      return;
    }
    const plan = PLANS[ans[1]];
    const extra = ans[0] === 2 ? 'Plus a site-visit or call booking flow for high-ticket buyers.' : ans[0] === 1 ? 'Built around you as the face of the brand.' : 'Built around your offer and your best customers.';
    const budget = QS[2][1][ans[2]];
    const msg = `Hi Hanif, I took your growth plan quiz.\n\nI am: ${QS[0][1][ans[0]]}\nI want: ${QS[1][1][ans[1]]}\nBudget: ${budget}\nMy plan: ${plan.n}\n\nCan we talk?`;
    q.innerHTML = `<div class="qz-top mono"><span>YOUR PLAN</span><span class="qz-bar"><i style="width:100%"></i></span></div>
      <h3 class="qz-res">${plan.n}</h3><ol class="qz-steps">${plan.s.map(t => `<li>${t}</li>`).join('')}</ol><p class="qz-x">${extra}</p>
      <div class="cta-row"><a class="btn primary" href="${waLink(msg)}" target="_blank" rel="noopener" data-track="quiz_whatsapp">Send my plan on WhatsApp ↗</a><button type="button" class="btn ghost qz-again">Start again</button></div>`;
  };
  q.addEventListener('click', e => {
    const o = e.target.closest('.qz-opt');
    if (o) { ans[step] = +o.dataset.i; step++; track('quiz_step', { step }); render(); return; }
    if (e.target.closest('.qz-back')) { step--; render(); return; }
    if (e.target.closest('.qz-again')) { step = 0; ans.length = 0; render(); }
  });
  render();
})();

/* ---------- SPOTLIGHT CARD (React Bits style) on the work cards ---------- */
(() => {
  const grid = $('#work .grid') || $('.grid');
  if (!grid || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  grid.addEventListener('pointermove', e => {
    const card = e.target.closest('.proj');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
})();

})();
