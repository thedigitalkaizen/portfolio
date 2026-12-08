/* 3D lead funnel: Ads → Landing page → CRM → Call → Customer.
   Scroll lights up each layer; with every layer built, fewer leads leak out. */
import * as THREE from './vendor/three.module.min.js';

const sec = document.getElementById('funnel');
const cvs = document.getElementById('f3');
const labels = [...document.querySelectorAll('#f3Labels li')];
const cap = document.getElementById('f3Cap');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = () => innerWidth < 900;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas: cvs, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) {
  sec.classList.add('f3-static');
  throw e;
}
renderer.setClearColor(0x000000, 0);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
scene.add(new THREE.HemisphereLight(0xffffff, 0xc7d4ff, 1.7));
const sun = new THREE.DirectionalLight(0xffffff, 1.8);
sun.position.set(4, 7, 5);
scene.add(sun);

/* ---- the funnel ---- */
const TOP = 2.2, BOT = -2.2;
const R = y => 0.28 + 1.5 * Math.pow(clamp((y - BOT) / (TOP - BOT)), 1.7);
const STAGES = [
  { y: 2.2, c: '#2F6BFF' },   // Ads
  { y: 0.85, c: '#4F5BFF' },  // Landing page
  { y: -0.45, c: '#7B4DFF' }, // CRM
  { y: -1.6, c: '#FF6B4A' },  // Call & follow-up
];
const LIT_AT = [0.02, 0.28, 0.52, 0.76];

const funnel = new THREE.Group();
scene.add(funnel);

const prof = [];
for (let i = 0; i <= 48; i++) { const y = BOT + (TOP - BOT) * i / 48; prof.push(new THREE.Vector2(R(y), y)); }
const glass = new THREE.MeshPhysicalMaterial({ color: 0x9db8ff, transparent: true, opacity: 0.17, roughness: 0.12, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
funnel.add(new THREE.Mesh(new THREE.LatheGeometry(prof, 96), glass));
const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.7, 48, 1, true), glass);
spout.position.y = BOT - 0.35;
funnel.add(spout);

const lineMat = new THREE.LineBasicMaterial({ color: 0x2f6bff, transparent: true, opacity: 0.2 });
for (let k = 0; k < 20; k++) {
  const a = k / 20 * Math.PI * 2;
  const pts = prof.map(v => new THREE.Vector3(Math.cos(a) * v.x, v.y, Math.sin(a) * v.x));
  pts.push(new THREE.Vector3(Math.cos(a) * 0.28, BOT - 0.7, Math.sin(a) * 0.28));
  funnel.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
}

const off = new THREE.Color('#C3CCE4');
const rings = STAGES.map(s => {
  const mat = new THREE.MeshStandardMaterial({ color: off.clone(), emissive: new THREE.Color(s.c), emissiveIntensity: 0, roughness: 0.35 });
  const m = new THREE.Mesh(new THREE.TorusGeometry(R(s.y), 0.04, 14, 160), mat);
  m.rotation.x = Math.PI / 2;
  m.position.y = s.y;
  funnel.add(m);
  return { m, on: new THREE.Color(s.c), amt: 0 };
});

const orb = new THREE.Mesh(new THREE.SphereGeometry(0.34, 48, 24), new THREE.MeshStandardMaterial({ color: '#FF6B4A', emissive: '#FF6B4A', emissiveIntensity: 0.45, roughness: 0.3 }));
orb.position.y = BOT - 1.2;
funnel.add(orb);
const halo = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.52, 64), new THREE.MeshBasicMaterial({ color: '#FF6B4A', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
halo.position.copy(orb.position);
funnel.add(halo);
let pulse = 0;

/* ---- leads ---- */
const N = small() ? 110 : 240;
const parts = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.055, 1), new THREE.MeshStandardMaterial({ roughness: 0.35 }), N);
parts.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
funnel.add(parts);
const stageCol = STAGES.map(s => new THREE.Color(s.c));
const grey = new THREE.Color('#AEB9D6');
const P = Array.from({ length: N }, () => ({}));
const dummy = new THREE.Object3D();
const tmpC = new THREE.Color();

function spawn(q, spread) {
  q.state = 0;
  q.y = spread ? BOT + Math.random() * (TOP - BOT + 2.4) : TOP + 0.3 + Math.random() * 2;
  q.a = Math.random() * Math.PI * 2;
  q.rr = 0.45 + Math.random() * 0.45;
  q.v = 0.38 + Math.random() * 0.3;
  q.ns = STAGES.findIndex(s => s.y < q.y);
  if (q.ns < 0) q.ns = STAGES.length;
  q.life = 0;
}
P.forEach(q => spawn(q, true));

let lit = [1, 0, 0, 0];
function step(q, dt) {
  if (q.state === 0) {
    const r = R(Math.min(q.y, TOP));
    q.y -= q.v * dt * (1 + 0.9 * (1 - r / R(TOP)));
    q.a += dt * 0.55 / Math.max(r, 0.3);
    while (q.ns < STAGES.length && q.y < STAGES[q.ns].y) {
      const i = q.ns++;
      if (i > 0 && Math.random() < (lit[i] ? 0.06 : 0.34)) {
        const rad = R(q.y) * q.rr;
        q.state = 1;
        q.px = Math.cos(q.a) * rad; q.pz = Math.sin(q.a) * rad;
        const out = 0.9 + Math.random() * 0.9;
        q.vx = Math.cos(q.a) * out; q.vz = Math.sin(q.a) * out; q.vy = 0.5;
        q.life = 0;
        return;
      }
    }
    if (q.y < BOT - 0.75) { q.state = 2; q.px = Math.cos(q.a) * 0.15; q.pz = Math.sin(q.a) * 0.15; }
  } else if (q.state === 1) {
    q.life += dt;
    q.vy -= 3.2 * dt;
    q.px += q.vx * dt; q.y += q.vy * dt; q.pz += q.vz * dt;
    if (q.life > 1.3) spawn(q, false);
  } else {
    q.y -= dt * 1.6;
    q.px *= 0.9; q.pz *= 0.9;
    if (q.y < orb.position.y + 0.2) { pulse = 1; spawn(q, false); }
  }
}

function paint() {
  for (let i = 0; i < N; i++) {
    const q = P[i];
    let s = 1;
    if (q.state === 0) {
      const rad = R(Math.min(q.y, TOP)) * q.rr * (q.y < BOT ? 0.5 : 1);
      dummy.position.set(Math.cos(q.a) * rad, q.y, Math.sin(q.a) * rad);
      const k = Math.min(q.ns, STAGES.length) - 1;
      tmpC.copy(k < 0 ? stageCol[0] : stageCol[Math.min(k, 3)]);
      if (q.y > TOP + 1.6) s = clamp((TOP + 2.3 - q.y) / 0.7);
    } else if (q.state === 1) {
      dummy.position.set(q.px, q.y, q.pz);
      tmpC.copy(grey);
      s = clamp(1 - q.life / 1.3);
    } else {
      dummy.position.set(q.px, q.y, q.pz);
      tmpC.copy(stageCol[3]);
    }
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    parts.setMatrixAt(i, dummy.matrix);
    parts.setColorAt(i, tmpC);
  }
  parts.instanceMatrix.needsUpdate = true;
  parts.instanceColor.needsUpdate = true;
}

/* ---- camera, scroll and mouse ---- */
let p = reduce ? 1 : 0, pS = p, mx = 0, my = 0, mxS = 0, myS = 0;
function measure() {
  const vh = innerHeight;
  if (small()) {
    const c = cvs.getBoundingClientRect();
    p = clamp((vh - c.top) / (vh * 0.95));
  } else {
    const r = sec.getBoundingClientRect();
    p = clamp(-r.top / Math.max(1, r.height - vh));
  }
  if (reduce) p = 1;
}
addEventListener('scroll', measure, { passive: true });
sec.addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
sec.addEventListener('pointerleave', () => { mx = my = 0; });

let W = 0, H = 0;
function resize() {
  W = cvs.clientWidth; H = cvs.clientHeight;
  if (!W || !H) return;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small() ? 1.5 : 1.75));
  renderer.setSize(W, H, false);
  camera.aspect = W / H;
  if (small()) camera.clearViewOffset();
  else camera.setViewOffset(W, H, -W * 0.12, 0, W, H);
  camera.updateProjectionMatrix();
}
addEventListener('resize', () => { resize(); measure(); if (reduce) draw(0, 0); });

const right = new THREE.Vector3(), v3 = new THREE.Vector3();
function placeLabels() {
  if (small()) { labels.forEach(l => l.style.transform = ''); return; }
  right.setFromMatrixColumn(camera.matrixWorld, 0);
  STAGES.forEach((s, i) => {
    v3.set(0, s.y, 0).addScaledVector(right, R(s.y) + 0.12).project(camera);
    const x = (v3.x * 0.5 + 0.5) * W, y = (-v3.y * 0.5 + 0.5) * H;
    labels[i].style.transform = `translate(${x + 14}px, ${y}px) translateY(-50%)`;
  });
}

let lastCap = -1;
function draw(t, dt) {
  pS += (p - pS) * Math.min(1, dt * 4 || 1);
  mxS += (mx - mxS) * Math.min(1, dt * 3 || 1);
  myS += (my - myS) * Math.min(1, dt * 3 || 1);
  lit = LIT_AT.map(a => (pS >= a ? 1 : 0));

  const az = -1.1 + pS * 1.2 + mxS * 0.35 + (reduce ? 0 : t * 0.00005);
  const pol = 1.02 + pS * 0.33 + myS * 0.1;
  const dist = small() ? 12.6 : 12.4;
  camera.position.set(dist * Math.sin(pol) * Math.cos(az), dist * Math.cos(pol) - 0.4, dist * Math.sin(pol) * Math.sin(az));
  camera.lookAt(0, -0.75, 0);
  camera.updateMatrixWorld();

  rings.forEach((r, i) => {
    r.amt += (lit[i] - r.amt) * Math.min(1, dt * 5 || 1);
    r.m.material.color.copy(off).lerp(r.on, r.amt);
    r.m.material.emissiveIntensity = r.amt * 0.55;
    labels[i].classList.toggle('on', !!lit[i]);
  });
  const all = lit.every(Boolean) ? 1 : 0;
  if (cap && all !== lastCap) {
    lastCap = all;
    cap.textContent = all ? 'Every layer built: more leads reach a real conversation.' : 'Without a system, leads leak out at every step.';
    cap.classList.toggle('on', !!all);
  }

  pulse = Math.max(0, pulse - dt * 1.8);
  orb.scale.setScalar(1 + pulse * 0.22);
  orb.material.emissiveIntensity = 0.45 + pulse * 0.6;
  halo.quaternion.copy(camera.quaternion);
  halo.scale.setScalar(1 + (1 - pulse) * 1.6);
  halo.material.opacity = pulse * 0.55;

  paint();
  renderer.render(scene, camera);
  placeLabels();
}

/* ---- loop, only while on screen ---- */
let running = false, visible = false, last = 0;
function loop(t) {
  if (!running) return;
  const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
  last = t;
  for (let i = 0; i < N; i++) step(P[i], dt);
  draw(t, dt);
  requestAnimationFrame(loop);
}
function sync() {
  const should = visible && !document.hidden && !reduce;
  if (should && !running) { running = true; last = performance.now(); requestAnimationFrame(loop); }
  if (!should) running = false;
}
new IntersectionObserver(es => { visible = es[0].isIntersecting; sync(); }, { rootMargin: '100px 0px' }).observe(sec);
document.addEventListener('visibilitychange', sync);

resize();
measure();
if (reduce) { for (let k = 0; k < 90; k++) P.forEach(q => step(q, 0.03)); }
draw(0, 0);
sec.classList.add('f3-ready');
