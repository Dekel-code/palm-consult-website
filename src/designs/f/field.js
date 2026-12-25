// A field of columns. Each scene is a small black-and-white drawing; the columns under the
// drawing rise and take the accent colour, so the field turns from one picture into the next.
import * as THREE from 'three';
import { N, heights } from '../shared/pictures';

const COUNT = N * N;
const GAP = 0.25;

/* ---------- light, colour and camera for each scene ---------- */
const LIGHT = { ground: '#e6e9ee', base: '#fbfcfe', accent: '#0a43ff', ink: 0 };
const BLUE = { ground: '#0a3df0', base: '#2757ff', accent: '#ffffff', ink: 1 };
const NIGHT = { ground: '#0a1020', base: '#1b2540', accent: '#f2f5ff', ink: 1 };
const HIGH = { cam: [3, 15.5, 12.5], look: [0, 0, 0.4], shift: 0.27, far: 1.22 };
const LOW = { cam: [9, 7.2, 14.5], look: [0, 1.1, 0], shift: 0.22 };
// `far` steps the camera back, `shift` moves the picture aside so the words stay on clear ground.
const s = (pic, tone, { cam, look, shift, far = 1 }, lift = 1) => ({
  pic, ...tone, look, shift, lift, cam: cam.map((v, i) => look[i] + (v - look[i]) * far),
});

export const VIEWS = {
  home: [
    s('waves', LIGHT, { cam: [8, 7.5, 14], look: [0, 0.6, 0], shift: 0.14 }, 0),
    s('palm', LIGHT, HIGH, 1.7),
    s('join', BLUE, { ...LOW, far: 1.5, shift: 0.26 }, 2.7),
    s('summit', NIGHT, { cam: [10, 8.2, 14.5], look: [0, 1.7, 0], shift: 0.27, far: 1.5 }, 5.2),
  ],
  about: [
    s('plan', BLUE, { cam: [6, 12.5, 13], look: [0, 0.3, 0], shift: 0.29, far: 1.5 }, 2.6),
    s('five', LIGHT, { cam: [-3, 6, 17], look: [0, 2, 0], shift: 0.27, far: 1.5 }, 5.6),
    s('three', NIGHT, { cam: [0, 8.5, 20], look: [0, 1.3, 0], shift: 0, far: 1.35 }, 3.6),
  ],
  services: [
    s('keyhole', LIGHT, HIGH, 2),
    s('play', LIGHT, HIGH, 2),
    s('clock', NIGHT, HIGH, 2),
    s('question', BLUE, HIGH, 2),
  ],
  training: [s('play', BLUE, HIGH, 2), s('waves', LIGHT, { ...LOW, shift: -0.26 }, 0)],
  care: [s('clock', NIGHT, HIGH, 2), s('waves', NIGHT, { ...LOW, shift: -0.26 }, 0)],
  join: [s('envelope', BLUE, { ...HIGH, cam: [2, 15, 15], shift: -0.24, look: [0, 0, 0.6], far: 1.75 }, 1.5)],
};
const C = (h) => new THREE.Color(h);
const PARSED = Object.fromEntries(
  Object.entries(VIEWS).map(([k, l]) => [k, l.map((v) => ({ ...v, ground: C(v.ground), base: C(v.base), accent: C(v.accent) }))])
);
export const toneOf = (view, i) => VIEWS[view]?.[i] || LIGHT;

export function createField(canvas, { still = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  scene.background = C('#e6e9ee');
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 120);

  scene.add(new THREE.HemisphereLight('#ffffff', '#c4cbdc', 1.75));
  const sun = new THREE.DirectionalLight('#ffffff', 2.1);
  sun.position.set(-9, 13, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 40 });
  sun.shadow.normalBias = 0.04;
  scene.add(sun);

  const groundMat = new THREE.MeshLambertMaterial({ color: '#fff' });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 160).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.16 }));
  ground.position.y = -0.02;
  ground.receiveShadow = true;
  scene.add(ground);

  const geo = new THREE.BoxGeometry(GAP * 0.92, 1, GAP * 0.92).translate(0, 0.5, 0);
  const mesh = new THREE.InstancedMesh(geo, groundMat, COUNT);
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  scene.add(mesh);
  const m = mesh.instanceMatrix.array;
  mesh.setColorAt(0, C('#fff'));
  const colours = mesh.instanceColor.array;
  const px = new Float32Array(COUNT);
  const pz = new Float32Array(COUNT);
  const order = new Float32Array(COUNT);
  const now = new Float32Array(COUNT);
  const tint = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    px[i] = ((i % N) - (N - 1) / 2) * GAP;
    pz[i] = (Math.floor(i / N) - (N - 1) / 2) * GAP;
    order[i] = Math.hypot(px[i] + 8, pz[i] - 8) / 22.6;
    m[i * 16] = m[i * 16 + 10] = m[i * 16 + 15] = 1;
    m[i * 16 + 12] = px[i];
    m[i * 16 + 14] = pz[i];
  }

  let frames = PARSED.home;
  let progress = 0;
  let first = true;
  let dirty = true;
  let raf = 0;
  let last = 0;
  let time = 3;
  let paused = false;
  let w = 1;
  let h = 1;
  const pointer = new THREE.Vector2(9, 9);
  const hit = new THREE.Vector3(99, 0, 99);
  const aim = new THREE.Vector3(99, 0, 99);
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const cur = { cam: [8, 7.5, 14], look: [0, 0.6, 0], shift: 0.14, ground: C('#e6e9ee'), base: C('#fff'), accent: C('#0a43ff') };
  const goalC = C('#fff');
  const look = new THREE.Vector3();
  const ease = (t) => t * t * (3 - 2 * t);

  function frame(dt) {
    const i = Math.min(frames.length - 1, Math.floor(progress));
    const j = Math.min(frames.length - 1, i + 1);
    const A = frames[i];
    const B = frames[j];
    const t = progress - i;
    const k = first || still ? 1 : 1 - Math.exp(-dt * 5);
    const e = ease(t);
    ['cam', 'look'].forEach((n) => cur[n].forEach((v, q) => (cur[n][q] = v + (A[n][q] + (B[n][q] - A[n][q]) * e - v) * k)));
    cur.shift += (A.shift + (B.shift - A.shift) * e - cur.shift) * k;
    ['ground', 'base', 'accent'].forEach((n) => cur[n].lerp(goalC.copy(A[n]).lerp(B[n], e), k));
    scene.background.copy(cur.ground);

    const portrait = w / h < 0.95;
    const pull = portrait ? 1.62 : Math.max(1, 1.45 / (w / h));
    look.set(...cur.look);
    camera.position.set(...cur.cam).sub(look).multiplyScalar(pull).add(look);
    camera.lookAt(look);
    camera.aspect = w / h;
    camera.setViewOffset(w, h, portrait ? 0 : -cur.shift * w, portrait ? -0.2 * h : 0, w, h);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    ray.setFromCamera(pointer, camera);
    if (Math.abs(pointer.x) <= 1 && ray.ray.intersectPlane(plane, aim)) hit.lerp(aim, first ? 1 : 0.12);

    const ha = heights(A.pic);
    const hb = heights(B.pic);
    const waveA = A.pic === 'waves';
    const waveB = B.pic === 'waves';
    const { base, accent } = cur;
    for (let q = 0; q < COUNT; q++) {
      const x = px[q];
      const z = pz[q];
      // The change sweeps across the field from one corner.
      const local = ease(Math.min(1, Math.max(0, t * 1.7 - order[q] * 0.7)));
      let wave = 0;
      if (waveA || waveB) {
        wave = 0.95 + 0.62 * Math.sin(x * 0.55 + time * 0.5) * Math.cos(z * 0.48 - time * 0.38) + 0.34 * Math.sin((x + z) * 0.95 + time * 0.7);
      }
      const a = waveA ? wave : ha[q] * A.lift;
      const b = waveB ? wave : hb[q] * B.lift;
      const near = Math.exp(-((x - hit.x) ** 2 + (z - hit.z) ** 2) / 2.6);
      const y = a + (b - a) * local + near * 1.15;
      const ta = waveA ? Math.max(0, (wave - 1.42) * 2.4) : Math.min(1, ha[q] * 6);
      const tb = waveB ? Math.max(0, (wave - 1.42) * 2.4) : Math.min(1, hb[q] * 6);
      const c = Math.min(1, ta + (tb - ta) * local + (waveA || waveB ? near * 0.9 : near * 0.35));
      now[q] += (y - now[q]) * (k === 1 ? 1 : Math.min(1, k * 1.8));
      tint[q] += (c - tint[q]) * (k === 1 ? 1 : Math.min(1, k * 1.8));
      m[q * 16 + 5] = 0.1 + Math.max(0, now[q]);
      const g = tint[q];
      colours[q * 3] = base.r + (accent.r - base.r) * g;
      colours[q * 3 + 1] = base.g + (accent.g - base.g) * g;
      colours[q * 3 + 2] = base.b + (accent.b - base.b) * g;
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    first = false;
    renderer.render(scene, camera);
  }

  const step = (t) => {
    raf = requestAnimationFrame(step);
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    if (still && !dirty) return;
    dirty = false;
    if (!still) time += dt;
    frame(dt);
  };
  const resize = () => {
    w = canvas.clientWidth || window.innerWidth;
    h = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 700 ? 2 : 1.6));
    renderer.setSize(w, h, false);
    dirty = true;
  };
  const onPointer = (e) => pointer.set((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
  const onVisible = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden && !paused) raf = requestAnimationFrame(step);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  if (!still) window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', onVisible);
  onVisible();

  return {
    setView(name) { frames = PARSED[name] || PARSED.home; progress = 0; dirty = true; },
    setProgress(p) { if (p !== progress) { progress = p; dirty = true; } },
    setPaused(p) { if (p !== paused) { paused = p; onVisible(); } },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisible);
      renderer.dispose();
    },
  };
}
