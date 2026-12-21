import { describe, expect, it } from 'vitest';
import { AboutSection } from '@/features/about';
import { profile } from '@/shared/content';
import { renderWithProviders } from '@/test/render';

describe('AboutSection', () => {
	it('renders contact facts and actions', () => {
		const { getByRole, getByText } = renderWithProviders(<AboutSection />);

		expect(getByRole('heading', { name: 'Über mich' })).toBeInTheDocument();
		expect(getByText(profile.location)).toBeInTheDocument();
		expect(getByRole('link', { name: profile.email })).toBeInTheDocument();
		expect(getByRole('link', { name: 'Nachricht schreiben' })).toBeInTheDocument();
	});
});
