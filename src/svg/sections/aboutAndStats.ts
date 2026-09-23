import { LEFT, RIGHT, esc, sectionLabel, type Section } from '../layout';

export interface StatsView {
  /** When true the card shows red placeholders instead of numbers. */
  error: boolean;
  totalContributions: number;
  longestStreak: number;
  currentStreak: number;
}

interface About {
  headline: string[];
  bullets: string[][];
}

const LINE_HEIGHT = 20;
const BULLET_INDENT = 16;
const CARD_X = 480;
const CARD_HEIGHT = 195;

function renderAbout(y: number, about: About): { svg: string; bottom: number } {
  let svg = sectionLabel(y + 30, 'ABOUT');
  let lineY = y + 60;

  for (const line of about.headline) {
    svg += `
  <text x="${LEFT}" y="${lineY}" class="text-white font-bold font-14">${esc(line)}</text>`;
    lineY += LINE_HEIGHT;
  }

  lineY += 10;
  for (const [first, ...rest] of about.bullets) {
    svg += `
  <text x="${LEFT}" y="${lineY}" class="text-gray font-13"><tspan class="text-green">&gt;</tspan> ${esc(first)}</text>`;
    lineY += LINE_HEIGHT;
    for (const line of rest) {
      svg += `
  <text x="${LEFT + BULLET_INDENT}" y="${lineY}" class="text-gray font-13">${esc(line)}</text>`;
      lineY += LINE_HEIGHT;
    }
  }

  return { svg, bottom: lineY - LINE_HEIGHT };
}

function renderStatsCard(y: number, stats: StatsView): { svg: string; bottom: number } {
  const top = y + 25;
  const valueClass = stats.error ? 'text-red' : 'text-blue';
  const rows: [string, string][] = [
    ['Total Contributions', stats.error ? '0000' : String(stats.totalContributions)],
    ['Longest Streak', stats.error ? '00 days' : `${stats.longestStreak} days`],
    ['Current Streak', stats.error ? '00 days' : `${stats.currentStreak} days`],
  ];

  let svg = `
  <rect x="${CARD_X}" y="${top}" width="${RIGHT - CARD_X}" height="${CARD_HEIGHT}" rx="8" class="header-bar"/>
  <text x="${CARD_X + 20}" y="${top + 30}" class="text-gray font-12">// GITHUB STATS</text>
  <line x1="${CARD_X + 20}" y1="${top + 45}" x2="${RIGHT - 20}" y2="${top + 45}" class="divider"/>`;

  rows.forEach(([label, value], i) => {
    const rowY = top + 85 + i * 45;
    svg += `
  <text x="${CARD_X + 20}" y="${rowY}" class="text-gray font-14">${label}</text>
  <text x="${RIGHT - 20}" y="${rowY}" class="${valueClass} font-bold font-14" text-anchor="end">${esc(value)}</text>`;
  });

  return { svg, bottom: top + CARD_HEIGHT };
}

/** Two columns: About text on the left, GitHub stats card on the right. */
export function renderAboutAndStats(y: number, about: About, stats: StatsView): Section {
  const left = renderAbout(y, about);
  const right = renderStatsCard(y, stats);
  return {
    svg: left.svg + right.svg,
    nextY: Math.max(left.bottom, right.bottom) + 30,
  };
}
