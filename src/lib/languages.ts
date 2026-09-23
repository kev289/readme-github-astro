import type { LanguageEdge } from './github';

export interface LanguageShare {
  name: string;
  percentage: number;
  color: string;
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Astro: '#ff5a03',
  CSS: '#563d7c',
  HTML: '#e34c26',
  Python: '#3572A5',
  Go: '#00ADD8',
  Rust: '#dea584',
  Shell: '#89e051',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Lua: '#000080',
  R: '#198CE7',
  Scala: '#c22d40',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  Elixir: '#6e4a7e',
  Haskell: '#5e5086',
  Clojure: '#db5855',
  Zig: '#ec915c',
  Nix: '#7e7eff',
  Dockerfile: '#384d54',
  Makefile: '#427819',
  Jupyter: '#F37626',
  TeX: '#3D6117',
  Markdown: '#083fa1',
  ObjectiveC: '#438eff',
  VimScript: '#199f4b',
  MATLAB: '#e16737',
  Assembly: '#6E4C13',
  Fortran: '#4d41b1',
  Perl: '#0298c3',
};

function hashStringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const h = Math.abs(hash) % 360;
  return `hsl(${h}, 55%, 55%)`;
}

function getLanguageColor(lang: string): string {
  return LANGUAGE_COLORS[lang] || hashStringToColor(lang);
}

/** Share of code bytes per language across all repos, top `limit` languages. */
export function aggregateLanguages(repoLanguages: LanguageEdge[][], limit = 4): LanguageShare[] {
  const bytes: Record<string, { size: number; color: string }> = {};
  let total = 0;

  for (const edges of repoLanguages) {
    for (const { size, node } of edges) {
      bytes[node.name] ??= { size: 0, color: node.color || getLanguageColor(node.name) };
      bytes[node.name].size += size;
      total += size;
    }
  }

  if (total === 0) return [];

  return Object.entries(bytes)
    .map(([name, { size, color }]) => ({
      name,
      percentage: Math.round((size / total) * 100),
      color,
    }))
    .filter((lang) => lang.percentage > 0)
    .sort((a, b) => b.percentage - a.percentage)
    .slice(0, limit);
}
