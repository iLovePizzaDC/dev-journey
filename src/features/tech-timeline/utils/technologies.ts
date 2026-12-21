import { TECH_CATEGORIES } from '@/shared/constants';
import type { TechCategoryFilter } from '@/features/tech-timeline/types';
import type { TechCategory, Technology } from '@/shared/types';

export function sortTechnologiesByName(items: Technology[]): Technology[] {
	return [...items].sort((left, right) => left.name.localeCompare(right.name));
}

export function groupTechnologiesByCategory(items: Technology[]): Map<TechCategory, Technology[]> {
	const techsByCategory = new Map<TechCategory, Technology[]>();

	for (const category of TECH_CATEGORIES) {
		const techsInCategory = sortTechnologiesByName(
			items.filter((tech) => tech.category === category),
		);

		if (techsInCategory.length > 0) {
			techsByCategory.set(category, techsInCategory);
		}
	}

	return techsByCategory;
}

export function filterTechnologiesByCategory(
	items: Technology[],
	category: TechCategoryFilter,
): Technology[] {
	if (category === 'all') return items;

	return items.filter((tech) => tech.category === category);
}
