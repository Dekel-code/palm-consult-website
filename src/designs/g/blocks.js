// The block surface: a calm field of columns, either as a still picture or as the slow home page swell.
import * as THREE from 'three';
import { N, heights } from '../shared/pictures';

const C = (h) => new THREE.Color(h);
const NAVY = { low: C('#1d2940'), mid: C('#2f6bff'), top: C('#a6dcff'), key: C('#3fd584') };
const BLUE = { low: C('#3a70f8'), mid: C('#12307e'), top: C('#12307e'), key: C('#ffffff') };

// lift: height of the tallest block. key: blocks at least this tall take the key colour.
export const PICTURES = {
  palm: { lift: 1.5, key: 0.05 },
  join: { lift: 2.6, key: 0.8, tone: BLUE },
  summit: { lift: 4.6, key: 0.9 },
  plan: { lift: 2.4, key: 0.9 },
  five: { lift: 4.6, key: 0.95 },
  one: { lift: 4, zoom: 1.35, key: 2 },
  two: { lift: 4, zoom: 1.35, key: 2 },
  four: { lift: 4, zoom: 1.35, key: 0.9 },
  keyhole: { lift: 1.6, key: 2 },
  video: { lift: 1.3, key: 0.8 },
  dial: { lift: 1.8, key: 0.6 },
  question: { lift: 1.8, key: 0.1, tone: BLUE },
  route: { lift: 4, key: 0.95 },
  steps: { lift: 5, key: 0.95 },
  envelope: { lift: 1.2, key: 0.7 },
};

function setup(canvas, cols, rows, gap) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false });
  renderer.setClearColor(0, 0);
  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight('#dfe8ff', '#0b1220', 1.9));
  const sun = new THREE.DirectionalLight('#ffffff', 2.4);
  sun.position.set(-8, 12, 3);
  scene.add(sun);
  const count = cols * rows;
  const mesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(gap * 0.88, 1, gap * 0.88).translate(0, 0.5, 0),
    new THREE.MeshLambertMaterial(),
    count
  );
  mesh.frustumCulled = false;
  mesh.setColorAt(0, NAVY.low);
  scene.add(mesh);
  const m = mesh.instanceMatrix.array;
  const colours = mesh.instanceColor.array;
  for (let i = 0; i < count; i++) {
    m[i * 16] = m[i * 16 + 10] = m[i * 16 + 15] = 1;
    m[i * 16 + 12] = ((i % cols) - (cols - 1) / 2) * gap;
    m[i * 16 + 14] = (Math.floor(i / cols) - (rows - 1) / 2) * gap;
  }
  const c = new THREE.Color();
  const put = (i, y, tint, tone = NAVY, key = 0) => {
    m[i * 16 + 5] = 0.12 + y;
    if (tint < 0.5) c.lerpColors(tone.low, tone.mid, tint * 2);
    else c.lerpColors(tone.mid, tone.top, tint * 2 - 1);
    if (key) c.lerp(tone.key, key);
    c.toArray(colours, i * 3);
  };
  return { renderer, scene, sun, mesh, m, count, put };
}

const smooth = (t) => t * t * (3 - 2 * t);
let board;

// Draws one picture on a square board, always from the same angle. progress 0 is a flat board,
// 1 the finished picture; the blocks rise in a sweep from the near corner. All pictures share a renderer.
export function drawPicture(name, width, height, progress = 1) {
  if (!board) {
    board = setup(document.createElement('canvas'), N, N, 0.25);
    const { renderer, sun, mesh } = board;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 40 });
    sun.shadow.normalBias = 0.04;
    mesh.castShadow = mesh.receiveShadow = true;
    board.camera = new THREE.OrthographicCamera();
    board.size = '';
  }
  const { renderer, scene, mesh, camera, put, count } = board;
  const { lift, zoom = 1, key, tone = NAVY } = PICTURES[name];
  const h = heights(name);
  for (let i = 0; i < count; i++) {
    const order = ((i % N) + (N - 1 - Math.floor(i / N))) / (2 * N - 2);
    const p = smooth(Math.min(1, Math.max(0, progress * 1.7 - order * 0.7)));
    const tint = h[i] > 0.02 ? (0.4 + h[i] * 0.42) * p : 0;
    put(i, h[i] * lift * p, tint, tone, h[i] >= key ? p : 0);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.instanceColor.needsUpdate = true;
  const half = 7.2 / zoom;
  Object.assign(camera, { left: (-half * width) / height, right: (half * width) / height, top: half, bottom: -half, near: 0.1, far: 100 });
  camera.position.set(12, 17, 20);
  camera.lookAt(0, lift * 0.25, 0);
  camera.updateProjectionMatrix();
  if (board.size !== `${width}x${height}`) {
    renderer.setSize(width, height, false);
    board.size = `${width}x${height}`;
  }
  renderer.render(scene, camera);
  return renderer.domElement;
}

// Builds a picture once, when it first comes into view, and then leaves it still.
// Returns a clean-up function, or null where the ready-made image should stay instead.
export function buildOnView(canvas, name, onReady) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(canvas.clientWidth * ratio);
  const height = Math.round(canvas.clientHeight * ratio);
  if (!width || !height) return null;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const draw = (p) => {
    const src = drawPicture(name, width, height, p);
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(src, 0, 0);
  };
  draw(0);
  onReady();
  let raf = 0;
  let start = 0;
  const step = (t) => {
    start ||= t;
    const p = Math.min(1, (t - start) / 1900);
    draw(p);
    if (p < 1) raf = requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      raf = requestAnimationFrame(step);
    },
    { threshold: 0.3 }
  );
  io.observe(canvas);
  return () => {
    io.disconnect();
    cancelAnimationFrame(raf);
  };
}

// The home page swell. Slow and low; the blocks near the cursor rise a little and turn green.
export function createSwell(canvas, { still = false } = {}) {
  const cols = 132;
  const rows = 72;
  const s = setup(canvas, cols, rows, 0.3);
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  let raf = 0;
  let last = 0;
  let time = 4;
  let visible = true;

  const pointer = new THREE.Vector2(9, 9);
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.8);
  const aim = new THREE.Vector3();
  const spot = new THREE.Vector3(0, 0, 0);
  let glow = 0;

  const draw = () => {
    ray.setFromCamera(pointer, camera);
    const over = Math.abs(pointer.x) <= 1 && Math.abs(pointer.y) <= 1 && ray.ray.intersectPlane(plane, aim);
    if (over) spot.lerp(aim, glow < 0.05 ? 1 : 0.08);
    glow += ((over ? 1 : 0) - glow) * 0.05;
    for (let i = 0; i < s.count; i++) {
      const x = s.m[i * 16 + 12];
      const z = s.m[i * 16 + 14];
      const y = 0.75 + 0.42 * Math.sin(x * 0.32 + time * 0.16) * Math.cos(z * 0.42 - time * 0.12) + 0.25 * Math.sin((x - z) * 0.5 + time * 0.2);
      const near = glow * Math.exp(-((x - spot.x) ** 2 + (z - spot.z) ** 2) / 3.2);
      s.put(i, Math.max(0, y) + near * 0.55, Math.max(0, (y - 0.92) * 1.25), NAVY, near * 0.85);
    }
    s.mesh.instanceMatrix.needsUpdate = true;
    s.mesh.instanceColor.needsUpdate = true;
    s.renderer.render(s.scene, camera);
  };
  const step = (t) => {
    raf = requestAnimationFrame(step);
    if (t - last < 30) return;
    time += Math.min(0.05, (t - last) / 1000);
    last = t;
    draw();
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
    const far = Math.max(1, Math.min(1.25, 1.4 / camera.aspect));
    camera.position.set(3 * far, 7.5 * far, 19 * far);
    camera.lookAt(0, 0.4, 0);
    camera.updateProjectionMatrix();
    draw();
  };
  const onPointer = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
  };
  if (!still && window.matchMedia('(hover: hover)').matches) window.addEventListener('pointermove', onPointer, { passive: true });
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
  io.observe(canvas);
  document.addEventListener('visibilitychange', run);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', run);
    s.renderer.dispose();
  };
}
