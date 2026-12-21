import { describe, expect, it } from 'vitest';
import { AppShell } from '@/app/AppShell';
import { renderWithProviders } from '@/test/render';

describe('AppShell', () => {
	it('renders children inside the page shell', () => {
		const { getByText } = renderWithProviders(
			<AppShell>
				<p>Inhalt</p>
			</AppShell>,
		);

		expect(getByText('Inhalt')).toBeInTheDocument();
	});
});
