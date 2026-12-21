import type { ContributionDay, ContributionYear } from '@/shared/api/contributions.types';

export type PlacedContribution = ContributionDay & {
	week: number;
	weekday: number;
};

export type MonthMarker = {
	week: number;
	label: string;
};

export type ContributionsState =
	{ status: 'loading' } | { status: 'ready'; year: ContributionYear } | { status: 'error' };
