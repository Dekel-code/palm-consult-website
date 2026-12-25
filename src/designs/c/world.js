// A small procedural 3D world: one island, five palms, sea, sky and a lighthouse.
// The page moves between "frames" (camera, light, colours, palm growth) as it scrolls.
import * as THREE from 'three';

const col = (hex) => new THREE.Color(hex);
const PALMS = 5;

/* ---------- frames ---------- */
const BASE = {
  cam: [0, 1.5, 11], look: [0, 2.6, 0], fov: 38, shift: 0,
  top: '#ff4d3d', low: '#ffb08a', deep: '#c22a3f', shallow: '#ff8f6b', foam: '#fff1dc',
  sand: '#ffd08a', leaf: '#0f8a4c', sun: [0.12, 0.16, -1], sunSize: 0.2, sunCol: '#ffe45c',
  night: 0, light: 1, width: 1, tower: 0,
  grow: [0, 0, 0.5, 0, 0], x: [-5, -2.6, 0, 2.3, 5], lean: [0.2, -0.2, 0.5, -0.9, 0.2],
};
const f = (over) => ({ ...BASE, ...over });

const CORAL = {};
const LAGOON = { top: '#00b3c7', low: '#b8fbe6', deep: '#0085a8', shallow: '#4fe3d0', foam: '#ffffff', sand: '#ffe3a6', leaf: '#12a150', sunCol: '#fff6b0' };
const LEMON = { top: '#ffb800', low: '#ffe98a', deep: '#0a8f8a', shallow: '#4fd6b4', foam: '#fffbe0', sand: '#ffd27a', leaf: '#0c8f4a', sunCol: '#ff5a36' };
const PINK = { top: '#ff6fae', low: '#ffd3de', deep: '#1467c9', shallow: '#59c6f5', foam: '#ffffff', sand: '#ffe0b0', leaf: '#0a9a55', sunCol: '#fff3a3' };
const NIGHT = { top: '#04152f', low: '#0f5a78', deep: '#04203b', shallow: '#0f6f86', foam: '#9fe8e6', sand: '#8a86a0', leaf: '#0b6a55', sunCol: '#f6f3d6', night: 1, light: 0.55, tower: 1 };
const DEEP = { ...LAGOON, deep: '#00537a', shallow: '#19c7c0' };

const BARS = { x: [-4.4, -2.2, 0, 2.2, 4.4], lean: [0.1, 0.1, 0.1, 0.1, 0.1], width: 1.5 };

export const VIEWS = {
  home: [
    f({ ...CORAL, cam: [0, 1.1, 10.5], look: [0, 2.35, 0], shift: 0.22, grow: [0, 0, 0.55, 0, 0] }),
    f({ ...LAGOON, cam: [-5, 1.8, 9], look: [0, 2.8, 0], shift: -0.24, sun: [0.5, 0.42, -1], sunSize: 0.11, grow: [0, 0, 0.95, 0.12, 0] }),
    f({ ...LEMON, cam: [1, 2, 12.5], look: [1.1, 3.1, 0], shift: 0.2, sun: [0.03, 0.2, -1], sunSize: 0.27, grow: [0, 0, 1, 0.98, 0], lean: [0.2, -0.2, 0.35, -0.75, 0.2] }),
    f({ ...DEEP, cam: [0.6, 13.5, 3.2], look: [0.6, 0, 0.2], shift: 0.24, fov: 42, sun: [0.5, 0.9, 0.4], sunSize: 0.01, grow: [0, 0, 1.45, 0.6, 0], lean: [0.2, -0.2, 0.2, 0.5, 0.2] }),
  ],
  about: [
    f({ ...PINK, cam: [0, 1, 12], look: [1.4, 3, 0], shift: 0.23, sun: [0.13, 0.2, -1], sunSize: 0.24, x: [-5, -2, 0, 1.9, 4], lean: [0, 0, -0.3, 0.4, 0.9], grow: [0, 0, 0.42, 1.15, 0.5] }),
    f({ ...LEMON, ...BARS, cam: [0, 1.7, 15], look: [0, 2.2, 0], shift: 0.2, sun: [0.22, 0.16, -1], sunSize: 0.2, grow: [0.35, 0.55, 0.78, 1.02, 1.3] }),
    f({ ...LAGOON, ...BARS, cam: [0, 2.4, 22], look: [0, 5.9, 0], shift: 0, sun: [0.5, 0.5, -1], sunSize: 0.1, grow: [1, 1.1, 1.3, 1.1, 1] }),
  ],
  services: [
    f({ ...CORAL, cam: [3, 0.8, 9], look: [0, 3, 0], shift: 0.27, grow: [0, 0, 1, 0, 0], sun: [-0.24, 0.2, -1], sunSize: 0.25 }),
    f({ ...LAGOON, cam: [4, 1.5, 9], look: [0, 2.8, 0], shift: 0.22, grow: [0, 0, 1.05, 0.5, 0], sun: [-0.2, 0.42, -1], sunSize: 0.12 }),
    f({ ...NIGHT, cam: [6, 1.6, 8.5], look: [-1, 2.8, -1], shift: 0.12, grow: [0, 0, 1.05, 0.5, 0], sun: [-0.2, 0.42, -1], sunSize: 0.1 }),
    f({ ...PINK, cam: [0, 5, 14], look: [0.6, 2.2, 0], shift: 0.25, x: [-5, -2.6, 0, 2, 4], width: 1.2, grow: [0, 0, 1.2, 0.85, 0.5], sun: [0.3, 0.2, -1], sunSize: 0.2 }),
  ],
  training: [
    f({ ...LAGOON, cam: [4, 1.2, 9.5], look: [0, 2.8, 0], shift: 0.22, grow: [0, 0, 1.05, 0.5, 0], sun: [-0.2, 0.4, -1], sunSize: 0.13 }),
    f({ ...LEMON, ...BARS, cam: [0, 2, 14], look: [-1.4, 3, 0], shift: -0.27, x: [-4.6, -3.6, -1.9, 0, 4], grow: [0, 0.45, 0.8, 1.2, 0], sun: [-0.12, 0.2, -1], sunSize: 0.2 }),
  ],
  care: [
    f({ ...NIGHT, cam: [6, 1.4, 8.5], look: [-1, 2.8, -1], shift: 0.12, grow: [0, 0, 1.05, 0.5, 0], sun: [-0.35, 0.42, -1], sunSize: 0.1 }),
    f({ ...NIGHT, cam: [1, 2, 13.5], look: [0.4, 3, 0], shift: -0.27, grow: [0, 0, 1.1, 0.95, 0], lean: [0.2, -0.2, 0.35, -0.75, 0.2], sun: [-0.2, 0.33, -1], sunSize: 0.11 }),
  ],
  join: [f({ ...LEMON, cam: [0, 1.6, 17], look: [0.8, 4.7, 0], shift: -0.12, sun: [0.02, 0.2, -1], sunSize: 0.25, grow: [0, 0, 1.1, 0.98, 0], lean: [0.2, -0.2, 0.35, -0.75, 0.2] })],
};

const COLOURS = ['top', 'low', 'deep', 'shallow', 'foam', 'sand', 'leaf', 'sunCol'];
const LISTS = ['cam', 'look', 'sun', 'grow', 'x', 'lean'];
const NUMBERS = ['fov', 'shift', 'sunSize', 'night', 'light', 'width', 'tower'];

const parse = (fr) => {
  const o = {};
  COLOURS.forEach((k) => (o[k] = col(fr[k])));
  LISTS.forEach((k) => (o[k] = [...fr[k]]));
  NUMBERS.forEach((k) => (o[k] = fr[k]));
  return o;
};
const mixInto = (out, a, b, t) => {
  COLOURS.forEach((k) => out[k].copy(a[k]).lerp(b[k], t));
  LISTS.forEach((k) => a[k].forEach((v, i) => (out[k][i] = v + (b[k][i] - v) * t)));
  NUMBERS.forEach((k) => (out[k] = a[k] + (b[k] - a[k]) * t));
};
const PARSED = Object.fromEntries(Object.entries(VIEWS).map(([k, v]) => [k, v.map(parse)]));

/* ---------- geometry ---------- */
function frondGeometry() {
  const pos = [];
  const shade = [];
  const at = (s) => new THREE.Vector3(3 * s * (1 - 0.14 * s), 1.15 * s - 2.15 * s * s, 0);
  const tri = (a, b, c, l1, l2, l3) => {
    pos.push(...a.toArray(), ...b.toArray(), ...c.toArray());
    shade.push(l1, l1, l1, l2, l2, l2, l3, l3, l3);
  };
  const n = 25;
  for (let i = 0; i < n; i++) {
    const s = 0.07 + (0.93 * i) / n;
    const a = at(s);
    const b = at(Math.min(1, s + 0.052));
    const len = 0.98 * Math.pow(Math.sin(Math.PI * (0.16 + 0.8 * s)), 0.75);
    for (const side of [-1, 1]) {
      const mid = a.clone().lerp(b, 0.5);
      const ridge = mid.clone().add(new THREE.Vector3(len * 0.28, 0.07, side * len * 0.5));
      const tip = mid.clone().add(new THREE.Vector3(len * 0.62, -0.34 * len, side * len));
      const light = 0.78 + 0.5 * s;
      tri(a, ridge, b, 0.62, light, 0.62);
      tri(a, tip, ridge, 0.62, light * 1.16, light);
      tri(b, ridge, tip, 0.62, light, light * 1.16);
    }
  }
  const tip = at(1);
  tri(tip, tip.clone().add(new THREE.Vector3(0.3, -0.45, 0.05)), at(0.94), 1, 1.2, 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(shade, 3));
  g.computeVertexNormals();
  return g;
}

const shore = (a) => 3.5 + 0.45 * Math.sin(3 * a + 0.6) + 0.28 * Math.sin(5 * a + 2);
const ground = (x, z, w) => {
  const px = x / w;
  const r = Math.hypot(px, z) / shore(Math.atan2(z, px));
  return 0.75 * (1 - r * r) + 0.02;
};

function islandGeometry() {
  const pos = [];
  const index = [];
  const A = 56;
  const R = 12;
  for (let i = 0; i <= R; i++) {
    for (let j = 0; j < A; j++) {
      const a = (j / A) * Math.PI * 2;
      const r = (i / R) * 1.35;
      const d = shore(a) * r;
      const bump = i && i < R - 3 ? 0.05 * Math.sin(j * 2.7 + i * 1.9) : 0;
      pos.push(Math.cos(a) * d, 0.75 * (1 - r * r) + bump, Math.sin(a) * d);
      if (i < R) {
        const p = i * A + j;
        const q = i * A + ((j + 1) % A);
        index.push(p, q, p + A, q, q + A, p + A);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  const flat = g.toNonIndexed();
  flat.computeVertexNormals();
  return flat;
}

/* ---------- shaders ---------- */
const NOISE = `
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}`;

const skyMaterial = (u) =>
  new THREE.ShaderMaterial({
    uniforms: u, side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec3 vDir;uniform vec3 top,low,sunCol,sunDir;uniform float sunSize,night,time;${NOISE}
void main(){vec3 d=normalize(vDir);float h=clamp(d.y,0.,1.);
vec3 c=mix(low,top,smoothstep(0.,.62,h));
float a=acos(clamp(dot(d,normalize(sunDir)),-1.,1.));
c=mix(c,mix(low,sunCol,.45),(1.-smoothstep(sunSize,sunSize*2.6,a))*.5);
float w=max(fwidth(a),.0008);
c=mix(c,sunCol,1.-smoothstep(sunSize-w,sunSize+w,a));
vec2 g=vec2(atan(d.x,-d.z),d.y)*46.;float s=hash(floor(g));vec2 q=fract(g)-.5;
float tw=.65+.35*sin(time*2.+s*90.);
c+=night*step(.93,s)*smoothstep(.13,.02,length(q))*tw*step(sunSize*1.3,a)*smoothstep(.02,.2,h);
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,
  });

const seaMaterial = (u) =>
  new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: `varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `varying vec3 vP;uniform vec3 deep,shallow,foam,low,sunCol,sunDir;uniform float time,width,sunSize;${NOISE}
void main(){vec2 p=vec2(vP.x/width,vP.z);float a=atan(p.y,p.x);
float R=3.5+.45*sin(3.*a+.6)+.28*sin(5.*a+2.);
float d=length(p)-R;float wob=noise(vP.xz*1.4+time*.25)*.5;
float dist=length(vP-cameraPosition);
vec3 c=mix(shallow,deep,smoothstep(-.2,5.5,d+wob));
c=mix(c,deep,.35*step(.5,fract((d+wob)*.55-time*.05))*smoothstep(1.,2.,d)*(1.-smoothstep(3.,9.,d)));
float e=max(fwidth(d),.004);
float r1=.16+.12*sin(time*.9);
c=mix(c,foam,1.-smoothstep(r1,r1+e*1.5,d+wob*.35));
float r2=1.05+.18*sin(time*.9-1.);
c=mix(c,foam,.75*(1.-smoothstep(.05,.05+e,abs(d+wob*.7-r2)))*step(.32,noise(p*2.2)));
float st=noise(vec2(vP.x*.35,vP.z*1.5)+vec2(time*.12,time*.2));
c=mix(c,mix(shallow,foam,.35),.55*smoothstep(.76,.8,st)*smoothstep(1.4,2.4,d)*(1.-smoothstep(26.,44.,dist)));
vec2 sd=normalize(sunDir.xz),v=normalize(vP.xz-cameraPosition.xz);
float al=max(dot(sd,v),0.);float gl=noise(vec2(vP.x*.9,vP.z*1.1)+vec2(0.,time*.5));
c=mix(c,sunCol,smoothstep(.93,1.,al)*smoothstep(.5,.58,gl)*smoothstep(7.,16.,dist)*.85*smoothstep(1.,2.,d)*step(.03,sunSize));
c=mix(c,low,smoothstep(26.,85.,dist)*.9);
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`,
  });

/* ---------- world ---------- */
export function createWorld(canvas, { still = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 260);

  const U = {
    top: { value: col('#fff') }, low: { value: col('#fff') }, deep: { value: col('#fff') },
    shallow: { value: col('#fff') }, foam: { value: col('#fff') }, sunCol: { value: col('#fff') },
    sunDir: { value: new THREE.Vector3() }, sunSize: { value: 0.1 }, night: { value: 0 },
    time: { value: 0 }, width: { value: 1 },
  };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 48, 32), skyMaterial(U));
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), seaMaterial(U));
  scene.add(sky, sea);

  const hemi = new THREE.HemisphereLight('#ffffff', '#c8a07a', 1.7);
  const sun = new THREE.DirectionalLight('#fff3dd', 2.6);
  sun.position.set(6, 12, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 });
  sun.shadow.bias = -0.002;
  sun.shadow.normalBias = 0.05;
  scene.add(hemi, sun);

  const mat = (c, extra) => new THREE.MeshLambertMaterial({ color: c, flatShading: true, ...extra });
  const sandMat = mat('#ffd08a');
  const island = new THREE.Mesh(islandGeometry(), sandMat);
  island.receiveShadow = true;
  scene.add(island);

  const leafMat = mat('#0f8a4c', { vertexColors: true, side: THREE.DoubleSide });
  const budMat = mat('#57c04a');
  const trunkMat = mat('#b5653a');
  const nutMat = mat('#6b3a22');
  const frond = frondGeometry();
  const segGeo = new THREE.CylinderGeometry(0.235, 0.15, 1, 9);
  const nutGeo = new THREE.IcosahedronGeometry(0.17, 1);
  const SEGS = 17;
  const dummy = new THREE.Object3D();
  const UP = new THREE.Vector3(0, 1, 0);

  const palms = Array.from({ length: PALMS }, (_, k) => {
    const group = new THREE.Group();
    const trunk = new THREE.InstancedMesh(segGeo, trunkMat, SEGS);
    trunk.castShadow = true;
    trunk.frustumCulled = false;
    const crown = new THREE.Group();
    const fronds = [];
    for (let i = 0; i < 13; i++) {
      const upper = i >= 8;
      const holder = new THREE.Group();
      holder.rotation.y = upper ? ((i - 8) / 5) * Math.PI * 2 + 0.3 + k : (i / 8) * Math.PI * 2 + k * 1.3;
      const m = new THREE.Mesh(frond, leafMat);
      m.castShadow = true;
      m.receiveShadow = true;
      m.scale.setScalar(upper ? 0.8 : 1 - 0.07 * (i % 3));
      m.userData.tilt = upper ? 0.62 : 0.06 - 0.13 * (i % 2);
      holder.add(m);
      crown.add(holder);
      fronds.push(m);
    }
    for (let i = 0; i < 4; i++) {
      const n = new THREE.Mesh(nutGeo, nutMat);
      n.position.set(Math.cos(i * 1.7 + k) * 0.24, -0.16, Math.sin(i * 1.7 + k) * 0.24);
      crown.add(n);
    }
    const bud = new THREE.Mesh(nutGeo, budMat);
    bud.scale.set(1.7, 2.6, 1.7);
    bud.position.y = 0.12;
    crown.add(bud);
    group.add(trunk, crown);
    scene.add(group);
    return { group, trunk, crown, fronds };
  });

  // Rocks, clouds, boat, lighthouse
  const rockMat = mat('#8b6f7d');
  const rock = new THREE.IcosahedronGeometry(1, 0);
  [[3.1, 0.15, 1.5, 0.42], [3.5, 0.05, 0.9, 0.26], [-3, 0.1, 1.7, 0.33], [-2.6, 0.05, 2.2, 0.18]].forEach(([x, y, z, s], i) => {
    const m = new THREE.Mesh(rock, rockMat);
    m.position.set(x, y, z);
    m.scale.set(s * 1.3, s, s);
    m.rotation.set(i, i * 2, i * 3);
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
  });

  const cloudMat = new THREE.MeshLambertMaterial({ color: '#ffffff' });
  const puff = new THREE.SphereGeometry(1, 20, 14);
  const clouds = [[17, 13, -40, 2.6], [33, 8.5, -36, 1.9], [-58, 9, -60, 2.6], [4, 24, -50, 1.8]].map(([x, y, z, s]) => {
    const g = new THREE.Group();
    [[0, 0, 1], [1.15, -0.18, 0.72], [-1.2, -0.2, 0.68], [0.5, 0.42, 0.7], [2, -0.36, 0.42], [-2, -0.38, 0.4]].forEach(([a, b, r]) => {
      const m = new THREE.Mesh(puff, cloudMat);
      m.position.set(a, b, 0);
      m.scale.set(r, r * 0.8, r * 0.7);
      g.add(m);
    });
    g.position.set(x, y, z);
    g.scale.setScalar(s);
    g.userData.x = x;
    scene.add(g);
    return g;
  });

  const boat = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.26, 0.42, 4, 1).rotateY(Math.PI / 4).scale(1.9, 1, 0.75), mat('#e8412f'));
  const sail = (w, h, c) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, w, 0, 0, 0, h, 0], 3));
    g.computeVertexNormals();
    return new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: c, side: THREE.DoubleSide, emissive: c, emissiveIntensity: 0.25 }));
  };
  const s1 = sail(1.05, 1.9, '#ffffff');
  s1.position.set(0.05, 0.35, 0);
  const s2 = sail(-0.7, 1.45, '#ffd84a');
  s2.position.set(-0.05, 0.35, 0);
  boat.add(hull, s1, s2);
  scene.add(boat);

  const tower = new THREE.Group();
  const white = mat('#fff6ea');
  const red = mat('#f0452f');
  for (let i = 0; i < 5; i++) {
    const r = 0.95 - i * 0.1;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r - 0.1, r, 1.1, 14), i % 2 ? red : white);
    m.position.y = 0.9 + i * 1.1;
    tower.add(m);
  }
  const lampMat = new THREE.MeshBasicMaterial({ color: '#fff3a0' });
  const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.6, 12), lampMat);
  lamp.position.y = 6.2;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.7, 14), red);
  roof.position.y = 6.85;
  const base = new THREE.Mesh(rock, rockMat);
  base.scale.set(2.5, 0.9, 2);
  const beamMat = new THREE.MeshBasicMaterial({ color: '#fff6b8', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.7, 17, 24, 1, true).translate(0, -8.5, 0).rotateZ(Math.PI / 2), beamMat);
  beam.position.y = 6.2;
  tower.add(lamp, roof, base, beam);
  tower.position.set(-13.4, 0, -15);
  scene.add(tower);

  /* state */
  const cur = parse(BASE);
  const goal = parse(BASE);
  let frames = PARSED.home;
  let progress = 0;
  let first = true;
  let dirty = true;
  let raf = 0;
  let last = performance.now();
  let time = 4;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let w = 1;
  let h = 1;

  const v = new THREE.Vector3();
  const tan = new THREE.Vector3();

  function posePalm(p, k) {
    const g = cur.grow[k];
    p.group.visible = g > 0.03;
    if (!p.group.visible) return;
    const x = cur.x[k];
    const z = k % 2 ? 0.45 : -0.1;
    p.group.position.set(x, ground(x, z, cur.width) - 0.12, z);
    const H = 4.3 * g;
    const thick = 0.55 + 0.6 * Math.min(g, 1.3);
    const sway = Math.sin(time * 0.9 + k * 1.4) * 0.09 * g;
    const bend = cur.lean[k] * g;
    const at = (t, out) => out.set(bend * Math.sin(t * Math.PI * 0.62) * 1.15 + sway * t * t, H * t, 0);
    const seg = H / SEGS;
    for (let i = 0; i < SEGS; i++) {
      const t = (i + 0.5) / SEGS;
      at(t, dummy.position);
      at(Math.min(1, t + 0.03), tan).sub(at(t - 0.03, v)).normalize();
      dummy.quaternion.setFromUnitVectors(UP, tan);
      const s = thick * (1.18 - 0.5 * t);
      dummy.scale.set(s, seg * 1.16, s);
      dummy.updateMatrix();
      p.trunk.setMatrixAt(i, dummy.matrix);
    }
    p.trunk.instanceMatrix.needsUpdate = true;
    at(1, p.crown.position);
    p.crown.quaternion.setFromUnitVectors(UP, tan);
    p.crown.scale.setScalar(0.28 + 0.62 * Math.min(g, 1.6));
    p.fronds.forEach((m, i) => {
      m.rotation.z = m.userData.tilt + Math.sin(time * 1.3 + i * 1.7 + k) * 0.045;
      m.rotation.x = Math.sin(time * 1.1 + i * 2.3) * 0.05;
    });
  }

  function apply() {
    U.top.value.copy(cur.top); U.low.value.copy(cur.low); U.deep.value.copy(cur.deep);
    U.shallow.value.copy(cur.shallow); U.foam.value.copy(cur.foam); U.sunCol.value.copy(cur.sunCol);
    U.sunDir.value.set(...cur.sun); U.sunSize.value = cur.sunSize; U.night.value = cur.night;
    U.time.value = time; U.width.value = cur.width;
    sandMat.color.copy(cur.sand); leafMat.color.copy(cur.leaf);
    hemi.intensity = 1.75 * cur.light; sun.intensity = 2.7 * cur.light;
    hemi.color.copy(cur.low).lerp(col('#ffffff'), 0.6 * (1 - cur.night));
    cloudMat.color.set('#ffffff').lerp(cur.low, 0.35 + cur.night * 0.45);
    island.scale.set(cur.width, 1, 1);
    palms.forEach(posePalm);
    clouds.forEach((c, i) => (c.position.x = c.userData.x + Math.sin(time * 0.03 + i) * 3));
    boat.position.set(7.6 - Math.sin(time * 0.05) * 1.2, 0.18 + Math.sin(time * 1.2) * 0.06, -6.5);
    boat.rotation.set(0, -0.3, Math.sin(time * 1.2) * 0.05);
    tower.position.y = -9.5 * (1 - cur.tower);
    beamMat.opacity = cur.night * 0.2;
    beam.rotation.y = -0.25 + Math.sin(time * 0.35) * 0.5;
    lampMat.color.set('#ffd7a0').lerp(col('#fffbd0'), cur.night);

    const portrait = w / h < 0.95;
    const pull = portrait ? 1.72 : Math.max(1, 1.25 / Math.max(w / h, 0.9));
    v.set(...cur.look);
    camera.position.set(...cur.cam).sub(v).multiplyScalar(pull).add(v);
    camera.position.y = Math.max(0.6, camera.position.y);
    camera.position.x += pointer.sx * 0.7;
    camera.position.y += pointer.sy * -0.25;
    camera.fov = cur.fov;
    camera.lookAt(v);
    camera.aspect = w / h;
    // Slide the picture sideways (wide screens) or down (phones) to leave clear space for the words.
    camera.setViewOffset(w, h, portrait ? 0 : -cur.shift * w, portrait ? -0.2 * h : 0, w, h);
    camera.updateProjectionMatrix();
  }

  function step(now) {
    raf = requestAnimationFrame(step);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (still && !dirty) return;
    const i = Math.min(frames.length - 1, Math.floor(progress));
    const j = Math.min(frames.length - 1, i + 1);
    const t = progress - i;
    mixInto(goal, frames[i], frames[j], t * t * (3 - 2 * t));
    mixInto(cur, cur, goal, first || still ? 1 : 1 - Math.exp(-dt * 5));
    first = false;
    dirty = false;
    if (!still) {
      time += dt;
      pointer.sx += (pointer.x - pointer.sx) * 0.05;
      pointer.sy += (pointer.y - pointer.sy) * 0.05;
    }
    apply();
    renderer.render(scene, camera);
  }

  const resize = () => {
    w = canvas.clientWidth || window.innerWidth;
    h = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, w < 700 ? 2 : 1.6));
    renderer.setSize(w, h, false);
    dirty = true;
  };
  const onPointer = (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const start = () => { last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(step); };
  const onVisible = () => (document.hidden || paused ? cancelAnimationFrame(raf) : start());
  let paused = false;
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', onVisible);
  start();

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
