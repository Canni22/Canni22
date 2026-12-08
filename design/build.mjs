// Draws the hero and the three project plates, each in a dark and a light version.
// Run: node design/build.mjs   (no install needed)
import { text, measure } from './lib/type.mjs';
import { checkThemes } from './lib/theme.mjs';
import { W, PAD, plate, label, status, strip, write } from './lib/kit.mjs';

checkThemes();

// ---------------------------------------------------------------- hero

// One line that starts as a vector curve (design), becomes a waveform (sound)
// and ends in a block of code.
function motif(t) {
  const line = `fill="none" stroke="url(#motif)" stroke-linecap="round" stroke-linejoin="round"`;
  const anchor = (x, y) =>
    `<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="2" fill="${t.surface}" stroke="${t.a}" stroke-width="3"/>`;
  const handle = (x1, y1, x2, y2) =>
    `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${t.text3}" stroke-width="1.5"/>` +
    `<circle cx="${x1}" cy="${y1}" r="4.5" fill="${t.text3}"/><circle cx="${x2}" cy="${y2}" r="4.5" fill="${t.text3}"/>`;

  const mid = 226;
  // design: a curve with its anchor points and handles
  let out =
    `<linearGradient id="motif" gradientUnits="userSpaceOnUse" x1="752" y1="0" x2="1090" y2="0"><stop offset="0" stop-color="${t.a}"/><stop offset="1" stop-color="${t.b}"/></linearGradient>` +
    handle(752, 306, 806, 306) +
    handle(794, 138, 898, 138) +
    `<path d="M752 306C806 306 794 138 846 138C898 138 892 ${mid} 944 ${mid}" ${line} stroke-width="5"/>` +
    anchor(752, 306) +
    anchor(846, 138);

  // sound: the curve runs into a waveform
  const env = [0.16, 0.34, 0.62, 0.48, 0.86, 1, 0.7, 0.9, 0.52, 0.66, 0.36, 0.22, 0.1];
  env.forEach((e, i) => {
    const x = 958 + i * 9.5;
    const half = 6 + e * 78;
    out += `<path d="M${x} ${mid - half}V${mid + half}" ${line} stroke-width="4.5"/>`;
  });

  // code: an editor block, lines drawn as tokens
  const cx = 1096;
  const cy = 146;
  out += `<rect x="${cx}" y="${cy}" width="112" height="160" rx="16" fill="${t.node}" stroke="${t.nodeLine}" stroke-width="1.5"/>`;
  const rows = [
    [0, [[26, t.a], [34, t.text3]]],
    [14, [[30, t.text3], [28, t.b]]],
    [14, [[44, t.text3], [14, t.text2]]],
    [14, [[20, t.a], [30, t.text3]]],
    [0, [[18, t.text3]]],
  ];
  rows.forEach(([indent, tokens], r) => {
    let x = cx + 18 + indent;
    const y = cy + 28 + r * 24;
    for (const [w, color] of tokens) {
      out += `<rect x="${x}" y="${y}" width="${w}" height="8" rx="4" fill="${color}"/>`;
      x += w + 6;
    }
    if (r === rows.length - 1) out += `<rect x="${x + 2}" y="${y - 4}" width="3.5" height="16" rx="1.75" fill="${t.b}"/>`;
  });
  // drawn at 1:1 above, then enlarged from its right edge
  return `<g transform="translate(1208 220) scale(1.12) translate(-1208 -220)">${out}</g>`;
}

write('hero', (t) => {
  const role = 'Design engineer at ';
  const roleSize = 40;
  const body =
    label(t, 'INTERFACE  ·  SOUND  ·  CODE', PAD, 100, { fill: t.eyebrow }) +
    text('bold', 'Canni', PAD - 8, 266, 184, { fill: t.text, ls: -0.035 }) +
    text('medium', role, PAD, 334, roleSize, { fill: t.text2 }) +
    text('medium', 'Code Labor', PAD + measure('medium', role, roleSize), 334, roleSize, { fill: t.text }) +
    motif(t) +
    label(t, 'CODE-LABOR.COM →', W - PAD, 372, { anchor: 'end', size: 20 });
  return plate(t, 420, 'Canni. Design engineer at Code Labor: interface, sound and code.', body, {
    dots: true,
    glows: [
      [1130, -60, 460, 'a', t.glow[0]],
      [1300, 470, 400, 'b', t.glow[1]],
      [690, 560, 440, 'c', t.glow[2]],
    ],
  });
});

// ---------------------------------------------------------------- project plates

const WORK = [
  {
    file: 'work-lumino',
    index: '01',
    kind: 'MOBILE APP',
    title: 'Lumino',
    line: 'A virtual pet made of starlight.',
    status: 'ON THE APP STORE',
    live: true,
    row: ['sound-palette.js', '>', '602 WAV', '>', '*Expo app · Skia scene', '>', 'Worker', '>', 'D1'],
    alt: 'Lumino, a virtual pet for iOS, on the App Store. A sound palette in JavaScript renders 602 WAV files into an Expo app that draws its scene in Skia; the app talks to a Cloudflare Worker with a D1 database.',
  },
  {
    file: 'work-geo',
    index: '02',
    kind: 'MOBILE APP + DESKTOP',
    title: 'GEO-TRACKER PRO',
    line: 'A time clock that checks where you clock in.',
    status: 'IN TESTFLIGHT',
    live: false,
    row: ['Expo app', '+', 'Electron console', '>', '*Hono on Workers', '>', 'D1 per company', '+', 'R2'],
    alt: 'GEO-TRACKER PRO, GPS-verified time tracking, in TestFlight. An Expo app and an Electron console talk to a Hono API on Cloudflare Workers, with one D1 database per company and R2 for updates.',
  },
  {
    file: 'work-sound',
    index: '03',
    kind: 'OPEN SOURCE',
    title: 'Sound for AI interfaces',
    line: 'Cues for chat UIs and coding agents, synthesized in code.',
    status: 'MIT + CC BY 4.0',
    live: true,
    row: ['*synth engine', '>', 'mastering', '>', 'WAV packs', '>', 'web · React', '+', 'agent hooks'],
    alt: 'Sound for AI interfaces, open source. A synth engine renders loudness-mastered WAV packs for a web and React player and for coding-agent hooks.',
  },
];

for (const w of WORK) {
  write(w.file, (t) => {
    const body =
      label(t, w.index, PAD, 86, { fill: t.eyebrow }) +
      label(t, `/ ${w.kind}`, PAD + 46, 86) +
      status(t, w.status, 58, { live: w.live }) +
      text('bold', w.title, PAD - 3, 172, 80, { fill: t.text, ls: -0.03 }) +
      text('medium', w.line, PAD, 222, 34, { fill: t.text2 }) +
      strip(t, w.row, PAD, 262);
    return plate(t, 372, w.alt, body, { glows: [[1180, -80, 420, 'a', t.glow[0] * 0.55]] });
  });
}
