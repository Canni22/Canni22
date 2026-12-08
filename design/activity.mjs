// Draws the activity graphic from the contribution calendar: the total of the last
// twelve months and one column per week. A GitHub Action runs this every Monday.
// Run locally: GITHUB_TOKEN=$(gh auth token) node design/activity.mjs
import { readFileSync } from 'node:fs';
import { text, measure } from './lib/type.mjs';
import { checkThemes } from './lib/theme.mjs';
import { W, PAD, plate, label, write } from './lib/kit.mjs';

const args = process.argv.slice(2);
const force = args.includes('--force');
const login = args.find((a) => !a.startsWith('--')) ?? process.env.GITHUB_REPOSITORY_OWNER ?? 'Canni22';
const token = process.env.GITHUB_TOKEN ?? process.env.GH_TOKEN;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (iso) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
};
const number = (n) => n.toLocaleString('en-US');

/** Reads the calendar. Returns null (after saying why) when the graphic should stay as it is. */
async function load() {
  if (!token) {
    console.error('Set GITHUB_TOKEN (any token that can read public data).');
    return null;
  }
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json', 'user-agent': 'profile-activity' },
    body: JSON.stringify({
      query: `query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar {
        totalContributions weeks { contributionDays { date contributionCount } } } } } }`,
      variables: { login },
    }),
  });
  const json = await res.json();
  const calendar = json.data?.user?.contributionsCollection?.contributionCalendar;
  if (!res.ok || !calendar) {
    console.error(`GitHub did not return a calendar for ${login}: ${res.status} ${JSON.stringify(json.errors ?? json.message ?? '')}`);
    return null;
  }

  // One entry per week. Leading weeks without activity are dropped, but at least 12 weeks stay.
  const all = calendar.weeks.map((w) => ({
    start: w.contributionDays[0].date,
    count: w.contributionDays.reduce((sum, d) => sum + d.contributionCount, 0),
  }));
  const firstActive = all.findIndex((w) => w.count > 0);
  const weeks = all.slice(Math.max(0, Math.min(firstActive === -1 ? all.length : firstActive, all.length - 12)));
  const total = calendar.totalContributions;

  // The Action's token only counts private work while "Include private contributions on my
  // profile" is switched on. If the total collapses, keep the old graphic and fail loudly.
  let previous = NaN;
  try {
    const old = readFileSync(new URL('../assets/activity-dark.svg', import.meta.url), 'utf8');
    previous = Number(old.match(/aria-label="([\d,]+) contributions/)?.[1].replaceAll(',', ''));
  } catch {
    // first run: nothing to compare with
  }
  if (previous > 0 && total < previous / 2 && !force) {
    console.error(
      `The total fell from ${number(previous)} to ${number(total)}. Is "Include private contributions on my profile" ` +
        'still on? The graphic was left as it is. Run with --force to accept the new number.',
    );
    return null;
  }

  return { total, weeks, peak: weeks.reduce((best, w) => (w.count > best.count ? w : best), weeks[0]) };
}

// Gridlines sit on round numbers: the largest 1/2/5 step that fits twice under the peak.
function gridStep(max) {
  const raw = max / 2;
  const pow = 10 ** Math.floor(Math.log10(Math.max(raw, 1)));
  return [5, 2, 1].map((m) => m * pow).find((s) => s <= raw) ?? 1;
}

function draw({ total, weeks, peak }) {
  const today = new Date().toISOString().slice(0, 10);
  checkThemes();

  write('activity', (t) => {
    // plot area
    const left = 548;
    const right = W - PAD;
    const top = 124;
    const base = 286;
    const pitch = Math.min(30, (right - left) / weeks.length);
    const barW = Math.min(24, pitch - Math.max(3, pitch * 0.27));
    const x0 = right - weeks.length * pitch + (pitch - barW) / 2;
    const max = Math.max(peak.count, 1);
    const y = (v) => base - (v / max) * (base - top);
    const r2 = (v) => Number(v.toFixed(2));

    let chart = '';

    // gridlines and their labels, behind the columns
    const step = gridStep(max);
    for (let v = step; v <= max; v += step) {
      chart +=
        `<path d="M${r2(x0)} ${r2(y(v))}H${right}" stroke="${t.rule}" stroke-width="1.5"/>` +
        text('mono', number(v), x0 - 14, y(v) + 7, 20, { fill: t.text3, anchor: 'end' });
    }

    // one column per week: rounded at the top, square on the baseline, one color
    weeks.forEach((w, i) => {
      if (w.count === 0) return;
      const x = x0 + i * pitch;
      const yt = Math.min(y(w.count), base - 3);
      const r = Math.min(4, barW / 2, base - yt);
      chart += `<path fill="${t.bar}" d="M${r2(x)} ${base}V${r2(yt + r)}Q${r2(x)} ${r2(yt)} ${r2(x + r)} ${r2(yt)}H${r2(x + barW - r)}Q${r2(x + barW)} ${r2(yt)} ${r2(x + barW)} ${r2(yt + r)}V${base}Z"/>`;
    });
    chart += `<path d="M${r2(x0)} ${base}H${right}" stroke="${t.rule}" stroke-width="1.5"/>`;

    // only the busiest week carries its number
    const peakX = x0 + weeks.indexOf(peak) * pitch + barW / 2;
    const peakLabel = number(peak.count);
    const half = measure('mono', peakLabel, 20) / 2;
    chart += text('mono', peakLabel, Math.min(Math.max(peakX, x0 + half), right - half), top - 14, 20, { fill: t.text2, anchor: 'middle' });

    // month names where a new month starts, skipped when two would touch
    let lastLabelX = -Infinity;
    weeks.forEach((w, i) => {
      const month = Number(w.start.slice(5, 7)) - 1;
      const prev = i === 0 ? -1 : Number(weeks[i - 1].start.slice(5, 7)) - 1;
      const x = x0 + i * pitch;
      if (month === prev || x - lastLabelX < 64 || x + 50 > right) return;
      chart += label(t, MONTHS[month].toUpperCase(), x, 320, { size: 20 });
      lastLabelX = x;
    });

    const body =
      label(t, 'ACTIVITY', PAD, 86, { fill: t.eyebrow }) +
      label(t, '/ PER WEEK', PAD + 142, 86) +
      text('bold', number(total), PAD - 4, 214, 128, { fill: t.text, ls: -0.015 }) +
      text('medium', 'contributions in the', PAD, 262, 34, { fill: t.text2 }) +
      text('medium', 'last 12 months', PAD, 304, 34, { fill: t.text2 }) +
      label(t, `UPDATED ${day(today).toUpperCase()}`, right, 86, { anchor: 'end', size: 20 }) +
      chart;

    const alt =
      `${number(total)} contributions in the last 12 months. One column per week from ${day(weeks[0].start)} ` +
      `to ${day(weeks.at(-1).start)}; the busiest week had ${number(peak.count)} (week of ${day(peak.start)}).`;
    return plate(t, 372, alt, body, { glows: [[1180, -80, 420, 'a', t.glow[0] * 0.55]] });
  });

  console.log(`${login}: ${number(total)} contributions, ${weeks.length} weeks shown, peak ${peak.count} (week of ${peak.start})`);
}

const data = await load();
if (data) draw(data);
else process.exitCode = 1; // no process.exit(): it can cut off the open connection mid-close
