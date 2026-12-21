import { describe, expect, it } from 'vitest';
import App from '@/app/App';
import { renderWithProviders } from '@/test/render';

describe('App', () => {
	it('renders the portfolio sections', async () => {
		const { getByRole, findByText } = renderWithProviders(<App />);

		expect(getByRole('heading', { name: 'Nico Betz' })).toBeInTheDocument();
		expect(getByRole('heading', { name: 'Wo ich gearbeitet habe' })).toBeInTheDocument();
		expect(getByRole('heading', { name: 'Eigene Projekte' })).toBeInTheDocument();
		expect(getByRole('heading', { name: 'Mein Stack' })).toBeInTheDocument();
		expect(getByRole('heading', { name: 'Über mich' })).toBeInTheDocument();
		expect(await findByText('Contributions gerade nicht verfügbar')).toBeInTheDocument();
	});
});
