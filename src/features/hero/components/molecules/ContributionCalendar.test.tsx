import { describe, expect, it } from 'vitest';
import { ContributionCalendar } from '@/features/hero/components/molecules/ContributionCalendar';
import { renderWithProviders } from '@/test/render';

const days = [
	{ date: '2025-12-21', count: 0, level: 0 as const },
	{ date: '2025-12-22', count: 4, level: 1 as const },
	{ date: '2026-01-04', count: 2, level: 1 as const },
];

describe('ContributionCalendar', () => {
	it('renders month labels, weekdays, day names and the legend', () => {
		const { getByText, getByLabelText } = renderWithProviders(<ContributionCalendar days={days} />);

		expect(getByText('Dez')).toBeInTheDocument();
		expect(getByText('Jan')).toBeInTheDocument();
		expect(getByText('Mo')).toBeInTheDocument();
		expect(getByText('Mi')).toBeInTheDocument();
		expect(getByText('Fr')).toBeInTheDocument();
		expect(getByLabelText('4 Beiträge am 22. Dezember 2025')).toBeInTheDocument();
		expect(getByText('Weniger')).toBeInTheDocument();
		expect(getByText('Mehr')).toBeInTheDocument();
	});

	it('renders English labels', () => {
		const { getByText, getByLabelText } = renderWithProviders(
			<ContributionCalendar days={days} />,
			{
				locale: 'en',
			},
		);

		expect(getByText('Dec')).toBeInTheDocument();
		expect(getByText('Mon')).toBeInTheDocument();
		expect(getByLabelText('4 contributions on December 22, 2025')).toBeInTheDocument();
		expect(getByText('Less')).toBeInTheDocument();
		expect(getByText('More')).toBeInTheDocument();
	});
});
