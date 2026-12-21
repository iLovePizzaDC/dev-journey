import { useState } from 'react';
import {
	filterTechnologiesByCategory,
	groupTechnologiesByCategory,
} from '@/features/tech-timeline/utils/technologies';
import { technologies } from '@/shared/content';
import { TechCategoryGroup } from '@/features/tech-timeline/components/molecules/TechCategoryGroup';
import { TechCategoryFilter } from '@/features/tech-timeline/components/molecules/TechCategoryFilter';
import type { TechCategoryFilter as TechCategoryFilterValue } from '@/features/tech-timeline/types';
import type { Technology } from '@/shared/types';
import { SECTION_IDS } from '@/shared/constants';
import { useLocale } from '@/shared/i18n';
import { Section } from '@/shared/components/organisms';

interface ITechTimeline {
	items?: Technology[];
}

export function TechTimeline({ items = technologies }: ITechTimeline) {
	const { messages } = useLocale();
	const [selectedCategory, setSelectedCategory] = useState<TechCategoryFilterValue>('all');

	const filteredTechs = filterTechnologiesByCategory(items, selectedCategory);
	const techsByCategory = groupTechnologiesByCategory(filteredTechs);
	const categories = [...techsByCategory.keys()];

	return (
		<Section
			id={SECTION_IDS.journey}
			eyebrow={messages.journey.eyebrow}
			title={messages.journey.title}
			description={messages.journey.description}
		>
			<TechCategoryFilter value={selectedCategory} onChange={setSelectedCategory} />

			<ul className='grid gap-3 md:grid-cols-2'>
				{categories.map((category, index) => (
					<TechCategoryGroup
						key={category}
						category={category}
						techs={techsByCategory.get(category) ?? []}
						delay={index * 50}
					/>
				))}
			</ul>
		</Section>
	);
}
