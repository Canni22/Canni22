<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/hero-dark.svg">
    <img src="assets/hero-light.svg" width="100%" alt="Canni. Design engineer at Code Labor: interface, sound and code.">
  </picture>
</a>

I design interfaces, build them in TypeScript and synthesize the sound they make. Before that came more than 15 years of graphic and media design. Today I work as a design engineer at [Code Labor](https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22) in Stuttgart.

Most of my code lives in private product repositories. This page shows what is inside them.

### Selected work

<a href="https://apps.apple.com/app/id6818081961">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/work-lumino-dark.svg">
    <img src="assets/work-lumino-light.svg" width="100%" alt="Lumino, a virtual pet for iOS, on the App Store. A sound palette in JavaScript renders 602 WAV files into an Expo app that draws its scene in Skia; the app talks to a Cloudflare Worker with a D1 database.">
  </picture>
</a>

**[Lumino](https://apps.apple.com/app/id6818081961)** is a virtual pet for iOS that hatches from an egg of light and grows into one of twelve forms. No ads, no account, 20 languages. Built with [Mahere](https://github.com/Bahoz420). More than half of the commits are mine: design, sound and most of the drawing code.

- **Drawn in code.** The whole scene is painted in Skia, frame by frame. Sky shaders that took about 90% of a frame now render twice a second into a half-size offscreen image, and the room is cached as two parallax layers.
- **Synthesized sound.** All 602 sound files come from one JavaScript palette without dependencies: one key, one shared room, loudness matched to each sound's role. Every run writes identical files.
- **Checked before it reaches a phone.** Custom scripts rebuild each worklet the way the UI thread loads it and catch ordering mistakes that pass in Node but crash on a device.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/work-geo-dark.svg">
  <img src="assets/work-geo-light.svg" width="100%" alt="GEO-TRACKER PRO, GPS-verified time tracking, in TestFlight. An Expo app and an Electron console talk to a Hono API on Cloudflare Workers, with one D1 database per company and R2 for updates.">
</picture>

**GEO-TRACKER PRO** is a time clock for teams that checks the location of every clock-in: an app for employees and a desktop console for the office. Solo build, currently in TestFlight.

- **One backend per company.** Each customer gets their own Cloudflare Worker and D1 database, created by a CLI. Updates roll through every tenant in order: migrations first, then code.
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
- **Mastered to targets.** Each agent cue is rendered to a loudness target for its role (ITU-R BS.1770): −17 LUFS for "the agent needs you", down to −26 LUFS for "still working".
- **Accessible by default.** Sound stays off until a user turns it on, loops stop on their own, reduced motion halves the volume, and every cue can announce itself to screen readers.

Also open source: **[Design Review](https://github.com/Canni22/design-review-skill)**, a skill for Claude Code that reviews interfaces against WCAG 2.2 AA and returns concrete fixes.

### Everything at Code Labor

At Code Labor I work with [Mahere](https://github.com/Bahoz420). He is my colleague and friend. These are the studio's apps, tools and games. Each tile opens its project page.

<table>
<tr>
<td width="50%" valign="top">
<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/lumino"><img src="assets/projects/lumino.webp" width="100%" alt="Lumino cover: a glowing cat-like creature of starlight with flowers in its hair, next to the Lumino logo"></a><br>
<b><a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/lumino">Lumino</a></b> · Virtual pet for iOS<br>
<sub>App Store · built with <a href="https://github.com/Bahoz420">Mahere</a></sub>
</td>
<td width="50%" valign="top">
<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/appxpose"><img src="assets/projects/appxpose.webp" width="100%" alt="AppXpose cover: three phone screens with trackers, sensors and connections"></a><br>
<b><a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/appxpose">AppXpose</a></b> · Shows the trackers and data leaks behind your apps<br>
<sub>App Store and Google Play</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/velum"><img src="assets/projects/velum.webp" width="100%" alt="VELUM cover: phone screens of a private photo library"></a><br>
<b><a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/velum">VELUM</a></b> · Finds sensitive photos and puts them away, on the iPhone<br>
<sub>App Store</sub>
</td>
<td width="50%" valign="top">
<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/car-showrooms"><img src="assets/projects/car-showrooms.webp" width="100%" alt="Car Showrooms cover: phones showing cars placed in a bright showroom"></a><br>
<b><a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/car-showrooms">Car Showrooms</a></b> · Showroom images for car dealerships, in minutes<br>
<sub>Live for dealerships</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/geo-tracker-pro"><img src="assets/projects/geo-tracker-pro.webp" width="100%" alt="GEO-TRACKER PRO cover: a phone with a running shift timer next to the control center with a map"></a><br>
<b><a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/geo-tracker-pro">GEO-TRACKER PRO</a></b> · Time clock with a GPS check: app and control center<br>
<sub>Beta in TestFlight</sub>
</td>
<td width="50%" valign="top">
<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/aura-echo-of-ourelios"><img src="assets/projects/aura-echo-of-ourelios.webp" width="100%" alt="AURA key art: a warrior in a green robe in a forest, next to the game title"></a><br>
<b><a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/aura-echo-of-ourelios">AURA: Echo of Ourelios</a></b> · 2.5D action adventure for PC and Steam<br>
<sub>In development</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/lunabia"><img src="assets/projects/lunabia.webp" width="100%" alt="Lunabia cover: phone screens with a day view, a growth chart and a cycle calendar"></a><br>
<b><a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/lunabia">Lunabia</a></b> · Family app for moments, growth and cycle tracking<br>
<sub>In development</sub>
</td>
<td width="50%" valign="top">
<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/profile-studio"><img src="assets/projects/profile-studio.webp" width="100%" alt="Profile Studio cover: the app with a live profile preview"></a><br>
<b><a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/profile-studio">Profile Studio</a></b> · Windows app that designs and publishes a GitHub profile<br>
<sub>Internal tool</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/cl-project"><img src="assets/projects/cl-project.webp" width="100%" alt="CL Project cover: two task boards on desktop and phone"></a><br>
<b><a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/cl-project">CL Project</a></b> · Workspace for two: boards, tasks and files<br>
<sub>Internal · web and iPhone</sub>
</td>
<td width="50%" valign="top">
<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/veto-30"><img src="assets/projects/veto-30.webp" width="100%" alt="VETO 30: an AI-generated artist on a rooftop above Berlin at night"></a><br>
<b><a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#projekt/veto-30">VETO 30</a></b> · AI character and music video for an artist persona<br>
<sub>Ongoing</sub>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22"><img src="assets/projects/code-labor-website.webp" width="100%" alt="Code Labor website: the logo with the line AI solutions, apps and software, next to a service panel"></a><br>
<b><a href="https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22">Code Labor website</a></b> · The studio's site with an AI calculator, a website check and sound<br>
<sub>Live at code-labor.com</sub>
</td>
<td width="50%" valign="top">
<a href="https://github.com/Canni22/ai-chat-sounds"><img src="assets/projects/sounds.webp" width="100%" alt="AI Chat Sounds header with a waveform and a sound toggle"></a><br>
<b><a href="https://github.com/Canni22/ai-chat-sounds">AI Chat Sounds</a></b> · Sound cues for AI chat interfaces, plus calm packs for coding agents<br>
<sub>Open source</sub>
</td>
</tr>
</table>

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

New project? [code-labor.com](https://code-labor.com/?utm_source=github&utm_medium=profile&utm_campaign=canni22#kontakt) · [contact@code-labor.com](mailto:contact@code-labor.com) · [Portfolio](https://canni22.github.io)

<sub>The work cards and the activity chart are generated from code in <a href="design">design/</a>: text set as outlines, one drawing for both themes, and a chart that a GitHub Action redraws every Monday. The project tiles are the covers from code-labor.com.</sub>
