import type { LanguageShare } from '../../lib/languages';
import { LEFT, RIGHT, divider, esc, sectionLabel, type Section } from '../layout';

const BAR_X = 160;
const BAR_WIDTH = 550;
const ROW_HEIGHT = 25;

/** Label at `y`, one progress bar per language, then a divider. */
export function renderLanguages(y: number, languages: LanguageShare[]): Section {
  let svg = sectionLabel(y, 'TOP LANGUAGES');

  languages.forEach((lang, i) => {
    const rowY = y + 40 + i * ROW_HEIGHT;
    const fill = Math.round((lang.percentage / 100) * BAR_WIDTH);
    svg += `
  <text x="${LEFT}" y="${rowY}" class="text-white font-12">${esc(lang.name)}</text>
  <rect x="${BAR_X}" y="${rowY - 10}" width="${BAR_WIDTH}" height="8" rx="4" class="header-bar"/>
  <rect x="${BAR_X}" y="${rowY - 10}" width="${fill}" height="8" rx="4" fill="${esc(lang.color)}"/>
  <text x="${RIGHT}" y="${rowY - 2}" class="text-gray font-12" text-anchor="end">${lang.percentage}%</text>`;
  });

  const dividerY = y + 30 + languages.length * ROW_HEIGHT;
  return {
    svg: svg + `
  ${divider(dividerY)}`,
    nextY: dividerY + 25,
  };
}
