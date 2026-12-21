import type { GitHubRepoInfo, Project, ProjectKind } from '@/shared/types';

export type GitHubRepoStatusMap = Map<string, GitHubRepoInfo | null>;

export type ProjectsByKind = Record<ProjectKind, Project[]>;

export type UseGitHubReposResult = {
	repos: GitHubRepoStatusMap;
	loading: boolean;
};
