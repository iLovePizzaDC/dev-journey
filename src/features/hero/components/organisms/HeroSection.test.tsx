import { describe, expect, it } from 'vitest';
import { HeroSection } from '@/features/hero';
import { renderWithProviders } from '@/test/render';

describe('HeroSection', () => {
	it('renders the name, title and contribution graph', async () => {
		const { getByRole, getByText, findByText } = renderWithProviders(<HeroSection />);

		expect(getByRole('heading', { name: 'Nico Betz' })).toBeInTheDocument();
		expect(getByText('Frontend Developer')).toBeInTheDocument();
		expect(getByRole('button', { name: /Projekte ansehen/ })).toBeInTheDocument();
		expect(getByText('GitHub Contributions')).toBeInTheDocument();
		expect(await findByText('Contributions gerade nicht verfügbar')).toBeInTheDocument();
	});
});
