import { LEFT, divider, esc, type Section } from '../layout';

/** Name, subtitle and the green tagline with a blinking cursor. */
export function renderIntro(
  y: number,
  { name, subtitle, tagline }: { name: string; subtitle: string; tagline: string },
): Section {
  return {
    svg: `
  <text x="${LEFT}" y="${y + 40}" class="text-white font-bold font-32">${esc(name)}</text>
  <text x="${LEFT}" y="${y + 70}" class="text-gray font-14">${esc(subtitle)}</text>
  <text x="${LEFT}" y="${y + 105}" class="text-green font-bold font-18">${esc(tagline)}<tspan class="cursor">|</tspan></text>
  ${divider(y + 125)}`,
    nextY: y + 125,
  };
}
