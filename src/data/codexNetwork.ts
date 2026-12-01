import type { ThemeId, TypographySettings } from '../utils/storage';

export type CodexId = 'sophos' | 'bodhi' | 'noesis';

export interface CodexPortalEntry {
  id: CodexId;
  name: string;
  shortName: string;
  tagline: string;
  coverage: string;
  url: string;
  repoUrl: string;
}

export const CODEX_NETWORK: CodexPortalEntry[] = [
  {
    id: 'sophos',
    name: 'Sophos Codex',
    shortName: 'Sophos',
    tagline: 'Western, Indian & Global Philosophical Traditions',
    coverage: '23 Domains · 5,750 Questions',
    url: 'https://anshuk-dev.github.io/sophos-codex/',
    repoUrl: 'https://github.com/anshuk-dev/sophos-codex',
  },
  {
    id: 'bodhi',
    name: 'Bodhi Codex',
    shortName: 'Bodhi',
    tagline: 'Nikāya, Abhidhamma, Madhyamaka, Yogācāra & Pramāṇa',
    coverage: '23 Eras & Schools · 5,750 Questions',
    url: 'https://anshuk-dev.github.io/bodhi-codex/',
    repoUrl: 'https://github.com/anshuk-dev/bodhi-codex',
  },
  {
    id: 'noesis',
    name: 'Noesis Codex',
    shortName: 'Noesis',
    tagline: 'Mind, Cognitive Science, Neurophilosophy & AI Ethics',
    coverage: '15 Suites · 4,500 Questions',
    url: 'https://anshuk-dev.github.io/noesis-codex/',
    repoUrl: 'https://github.com/anshuk-dev/noesis-codex',
  },
];

export function buildCodexHref(
  entry: CodexPortalEntry,
  theme: ThemeId,
  typography: TypographySettings,
): string {
  const params = new URLSearchParams({
    theme,
    width: typography.layoutWidth,
    measure: typography.measure,
  });
  return `${entry.url}?${params.toString()}`;
}
