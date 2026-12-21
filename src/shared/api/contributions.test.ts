import { describe, expect, it, vi } from 'vitest';
import {
	contributionsUrl,
	fetchContributionYear,
	parseContributionYear,
} from '@/shared/api/contributions';

const samplePayload = {
	total: { lastYear: 12 },
	contributions: [
		{ date: '2026-12-20', count: 4, level: 1 },
		{ date: '2026-12-21', count: 0, level: 0 },
	],
};

describe('contributionsUrl', () => {
	it('asks for the last year of a github user', () => {
		expect(contributionsUrl('iLovePizzaDC')).toBe(
			'https://github-contributions-api.jogruber.de/v4/iLovePizzaDC?y=last',
		);
	});
});

describe('parseContributionYear', () => {
	it('reads total and days from the API payload', () => {
		expect(parseContributionYear(samplePayload)).toEqual({
			total: 12,
			days: samplePayload.contributions,
		});
	});

	it('rejects a payload without days', () => {
		expect(() => parseContributionYear({ total: { lastYear: 3 }, contributions: [] })).toThrow(
			/days are missing/,
		);
	});
});

describe('fetchContributionYear', () => {
	it('returns parsed contributions', async () => {
		const fetchFn = vi.fn().mockResolvedValue({
			ok: true,
			status: 200,
			json: async () => samplePayload,
		});

		await expect(fetchContributionYear('iLovePizzaDC', fetchFn)).resolves.toEqual({
			total: 12,
			days: samplePayload.contributions,
		});
		expect(fetchFn).toHaveBeenCalledWith(contributionsUrl('iLovePizzaDC'));
	});

	it('throws when the API responds with an error', async () => {
		const fetchFn = vi.fn().mockResolvedValue({
			ok: false,
			status: 503,
			json: async () => ({}),
		});

		await expect(fetchContributionYear('iLovePizzaDC', fetchFn)).rejects.toThrow(/503/);
	});
});
