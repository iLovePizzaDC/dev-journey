import type { Localized } from '@/shared/types';

export type Messages = {
	nav: {
		journey: string;
		experience: string;
		projects: string;
		about: string;
		aria: string;
	};
	hero: {
		kicker: string;
		viewProjects: string;
		contact: string;
		contributionsLabel: string;
		contributionsCaption: string;
		contributionsTotal: (count: string) => string;
		contributionsLoading: string;
		contributionsUnavailable: string;
		contributionsDay: (count: number, date: string) => string;
		contributionsLess: string;
		contributionsMore: string;
	};
	journey: {
		eyebrow: string;
		title: string;
		description: string;
		categoriesAria: string;
		all: string;
	};
	experience: {
		eyebrow: string;
		title: string;
		description: string;
		work: string;
		education: string;
		certificates: string;
		present: string;
	};
	projects: {
		eyebrow: string;
		title: string;
		description: string;
		apps: string;
		sideProjects: string;
		openGithub: string;
		openAppStore: string;
		onAppStore: string;
		noRepo: string;
		commitLoading: string;
		commitUnavailable: string;
		lastPush: string;
		stars: string;
	};
	about: {
		eyebrow: string;
		title: string;
		location: string;
		email: string;
		languages: string;
		writeMessage: string;
		githubProfile: string;
	};
	common: {
		stackAria: string;
		today: string;
		yesterday: string;
		daysAgo: (count: number) => string;
		weeksAgo: (count: number) => string;
		monthsAgo: (count: number) => string;
		yearsAgo: (count: number) => string;
		languageSwitch: string;
		themeToLight: string;
		themeToDark: string;
	};
	categories: {
		frontend: string;
		backend: string;
		database: string;
		testing: string;
		devops: string;
		tools: string;
		process: string;
	};
};

export type MessagesByLocale = Localized<Messages>;
