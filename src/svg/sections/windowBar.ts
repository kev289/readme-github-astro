import { CHAR_WIDTH_12, RIGHT, WIDTH, esc, type Section } from '../layout';

const BAR_HEIGHT = 30;

function bar(y: number, content: string): string {
  const cy = y + 15;
  return `
  <rect width="${WIDTH - 40}" height="${BAR_HEIGHT}" x="20" y="${y}" rx="6" class="header-bar"/>
  <circle cx="35" cy="${cy}" r="6" fill="#ff5f56"/>
  <circle cx="55" cy="${cy}" r="6" fill="#ffbd2e"/>
  <circle cx="75" cy="${cy}" r="6" fill="#27c93f"/>${content}`;
}

/** Top bar with traffic lights and the window title. */
export function renderTitleBar(y: number, title: string): Section {
  return {
    svg: bar(y, `
  <text x="100" y="${y + 19}" class="text-gray font-12">${esc(title)}</text>`),
    nextY: y + BAR_HEIGHT,
  };
}

/** Bottom bar with a shell prompt and command aligned to the right. */
export function renderFooterBar(y: number, prompt: string, command: string): Section {
  const promptX = Math.round(RIGHT - command.length * CHAR_WIDTH_12 - 12);
  return {
    svg: bar(y, `
  <text x="${promptX}" y="${y + 19}" class="text-gray font-12" text-anchor="end">${esc(prompt)}</text>
  <text x="${RIGHT}" y="${y + 19}" class="text-green font-12" text-anchor="end">${esc(command)}</text>`),
    nextY: y + BAR_HEIGHT,
  };
}
