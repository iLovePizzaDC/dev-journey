import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { TechTimeline } from '@/features/tech-timeline';
import type { Technology } from '@/shared/types';
import { renderWithProviders } from '@/test/render';

const items: Technology[] = [
	{ id: 'react', name: 'React', category: 'frontend' },
	{ id: 'jest', name: 'Jest', category: 'testing' },
	{ id: 'java', name: 'Java', category: 'backend' },
];

describe('TechTimeline', () => {
	it('groups the stack by category and filters without years', async () => {
		const user = userEvent.setup();
		renderWithProviders(<TechTimeline items={items} />);

		expect(screen.getByRole('heading', { name: 'Mein Stack' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Frontend' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Backend' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Testing' })).toBeInTheDocument();
		expect(screen.getByText('React')).toBeInTheDocument();
		expect(screen.queryByRole('heading', { name: '2021' })).not.toBeInTheDocument();
		expect(screen.queryByRole('heading', { name: '2023' })).not.toBeInTheDocument();

		await user.click(screen.getByRole('button', { name: 'Testing' }));

		expect(screen.getByText('Jest')).toBeInTheDocument();
		expect(screen.queryByText('React')).not.toBeInTheDocument();
		expect(screen.queryByRole('heading', { name: 'Frontend' })).not.toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Testing' })).toBeInTheDocument();
	});
});
