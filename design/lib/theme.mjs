// Colors for both modes. GitHub picks the file through <picture>, so each graphic
// is written twice: once per theme, from the same drawing code.
export const THEMES = {
  dark: {
    surface: '#0b0c14',
    border: 'rgba(255,255,255,0.10)',
    text: '#f4f4fb',
    text2: '#b9bccf',
    text3: '#8f92a8',
    eyebrow: '#a5b4fc',
    a: '#818cf8', // indigo
    b: '#22d3ee', // cyan
    c: '#c026d3', // fuchsia, glow only
    glow: [0.5, 0.3, 0.22],
    dots: 'rgba(255,255,255,0.05)',
    node: 'rgba(255,255,255,0.045)',
    nodeLine: 'rgba(255,255,255,0.17)',
    rule: 'rgba(255,255,255,0.12)',
    bar: '#818cf8',
  },
  light: {
    surface: '#f6f6fb',
    border: 'rgba(17,18,40,0.10)',
    text: '#10111a',
    text2: '#474a5e',
    text3: '#63667d',
    eyebrow: '#4338ca',
    a: '#4f46e5',
    b: '#0891b2',
    c: '#c026d3',
    glow: [0.2, 0.16, 0.1],
    dots: 'rgba(17,18,40,0.06)',
    node: 'rgba(255,255,255,0.85)',
    nodeLine: 'rgba(17,18,40,0.17)',
    rule: 'rgba(17,18,40,0.12)',
    bar: '#4f46e5',
  },
};

// WCAG contrast ratio of two #rrggbb colors.
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (fg, bg) => {
  const [hi, lo] = [lum(fg), lum(bg)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** Stops the build when a text color is too weak on its surface (4.5:1) or a mark is (3:1). */
export function checkThemes() {
  for (const [name, t] of Object.entries(THEMES)) {
    for (const key of ['text', 'text2', 'text3', 'eyebrow']) {
      const c = contrast(t[key], t.surface);
      if (c < 4.5) throw new Error(`${name}.${key} has contrast ${c.toFixed(2)}:1 on the surface, needs 4.5:1`);
    }
    for (const key of ['a', 'bar']) {
      const c = contrast(t[key], t.surface);
      if (c < 3) throw new Error(`${name}.${key} has contrast ${c.toFixed(2)}:1 on the surface, needs 3:1`);
    }
  }
}
