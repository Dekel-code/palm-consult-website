// Makes the film at the top of the home page: node scripts/film/record.js
// It needs ffmpeg and Playwright (npm install --no-save playwright && npx playwright install chromium) and takes a few minutes.
import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';
import { FPS, HEIGHT, SECONDS, WIDTH } from './scene.js';

const HERE = new URL('.', import.meta.url);
const OUT = new URL('../../src/blocks/films/', HERE).pathname;
const AT_ONCE = 4; // browsers that draw side by side
const COUNT = Math.round(FPS * SECONDS);
const store = await mkdtemp(join(tmpdir(), 'film-'));
const file = (number) => join(store, `${number}.rgba`);

// Serves the drawing page to the browsers and keeps the pictures they send
const server = createServer(async (request, response) => {
  if (request.method === 'POST') {
    const parts = [];
    for await (const part of request) parts.push(part);
    await writeFile(file(request.url.slice(1)), Buffer.concat(parts));
    response.end();
    return;
  }
  const name = request.url === '/' ? 'index.html' : request.url.slice(1);
  const type = name.endsWith('.js') ? 'text/javascript' : 'text/html';
  if (!['index.html', 'draw.js', 'scene.js'].includes(name)) response.writeHead(404).end();
  else response.writeHead(200, { 'Content-Type': type }).end(await readFile(new URL(name, HERE)));
}).listen(0, '127.0.0.1');
await new Promise((ready) => server.once('listening', ready));

await Promise.all(
  Array.from({ length: AT_ONCE }, async (_, first) => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    page.on('pageerror', (error) => { throw error; });
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    await page.waitForFunction(() => window.picture);
    for (let n = first; n < COUNT; n += AT_ONCE) {
      await page.evaluate(([t, number]) => window.picture(t, number, `/${number}`), [n / FPS, n]);
      if (n % 20 === 0) console.log(`${n} of ${COUNT}`);
    }
    await browser.close();
  })
);
server.close();

// Runs ffmpeg on the pictures from `first` on. They come upside down, as WebGL hands them out.
async function ffmpeg(first, ...options) {
  const input = ['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${WIDTH}x${HEIGHT}`, '-r', FPS, '-i', '-'];
  const run = spawn('ffmpeg', ['-loglevel', 'error', '-y', ...input, ...options].map(String), { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((resolve, reject) => run.on('close', (code) => (code ? reject(new Error(`ffmpeg: ${code}`)) : resolve())));
  for (let n = first; n < COUNT; n++) {
    if (!run.stdin.write(await readFile(file(n)))) await new Promise((ready) => run.stdin.once('drain', ready));
  }
  run.stdin.end();
  await done;
}
const colour = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];
await ffmpeg(
  0,
  ...['-vf', 'vflip,scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p'],
  ...['-c:v', 'libx264', '-preset', 'slower', '-crf', 20, '-refs', 4, '-level', 4.2, '-aq-mode', 3, '-g', 600],
  ...['-x264-params', 'chroma-qp-offset=-3', ...colour, '-movflags', '+faststart', join(OUT, 'growth.mp4')]
);
await ffmpeg(COUNT - 1, '-vf', 'vflip', '-c:v', 'libwebp', '-quality', 86, join(OUT, 'growth.webp'));
await rm(store, { recursive: true });
console.log(`Made growth.mp4 and growth.webp in ${OUT}`);
