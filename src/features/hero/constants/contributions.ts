import type { ContributionLevel } from '@/shared/api/contributions.types';
import type { Locale } from '@/shared/types';

export const WEEKDAY_LABELS: Record<Locale, readonly string[]> = {
	de: ['', 'Mo', '', 'Mi', '', 'Fr', ''],
	en: ['', 'Mon', '', 'Wed', '', 'Fri', ''],
};

export const CONTRIBUTION_LEVELS = [0, 1, 2, 3, 4] as const satisfies readonly ContributionLevel[];
