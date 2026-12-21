import type { ContributionDay, ContributionLevel } from '@/shared/api/contributions.types';
import { MONTH_LABELS } from '@/shared/constants';
import type { MonthMarker, PlacedContribution } from '@/features/hero/types';
import type { Locale } from '@/shared/types';

function utcWeekday(date: string): number {
	return new Date(`${date}T00:00:00Z`).getUTCDay();
}

export function placeContributions(days: ContributionDay[]): PlacedContribution[] {
	if (days.length === 0) return [];

	const firstDate = new Date(`${days[0].date}T00:00:00Z`);
	const gridStart = Date.UTC(
		firstDate.getUTCFullYear(),
		firstDate.getUTCMonth(),
		firstDate.getUTCDate() - firstDate.getUTCDay(),
	);

	return days.map((day) => {
		const dayTime = new Date(`${day.date}T00:00:00Z`).getTime();
		const dayOffset = Math.round((dayTime - gridStart) / 86_400_000);

		return {
			...day,
			week: Math.floor(dayOffset / 7),
			weekday: utcWeekday(day.date),
		};
	});
}

export function contributionColor(level: ContributionLevel): string {
	return `var(--contrib-${level})`;
}

export function weekCount(placed: PlacedContribution[]): number {
	if (placed.length === 0) return 0;

	return placed[placed.length - 1].week + 1;
}

export function monthMarkers(placed: PlacedContribution[], locale: Locale): MonthMarker[] {
	const markers: MonthMarker[] = [];
	let lastMonth = -1;

	for (const day of placed) {
		const month = new Date(`${day.date}T00:00:00Z`).getUTCMonth();
		if (month === lastMonth) continue;

		const label = MONTH_LABELS[locale][month] ?? '';
		const previous = markers[markers.length - 1];

		if (previous && previous.week === day.week) {
			markers[markers.length - 1] = { week: day.week, label };
		} else {
			markers.push({ week: day.week, label });
		}

		lastMonth = month;
	}

	return markers;
}
