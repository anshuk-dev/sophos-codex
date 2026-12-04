import type {
  DifficultyTier,
  ExamQuestion,
  PhilosophySuite,
  SubfieldOverview,
  SuiteGroup,
} from '../types/philosophy';

import {
  getMoodMeta,
  isThemeId,
  isUxId,
  normalizeThemeId,
  type ThemeId,
  type UxArchitectureId,
} from '../data/designMoods';

export type { ThemeId, UxArchitectureId };

export type ReadingFontId =
  | 'newsreader'
  | 'garamond'
  | 'spectral'
  | 'lora'
  | 'baskerville'
  | 'cormorant'
  | 'merriweather'
  | 'source'
  | 'sans'
  | 'inter'
  | 'atkinson'
  | 'mono';

export type HeadingFontId =
  | 'match'
  | 'newsreader'
  | 'playfair'
  | 'cormorant'
  | 'baskerville'
  | 'garamond'
  | 'merriweather'
  | 'bricolage'
  | 'fraunces'
  | 'instrument'
  | 'sans';

export type ReadingSizeId =
  | 'compact'
  | 'standard'
  | 'comfortable'
  | 'large'
  | 'xlarge';

export type ReadingLeadingId = 'snug' | 'balanced' | 'airy';
export type ReadingMeasureId = 'focused' | 'standard' | 'wide' | 'full';
export type DesktopWidthId = 'focused' | 'wide' | 'full';
export type ReadingWeightId = 'regular' | 'medium' | 'semibold';
export type ReadingTrackingId = 'tight' | 'normal' | 'open' | 'wide';
export type ReadingAlignId = 'left' | 'justify';
export type TypographyScopeId = 'prose' | 'global';

export interface TypographySettings {
  font: ReadingFontId;
  headingFont: HeadingFontId;
  scope: TypographyScopeId;
  size: ReadingSizeId;
  weight: ReadingWeightId;
  tracking: ReadingTrackingId;
  leading: ReadingLeadingId;
  measure: ReadingMeasureId;
  layoutWidth: DesktopWidthId;
  align: ReadingAlignId;
}

export const DEFAULT_TYPOGRAPHY: TypographySettings = {
  font: 'newsreader',
  headingFont: 'sans',
  scope: 'prose',
  size: 'standard',
  weight: 'regular',
  tracking: 'normal',
  leading: 'balanced',
  measure: 'standard',
  layoutWidth: 'full',
  align: 'left',
};

export const READING_FONT_VALUES: Record<ReadingFontId, string> = {
  newsreader: "'Newsreader', 'EB Garamond', Georgia, serif",
  garamond: "'EB Garamond', 'Newsreader', Georgia, serif",
  spectral: "'Spectral', 'Newsreader', Georgia, serif",
  lora: "'Lora', Georgia, serif",
  baskerville: "'Libre Baskerville', Georgia, serif",
  cormorant: "'Cormorant Garamond', Georgia, serif",
  merriweather: "'Merriweather', Georgia, serif",
  source: "'Source Serif 4', 'Newsreader', Georgia, serif",
  sans: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  inter: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  atkinson: "'Atkinson Hyperlegible', -apple-system, BlinkMacSystemFont, sans-serif",
  mono: "'IBM Plex Mono', 'JetBrains Mono', ui-monospace, monospace",
};

export const HEADING_FONT_VALUES: Record<Exclude<HeadingFontId, 'match'>, string> = {
  newsreader: "'Newsreader', 'EB Garamond', Georgia, serif",
  playfair: "'Playfair Display', 'Newsreader', Georgia, serif",
  cormorant: "'Cormorant Garamond', Georgia, serif",
  baskerville: "'Libre Baskerville', Georgia, serif",
  garamond: "'EB Garamond', Georgia, serif",
  merriweather: "'Merriweather', Georgia, serif",
  bricolage: "'Bricolage Grotesque', 'Plus Jakarta Sans', sans-serif",
  fraunces: "'Fraunces', 'Newsreader', Georgia, serif",
  instrument: "'Instrument Serif', 'Newsreader', Georgia, serif",
  sans: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
};

export const READING_SIZE_VALUES: Record<ReadingSizeId, string> = {
  compact: '0.93',
  standard: '1',
  comfortable: '1.08',
  large: '1.16',
  xlarge: '1.25',
};

export const READING_WEIGHT_VALUES: Record<ReadingWeightId, string> = {
  regular: '400',
  medium: '500',
  semibold: '600',
};

export const READING_TRACKING_VALUES: Record<ReadingTrackingId, string> = {
  tight: '-0.015em',
  normal: '0em',
  open: '0.02em',
  wide: '0.04em',
};

export const READING_LEADING_VALUES: Record<ReadingLeadingId, string> = {
  snug: '1.46',
  balanced: '1.6',
  airy: '1.78',
};

export const READING_MEASURE_VALUES: Record<ReadingMeasureId, string> = {
  focused: '56ch',
  standard: '66ch',
  wide: '76ch',
  full: 'none',
};

export const DESKTOP_WIDTH_VALUES: Record<DesktopWidthId, string> = {
  focused: '1120px',
  wide: '1440px',
  full: '100%',
};

export type WorkspaceTab =
  | 'concepts'
  | 'chains'
  | 'operational'
  | 'patterns'
  | 'argue'
  | 'exam';

export type ExamMode = 'study' | 'exam';

export interface SuiteProgress {
  answers: Record<string, number>;
  checkedIds: Record<string, boolean>;
  examMode: ExamMode;
  examSubmitted: boolean;
  elapsedSeconds: number;
  cachedCorrectCount?: number;
  cachedGradedCount?: number;
}

export type ProgressMap = Record<string, SuiteProgress>;

const THEME_STORAGE_KEY = 'sophos-codex-theme';
const UX_STORAGE_KEY = 'sophos-codex-ux';
const TYPOGRAPHY_STORAGE_KEY = 'sophos-codex-typography-v1';
const PROGRESS_STORAGE_KEY = 'sophos-codex-progress-v1';
const ACTIVE_SUITE_KEY = 'sophos-codex-active-suite';

export const SUITE_GROUPS: SuiteGroup[] = [
  'Core Foundations',
  'Traditions & Schools',
  'Mind, Brain & Phenomenology',
  'Science, Tech & AI',
  'Society, Applied & Emerging',
];

export const TIERS: DifficultyTier[] = [
  'Basic',
  'Intermediate',
  'Advanced',
  'Expert',
];

export const DEFAULT_SUITE_PROGRESS: SuiteProgress = {
  answers: {},
  checkedIds: {},
  examMode: 'study',
  examSubmitted: false,
  elapsedSeconds: 0,
};

export function loadTheme(): ThemeId {
  try {
    const params = new URLSearchParams(window.location.search);
    const qTheme = params.get('theme');
    if (qTheme && isThemeId(qTheme.toLowerCase())) {
      return normalizeThemeId(qTheme);
    }
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (raw) {
      return normalizeThemeId(raw);
    }
  } catch {
    // ignore storage access issues
  }
  return 'titanium';
}

export function saveTheme(theme: ThemeId): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore
  }
}

export function loadUxMode(defaultTheme: ThemeId): UxArchitectureId {
  try {
    const params = new URLSearchParams(window.location.search);
    const qUx = params.get('ux');
    if (qUx && isUxId(qUx.toLowerCase())) {
      return qUx.toLowerCase() as UxArchitectureId;
    }
    const raw = localStorage.getItem(UX_STORAGE_KEY);
    if (raw && isUxId(raw.toLowerCase())) {
      return raw.toLowerCase() as UxArchitectureId;
    }
  } catch {
    // ignore storage access issues
  }
  return getMoodMeta(defaultTheme).uxId;
}

export function saveUxMode(ux: UxArchitectureId): void {
  try {
    localStorage.setItem(UX_STORAGE_KEY, ux);
  } catch {
    // ignore
  }
}

export function loadTypography(): TypographySettings {
  try {
    const params = new URLSearchParams(window.location.search);
    const qWidth = params.get('width') as DesktopWidthId | null;
    const qMeasure = params.get('measure') as ReadingMeasureId | null;
    const raw = localStorage.getItem(TYPOGRAPHY_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<TypographySettings> | null) : null;
    const base: TypographySettings =
      parsed && typeof parsed === 'object'
        ? {
            font:
              parsed.font && parsed.font in READING_FONT_VALUES
                ? parsed.font
                : DEFAULT_TYPOGRAPHY.font,
            headingFont:
              parsed.headingFont === 'match' ||
              (parsed.headingFont && parsed.headingFont in HEADING_FONT_VALUES)
                ? parsed.headingFont
                : DEFAULT_TYPOGRAPHY.headingFont,
            scope: parsed.scope === 'global' ? 'global' : 'prose',
            size:
              parsed.size && parsed.size in READING_SIZE_VALUES
                ? parsed.size
                : DEFAULT_TYPOGRAPHY.size,
            weight:
              parsed.weight && parsed.weight in READING_WEIGHT_VALUES
                ? parsed.weight
                : DEFAULT_TYPOGRAPHY.weight,
            tracking:
              parsed.tracking && parsed.tracking in READING_TRACKING_VALUES
                ? parsed.tracking
                : DEFAULT_TYPOGRAPHY.tracking,
            leading:
              parsed.leading && parsed.leading in READING_LEADING_VALUES
                ? parsed.leading
                : DEFAULT_TYPOGRAPHY.leading,
            measure:
              parsed.measure && parsed.measure in READING_MEASURE_VALUES
                ? parsed.measure
                : DEFAULT_TYPOGRAPHY.measure,
            layoutWidth:
              parsed.layoutWidth && parsed.layoutWidth in DESKTOP_WIDTH_VALUES
                ? parsed.layoutWidth
                : DEFAULT_TYPOGRAPHY.layoutWidth,
            align: parsed.align === 'justify' ? 'justify' : 'left',
          }
        : { ...DEFAULT_TYPOGRAPHY };

    if (qWidth && qWidth in DESKTOP_WIDTH_VALUES) {
      base.layoutWidth = qWidth;
    }
    if (qMeasure && qMeasure in READING_MEASURE_VALUES) {
      base.measure = qMeasure;
    }
    return base;
  } catch {
    return DEFAULT_TYPOGRAPHY;
  }
}

export function saveTypography(settings: TypographySettings): void {
  try {
    localStorage.setItem(TYPOGRAPHY_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export function loadProgressMap(): ProgressMap {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object') {
      return parsed as ProgressMap;
    }
  } catch {
    // ignore corrupted data
  }
  return {};
}

export function saveProgressMap(map: ProgressMap): void {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
}

export function loadActiveSuiteId(validIds: string[]): string {
  try {
    const hash = window.location.hash;
    const match = hash.match(/suite=([a-z0-9-]+)/i);
    if (match && validIds.includes(match[1])) {
      return match[1];
    }
    const stored = localStorage.getItem(ACTIVE_SUITE_KEY);
    if (stored && validIds.includes(stored)) {
      return stored;
    }
  } catch {
    // ignore
  }
  return validIds[0] ?? 'metaphysics';
}

export function saveActiveSuiteId(id: string): void {
  try {
    localStorage.setItem(ACTIVE_SUITE_KEY, id);
  } catch {
    // ignore
  }
}

export function getSuiteProgress(
  map: ProgressMap,
  suiteId: string,
): SuiteProgress {
  const existing = map[suiteId];
  if (!existing) {
    return {
      answers: {},
      checkedIds: {},
      examMode: 'study',
      examSubmitted: false,
      elapsedSeconds: 0,
    };
  }
  return {
    answers: existing.answers ?? {},
    checkedIds: existing.checkedIds ?? {},
    examMode: existing.examMode === 'exam' ? 'exam' : 'study',
    examSubmitted: Boolean(existing.examSubmitted),
    elapsedSeconds: typeof existing.elapsedSeconds === 'number' ? existing.elapsedSeconds : 0,
    cachedCorrectCount:
      typeof existing.cachedCorrectCount === 'number'
        ? existing.cachedCorrectCount
        : undefined,
    cachedGradedCount:
      typeof existing.cachedGradedCount === 'number'
        ? existing.cachedGradedCount
        : undefined,
  };
}

export function computeSuiteSummary(
  progress: SuiteProgress,
  questions?: ExamQuestion[],
): {
  answeredCount: number;
  gradedCount: number;
  correctCount: number;
  scorePercent: number | null;
} {
  const answeredKeys = Object.keys(progress.answers);
  const answeredCount = answeredKeys.length;

  if (!questions || questions.length === 0) {
    // When full suite questions are not loaded yet, we still know answeredCount and stored graded keys
    const gradedKeys = Object.keys(progress.checkedIds).filter(
      (k) => progress.checkedIds[k] && progress.answers[k] !== undefined,
    );
    return {
      answeredCount,
      gradedCount: progress.examSubmitted ? answeredCount : gradedKeys.length,
      correctCount: 0,
      scorePercent: null,
    };
  }

  let gradedCount = 0;
  let correctCount = 0;

  for (const q of questions) {
    const selected = progress.answers[q.id];
    if (selected === undefined) continue;
    const isGraded =
      progress.examSubmitted || Boolean(progress.checkedIds[q.id]);
    if (!isGraded) continue;
    gradedCount += 1;
    if (selected === q.correctIndex) {
      correctCount += 1;
    }
  }

  const scorePercent =
    gradedCount > 0 ? Math.round((correctCount / gradedCount) * 100) : null;

  return {
    answeredCount,
    gradedCount,
    correctCount,
    scorePercent,
  };
}

export function formatElapsed(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function getTierPillClass(tier: DifficultyTier): string {
  switch (tier) {
    case 'Basic':
      return 'ledger-pill is-valid';
    case 'Intermediate':
      return 'ledger-pill is-accent';
    case 'Advanced':
      return 'ledger-pill is-warn';
    case 'Expert':
      return 'ledger-pill is-danger';
  }
}

export function getSeverityPillClass(
  severity?: 'Classic' | 'Subtle' | 'Lethal',
): string {
  switch (severity) {
    case 'Lethal':
      return 'ledger-pill is-danger';
    case 'Subtle':
      return 'ledger-pill is-warn';
    case 'Classic':
    default:
      return 'ledger-pill is-accent';
  }
}

function normalizeSubfieldToken(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export interface SubfieldFilterOption {
  id: string;
  name: string;
  overview?: SubfieldOverview;
}

export function buildSubfieldOptions(
  suite: PhilosophySuite,
): SubfieldFilterOption[] {
  const options: SubfieldFilterOption[] = [];
  const seenTokens = new Set<string>();

  for (const sf of suite.subfields ?? []) {
    options.push({ id: sf.id, name: sf.name, overview: sf });
    seenTokens.add(normalizeSubfieldToken(sf.id));
    seenTokens.add(normalizeSubfieldToken(sf.name));
  }

  const candidateTags: (string | undefined)[] = [
    ...suite.coreConcepts.map((c) => c.subfield),
    ...suite.conceptualChains.map((c) => c.subfield),
    ...suite.argumentReconstructions.map((a) => a.subfield),
    ...suite.connectionsAndPatterns.recurringPatterns.map((p) => p.subfield),
    ...suite.keyDistractors.map((d) => d.subfield),
    ...(suite.teachingScripts ?? []).map((t) => t.subfield),
    ...suite.questions.map((q) => q.subfield),
  ];

  for (const tag of candidateTags) {
    if (!tag) continue;
    const tok = normalizeSubfieldToken(tag);
    if (!tok || seenTokens.has(tok)) continue;
    seenTokens.add(tok);
    options.push({ id: tag, name: tag });
  }

  return options;
}

export function matchesSubfield(
  selectedSubfieldId: string,
  itemSubfield: string | undefined,
  subfields?: SubfieldOverview[],
): boolean {
  if (selectedSubfieldId === 'All') return true;
  if (!itemSubfield) return false;
  if (itemSubfield === selectedSubfieldId) return true;

  const selectedTok = normalizeSubfieldToken(selectedSubfieldId);
  const itemTok = normalizeSubfieldToken(itemSubfield);
  if (selectedTok === itemTok) return true;

  const matchOverview = (subfields ?? []).find(
    (sf) =>
      sf.id === selectedSubfieldId ||
      normalizeSubfieldToken(sf.id) === selectedTok ||
      normalizeSubfieldToken(sf.name) === selectedTok,
  );
  if (!matchOverview) return false;

  return (
    itemTok === normalizeSubfieldToken(matchOverview.id) ||
    itemTok === normalizeSubfieldToken(matchOverview.name)
  );
}

export function resolveSubfieldLabel(
  itemSubfield: string | undefined,
  subfields?: SubfieldOverview[],
): string | null {
  if (!itemSubfield) return null;
  const tok = normalizeSubfieldToken(itemSubfield);
  const match = (subfields ?? []).find(
    (sf) =>
      sf.id === itemSubfield ||
      normalizeSubfieldToken(sf.id) === tok ||
      normalizeSubfieldToken(sf.name) === tok,
  );
  return match ? match.name : itemSubfield;
}
