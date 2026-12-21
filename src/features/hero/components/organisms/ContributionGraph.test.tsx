import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ContributionGraph } from '@/features/hero/components/organisms/ContributionGraph';
import type { ContributionsState } from '@/features/hero/types';
import { renderWithProviders } from '@/test/render';

const contributionsState = vi.hoisted(() => ({
	current: { status: 'loading' } as ContributionsState,
}));

vi.mock('@/features/hero/hooks/useContributions', () => ({
	useContributions: () => contributionsState.current,
}));

const readyState: ContributionsState = {
	status: 'ready',
	year: {
		total: 2672,
		days: [
			{ date: '2026-12-20', count: 4, level: 1 },
			{ date: '2026-12-21', count: 0, level: 0 },
		],
	},
};

describe('ContributionGraph', () => {
	beforeEach(() => {
		contributionsState.current = readyState;
	});

	it('shows the localized yearly total and day labels', () => {
		const { getByText, getByLabelText } = renderWithProviders(<ContributionGraph />);

		expect(getByText('GitHub Contributions')).toBeInTheDocument();
		expect(getByText('2.672 im letzten Jahr')).toBeInTheDocument();
		expect(getByLabelText('4 Beiträge am 20. Dezember 2026')).toBeInTheDocument();
	});

	it('shows the English yearly total', () => {
		const { getByText } = renderWithProviders(<ContributionGraph />, { locale: 'en' });

		expect(getByText('2,672 in the last year')).toBeInTheDocument();
	});

	it('shows a loading state', () => {
		contributionsState.current = { status: 'loading' };
		const { getByText } = renderWithProviders(<ContributionGraph />);

		expect(getByText('Contributions werden geladen…')).toBeInTheDocument();
	});

	it('shows an unavailable state', () => {
		contributionsState.current = { status: 'error' };
		const { getByText } = renderWithProviders(<ContributionGraph />);

		expect(getByText('Contributions gerade nicht verfügbar')).toBeInTheDocument();
	});
});
