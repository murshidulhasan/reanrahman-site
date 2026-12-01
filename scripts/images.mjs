// Turns the original uploads into responsive WebP files and records their sizes.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
const RAW = 'assets-raw', OUT = 'public/img', META = 'data/images.json';
const walk = async d => (await Promise.all((await fs.readdir(d, { withFileTypes: true })).map(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))).flat();
const files = (await walk(RAW)).filter(f => /\.(jpe?g|png)$/i.test(f));
await fs.mkdir(OUT, { recursive: true });
const meta = {};
const slug = f => path.relative(RAW, f).replace(/\.(jpe?g|png)$/i, '').replace(/-scaled$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
let i = 0;
const poster = f => /2025\/(07|08|09|12)\/|2026\/01\/|vimeo\//.test(f);
const queue = [...files];
async function work() {
  while (queue.length) {
    const f = queue.shift();
    const key = path.relative(RAW, f);
    const s = slug(f);
    const img = sharp(f, { limitInputPixels: false }).rotate();
    const m = await img.metadata();
    let w = m.width, h = m.height;
    if (m.orientation >= 5) [w, h] = [h, w];
    const { dominant } = await sharp(f).rotate().resize(32).stats();
    const widths = (key.includes('Logo') || key.includes('Untitled-design')) ? [w] : poster(f) ? [Math.min(720, w)] : [800, 1600].filter(x => x < w).concat(w < 1600 ? [w] : []);
    const uniq = [...new Set(widths)];
    for (const W of uniq) {
      const o = path.join(OUT, `${s}-${W}.webp`);
      try { await fs.access(o); } catch { await sharp(f, { limitInputPixels: false }).rotate().resize({ width: W }).webp({ quality: 78, effort: 5 }).toFile(o); }
    }
    meta[key] = { slug: s, w, h, widths: uniq, color: `rgb(${dominant.r},${dominant.g},${dominant.b})` };
    if (++i % 20 === 0) console.log(i, '/', files.length);
  }
}
await Promise.all(Array.from({ length: 4 }, work));
await fs.writeFile(META, JSON.stringify(meta, null, 1));
console.log('done', files.length);
