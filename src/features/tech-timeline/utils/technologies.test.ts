import { describe, expect, it } from 'vitest';
import type { Technology } from '@/shared/types';
import {
	filterTechnologiesByCategory,
	groupTechnologiesByCategory,
	sortTechnologiesByName,
} from '@/features/tech-timeline/utils/technologies';

const sample: Technology[] = [
	{ id: 'b', name: 'TypeScript', category: 'frontend' },
	{ id: 'a', name: 'HTML5', category: 'frontend' },
	{ id: 'c', name: 'React', category: 'frontend' },
];

describe('sortTechnologiesByName', () => {
	it('sorts technologies alphabetically', () => {
		const sorted = sortTechnologiesByName(sample);
		expect(sorted.map((tech) => tech.name)).toEqual(['HTML5', 'React', 'TypeScript']);
	});
});

describe('groupTechnologiesByCategory', () => {
	it('groups technologies by category and skips empty groups', () => {
		const mixed: Technology[] = [...sample, { id: 'd', name: 'Jest', category: 'testing' }];
		const groups = groupTechnologiesByCategory(mixed);

		expect([...groups.keys()]).toEqual(['frontend', 'testing']);
		expect(groups.get('frontend')?.map((tech) => tech.name)).toEqual([
			'HTML5',
			'React',
			'TypeScript',
		]);
		expect(groups.get('testing')?.map((tech) => tech.name)).toEqual(['Jest']);
	});
});

describe('filterTechnologiesByCategory', () => {
	it('keeps only matching categories', () => {
		const mixed: Technology[] = [...sample, { id: 'd', name: 'Jest', category: 'testing' }];
		expect(filterTechnologiesByCategory(mixed, 'testing').map((tech) => tech.id)).toEqual(['d']);
	});
});
