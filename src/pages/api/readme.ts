import type { APIRoute } from 'astro';
import { profile } from '../../config/profile';
import { fetchGitHubProfile } from '../../lib/github';
import { aggregateLanguages, type LanguageShare } from '../../lib/languages';
import { computeStreaks } from '../../lib/stats';
import { renderProfileCard } from '../../svg/renderProfileCard';
import { parseTheme } from '../../svg/theme';

const FALLBACK_LANGUAGES: LanguageShare[] = [
  { name: 'TypeScript', percentage: 53, color: '#3178c6' },
  { name: 'JavaScript', percentage: 21, color: '#f1e05a' },
  { name: 'Python', percentage: 21, color: '#3572A5' },
  { name: 'HTML', percentage: 5, color: '#e34c26' },
];

export const GET: APIRoute = async ({ url }) => {
  const token = import.meta.env.GITHUB_TOKEN || process.env.GITHUB_TOKEN;
  const theme = parseTheme(url.searchParams.get('theme'));

  const result = await fetchGitHubProfile(profile.username, token);
  const calendar = result.ok ? result.profile.calendar : null;
  if (!calendar) {
    console.error(`Serving error placeholders, reason: ${result.ok ? 'no_calendar' : result.reason}`);
  }

  const streaks = computeStreaks(calendar?.days ?? []);
  const languages = result.ok ? aggregateLanguages(result.profile.repoLanguages) : [];

  const svg = renderProfileCard({
    theme,
    profile,
    stats: {
      error: !calendar,
      totalContributions: calendar?.totalContributions ?? 0,
      longestStreak: streaks.longest,
      currentStreak: streaks.current,
    },
    languages: languages.length > 0 ? languages : FALLBACK_LANGUAGES,
  });

  return new Response(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=60, s-maxage=60, stale-while-revalidate=30',
    },
  });
};
