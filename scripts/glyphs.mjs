// Builds public/glyphs.json: the outlines of Archivo at the weight and width of
// the big display type (900, 125%), flattened to polygons. The isometric view
// (src/components/IsoView.astro) extrudes these into real walls, so every
// vertical edge, inner corners included, can be drawn.
// Run after changing the display font: node scripts/glyphs.mjs
import fs from 'node:fs';
import * as fontkit from 'fontkit';
import wawoff2 from 'wawoff2';

const dir = 'node_modules/@fontsource-variable/archivo/files/';
const files = ['archivo-latin-wdth-normal.woff2', 'archivo-latin-ext-wdth-normal.woff2'];
const out = { unitsPerEm: 0, ascent: 0, descent: 0, glyphs: {} };
// Basic Latin, Latin-1 and a few punctuation marks: enough for headings.
const KEEP = (cp) => (cp > 0x20 && cp < 0x7f) || (cp >= 0xa1 && cp <= 0xff) || '‘’“”–—…•→↓↗'.includes(String.fromCodePoint(cp));
const STEP = 18; // font units per segment when flattening curves (1000/em)

for (const f of files) {
  // fontkit can't apply variations to a WOFF2 directly, so unpack it first.
  const ttf = Buffer.from(await wawoff2.decompress(fs.readFileSync(dir + f)));
  const base = fontkit.create(ttf);
  const font = base.getVariation({ wght: 900, wdth: 125 });
  out.unitsPerEm = font.unitsPerEm;
  out.ascent = font.ascent;
  out.descent = font.descent;
  for (const cp of font.characterSet) {
    const ch = String.fromCodePoint(cp);
    if (out.glyphs[ch] || !KEEP(cp)) continue;
    const g = font.glyphForCodePoint(cp);
    const contours = [];
    let cur = null;
    let pen = [0, 0];
    const push = (x, y) => cur.push([Math.round(x), Math.round(y)]);
    for (const c of g.path.commands) {
      const a = c.args;
      if (c.command === 'moveTo') {
        if (cur && cur.length > 2) contours.push(cur);
        cur = [];
        pen = [a[0], a[1]];
        push(...pen);
      } else if (c.command === 'lineTo') {
        pen = [a[0], a[1]];
        push(...pen);
      } else if (c.command === 'quadraticCurveTo') {
        const [x0, y0] = pen;
        const n = Math.max(2, Math.ceil(Math.hypot(a[2] - x0, a[3] - y0) / STEP));
        for (let i = 1; i <= n; i++) {
          const t = i / n, u = 1 - t;
          push(u * u * x0 + 2 * u * t * a[0] + t * t * a[2], u * u * y0 + 2 * u * t * a[1] + t * t * a[3]);
        }
        pen = [a[2], a[3]];
      } else if (c.command === 'bezierCurveTo') {
        const [x0, y0] = pen;
        const len = Math.hypot(a[0] - x0, a[1] - y0) + Math.hypot(a[2] - a[0], a[3] - a[1]) + Math.hypot(a[4] - a[2], a[5] - a[3]);
        const n = Math.max(2, Math.ceil(len / STEP));
        for (let i = 1; i <= n; i++) {
          const t = i / n, u = 1 - t;
          push(
            u * u * u * x0 + 3 * u * u * t * a[0] + 3 * u * t * t * a[2] + t * t * t * a[4],
            u * u * u * y0 + 3 * u * u * t * a[1] + 3 * u * t * t * a[3] + t * t * t * a[5],
          );
        }
        pen = [a[4], a[5]];
      } else if (c.command === 'closePath') {
        if (cur && cur.length > 2) contours.push(cur);
        cur = null;
      }
    }
    if (cur && cur.length > 2) contours.push(cur);
    // Drop a closing point that repeats the first.
    for (const c of contours) {
      const [f0, l0] = [c[0], c[c.length - 1]];
      if (f0[0] === l0[0] && f0[1] === l0[1]) c.pop();
    }
    out.glyphs[ch] = { a: Math.round(g.advanceWidth), c: contours };
  }
}
fs.writeFileSync('public/glyphs.json', JSON.stringify(out));
console.log(Object.keys(out.glyphs).length, 'glyphs', fs.statSync('public/glyphs.json').size, 'bytes');
