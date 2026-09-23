export interface ContributionDay {
  date: string;
  contributionCount: number;
}

export interface LanguageEdge {
  size: number;
  node: { name: string; color: string | null };
}

export interface GitHubProfile {
  /** null when GitHub returned the user but no contribution calendar. */
  calendar: { totalContributions: number; days: ContributionDay[] } | null;
  /** Language edges of each owned, non-fork repository. */
  repoLanguages: LanguageEdge[][];
}

export type GitHubResult =
  | { ok: true; profile: GitHubProfile }
  | { ok: false; reason: string };

const PROFILE_QUERY = `
  query($username: String!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
      repositories(first: 100, ownerAffiliations: OWNER, isFork: false, orderBy: {field: UPDATED_AT, direction: DESC}) {
        nodes {
          languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
            edges {
              size
              node {
                name
                color
              }
            }
          }
        }
      }
    }
  }
`;

export function isUsableToken(token: string | undefined): token is string {
  return !!token && token !== 'your_github_token_here';
}

export async function fetchGitHubProfile(
  username: string,
  token: string | undefined,
): Promise<GitHubResult> {
  if (!isUsableToken(token)) {
    return { ok: false, reason: 'no_token' };
  }

  try {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        'User-Agent': 'Astro-Readme-Agent',
      },
      body: JSON.stringify({ query: PROFILE_QUERY, variables: { username } }),
    });

    if (!res.ok) {
      console.error('GraphQL Error:', await res.text());
      return { ok: false, reason: res.status === 401 ? 'bad_token' : `http_${res.status}` };
    }

    const json = await res.json();
    const user = json?.data?.user;
    if (!user) {
      console.error('GraphQL Error:', JSON.stringify(json?.errors));
      return { ok: false, reason: json?.errors?.[0]?.type || 'no_user_data' };
    }

    const rawCalendar = user.contributionsCollection?.contributionCalendar;
    const calendar = rawCalendar
      ? {
          totalContributions: rawCalendar.totalContributions,
          days: rawCalendar.weeks.flatMap((w: any) => w.contributionDays ?? []),
        }
      : null;

    const repoLanguages: LanguageEdge[][] = (user.repositories?.nodes ?? []).map(
      (repo: any) => repo?.languages?.edges ?? [],
    );

    return { ok: true, profile: { calendar, repoLanguages } };
  } catch (error) {
    console.error('Error fetching GitHub API:', error);
    return { ok: false, reason: 'fetch_failed' };
  }
}
