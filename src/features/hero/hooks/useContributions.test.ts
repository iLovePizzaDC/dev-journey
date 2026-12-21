import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useContributions } from '@/features/hero/hooks/useContributions';
import { fetchContributionYear } from '@/shared/api/contributions';

vi.mock('@/shared/api/contributions', () => ({
	fetchContributionYear: vi.fn(),
}));

const fetchContributionYearMock = vi.mocked(fetchContributionYear);

describe('useContributions', () => {
	beforeEach(() => {
		fetchContributionYearMock.mockReset();
	});

	it('loads the contribution year', async () => {
		fetchContributionYearMock.mockResolvedValue({
			total: 12,
			days: [{ date: '2026-12-21', count: 1, level: 1 }],
		});

		const { result } = renderHook(() => useContributions('iLovePizzaDC'));

		expect(result.current.status).toBe('loading');
		await waitFor(() => expect(result.current.status).toBe('ready'));
		expect(result.current).toMatchObject({
			status: 'ready',
			year: { total: 12 },
		});
	});

	it('exposes an error state when the request fails', async () => {
		fetchContributionYearMock.mockRejectedValue(new Error('unavailable'));

		const { result } = renderHook(() => useContributions('iLovePizzaDC'));

		await waitFor(() => expect(result.current.status).toBe('error'));
	});
});
