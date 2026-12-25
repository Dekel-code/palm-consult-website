// The block surface: a calm field of columns, either as a still picture or as the slow home page swell.
import * as THREE from 'three';
import { N, heights } from '../shared/pictures';

const LOW = new THREE.Color('#1d2940');
const MID = new THREE.Color('#2f6bff');
const TOP = new THREE.Color('#a6dcff');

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
  mesh.setColorAt(0, LOW);
  scene.add(mesh);
  const m = mesh.instanceMatrix.array;
  const colours = mesh.instanceColor.array;
  for (let i = 0; i < count; i++) {
    m[i * 16] = m[i * 16 + 10] = m[i * 16 + 15] = 1;
    m[i * 16 + 12] = ((i % cols) - (cols - 1) / 2) * gap;
    m[i * 16 + 14] = (Math.floor(i / cols) - (rows - 1) / 2) * gap;
  }
  const c = new THREE.Color();
  const put = (i, y, tint) => {
    m[i * 16 + 5] = 0.12 + y;
    if (tint < 0.5) c.lerpColors(LOW, MID, tint * 2);
    else c.lerpColors(MID, TOP, tint * 2 - 1);
    c.toArray(colours, i * 3);
  };
  return { renderer, scene, sun, mesh, m, count, put };
}

// One still picture on a square field, seen from the same angle every time.
export function drawPicture(canvas, name, { lift = 2.4, width, height, zoom = 1 }) {
  const s = setup(canvas, N, N, 0.25);
  s.renderer.shadowMap.enabled = true;
  s.renderer.shadowMap.type = THREE.PCFShadowMap;
  s.sun.castShadow = true;
  s.sun.shadow.mapSize.set(4096, 4096);
  Object.assign(s.sun.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 40 });
  s.sun.shadow.normalBias = 0.04;
  s.mesh.castShadow = s.mesh.receiveShadow = true;
  const h = heights(name);
  for (let i = 0; i < s.count; i++) s.put(i, h[i] * lift, h[i] > 0.02 ? 0.4 + h[i] * 0.42 : 0);
  const half = 9 / zoom;
  const camera = new THREE.OrthographicCamera((-half * width) / height, (half * width) / height, half, -half, 0.1, 100);
  camera.position.set(12, 17, 20);
  camera.lookAt(0, lift * 0.25, 0);
  s.renderer.setSize(width, height, false);
  s.renderer.render(s.scene, camera);
}

// The home page swell. Slow, low, and it does not react to scrolling or the cursor.
export function createSwell(canvas, { still = false } = {}) {
  const cols = 132;
  const rows = 72;
  const s = setup(canvas, cols, rows, 0.3);
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
  let raf = 0;
  let last = 0;
  let time = 4;
  let visible = true;

  const draw = () => {
    for (let i = 0; i < s.count; i++) {
      const x = s.m[i * 16 + 12];
      const z = s.m[i * 16 + 14];
      const y = 0.75 + 0.42 * Math.sin(x * 0.32 + time * 0.16) * Math.cos(z * 0.42 - time * 0.12) + 0.25 * Math.sin((x - z) * 0.5 + time * 0.2);
      s.put(i, Math.max(0, y), Math.max(0, (y - 0.92) * 1.25));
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
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
  io.observe(canvas);
  document.addEventListener('visibilitychange', run);

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener('visibilitychange', run);
    s.renderer.dispose();
  };
}
