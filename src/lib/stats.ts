import type { ContributionDay } from './github';

export interface Streaks {
  longest: number;
  current: number;
}

export function computeStreaks(days: ContributionDay[]): Streaks {
  const sorted = [...days].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  let longest = 0;
  let run = 0;
  for (const day of sorted) {
    run = day.contributionCount > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }

  // Today not having contributions yet shouldn't break the current streak.
  let i = sorted.length - 1;
  if (i > 0 && sorted[i].contributionCount === 0 && sorted[i - 1].contributionCount > 0) {
    i--;
  }
  let current = 0;
  while (i >= 0 && sorted[i].contributionCount > 0) {
    current++;
    i--;
  }

  return { longest, current };
}
