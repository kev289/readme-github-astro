/** Shared geometry of the terminal card (SVG user units). */
export const WIDTH = 850;
export const LEFT = 40;
export const RIGHT = 810;

/** Approximate advance of one monospace character at font-size 12px. */
export const CHAR_WIDTH_12 = 7.2;

/** A rendered block of SVG and the y where the next section should start. */
export interface Section {
  svg: string;
  nextY: number;
}

export function esc(value: string | number): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function divider(y: number): string {
  return `<line x1="${LEFT}" y1="${y}" x2="${RIGHT}" y2="${y}" class="divider"/>`;
}

export function sectionLabel(y: number, label: string): string {
  return `<text x="${LEFT}" y="${y}" class="text-gray font-13">// ${esc(label)}</text>`;
}
