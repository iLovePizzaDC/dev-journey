import { describe, expect, it } from 'vitest';
import { AboutSection } from '@/features/about';
import { ExperienceSection } from '@/features/experience';
import { HeroSection } from '@/features/hero';
import { TechTimeline } from '@/features/tech-timeline';
import { renderWithProviders } from '@/test/render';

describe('HeroSection', () => {
	it('renders the brand name', async () => {
		const { getByRole, findByText } = renderWithProviders(<HeroSection />);
		expect(getByRole('heading', { name: 'Nico Betz' })).toBeInTheDocument();
		expect(await findByText('Contributions gerade nicht verfügbar')).toBeInTheDocument();
	});
});

describe('ExperienceSection', () => {
	it('renders the career section heading', () => {
		const { getByRole } = renderWithProviders(<ExperienceSection />);
		expect(getByRole('heading', { name: 'Wo ich gearbeitet habe' })).toBeInTheDocument();
	});
});

describe('TechTimeline', () => {
	it('renders the skills section heading', () => {
		const { getByRole } = renderWithProviders(<TechTimeline />);
		expect(getByRole('heading', { name: 'Mein Stack' })).toBeInTheDocument();
	});
});

describe('AboutSection', () => {
	it('renders about heading', () => {
		const { getByRole } = renderWithProviders(<AboutSection />);
		expect(getByRole('heading', { name: 'Über mich' })).toBeInTheDocument();
	});
});
