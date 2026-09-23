import { CHAR_WIDTH_12, LEFT, RIGHT, esc, sectionLabel, type Section } from '../layout';

export interface TechCategory {
  title: string;
  items: string[];
}

const CHIP_HEIGHT = 24;
const CHIP_PADDING = 14;
const CHIP_GAP = 10;
const ROW_GAP = 10;

function chipWidth(label: string): number {
  return Math.round(label.length * CHAR_WIDTH_12) + CHIP_PADDING * 2;
}

/** Renders chips left to right, wrapping when a row runs out of space. Returns the bottom y. */
function renderChips(top: number, items: string[]): { svg: string; bottom: number } {
  let svg = '';
  let x = LEFT;
  let rowTop = top;

  for (const item of items) {
    const width = chipWidth(item);
    if (x > LEFT && x + width > RIGHT) {
      x = LEFT;
      rowTop += CHIP_HEIGHT + ROW_GAP;
    }
    svg += `
  <rect x="${x}" y="${rowTop}" width="${width}" height="${CHIP_HEIGHT}" rx="4" class="header-bar"/>
  <text x="${x + width / 2}" y="${rowTop + 16}" class="text-gray font-12" text-anchor="middle">${esc(item)}</text>`;
    x += width + CHIP_GAP;
  }

  return { svg, bottom: rowTop + CHIP_HEIGHT };
}

/** Label at `y`, then each category title followed by its chips. */
export function renderTechStack(y: number, categories: TechCategory[]): Section {
  let svg = sectionLabel(y, 'TECH STACK');
  let titleY = y + 28;
  let bottom = y;

  for (const category of categories) {
    svg += `
  <text x="${LEFT}" y="${titleY}" class="text-white font-bold font-12">${esc(category.title)}</text>`;
    const chips = renderChips(titleY + 12, category.items);
    svg += chips.svg;
    bottom = chips.bottom;
    titleY = bottom + 31;
  }

  return { svg, nextY: bottom + 20 };
}
