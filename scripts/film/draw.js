// Draws one picture of the film at a time, slowly and in high quality: soft shadows, four times as many points as the
// film has, and eight samples for every one of its points at the edges. record.js calls picture().
import scene, { HEIGHT, WIDTH } from './scene.js';

const COLS = 260;
const ROWS = 112;
const FRONT = 42; // the blocks run from here towards the back
const SIZE = 0.3; // width of a block
const VIEW = Math.tan((13 * Math.PI) / 180);
const FINE = 2; // drawn at twice the size, then made smaller

const canvas = document.querySelector('canvas');
canvas.width = WIDTH;
canvas.height = HEIGHT;
const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, preserveDrawingBuffer: true });
gl.getExtension('EXT_color_buffer_float');

const BLOCK_VERTEX = `#version 300 es
precision highp float; precision highp sampler2D;
layout(location=0) in vec2 block; // column, row
layout(location=1) in vec4 corner; // x, top (1) or foot (0), z, which side: 0 top, 1 front, 2 left or right
uniform sampler2D blocks; uniform mat4 view;
out vec3 at; out vec2 grid; flat out ivec2 cell; flat out int side; out float far; out float foot;
float top(ivec2 c) { return texelFetch(blocks, clamp(c, ivec2(0), ivec2(${COLS - 1}, ${ROWS - 1})), 0).r; }
void main() {
  cell = ivec2(block);
  vec2 p = vec2(block.x - ${COLS / 2}. + .5, ${FRONT}. - block.y - .5) * ${SIZE};
  float h = top(cell), y = h;
  float next = top(cell + (corner.w < 1.5 ? ivec2(0, -1) : ivec2(int(corner.x), 0)));
  foot = corner.w < .5 ? h : min(next, h);
  if (corner.y < .5) y = next < h ? next - .02 : h; // a side reaches down to the next block and no further
  at = vec3(p.x + corner.x * ${SIZE / 2}, y, p.y + corner.z * ${SIZE / 2});
  gl_Position = view * vec4(at, 1.);
  far = gl_Position.w;
  side = corner.w < .5 ? 0 : corner.w < 1.5 ? 1 : corner.x < 0. ? 2 : 3;
  grid = side == 0 ? corner.xz * .5 + .5 : vec2((side == 1 ? corner.x : corner.z) * .5 + .5, .5);
}`;

const BLOCK_COLOUR = `#version 300 es
precision highp float; precision highp sampler2D; precision highp int;
in vec3 at; in vec2 grid; flat in ivec2 cell; flat in int side; in float far; in float foot;
uniform sampler2D blocks; uniform vec3 eye; uniform vec3 sun; uniform vec4 lamp; uniform float rest;
out vec4 pixel;
const vec3 LOW = vec3(.011, .0203, .0513), MID = vec3(.0284, .147, 1.), HIGH = vec3(.3231, .6724, 1.), KEY = vec3(.0497, .6654, .2307);
const vec3 SKY = vec3(1.661, 1.796, 2.1), EARTH = vec3(.0216, .037, .0775);
vec4 look(ivec2 c) { return texelFetch(blocks, clamp(c, ivec2(0), ivec2(${COLS - 1}, ${ROWS - 1})), 0); }
ivec2 where(vec2 p) { return ivec2(floor(p.x / ${SIZE}) + ${COLS / 2}., floor(${FRONT}. - p.y / ${SIZE})); }
// Shade that a higher neighbour leaves at distance d
float wall(ivec2 step, float d) { float up = max(look(cell + step).r - look(cell).r, 0.) / ${SIZE}; return .5 + .5 * d / sqrt(d * d + up * up + 1e-5); }
vec3 screen(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 1e-5), vec3(1. / 2.4)) - .055, step(.0031308, c)); }

float sunlight(vec3 n) {
  float light = max(0., dot(n, sun));
  if (light <= 0.) return 0.;
  // Walk towards the sun and see how close the other blocks come
  vec2 way = normalize(sun.xz); float climb = sun.y / length(sun.xz), open = 1., t = .05;
  vec3 from = at + n * .012;
  for (int i = 0; i < 26; i++) {
    float gap = from.y + climb * t - look(where(from.xz + way * t)).r;
    open = min(open, .5 + gap * 3.2 / (t + .12));
    if (open <= 0. || from.y + climb * t > 8.) break;
    t += .11 + t * .05;
  }
  return light * smoothstep(0., 1., open);
}

// How much of the sky a point sees
float opening(vec4 me) {
  float higher = 0.;
  if (side == 0) {
    for (int k = 2; k < 6; k++) for (int q = 0; q < 4; q++) {
      ivec2 way = q == 0 ? ivec2(-k, 0) : q == 1 ? ivec2(k, 0) : q == 2 ? ivec2(0, k) : ivec2(0, -k);
      higher += max(0., look(cell + way).r - me.r) / float(k * k);
    }
    return wall(ivec2(-1, 0), grid.x) * wall(ivec2(1, 0), 1. - grid.x) * wall(ivec2(0, 1), grid.y) * wall(ivec2(0, -1), 1. - grid.y) / (1. + .55 * higher);
  }
  float d = max(0., at.y - foot) / ${SIZE};
  vec2 way = side == 1 ? vec2(0, 1) : side == 2 ? vec2(-1, 0) : vec2(1, 0);
  for (int k = 2; k < 7; k++) higher += max(0., look(where(at.xz + way * (float(k) - .5) * ${SIZE})).r - at.y) / float(k * k);
  return mix(.5, 1., d / sqrt(d * d + .5)) / (1. + .9 * higher);
}

void main() {
  vec4 me = look(cell);
  vec3 colour = me.g < .5 ? mix(LOW, MID, me.g * 2.) : mix(MID, HIGH, me.g * 2. - 1.);
  colour = mix(colour, KEY, me.b);
  vec3 n = side == 0 ? vec3(0, 1, 0) : side == 1 ? vec3(0, 0, 1) : side == 2 ? vec3(-1, 0, 0) : vec3(1, 0, 0);
  float open = opening(me);
  vec3 light = mix(EARTH, SKY, n.y * .5 + .5) * open + vec3(2.45, 2.41, 2.33) * sunlight(n);
  light += vec3(.3825, .527, .85) * max(0., dot(n, vec3(.756, .252, .605))) * open; // a soft second light from the right
  float r = length((at.xz - lamp.xy) / vec2(1., 1.35)) / lamp.z;
  light *= rest + lamp.w * exp(-r * r);
  vec3 c = colour * light / 3.14159 + colour * me.a;
  c += vec3(.05, .09, .2) * pow(1. - max(0., dot(n, normalize(eye - at))), 5.) * open * (side == 0 ? 1. : .4);

  // Dark joints between the blocks, and between the storeys of a column
  vec2 w = max(sqrt(pow(dFdx(grid), vec2(2)) + pow(dFdy(grid), vec2(2))), 1e-4), e = .5 - abs(grid - .5);
  vec2 j = clamp((min(e + w * .5, .035) - max(e - w * .5, -.035)) / w, 0., 1.);
  float joint = 1. - (1. - j.x) * (1. - j.y);
  if (side > 0) {
    float u = (me.r - at.y) / ${SIZE}, wu = max(length(vec2(dFdx(u), dFdy(u))), 1e-4), eu = .5 - abs(fract(u) - .5);
    joint = max(joint, clamp((min(eu + wu * .5, .035) - max(eu - wu * .5, -.035)) / wu, 0., 1.) * step(.5, u));
  }
  c *= mix(1., side == 0 ? .3 : .45, joint);
  // The edges catch the light
  if (side == 0) c *= 1. + .3 * clamp((min(grid.y + w.y * .5, .985) - max(grid.y - w.y * .5, .9)) / w.y, 0., 1.);
  else c *= 1. + .55 * smoothstep(.03, 0., me.r - at.y);
  pixel = vec4(mix(screen(c), vec3(10., 16., 27.) / 255., smoothstep(20., 37., far)), 1.);
}`;

const SMALL_VERTEX = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., 0, 1); }`;
const SMALL_COLOUR = `#version 300 es
precision highp float; precision highp sampler2D;
uniform sampler2D large; uniform vec4 glow; uniform float grain;
out vec4 pixel;
void main() {
  vec3 c = vec3(0);
  for (int y = 0; y < ${FINE}; y++) for (int x = 0; x < ${FINE}; x++) c += texelFetch(large, ivec2(gl_FragCoord.xy) * ${FINE} + ivec2(x, y), 0).rgb;
  c /= ${FINE * FINE}.;
  vec2 p = gl_FragCoord.xy / vec2(${WIDTH}, ${HEIGHT}), d = (p - glow.xy) * vec2(${(WIDTH / HEIGHT).toFixed(4)}, 1.);
  float halo = exp(-dot(d, d) / (glow.z * glow.z)) + .5 * exp(-dot(d, d) / (glow.z * glow.z * 7.));
  c += vec3(.25, .85, .5) * glow.w * halo * smoothstep(1., .92, p.y); // gone at the upper edge, where the page goes on
  float r = fract(sin(dot(gl_FragCoord.xy + grain, vec2(12.9898, 78.233))) * 43758.5453);
  pixel = vec4(c + (r - .5) / 255., 1.); // a trace of grain against visible steps
}`;

function program(...sources) {
  const p = gl.createProgram();
  sources.forEach((source, i) => {
    const shader = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(p, shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader));
  });
  gl.linkProgram(p);
  return p;
}
const large = program(BLOCK_VERTEX, BLOCK_COLOUR);
const small = program(SMALL_VERTEX, SMALL_COLOUR);
const at = (p, name) => gl.getUniformLocation(p, name);

const dot = (a, b) => a.reduce((sum, v, i) => sum + v * b[i], 0);
const unit = (a) => a.map((v) => v / Math.hypot(...a));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const { eye, target } = scene(0);
const ahead = unit(target.map((v, i) => v - eye[i]));
const right = unit(cross(ahead, [0, 1, 0]));
const sideways = right.map((v) => v / VIEW / (WIDTH / HEIGHT));
const upwards = cross(right, ahead).map((v) => v / VIEW);
const NEAR = 2;
const FAR = 90;
const depth = (FAR + NEAR) / (FAR - NEAR);
const matrix = [
  ...[0, 1, 2].flatMap((i) => [sideways[i], upwards[i], ahead[i] * depth, ahead[i]]),
  ...[-dot(sideways, eye), -dot(upwards, eye), -dot(ahead, eye) * depth - (2 * FAR * NEAR) / (FAR - NEAR), -dot(ahead, eye)],
];
const onScreen = (p) => {
  const v = p.map((n, i) => n - eye[i]);
  return [dot(sideways, v) / dot(ahead, v), dot(upwards, v) / dot(ahead, v)];
};

// The blocks that the camera can see, each with its top, its front and the side that faces the middle
const place = (col, row) => [(col - COLS / 2 + 0.5) * SIZE, (FRONT - row - 0.5) * SIZE];
const points = [];
const triangles = [];
for (let row = 0; row < ROWS; row++) {
  for (let col = 0; col < COLS; col++) {
    const [x, z] = place(col, row);
    const seen = [0, 3, 7.5].some((y) => dot(ahead, [x - eye[0], y - eye[1], z - eye[2]]) > 1 && Math.abs(onScreen([x, y, z])[0]) < 1.1 && onScreen([x, y, z])[1] > -1.4);
    if (!seen) continue;
    for (const k of [0, 1, 2, 2, 1, 3, 4, 5, 6, 6, 5, 7, 8, 9, 10, 10, 9, 11]) triangles.push(points.length / 6 + k);
    const s = x < eye[0] ? 1 : -1;
    const corners = [[-1, 1, -1, 0], [1, 1, -1, 0], [-1, 1, 1, 0], [1, 1, 1, 0], [-1, 1, 1, 1], [1, 1, 1, 1], [-1, 0, 1, 1], [1, 0, 1, 1], [s, 1, -1, 2], [s, 1, 1, 2], [s, 0, -1, 2], [s, 0, 1, 2]];
    for (const corner of corners) points.push(col, row, ...corner);
  }
}
const mesh = gl.createVertexArray();
gl.bindVertexArray(mesh);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Int16Array(points), gl.STATIC_DRAW);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(triangles), gl.STATIC_DRAW);
[[2, 0], [4, 4]].forEach(([size, offset], i) => {
  gl.enableVertexAttribArray(i);
  gl.vertexAttribPointer(i, size, gl.SHORT, false, 12, offset);
});
const nothing = gl.createVertexArray();

function texture(format, w, h) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texStorage2D(gl.TEXTURE_2D, 1, format, w, h);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  return t;
}
const blocks = texture(gl.RGBA32F, COLS, ROWS);
const drawn = texture(gl.RGBA8, WIDTH * FINE, HEIGHT * FINE);
const flat = gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER, flat);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, drawn, 0);
const sampled = gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER, sampled);
for (const [format, where] of [[gl.RGBA8, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]]) {
  const buffer = gl.createRenderbuffer();
  gl.bindRenderbuffer(gl.RENDERBUFFER, buffer);
  gl.renderbufferStorageMultisample(gl.RENDERBUFFER, 4, format, WIDTH * FINE, HEIGHT * FINE);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER, where, gl.RENDERBUFFER, buffer);
}

const values = new Float32Array(COLS * ROWS * 4);
const pixels = new Uint8Array(WIDTH * HEIGHT * 4);

// Draws the moment t (in seconds) and sends its points to the address
window.picture = async (t, number, address) => {
  const { sun, lamp, glow, block } = scene(t);
  for (let row = 0, i = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++, i += 4) values.set(block(...place(col, row), col - COLS / 2, FRONT - row - 1), i);
  }
  gl.bindTexture(gl.TEXTURE_2D, blocks);
  gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, COLS, ROWS, gl.RGBA, gl.FLOAT, values);

  gl.bindFramebuffer(gl.FRAMEBUFFER, sampled);
  gl.viewport(0, 0, WIDTH * FINE, HEIGHT * FINE);
  gl.clearColor(10 / 255, 16 / 255, 27 / 255, 1);
  gl.enable(gl.DEPTH_TEST);
  gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.useProgram(large);
  gl.uniformMatrix4fv(at(large, 'view'), false, matrix);
  gl.uniform3f(at(large, 'eye'), ...eye);
  gl.uniform3f(at(large, 'sun'), ...unit(sun));
  gl.uniform4f(at(large, 'lamp'), ...lamp.at, lamp.reach, lamp.light);
  gl.uniform1f(at(large, 'rest'), lamp.rest);
  gl.bindVertexArray(mesh);
  gl.drawElements(gl.TRIANGLES, triangles.length, gl.UNSIGNED_INT, 0);

  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, sampled);
  gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, flat);
  const all = [0, 0, WIDTH * FINE, HEIGHT * FINE];
  gl.blitFramebuffer(...all, ...all, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.viewport(0, 0, WIDTH, HEIGHT);
  gl.disable(gl.DEPTH_TEST);
  gl.useProgram(small);
  gl.bindTexture(gl.TEXTURE_2D, drawn);
  gl.uniform4f(at(small, 'glow'), ...onScreen(glow.at).map((v) => v * 0.5 + 0.5), glow.size, glow.light);
  gl.uniform1f(at(small, 'grain'), number % 7);
  gl.bindVertexArray(nothing);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.readPixels(0, 0, WIDTH, HEIGHT, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  await fetch(address, { method: 'POST', body: pixels });
};
