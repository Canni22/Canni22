<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
    <img src="assets/hero-light.svg" width="100%" alt="Canni. Design engineer at Code Labor: interface, sound and code.">
  </picture>
</a>

I design interfaces, build them in TypeScript and synthesize the sound they make. Before that came more than 15 years of graphic and media design. Through [Code Labor](https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22) in Stuttgart I take on product work: design and build by the same person, from the first screen to the release.

Most of my code lives in private product repositories. This page shows what is inside them.

### Selected work

<a href="https://apps.apple.com/app/id6818081961">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/work-lumino-dark.svg">
    <img src="assets/work-lumino-light.svg" width="100%" alt="Lumino, a virtual pet for iOS, on the App Store. A sound palette in JavaScript renders 602 WAV files into an Expo app that draws its scene in Skia; the app talks to a Cloudflare Worker with a D1 database.">
  </picture>
</a>

**[Lumino](https://apps.apple.com/app/id6818081961)** is a virtual pet for iOS that hatches from an egg of light and grows into one of twelve forms. No ads, no account, 20 languages. Built with [Mahere](https://github.com/Bahoz420). More than half of the commits are mine: design, sound and most of the drawing code.

- **Drawn in code.** The whole scene is painted in Skia, frame by frame. The sky shaders used to take about 90% of a frame; now they render twice a second into a half-size offscreen image, and the room is cached as two parallax layers.
- **Synthesized sound.** All 602 sound files come from one JavaScript palette without dependencies: one key, one shared room, loudness matched to each sound's role. Every run writes identical files.
- **Checked before it reaches a phone.** Custom scripts rebuild each worklet the way the UI thread loads it and catch ordering mistakes that pass in Node but crash on a device.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/work-geo-dark.svg">
  <img src="assets/work-geo-light.svg" width="100%" alt="GEO-TRACKER PRO, GPS-verified time tracking, in TestFlight. An Expo app and an Electron console talk to a Hono API on Cloudflare Workers, with one D1 database per company and R2 for updates.">
</picture>

**GEO-TRACKER PRO** is a time clock for teams that checks the location of every clock-in: an app for employees and a desktop console for the office. Solo build, currently in TestFlight.

- **Company data stays separate.** Each customer gets their own Cloudflare Worker and D1 database, created by a CLI. Updates roll through every tenant in order: migrations first, then code.
- **Updates that old builds survive.** Native modules load optionally. On an older build, an over-the-air update shows a hint where the new feature would be instead of crashing.
- **A console that updates itself.** Electron, React and Leaflet. One GitHub Actions workflow builds for Windows and macOS, and the Windows build updates itself from an R2 bucket.
- **Tested end to end.** One run drives the real app and console code against a local API: login, GPS clock-in, break, clock-out, monthly export and roles.

<a href="https://github.com/Canni22/ai-chat-sounds">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/work-sound-dark.svg">
    <img src="assets/work-sound-light.svg" width="100%" alt="Sound for AI interfaces, open source. A synth engine renders loudness-mastered WAV packs for a web and React player and for coding-agent hooks.">
  </picture>
</a>

**[AI Chat Sounds](https://github.com/Canni22/ai-chat-sounds)** has 26 cues for chat interfaces: thinking, streaming, done, tool calls, errors. **[Calm Agent Sounds](https://github.com/Canni22/calm-agent-sounds)** has two notification packs for Claude Code, Codex and other coding agents, listed in the peon-ping registry. Listen: [chat demo](https://canni22.github.io/ai-chat-sounds/) · [agent packs](https://canni22.github.io/calm-agent-sounds/).

- **No samples.** A small synthesizer in plain JavaScript makes every sound. Rendering is deterministic, and a test checks that the shipped files match their recipes.
- **Loudness follows urgency.** Each agent cue is rendered to a loudness target for its role (ITU-R BS.1770): −17 LUFS for "the agent needs you", down to −26 LUFS for "still working".
- **Accessible by default.** Sound stays off until a user turns it on, loops stop on their own, reduced motion halves the volume, and every cue can announce itself to screen readers.

Also open source: **[Design Review](https://github.com/Canni22/design-review-skill)**, a skill for Claude Code that reviews interfaces against WCAG 2.2 AA and returns concrete fixes.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/activity-dark.svg">
  <img src="assets/activity-light.svg" width="100%" alt="Contributions in the last 12 months, one column per week. Redrawn every Monday.">
</picture>

### Stack

**Interface** · TypeScript, React Native (Expo), Skia, Reanimated, React, Electron, Three.js<br>
**Backend** · Cloudflare Workers, D1, R2, Durable Objects, Hono<br>
**Sound** · Procedural synthesis in JavaScript, Web Audio, loudness mastering<br>
**Design** · Photoshop, Illustrator; brand, print and UI

### Contact

Have a product to design and build? [contact@code-labor.com](mailto:contact@code-labor.com) · [code-labor.com](https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#kontakt) · [Portfolio](https://canni22.github.io)

<sub>The graphics on this page are generated from code in <a href="design">design/</a>: text set as outlines, one drawing for both themes, and an activity chart that a GitHub Action redraws every Monday.</sub>
