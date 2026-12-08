# How the graphics are made

Every image on the profile is an SVG written by the scripts in this folder. Nothing is drawn by hand, so a changed word or color is one edit and one command.

| Command | Writes | When |
|---|---|---|
| `node design/build.mjs` | `assets/hero-*.svg`, `assets/work-*.svg` | after changing text, layout or colors |
| `GITHUB_TOKEN=$(gh auth token) node design/activity.mjs` | `assets/activity-*.svg` | runs every Monday in GitHub Actions |
| `npm install && npm run glyphs` | `design/glyphs.json` | only for a new typeface or a new character |

The first two need Node 24 and nothing else. No `npm install`.

## Why it is built this way

- **Text as outlines.** GitHub shows README images in a sandbox that cannot load web fonts. `lib/type.mjs` sets every line from the glyph table in `glyphs.json`, with kerning, so the type looks the same on every device.
- **Two files per graphic.** `lib/theme.mjs` holds the dark and the light colors. Each drawing function runs once per theme, and the README picks the file with `<picture>`. The build stops if a text color falls below 4.5:1 on its surface.
- **Readable on a phone.** Every graphic is 1280 units wide and shrinks to about 360 px on mobile. Names and one-line descriptions are set large enough to survive that; everything else is repeated as real text in the README.
- **The activity chart cannot regress silently.** If the yearly total drops by more than half, `activity.mjs` keeps the old file and fails, which sends a notification. That happens when "Include private contributions on my profile" gets switched off.

## Files

| File | Purpose |
|---|---|
| `build.mjs` | Hero and the three project plates. Texts are at the bottom, in `WORK`. |
| `activity.mjs` | Contribution total and one column per week. |
| `lib/kit.mjs` | The plate, labels, the status pill and the row of boxes. |
| `lib/theme.mjs` | Colors and the contrast check. |
| `lib/type.mjs` | Text to outlines. |
| `tools/extract-glyphs.mjs` | Reads the typefaces from npm and writes `glyphs.json`. |

## Typefaces

Instrument Sans (Bold, Medium) and JetBrains Mono (Medium), both under the SIL Open Font License 1.1. `glyphs.json` contains the outlines of about 100 characters per face. License texts: [`licenses/`](licenses).
