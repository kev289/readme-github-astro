import type { Profile } from '../config/profile';
import type { LanguageShare } from '../lib/languages';
import { WIDTH, type Section } from './layout';
import { renderAboutAndStats, type StatsView } from './sections/aboutAndStats';
import { renderIntro } from './sections/intro';
import { renderLanguages } from './sections/languages';
import { renderTechStack } from './sections/techStack';
import { renderFooterBar, renderTitleBar } from './sections/windowBar';
import { renderStyles, type Theme } from './theme';

interface CardData {
  theme: Theme;
  profile: Profile;
  stats: StatsView;
  languages: LanguageShare[];
}

/**
 * Stacks the sections top to bottom; each one starts where the previous
 * ended, so the card height follows the content.
 */
export function renderProfileCard({ theme, profile, stats, languages }: CardData): string {
  const sections: ((y: number) => Section)[] = [
    (y) => renderTitleBar(y, profile.windowTitle),
    (y) => renderIntro(y, profile),
    (y) => renderAboutAndStats(y, profile.about, stats),
    (y) => renderLanguages(y, languages),
    (y) => renderTechStack(y, profile.techStack),
    (y) => renderFooterBar(y, profile.footer.prompt, profile.footer.command),
  ];

  let y = 20;
  let body = '';
  for (const render of sections) {
    const section = render(y);
    body += section.svg;
    y = section.nextY;
  }
  const height = y + 20;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}" width="100%" height="100%" lang="en">
  ${renderStyles(theme)}
  <rect width="${WIDTH}" height="${height}" class="terminal-bg" rx="10"/>
  <rect width="${WIDTH - 2}" height="${height - 2}" x="1" y="1" class="border-main" rx="10"/>
  ${body}
</svg>`;
}
