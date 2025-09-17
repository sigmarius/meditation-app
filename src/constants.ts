import type { StatSummary } from './interfaces/statistics.interface';

export const SECONDS_IN_MINUTES = 60;

export const TOKEN_LOCAL_STORAGE_KEY = 'auth-store';

// stores
export const STORE_MEDITATIONS = 'meditations';
export const STORE_AUTH = 'auth';
export const STORE_PROFILE = 'profile';
export const STORE_STATISTICS = 'statistics';

export const PUBLIC_ROUTES = ['Welcome', 'Login', 'Register'];

export const FEELINGS: Record<string, string> = {
  calm: 'Спокойно',
  relax: 'Расслабленно',
  focus: 'Фокусировано',
  anxiety: 'Тревожно',
};

export const STATISTICS: Record<string, string> = {
  total_anxiety: 'Тревожных дней',
  total_calm: 'Спокойных дней',
  total_focus: 'Фокусированных дней',
  total_minutes: 'Минут медитации',
  total_relax: 'Расслабленных дней',
};

export const STATISTICS_ORDER: Array<keyof StatSummary> = [
  'total_minutes',
  'total_calm',
  'total_relax',
  'total_focus',
  'total_anxiety',
];

export const STATISTICS_CLASSES: Record<string, string> = {
  total_minutes: 'statistics__item--minutes',
  total_calm: 'statistics__item--calm',
  total_anxiety: 'statistics__item--anxiety',
  total_focus: 'statistics__item--focus',
  total_relax: 'statistics__item--relax',
};
