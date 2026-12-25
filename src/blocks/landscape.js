// The slow block wave at the top of the home page: ground that climbs to a summit on the right. Blocks near
// the cursor rise and turn green.
// The graphics card moves the blocks by itself, the page only tells it the time and where the cursor is.
// Together with leaving out everything that can't be seen, that keeps the wave smooth on ordinary computers.
// It does without the 3D library of the other pictures, so that it is small and starts with the page.

const ROWS = 84;
const SIZE = 0.3; // width of a block
const VIEW = Math.tan((13 * Math.PI) / 180); // the camera sees 13 degrees up and down from the middle

const VERTEX = `#version 300 es
layout(location = 0) in vec2 block;  // column and row, counted from the middle of the board
layout(location = 1) in vec4 corner; // x, top (1) or foot (0), z, and the face: 0 roof, 1 front, 2 side
uniform mat4 view;
uniform vec3 touch; // where the cursor is on the board (x, z), and how much it counts
uniform float time;
out vec4 face; // colour and mist
out vec3 joint;
out vec2 grid;

// Empty ground, raised ground, high ground, summit
const vec3 LOW = vec3(.011, .0203, .0513), MID = vec3(.0284, .147, 1.), HIGH = vec3(.3231, .6724, 1.), KEY = vec3(.0497, .6654, .2307);
// The light on each face, from the sun and the sky
const vec3 ROOF = vec3(1.1253, 1.1679, 1.2648), FRONT = vec3(.417, .4408, .4957), LEFT = vec3(.6655, .6892, .7441), RIGHT = vec3(.2679, .2917, .3466);

float swell(vec2 p) {
  return .62 + .36 * sin(p.x * .32 + time * .16) * cos(p.y * .42 - time * .12) + .22 * sin((p.x - p.y) * .5 + time * .2);
}
// Distance from the summit. The hill ends at 1.
float away(vec2 p) {
  return length((p - vec2(6.4, -4.5)) / vec2(8., 6.6));
}
float touched(vec2 p) {
  p -= touch.xy;
  return touch.z * exp(-dot(p, p) / 3.2);
}
float height(vec2 p) {
  return .12 + max(0., swell(p)) + 5.3 * pow(max(0., 1. - away(p)), 1.55) + .55 * touched(p);
}
// From a screen colour to an amount of light
vec3 toLight(vec3 c) {
  return pow((c + .055) / 1.055, vec3(2.4));
}
// And back, squared: the joints then blend with the block the way light does.
vec3 toScreen(vec3 c) {
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
  return c * c;
}

void main() {
  vec2 p = (block + .5) * ${SIZE};
  float top = height(p);
  float y = top;
  // A wall reaches down to the roof of the next block, which hides the rest of it.
  if (corner.y < .5) {
    float next = height(p + ${SIZE} * (corner.w < 1.5 ? vec2(0., 1.) : vec2(corner.x, 0.)));
    y = next < top ? next - .03 : top;
  }
  gl_Position = view * vec4(p.x + corner.x * ${SIZE / 2}, y, p.y + corner.z * ${SIZE / 2}, 1.);

  float green = touched(p);
  float rise = (top - .55 * green - .87) * .4 + max(0., swell(p) - .8) * .6;
  float tint = min(.95, (.3 + .7 * smoothstep(-8., 4., p.x)) * max(0., rise));
  vec3 colour = tint < .5 ? mix(LOW, MID, tint * 2.) : mix(MID, HIGH, tint * 2. - 1.);
  colour = mix(colour, KEY, max(1. - smoothstep(.11, .2, away(p)), green * .85));

  if (corner.w < .5) {
    colour *= ROOF;
    face.rgb = toScreen(colour);
    joint = toScreen(colour * .2664);
    grid = corner.xz * .5 + .5;
  } else {
    colour *= corner.w < 1.5 ? FRONT : corner.x < 0. ? LEFT : RIGHT;
    vec3 shade = vec3(mix(.541, 1., y / top)); // walls get darker towards the ground
    face.rgb = toScreen(colour * toLight(shade));
    joint = toScreen(colour * toLight(shade * .72));
    grid = vec2((corner.w < 1.5 ? corner.x : corner.z) * .5 + .5, .5);
  }
  face.a = smoothstep(20., 37., gl_Position.w);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
in vec4 face;
in vec3 joint;
in vec2 grid;
out vec4 pixel;

void main() {
  // How much of this pixel is covered by the joints around the block
  vec2 edge = .5 - abs(grid - .5);
  vec2 dx = dFdx(grid), dy = dFdy(grid);
  vec2 wide = max(sqrt(dx * dx + dy * dy), 1e-4);
  vec2 part = clamp((min(edge + wide * .5, .045) - max(edge - wide * .5, -.045)) / wide, 0., 1.);
  float line = 1. - (1. - part.x) * (1. - part.y);
  pixel = vec4(mix(sqrt(mix(face.rgb, joint, line)), vec3(.0392, .0627, .1059), face.a), 1.);
}`;

// The three faces that the camera sees of a block, corner by corner. side: 1 where it sees the right one, else -1
const corners = (side) => [
  [-1, 1, -1, 0], [1, 1, -1, 0], [-1, 1, 1, 0], [1, 1, 1, 0],
  [-1, 1, 1, 1], [1, 1, 1, 1], [-1, 0, 1, 1], [1, 0, 1, 1],
  [side, 1, -1, 2], [side, 1, 1, 2], [side, 0, -1, 2], [side, 0, 1, 2],
];
const RIGHT = corners(1);
const LEFT = corners(-1);
const TRIANGLES = [0, 1, 2, 2, 1, 3, 4, 5, 6, 6, 5, 7, 8, 9, 10, 10, 9, 11];

/* ---------- the camera ---------- */

const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a) => a.map((v) => v / Math.hypot(...a));

function createCamera(aspect) {
  const eye = [1 + Math.min(5.6, Math.max(0, (1.7 - aspect) * 5)), 7.4, 19.5]; // narrow screens look towards the summit
  const ahead = unit([-1, -5.5, -19.5]);
  const right = unit(cross(ahead, [0, 1, 0]));
  const up = cross(right, ahead);
  const x = right.map((v) => v / VIEW / aspect);
  const y = up.map((v) => v / VIEW);
  const near = 2;
  const far = 90;
  const depth = (far + near) / (far - near);
  return {
    eye,
    matrix: [
      ...[0, 1, 2].flatMap((i) => [x[i], y[i], ahead[i] * depth, ahead[i]]),
      ...[-dot(x, eye), -dot(y, eye), -dot(ahead, eye) * depth - (2 * far * near) / (far - near), -dot(ahead, eye)],
    ],
    // Whether a block at this point is in the picture
    sees(px, py, pz) {
      const p = [px - eye[0], py - eye[1], pz - eye[2]];
      const away = dot(ahead, p);
      return Math.abs(dot(x, p)) < away + 0.4 / VIEW / aspect && dot(y, p) > -away - 0.4 / VIEW;
    },
    // The point of the board under the cursor, which is given from -1 to 1 across the picture
    under(cx, cy) {
      const ray = ahead.map((v, i) => v + (right[i] * cx * aspect + up[i] * cy) * VIEW);
      const reach = (0.8 - eye[1]) / ray[1];
      return Math.abs(cx) <= 1 && Math.abs(cy) <= 1 && reach > 0 && [eye[0] + ray[0] * reach, eye[2] + ray[2] * reach];
    },
  };
}

/* ---------- the wave ---------- */

// How large the picture is drawn, compared with its place on the page. A computer that falls behind gets
// fewer pixels to draw. If that doesn't help either, the wave stands still, at full size again.
const EFFORT = [1, 0.75, 0.55, 1];
const STILL = 3;
let effort = 0;

// Throws where WebGL 2 is missing. Calls onLost if the graphics card drops the picture later.
export function createLandscape(canvas, { still = false, onLost } = {}) {
  const gl = canvas.getContext('webgl2', { alpha: false });
  if (!gl) throw new Error('WebGL 2 is missing');
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const [view, touch, clock] = ['view', 'touch', 'time'].map((name) => gl.getUniformLocation(program, name));
  const buffers = [gl.createBuffer(), gl.createBuffer()];
  gl.bindBuffer(gl.ARRAY_BUFFER, buffers[0]);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffers[1]);
  gl.enableVertexAttribArray(0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(0, 2, gl.SHORT, false, 12, 0);
  gl.vertexAttribPointer(1, 4, gl.SHORT, false, 12, 4);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0.0392, 0.0627, 0.1059, 1);

  let camera;
  let aspect = 0;
  let count = 0;
  // Places the blocks that are in the picture, the nearest first, so that nothing hidden gets painted.
  const build = () => {
    camera = createCamera(aspect);
    const seen = [];
    for (let row = ROWS / 2 - 1; row >= -ROWS / 2; row--) {
      for (let col = -120; col < 120; col++) {
        const x = (col + 0.5) * SIZE;
        const z = (row + 0.5) * SIZE;
        const top = Math.hypot(x - 6.4, z + 4.5) < 8 ? 7.2 : 2;
        if (camera.sees(x, 0, z) || camera.sees(x, top, z)) seen.push([col, row]);
      }
    }
    const points = new Int16Array(seen.length * 72);
    const order = new Uint32Array(seen.length * 18);
    let n = 0;
    count = 0;
    for (const [col, row] of seen) {
      for (const k of TRIANGLES) order[count++] = n / 6 + k;
      for (const corner of (col + 0.5) * SIZE < camera.eye[0] ? RIGHT : LEFT) {
        points[n++] = col;
        points[n++] = row;
        for (const v of corner) points[n++] = v;
      }
    }
    gl.bufferData(gl.ARRAY_BUFFER, points, gl.STATIC_DRAW);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, order, gl.STATIC_DRAW);
    gl.uniformMatrix4fv(view, false, camera.matrix);
  };

  let time = 4;
  let cursor = [9, 9];
  let spot = [0, 0];
  let glow = 0;
  // Moves everything on by so many seconds and draws it
  const paint = (seconds) => {
    if (!count) return;
    time += seconds;
    const aim = camera.under(...cursor);
    if (aim) {
      const follow = glow < 0.05 ? 1 : 1 - Math.exp(-2.5 * seconds);
      spot = spot.map((v, i) => v + (aim[i] - v) * follow);
    }
    glow += ((aim ? 1 : 0) - glow) * (1 - Math.exp(-1.5 * seconds));
    gl.uniform1f(clock, time);
    gl.uniform3f(touch, ...spot, glow);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_INT, 0);
  };

  let place = [0, 0]; // size of the picture on the page, in pixels of the screen
  const fit = () => {
    const [w, h] = place;
    if (!w || !h) return;
    const size = Math.min(1, 2 / window.devicePixelRatio, Math.sqrt(3e6 / w / h)) * EFFORT[effort];
    canvas.width = Math.round(w * size);
    canvas.height = Math.round(h * size);
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (aspect !== w / h) {
      aspect = w / h;
      build();
    }
    paint(0);
  };

  let raf = 0;
  let last = 0;
  const gaps = [];
  let slow = 0; // a frame that takes longer than this comes late, in ms
  let since = 0;
  let drawn = 0;
  let late = 0;
  const step = (t) => {
    raf = requestAnimationFrame(step);
    const gap = t - last;
    // Before the wave starts to move, see how fast this screen is.
    if (gaps.length < 12) {
      last = t;
      if (gaps.push(gap) === 12) slow = Math.max(25, 1.5 * Math.min(34, gaps.sort((a, b) => a - b)[4]));
      return;
    }
    if (gap < 9.5) return; // very fast screens don't need every frame
    last = t;
    paint(Math.min(gap, 50) / 1000);

    // Once a second, see how many frames came late.
    if (t < since) return;
    drawn += 1;
    if (gap > slow * (effort < STILL - 1 ? 1 : 2.4)) late += 1;
    if (t - since < 1000) return;
    const behind = late > drawn / 3;
    since = t;
    drawn = 0;
    late = 0;
    if (!behind) return;
    effort += 1;
    since += 300;
    fit();
    if (effort === STILL) cancelAnimationFrame(raf);
  };
  let visible = true;
  const run = () => {
    cancelAnimationFrame(raf);
    if (still || effort === STILL || !visible || document.hidden) return;
    since = performance.now() + 1000; // the first second is busy with other things
    drawn = 0;
    late = 0;
    raf = requestAnimationFrame(step);
  };

  const onPointer = (e) => {
    const r = canvas.getBoundingClientRect();
    cursor = [((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2];
  };
  if (!still && window.matchMedia('(hover: hover)').matches) window.addEventListener('pointermove', onPointer, { passive: true });
  const resized = new ResizeObserver(([{ contentRect: r }]) => {
    place = [r.width, r.height].map((v) => Math.round(v * window.devicePixelRatio));
    fit();
  });
  resized.observe(canvas);
  const inView = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    run();
  });
  inView.observe(canvas);
  document.addEventListener('visibilitychange', run);
  if (onLost) canvas.addEventListener('webglcontextlost', onLost);

  return () => {
    cancelAnimationFrame(raf);
    resized.disconnect();
    inView.disconnect();
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', run);
    canvas.removeEventListener('webglcontextlost', onLost);
    gl.deleteProgram(program);
    buffers.forEach((b) => gl.deleteBuffer(b));
  };
}
