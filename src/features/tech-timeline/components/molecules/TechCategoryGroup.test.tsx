import { describe, expect, it } from 'vitest';
import { TechCategoryGroup } from '@/features/tech-timeline/components/molecules/TechCategoryGroup';
import type { Technology } from '@/shared/types';
import { renderWithProviders } from '@/test/render';

const techs: Technology[] = [
	{ id: 'react', name: 'React', category: 'frontend' },
	{ id: 'typescript', name: 'TypeScript', category: 'frontend' },
];

describe('TechCategoryGroup', () => {
	it('renders the category heading and tech names', () => {
		const { getByRole, getByText } = renderWithProviders(
			<ul>
				<TechCategoryGroup category='frontend' techs={techs} />
			</ul>,
		);

		expect(getByRole('heading', { name: 'Frontend' })).toBeInTheDocument();
		expect(getByText('React')).toBeInTheDocument();
		expect(getByText('TypeScript')).toBeInTheDocument();
	});
});
