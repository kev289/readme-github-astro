export type Theme = 'dark' | 'light' | 'auto';

interface Palette {
  bg: string;
  surface: string;
  border: string;
  text: string;
  green: string;
  gray: string;
  blue: string;
  red: string;
}

const dark: Palette = {
  bg: '#0d1117',
  surface: '#161b22',
  border: '#30363d',
  text: '#e6edf3',
  green: '#4AF626',
  gray: '#8b949e',
  blue: '#58a6ff',
  red: '#f85149',
};

const light: Palette = {
  bg: '#ffffff',
  surface: '#f6f8fa',
  border: '#d0d7de',
  text: '#1f2328',
  green: '#1a7f37',
  gray: '#656d76',
  blue: '#0969da',
  red: '#cf222e',
};

export function parseTheme(value: string | null): Theme {
  const theme = (value || 'auto').toLowerCase();
  return theme === 'dark' || theme === 'light' ? theme : 'auto';
}

function cssVars(palette: Palette): string {
  return Object.entries(palette)
    .map(([key, value]) => `--${key}: ${value};`)
    .join(' ');
}

/**
 * Fixed themes inline the colors. "auto" uses CSS variables so the SVG
 * follows the viewer's prefers-color-scheme (dark is the default).
 */
export function renderStyles(theme: Theme): string {
  const palette = theme === 'light' ? light : dark;
  const color = (key: keyof Palette) => (theme === 'auto' ? `var(--${key})` : palette[key]);
  const mono = 'font-family: "Courier New", Courier, monospace;';

  const autoVars =
    theme === 'auto'
      ? `
    :root { ${cssVars(dark)} }
    @media (prefers-color-scheme: light) {
      :root { ${cssVars(light)} }
    }`
      : '';

  return `<style>${autoVars}
    .terminal-bg { fill: ${color('bg')}; }
    .border-main { stroke: ${color('border')}; stroke-width: 1; fill: none; }
    .header-bar { fill: ${color('surface')}; stroke: ${color('border')}; stroke-width: 1; }
    .divider { stroke: ${color('border')}; stroke-width: 1; }
    .text-white { fill: ${color('text')}; ${mono} }
    .text-green { fill: ${color('green')}; ${mono} }
    .text-gray { fill: ${color('gray')}; ${mono} }
    .text-blue { fill: ${color('blue')}; ${mono} }
    .text-red { fill: ${color('red')}; ${mono} }

    .font-bold { font-weight: bold; }
    .font-12 { font-size: 12px; }
    .font-13 { font-size: 13px; }
    .font-14 { font-size: 14px; }
    .font-18 { font-size: 18px; }
    .font-32 { font-size: 32px; }

    @keyframes blink {
      50% { opacity: 0; }
    }
    .cursor {
      animation: blink 1s step-end infinite;
    }
  </style>`;
}
