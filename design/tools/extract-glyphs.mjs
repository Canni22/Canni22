// Reads the typefaces and writes design/glyphs.json: outlines, advances and kerning
// for the characters the graphics use. Only needed when a typeface or the character
// set changes: npm install, then npm run glyphs. Everything else runs without npm.
import * as fontkit from 'fontkit';
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const CHARS =
  ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\]^_`abcdefghijklmnopqrstuvwxyz{|}~' +
  '·–—→×’“”…';

const FACES = {
  bold: '@expo-google-fonts/instrument-sans/700Bold/InstrumentSans_700Bold.ttf',
  medium: '@expo-google-fonts/instrument-sans/500Medium/InstrumentSans_500Medium.ttf',
  mono: '@expo-google-fonts/jetbrains-mono/500Medium/JetBrainsMono_500Medium.ttf',
};

const LETTER = { moveTo: 'M', lineTo: 'L', quadraticCurveTo: 'Q', bezierCurveTo: 'C', closePath: 'Z' };
const outline = (glyph) =>
  glyph.path.commands.map((c) => LETTER[c.command] + c.args.map((v) => Math.round(v)).join(' ')).join('');

// Kerning only: ligatures and contextual forms stay off, the graphics set single characters.
const PAIR = { kern: true, liga: false, clig: false, calt: false, rlig: false };

const out = {};
for (const [name, file] of Object.entries(FACES)) {
  const font = fontkit.openSync(require.resolve(file));
  const glyphs = {};
  const found = [];
  for (const ch of CHARS) {
    if (!font.hasGlyphForCodePoint(ch.codePointAt(0))) continue;
    const g = font.glyphForCodePoint(ch.codePointAt(0));
    glyphs[ch] = { a: Math.round(g.advanceWidth), d: outline(g) };
    found.push(ch);
  }
  const kern = {};
  for (const l of found)
    for (const r of found) {
      const run = font.layout(l + r, PAIR);
      if (run.glyphs.length !== 2) continue;
      const k = Math.round(run.positions[0].xAdvance - glyphs[l].a);
      if (k) kern[l + r] = k;
    }
  out[name] = { family: font.familyName, upm: font.unitsPerEm, cap: font.capHeight, xh: font.xHeight, glyphs, kern };
  console.log(`${name}: ${font.familyName}, ${found.length} glyphs, ${Object.keys(kern).length} kerning pairs`);
}
writeFileSync(new URL('../glyphs.json', import.meta.url), JSON.stringify(out));
