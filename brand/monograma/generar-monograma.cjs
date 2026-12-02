// Builds the final brand kit for the chosen "Editorial" FS monogram.
const opentype = require('opentype.js');
const fs = require('fs');
const path = require('path');
const FONTS = require('path').join(__dirname, '..', '..', 'node_modules', '@fontsource');
const serif = opentype.loadSync(`${FONTS}/instrument-serif/files/instrument-serif-latin-400-normal.woff`);
const serifIt = opentype.loadSync(`${FONTS}/instrument-serif/files/instrument-serif-latin-400-italic.woff`);
const sans = opentype.loadSync(`${FONTS}/instrument-sans/files/instrument-sans-latin-600-normal.woff`);
const OUT = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });

function centred(font, ch, size, cx, cy) {
  const p = font.getPath(ch, 0, 0, size); const b = p.getBoundingBox();
  return font.getPath(ch, cx - (b.x1 + b.x2) / 2, cy - (b.y1 + b.y2) / 2, size).toPathData(2);
}
function textPath(font, str, size, cx, y, tracking = 0) {
  const glyphs = font.stringToGlyphs(str);
  let width = 0; glyphs.forEach((g, i) => { width += (g.advanceWidth / font.unitsPerEm) * size + (i < glyphs.length - 1 ? tracking * size : 0); });
  let x = cx - width / 2, d = '';
  glyphs.forEach(g => { d += g.getPath(x, y, size).toPathData(2); x += (g.advanceWidth / font.unitsPerEm) * size + tracking * size; });
  return d;
}
const C = {
  sea: { bg: '#0f4446', f: '#f4efe6', s: '#e9d3a8', rule: '#f4efe6' },
  sand: { bg: '#f1ece3', f: '#122b2c', s: '#8c6a3e', rule: '#122b2c' },
  bronze: { bg: '#8c6a3e', f: '#f8f3ea', s: '#f8f3ea', rule: '#f8f3ea' },
  'mono-dark': { bg: null, f: '#122b2c', s: '#122b2c', rule: '#122b2c' },
  'mono-light': { bg: null, f: '#ffffff', s: '#ffffff', rule: '#ffffff' },
};
// Full lockup: FS + hairline + PRIVATE CHEF (or CHEF PRIVADO).
const full = (c, label = 'PRIVATE CHEF') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">${c.bg ? `<rect width="512" height="512" fill="${c.bg}"/>` : ''}<path fill="${c.f}" d="${centred(serif, 'F', 300, 212, 230)}"/><path fill="${c.s}" d="${centred(serifIt, 'S', 300, 300, 250)}"/><rect x="156" y="392" width="200" height="1.6" fill="${c.rule}" opacity=".55"/><path fill="${c.f}" d="${textPath(sans, label, 24, 256, 440, 0.32)}"/></svg>`;
// Icon: FS only, larger, for favicon and tiny avatars.
const icon = (c, rounded = true) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">${c.bg ? `<rect width="512" height="512" ${rounded ? 'rx="112"' : ''} fill="${c.bg}"/>` : ''}<path fill="${c.f}" d="${centred(serif, 'F', 390, 200, 252)}"/><path fill="${c.s}" d="${centred(serifIt, 'S', 390, 314, 270)}"/></svg>`;
for (const [name, c] of Object.entries(C)) {
  fs.writeFileSync(path.join(OUT, `fs-monograma-${name}.svg`), full(c));
  fs.writeFileSync(path.join(OUT, `fs-icono-${name}.svg`), icon(c));
}
fs.writeFileSync(path.join(OUT, 'fs-monograma-sea-es.svg'), full(C.sea, 'CHEF PRIVADO'));
fs.writeFileSync(path.join(OUT, 'favicon.svg'), icon(C.sea));
fs.writeFileSync(path.join(OUT, 'fs-perfil-sea-square.svg'), full(C.sea).replace('rx="112" ', ''));
console.log(fs.readdirSync(OUT).join(' '));
