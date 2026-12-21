import { describe, expect, it } from 'vitest';
import { ExperienceSection } from '@/features/experience';
import { renderWithProviders } from '@/test/render';

describe('ExperienceSection', () => {
	it('renders work, education and certificates', () => {
		const { getByRole, getByText } = renderWithProviders(<ExperienceSection />);

		expect(getByRole('heading', { name: 'Wo ich gearbeitet habe' })).toBeInTheDocument();
		expect(getByRole('heading', { name: 'Berufliche Stationen' })).toBeInTheDocument();
		expect(getByText('EckStack')).toBeInTheDocument();
		expect(getByText(/Waiblingen/)).toBeInTheDocument();
		expect(getByRole('heading', { name: 'Ausbildung & Schule' })).toBeInTheDocument();
		expect(getByRole('heading', { name: 'Zertifikate' })).toBeInTheDocument();
	});
});
