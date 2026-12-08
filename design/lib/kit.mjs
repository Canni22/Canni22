// Shared pieces of the graphics: the plate every graphic sits on, and the row of
// boxes that shows how a project is put together.
import { writeFileSync, mkdirSync } from 'node:fs';
import { text, measure, capHeight } from './type.mjs';
import { THEMES } from './theme.mjs';

export const W = 1280; // every graphic is 1280 units wide
export const PAD = 72; // left and right margin
const RADIUS = 28;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/**
 * Wraps a drawing in the rounded plate. `glows` is a list of [cx, cy, r, color key, strength 0..1].
 * `label` is what a screen reader hears if the image is opened on its own.
 */
export function plate(t, h, label, body, { glows = [], dots = false } = {}) {
  const defs = [
    `<clipPath id="plate"><rect width="${W}" height="${h}" rx="${RADIUS}"/></clipPath>`,
    `<linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="0"><stop offset="0" stop-color="${t.a}"/><stop offset="1" stop-color="${t.b}"/></linearGradient>`,
    ...glows.map(
      ([, , , key, strength], i) =>
        `<radialGradient id="glow${i}"><stop offset="0" stop-color="${t[key]}" stop-opacity="${strength}"/><stop offset="1" stop-color="${t[key]}" stop-opacity="0"/></radialGradient>`,
    ),
    dots
      ? `<pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="16" cy="16" r="1.2" fill="${t.dots}"/></pattern>`
      : '',
  ].join('');
  const glowMarks = glows.map(([cx, cy, r], i) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#glow${i})"/>`).join('');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${h}" width="${W}" height="${h}" role="img" aria-label="${esc(label)}">` +
    `<title>${esc(label)}</title><defs>${defs}</defs>` +
    `<g clip-path="url(#plate)"><rect width="${W}" height="${h}" fill="${t.surface}"/>${glowMarks}` +
    (dots ? `<rect width="${W}" height="${h}" fill="url(#dots)"/>` : '') +
    `${body}</g>` +
    `<rect x="0.75" y="0.75" width="${W - 1.5}" height="${h - 1.5}" rx="${RADIUS - 0.75}" fill="none" stroke="${t.border}" stroke-width="1.5"/>` +
    `</svg>\n`
  );
}

/** Small spaced-out label in the monospace face, e.g. "01  /  IOS APP". */
export const label = (t, str, x, y, { fill = t.text3, anchor = 'start', size = 22 } = {}) =>
  text('mono', str, x, y, size, { fill, ls: 0.16, anchor });

/** Pill at the top right: a dot and a short status. A hollow dot means "not public yet". */
export function status(t, str, y, { live = true } = {}) {
  const size = 20;
  const w = measure('mono', str, size, 0.12) + 62;
  const x = W - PAD - w;
  const h = 42;
  const cy = y + h / 2;
  const dot = live
    ? `<circle cx="${x + 23}" cy="${cy}" r="5" fill="${t.b}"/>`
    : `<circle cx="${x + 23}" cy="${cy}" r="4.25" fill="none" stroke="${t.text3}" stroke-width="1.5"/>`;
  return (
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${t.node}" stroke="${t.nodeLine}" stroke-width="1.5"/>` +
    dot +
    text('mono', str, x + 38, cy + capHeight('mono', size) / 2, size, { fill: t.text2, ls: 0.12 })
  );
}

/**
 * The row of boxes. Items are strings; '>' draws an arrow (flows into), '+' a plus
 * (stands beside). A string starting with '*' is the box the project turns on.
 */
export function strip(t, items, x, y) {
  const size = 22;
  const h = 54;
  const padX = 20;
  const gap = 46;
  const cy = y + h / 2;
  let out = '';
  let cx = x;
  for (const raw of items) {
    if (raw === '>' || raw === '+') {
      const mid = cx - gap / 2;
      out +=
        raw === '>'
          ? `<path d="M${mid - 9} ${cy}H${mid + 8}M${mid + 2} ${cy - 6}L${mid + 8} ${cy}L${mid + 2} ${cy + 6}" fill="none" stroke="${t.text3}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
          : `<path d="M${mid - 6} ${cy}H${mid + 6}M${mid} ${cy - 6}V${cy + 6}" fill="none" stroke="${t.text3}" stroke-width="2" stroke-linecap="round"/>`;
      continue;
    }
    const key = raw.startsWith('*');
    const str = key ? raw.slice(1) : raw;
    const w = Math.round(measure('mono', str, size) + padX * 2);
    out +=
      `<rect x="${cx}" y="${y}" width="${w}" height="${h}" rx="14" fill="${t.node}" stroke="${key ? 'url(#ink)' : t.nodeLine}" stroke-width="${key ? 2 : 1.5}"/>` +
      text('mono', str, cx + padX, cy + capHeight('mono', size) / 2, size, { fill: key ? t.text : t.text2 });
    cx += w + gap;
  }
  const end = cx - gap;
  if (end > W - PAD) throw new Error(`Row "${items.join(' ')}" is ${Math.round(end - (W - PAD))} units too wide`);
  return out;
}

/** Writes assets/<name>-dark.svg and assets/<name>-light.svg from one drawing function. */
export function write(name, draw) {
  const dir = new URL('../../assets/', import.meta.url);
  mkdirSync(dir, { recursive: true });
  for (const [mode, t] of Object.entries(THEMES)) {
    const svg = draw(t, mode);
    writeFileSync(new URL(`${name}-${mode}.svg`, dir), svg);
    console.log(`assets/${name}-${mode}.svg  ${(svg.length / 1024).toFixed(1)} KB`);
  }
}
