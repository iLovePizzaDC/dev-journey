import type { ProjectsByKind } from '@/features/projects/types';
import type { Project } from '@/shared/types';

export function groupProjectsByKind(projects: Project[]): ProjectsByKind {
	const grouped: ProjectsByKind = {
		app: [],
		side: [],
	};

	for (const project of projects) {
		grouped[project.kind].push(project);
	}

	return grouped;
}
