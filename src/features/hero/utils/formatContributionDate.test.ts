import { describe, expect, it } from 'vitest';
import {
	formatContributionDate,
	formatContributionTotal,
} from '@/features/hero/utils/formatContributionDate';

describe('formatContributionDate', () => {
	it('formats a UTC day for German and English', () => {
		expect(formatContributionDate('2026-12-20', 'de')).toBe('20. Dezember 2026');
		expect(formatContributionDate('2026-12-20', 'en')).toBe('December 20, 2026');
	});
});

describe('formatContributionTotal', () => {
	it('formats the yearly total with locale separators', () => {
		expect(formatContributionTotal(2672, 'de')).toBe('2.672');
		expect(formatContributionTotal(2672, 'en')).toBe('2,672');
	});
});
