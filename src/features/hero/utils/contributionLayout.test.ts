import { describe, expect, it } from 'vitest';
import {
	contributionColor,
	monthMarkers,
	placeContributions,
	weekCount,
} from '@/features/hero/utils/contributionLayout';

describe('placeContributions', () => {
	it('places days into GitHub weeks starting on Sunday', () => {
		const placed = placeContributions([
			{ date: '2025-12-21', count: 0, level: 0 },
			{ date: '2025-12-22', count: 1, level: 1 },
			{ date: '2025-12-23', count: 0, level: 0 },
			{ date: '2025-12-24', count: 0, level: 0 },
			{ date: '2025-12-25', count: 0, level: 0 },
			{ date: '2025-12-26', count: 0, level: 0 },
			{ date: '2025-12-27', count: 0, level: 0 },
			{ date: '2025-12-28', count: 2, level: 1 },
		]);

		expect(placed[0]).toMatchObject({ week: 0, weekday: 0 });
		expect(placed[1]).toMatchObject({ week: 0, weekday: 1 });
		expect(placed[7]).toMatchObject({ week: 1, weekday: 0 });
		expect(weekCount(placed)).toBe(2);
	});

	it('returns no weeks for an empty year', () => {
		expect(placeContributions([])).toEqual([]);
		expect(weekCount([])).toBe(0);
	});
});

describe('monthMarkers', () => {
	it('labels the first week of each month', () => {
		const placed = placeContributions([
			{ date: '2025-11-30', count: 0, level: 0 },
			{ date: '2025-12-01', count: 1, level: 1 },
			{ date: '2026-01-04', count: 2, level: 1 },
		]);

		expect(monthMarkers(placed, 'de')).toEqual([
			{ week: 0, label: 'Dez' },
			{ week: 5, label: 'Jan' },
		]);
		expect(monthMarkers(placed, 'en')).toEqual([
			{ week: 0, label: 'Dec' },
			{ week: 5, label: 'Jan' },
		]);
	});
});

describe('contributionColor', () => {
	it('maps each level to a calendar token', () => {
		expect(contributionColor(0)).toBe('var(--contrib-0)');
		expect(contributionColor(4)).toBe('var(--contrib-4)');
	});
});
