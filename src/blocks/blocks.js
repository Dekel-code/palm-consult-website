// The block surface: square boards of columns that build a picture, and the slow landscape on the home page.
import * as THREE from 'three';
import { N, heights } from './pictures';

const COUNT = N * N;
const C = (h) => new THREE.Color(h);

// low: the empty board. mid to top: raised blocks, by height. key: the block that matters most.
const TONES = {
  night: { low: C('#1b2740'), mid: C('#2f6bff'), top: C('#9ad6ff'), key: C('#3fd584') },
  day: { low: C('#d9e3f0'), mid: C('#2f6bff'), top: C('#8cc4ff'), key: C('#22b871'), fine: true },
  blue: { low: C('#3a70f8'), mid: C('#12307e'), top: C('#12307e'), key: C('#ffffff') },
};

const ROW = [64, 22];
const TILE = [40, 40];
// lift: height of the tallest block. key: blocks at least this tall take the key colour.
// size: columns and rows of the board, where it is smaller than the full 64 x 64.
export const PICTURES = {
  palm: { lift: 1.5, key: 0.05 },
  join: { lift: 2.6, key: 0.8, tone: 'blue' },
  peak: { lift: 4.8, key: 0.95 },
  plan: { lift: 2.4, key: 0.9 },
  five: { lift: 4.6, key: 0.95, zoom: 1.28, size: ROW },
  one: { lift: 4, key: 2, zoom: 1.4, size: TILE },
  two: { lift: 4, key: 2, zoom: 1.4, size: TILE },
  four: { lift: 4, key: 0.9, zoom: 1.4, size: TILE },
  keyhole: { lift: 1.6, key: 2 },
  video: { lift: 1.3, key: 0.8 },
  dial: { lift: 1.8, key: 0.6 },
  question: { lift: 1.8, key: 0.1, tone: 'blue' },
  route: { lift: 4, key: 0.95 },
  steps: { lift: 5, key: 0.95 },
  envelope: { lift: 1.2, key: 0.7 },
  target: { lift: 2.6, key: 0.9 },
  flow: { lift: 3, key: 0.9 },
  report: { lift: 1.9, key: 0.9 },
  academy: { lift: 1.9, key: 0.9 },
  manual: { lift: 1.6, key: 0.9 },
};

/* ---------- surfaces ---------- */

// Joints are drawn on the blocks, so there are no gaps to look through and the lines stay smooth far away.
function texture(paint) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  paint(cv.getContext('2d'));
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function setup(canvas, cols, rows, gap) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0, 0);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight('#e6eeff', '#1a2436', 2.1));
  const sun = new THREE.DirectionalLight('#ffffff', 2.3);
  sun.position.set(-8, 12, 3);
  scene.add(sun);

  const top = (joint) =>
    texture((c) => {
      c.fillStyle = joint;
      c.fillRect(0, 0, 64, 64);
      c.fillStyle = '#fff';
      c.fillRect(3, 3, 58, 58);
    });
  const side = texture((c) => {
    const g = c.createLinearGradient(0, 0, 0, 64);
    g.addColorStop(0, '#fff');
    g.addColorStop(1, '#8a8a8a');
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
    c.fillStyle = 'rgb(0 0 0 / 0.28)';
    c.fillRect(0, 0, 2.5, 64);
    c.fillRect(61.5, 0, 2.5, 64);
  });
  const wall = new THREE.MeshLambertMaterial({ map: side });
  const roof = new THREE.MeshLambertMaterial({ map: top('#8d8d8d') });
  const count = cols * rows;
  const mesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(gap, 1, gap).translate(0, 0.5, 0),
    [wall, wall, roof, roof, wall, wall],
    count
  );
  mesh.frustumCulled = false;
  mesh.setColorAt(0, TONES.night.low);
  scene.add(mesh);

  const m = mesh.instanceMatrix.array;
  const colours = mesh.instanceColor.array;
  for (let i = 0; i < count; i++) {
    m[i * 16] = m[i * 16 + 10] = m[i * 16 + 15] = 1;
    m[i * 16 + 12] = ((i % cols) - (cols - 1) / 2) * gap;
    m[i * 16 + 14] = (Math.floor(i / cols) - (rows - 1) / 2) * gap;
  }
  const c = new THREE.Color();
  // tint 0 to 1 runs from the empty board to the tallest block; shade darkens corners.
  const put = (i, y, tint, tone, key = 0, shade = 1) => {
    m[i * 16 + 5] = 0.12 + y;
    if (tint < 0.5) c.lerpColors(tone.low, tone.mid, tint * 2);
    else c.lerpColors(tone.mid, tone.top, tint * 2 - 1);
    if (key) c.lerp(tone.key, key);
    c.multiplyScalar(shade).toArray(colours, i * 3);
  };
  const render = (camera) => {
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    renderer.render(scene, camera);
  };
  return { renderer, scene, sun, mesh, m, count, put, render, roof, joints: [roof.map, top('#c9c9c9')] };
}

/* ---------- boards ---------- */

const smooth = (t) => t * t * (3 - 2 * t);
const clamp = (t) => Math.min(1, Math.max(0, t));

// Blocks beside a taller neighbour sit in its shade.
function shading(y) {
  const out = new Float32Array(COUNT).fill(1);
  for (let r = 0; r < N; r++) {
    for (let q = 0; q < N; q++) {
      const i = r * N + q;
      let sum = 0;
      for (let dr = -3; dr <= 3; dr++) {
        for (let dq = -3; dq <= 3; dq++) {
          const a = r + dr;
          const b = q + dq;
          if ((!dr && !dq) || a < 0 || b < 0 || a >= N || b >= N) continue;
          sum += Math.min(1.5, Math.max(0, y[a * N + b] - y[i])) / (dr * dr + dq * dq);
        }
      }
      out[i] = 1 - Math.min(0.42, sum * 0.075);
    }
  }
  return out;
}

// The drawings have soft edges, which would leave crumbs around every shape. Each soft cell joins the
// taller or the lower of its neighbours, whichever is closer.
function crisp(h) {
  const cells = {};
  for (const v of h) cells[v] = (cells[v] || 0) + 1;
  const solid = (v) => cells[v] > 30;
  return h.map((v, i) => {
    if (solid(v)) return v;
    let low = 1;
    let high = 0;
    for (let r = Math.floor(i / N) - 1; r <= Math.floor(i / N) + 1; r++) {
      for (let q = (i % N) - 1; q <= (i % N) + 1; q++) {
        if (r < 0 || q < 0 || r >= N || q >= N || !solid(h[r * N + q])) continue;
        low = Math.min(low, h[r * N + q]);
        high = Math.max(high, h[r * N + q]);
      }
    }
    if (low > high) return v;
    return v > (low + high) / 2 ? high : low;
  });
}

// Turns a height map (0 to 1) into what a board needs to show it.
function state(h, { lift, key, zoom = 1, size = [N, N] }) {
  const y = new Float32Array(COUNT);
  const tint = new Float32Array(COUNT);
  const accent = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    y[i] = h[i] * lift;
    tint[i] = h[i] > 0.02 ? 0.4 + h[i] * 0.42 : 0;
    accent[i] = h[i] >= key ? 1 : 0;
  }
  return { y, tint, accent, shade: shading(y), look: lift * 0.25, zoom, size };
}

const FLAT = (like) => ({
  y: new Float32Array(COUNT),
  tint: new Float32Array(COUNT),
  accent: new Float32Array(COUNT),
  shade: new Float32Array(COUNT).fill(1),
  look: like.look,
  zoom: like.zoom,
  size: like.size,
});

const states = {};
const picture = (name) => (states[name] ||= state(crisp(heights(name)), PICTURES[name]));

let shared;
// All boards share one renderer, which hands its canvas over after each drawing.
function studio() {
  if (shared) return shared;
  const s = setup(document.createElement('canvas'), N, N, 0.25);
  s.renderer.shadowMap.enabled = true;
  s.renderer.shadowMap.type = THREE.PCFShadowMap;
  s.sun.castShadow = true;
  s.sun.shadow.mapSize.set(2048, 2048);
  Object.assign(s.sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 40 });
  s.sun.shadow.normalBias = 0.05;
  s.mesh.castShadow = s.mesh.receiveShadow = true;
  s.camera = new THREE.OrthographicCamera();
  s.size = '';
  shared = s;
  return s;
}

const mix = (a, b, t) => a + (b - a) * t;
// How far block i has come. The change sweeps across the board from the near corner.
const arrived = (i, progress) => {
  const order = ((i % N) + (N - 1 - Math.floor(i / N))) / (2 * N - 2);
  return smooth(clamp(progress * 1.7 - order * 0.7));
};

// Draws a board on its way from one state to another.
function draw(from, to, progress, tone, width, height) {
  const s = studio();
  const { renderer, camera } = s;
  const [cols, rows] = to.size;
  s.roof.map = s.joints[tone.fine ? 1 : 0];
  for (let i = 0; i < COUNT; i++) {
    const t = arrived(i, progress);
    const outside = Math.abs((i % N) - N / 2 + 0.5) > cols / 2 || Math.abs(Math.floor(i / N) - N / 2 + 0.5) > rows / 2;
    s.m[i * 16 + 13] = outside ? -90 : 0;
    s.put(
      i,
      mix(from.y[i], to.y[i], t),
      mix(from.tint[i], to.tint[i], t),
      tone,
      mix(from.accent[i], to.accent[i], t),
      mix(from.shade[i], to.shade[i], t)
    );
  }
  const e = smooth(progress);
  const half = 7.2 / mix(from.zoom, to.zoom, e);
  const look = mix(from.look, to.look, e);
  Object.assign(camera, { left: (-half * width) / height, right: (half * width) / height, top: half, bottom: -half, near: 0.1, far: 100 });
  camera.position.set(12, 17, 20);
  camera.lookAt(0, look, 0);
  camera.updateProjectionMatrix();
  if (s.size !== `${width}x${height}`) {
    renderer.setSize(width, height, false);
    s.size = `${width}x${height}`;
  }
  s.render(camera);
  return renderer.domElement;
}

// The finished picture at a given size. Not used on the site: it made the pictures in ./stills.
export function drawStill(name, width, height, tone = PICTURES[name].tone || 'night') {
  const s = picture(name);
  return draw(s, s, 1, TONES[tone], width, height);
}

const same = (a, b) => a.every((v, i) => v === b[i]);

// Five columns whose heights answer the self-check: 0 no answer, 1 not yet, 2 partly, 3 yes.
function levels(answers) {
  const h = new Float32Array(COUNT);
  answers.forEach((a, k) => {
    const v = [0.05, 0.24, 0.55, 1][a];
    for (let r = 28; r < 36; r++) for (let q = 0; q < 8; q++) h[r * N + 4 + k * 12 + q] = v;
  });
  return state(h, PICTURES.five);
}

// What a board can show: a picture by its name, or a list of answers from the self-check
const board = (what) => (Array.isArray(what) ? levels(what) : picture(what));

// A board on the page. It starts flat, builds once it is in view, and moves again only when its content
// changes. With still set, changes show at once. Throws where WebGL is missing.
export function createBoard(canvas, first, { tone, still = false } = {}) {
  studio();
  const colours = TONES[tone || PICTURES[first]?.tone || 'night'];
  const ctx = canvas.getContext('2d');
  let to = board(first);
  let from = FLAT(to);
  let progress = 0;
  let seen = false;
  let near = false;
  let raf = 0;
  let start = 0;
  let time = 1900;

  const paint = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const src = draw(from, to, progress, colours, width, height);
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(src, 0, 0);
  };
  const step = (t) => {
    start ||= t;
    progress = still ? 1 : Math.min(1, (t - start) / time);
    paint();
    if (progress < 1) raf = requestAnimationFrame(step);
  };
  const play = () => {
    cancelAnimationFrame(raf);
    start = 0;
    raf = requestAnimationFrame(step);
  };
  // Draw the flat board shortly before it scrolls into view, and build once a third of it shows.
  const ahead = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      near = true;
      ahead.disconnect();
      if (still) progress = 1;
      paint();
    },
    { rootMargin: '400px 0px' }
  );
  const inView = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      seen = true;
      inView.disconnect();
      play();
    },
    { threshold: 0.3 }
  );
  const resized = new ResizeObserver(() => near && progress >= 1 && paint());
  ahead.observe(canvas);
  inView.observe(canvas);
  resized.observe(canvas);

  return {
    show(next) {
      const target = board(next);
      if (target === to || (target.look === to.look && same(target.y, to.y))) return;
      if (!seen) {
        to = target;
        from = FLAT(to);
        return;
      }
      // Continue from whatever is on the board now.
      const now = FLAT(to);
      for (let i = 0; i < COUNT; i++) {
        const t = arrived(i, progress);
        for (const k of ['y', 'tint', 'accent', 'shade']) now[k][i] = mix(from[k][i], to[k][i], t);
      }
      const e = smooth(progress);
      now.look = mix(from.look, to.look, e);
      now.zoom = mix(from.zoom, to.zoom, e);
      from = now;
      to = target;
      progress = 0;
      time = 900;
      play();
    },
    dispose() {
      cancelAnimationFrame(raf);
      ahead.disconnect();
      inView.disconnect();
      resized.disconnect();
    },
  };
}

/* ---------- the landscape on the home page ---------- */

// Ground that climbs to a summit on the right. It moves slowly; blocks near the cursor rise and turn green.
export function createLandscape(canvas, { still = false } = {}) {
  const cols = 150;
  const rows = 84;
  const s = setup(canvas, cols, rows, 0.3);
  s.scene.fog = new THREE.Fog('#0a101b', 20, 37);
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  let raf = 0;
  let last = 0;
  let time = 4;
  let visible = true;

  // The part of the shape that never changes
  const land = new Float32Array(s.count);
  const peak = new Float32Array(s.count);
  const calm = new Float32Array(s.count);
  for (let i = 0; i < s.count; i++) {
    const x = s.m[i * 16 + 12];
    const z = s.m[i * 16 + 14];
    const d = Math.hypot((x - 6.4) / 8, (z + 4.5) / 6.6);
    land[i] = 5.3 * clamp(1 - d) ** 1.55;
    peak[i] = smooth(clamp((0.2 - d) / 0.09));
    calm[i] = 0.3 + 0.7 * smooth(clamp((x + 8) / 12));
  }

  const pointer = new THREE.Vector2(9, 9);
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.8);
  const aim = new THREE.Vector3();
  const spot = new THREE.Vector3();
  let glow = 0;

  const paint = () => {
    ray.setFromCamera(pointer, camera);
    const over = Math.abs(pointer.x) <= 1 && Math.abs(pointer.y) <= 1 && ray.ray.intersectPlane(plane, aim);
    if (over) spot.lerp(aim, glow < 0.05 ? 1 : 0.08);
    glow += ((over ? 1 : 0) - glow) * 0.05;
    for (let i = 0; i < s.count; i++) {
      const x = s.m[i * 16 + 12];
      const z = s.m[i * 16 + 14];
      const swell = 0.62 + 0.36 * Math.sin(x * 0.32 + time * 0.16) * Math.cos(z * 0.42 - time * 0.12) + 0.22 * Math.sin((x - z) * 0.5 + time * 0.2);
      const y = Math.max(0, swell) + land[i];
      const near = glow * Math.exp(-((x - spot.x) ** 2 + (z - spot.z) ** 2) / 3.2);
      const tint = calm[i] * Math.max(0, (y - 0.75) * 0.4 + Math.max(0, swell - 0.8) * 0.6);
      s.put(i, y + near * 0.55, Math.min(0.95, tint), TONES.night, Math.max(peak[i], near * 0.85));
    }
    s.render(camera);
  };
  const step = (t) => {
    raf = requestAnimationFrame(step);
    if (t - last < 30) return;
    time += Math.min(0.05, (t - last) / 1000);
    last = t;
    paint();
  };
  const run = () => {
    cancelAnimationFrame(raf);
    if (!still && visible && !document.hidden) raf = requestAnimationFrame(step);
  };
  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    s.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    s.renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const side = Math.min(5.6, Math.max(0, (1.7 - w / h) * 5)); // narrow screens look towards the summit
    camera.position.set(1 + side, 7.4, 19.5);
    camera.lookAt(side, 1.9, 0);
    camera.updateProjectionMatrix();
    paint();
  };
  const onPointer = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
  };
  if (!still && window.matchMedia('(hover: hover)').matches) window.addEventListener('pointermove', onPointer, { passive: true });
  const resized = new ResizeObserver(resize);
  resized.observe(canvas);
  const inView = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    run();
  });
  inView.observe(canvas);
  document.addEventListener('visibilitychange', run);

  return () => {
    cancelAnimationFrame(raf);
    resized.disconnect();
    inView.disconnect();
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', run);
    s.renderer.dispose();
  };
}
