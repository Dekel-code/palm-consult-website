// What the film shows: nine columns of blocks that rise one after another, each higher than the last.
const COUNT = 9; // columns
const WIDE = 3; // blocks across one column
const PITCH = 4; // blocks from one column to the next
const TALL = Array.from({ length: COUNT }, (_, k) => 0.6 + 5 * (k / (COUNT - 1)) ** 1.7);

export const FPS = 60;
export const SECONDS = 4.6;
export const WIDTH = 1920;
export const HEIGHT = 752;

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (a, b, v) => clamp((v - a) / (b - a)) ** 2 * (3 - 2 * clamp((v - a) / (b - a)));
// A number between 0 and 1 that is always the same for the same block
const chance = (a, b) => {
  const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

export default function scene(t) {
  // How far a block of column k has risen, from 0 to 1. The blocks of one column don't start together.
  const risen = (k, col, row) => 1 - (1 - clamp((t - 0.25 - k * 0.17 - chance(col, row) * 0.3) / 1.25)) ** 3.2;
  return {
    eye: [1, 6.6, 19.5],
    target: [0, 2.25, 0],
    sun: [-8, 11, 4.5],
    lamp: { at: [6.5, -2.2], reach: 7.2, light: 0.66, rest: 0.42 }, // brighter around the columns, calm behind the text
    glow: { at: [10.4, 5.7, -3], size: 0.13, light: 0.11 * ease(2.2, 3.3, t) },
    // One block: height, colour from dark (0) over blue to light blue (1), share of green, own light
    block(x, z, col, row) {
      const calm = 1 - Math.exp(-((x - 6) ** 2 / 60 + (z + 3) ** 2 / 12));
      const ground = 0.42 + 0.17 * Math.sin(x * 0.32 + 0.6) * Math.cos(z * 0.42) * calm + 0.05 * Math.sin((x - z) * 0.5);
      const k = Math.floor((col - 1) / PITCH);
      const front = -2 - k;
      if (k >= 0 && k < COUNT && col - 1 - k * PITCH < WIDE && row <= front && row > front - WIDE) {
        const up = risen(k, col, row);
        const last = k === COUNT - 1;
        return [ground + TALL[k] * up, (0.42 + 0.055 * k) * clamp(up * 2), last ? clamp(up * 1.6) : 0, last ? 0.12 * up : 0];
      }
      // The ground around the columns takes some of their blue.
      let near = 0;
      for (let n = 0; n < COUNT; n++) {
        const dx = Math.max(0, Math.abs(col - 2 - n * PITCH) - 1);
        const dz = Math.max(0, Math.abs(row + 3 + n) - 1);
        near = Math.max(near, risen(n, 0, 0) * Math.exp(-(dx * dx + dz * dz) / 16));
      }
      return [ground, 0.25 * near, 0, 0];
    },
  };
}
