// Sets text as outlines. GitHub shows README graphics as plain images, which cannot
// load web fonts, so every character is drawn from the glyph table in glyphs.json.
import { readFileSync } from 'node:fs';

const table = JSON.parse(readFileSync(new URL('../glyphs.json', import.meta.url), 'utf8'));

// "M60 0L60 510Z" -> [['M', 60, 0], ['L', 60, 510], ['Z']]
const parse = (d) =>
  [...d.matchAll(/([MLQCZ])([^MLQCZ]*)/g)].map(([, cmd, nums]) => [
    cmd,
    ...nums.trim().split(/\s+/).filter(Boolean).map(Number),
  ]);

const faces = Object.fromEntries(
  Object.entries(table).map(([name, f]) => [
    name,
    {
      ...f,
      glyphs: Object.fromEntries(Object.entries(f.glyphs).map(([ch, g]) => [ch, { a: g.a, cmds: parse(g.d) }])),
    },
  ]),
);

const round = (v, digits = 2) => Number(v.toFixed(digits));

/** Places the characters of one line. Positions are in font units; ls is letter-spacing in em. */
function layout(face, str, ls) {
  const f = faces[face];
  if (!f) throw new Error(`Unknown typeface "${face}"`);
  let pen = 0;
  const placed = [];
  const chars = [...str];
  chars.forEach((ch, i) => {
    const g = f.glyphs[ch];
    if (!g) throw new Error(`"${ch}" is not in glyphs.json (${face}). Add it to CHARS and run: npm run glyphs`);
    if (i > 0) pen += f.kern[chars[i - 1] + ch] ?? 0;
    placed.push([g, pen]);
    pen += g.a + (i < chars.length - 1 ? ls * f.upm : 0);
  });
  return { f, placed, width: pen };
}

/** Width of a line in user units. */
export function measure(face, str, size, ls = 0) {
  const { f, width } = layout(face, str, ls);
  return (width * size) / f.upm;
}

/** Height of the capital letters in user units, for centering a line in a box. */
export const capHeight = (face, size) => (faces[face].cap * size) / faces[face].upm;

/**
 * One line of text as a single <path>. x and y are the baseline origin,
 * anchor is start, middle or end, ls is letter-spacing in em.
 */
export function text(face, str, x, y, size, { fill, ls = 0, anchor = 'start', opacity } = {}) {
  const { f, placed, width } = layout(face, str, ls);
  const k = size / f.upm;
  const w = width * k;
  const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  let d = '';
  for (const [g, dx] of placed)
    for (const [cmd, ...n] of g.cmds) d += cmd + n.map((v, i) => (i % 2 === 0 ? v + dx : v)).join(' ');
  const o = opacity === undefined ? '' : ` fill-opacity="${opacity}"`;
  return `<path fill="${fill}"${o} transform="translate(${round(x0)} ${round(y)}) scale(${round(k, 5)} ${round(-k, 5)})" d="${d}"/>`;
}
