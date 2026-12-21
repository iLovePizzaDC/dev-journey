export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export type ContributionDay = {
	date: string;
	count: number;
	level: ContributionLevel;
};

export type ContributionYear = {
	total: number;
	days: ContributionDay[];
};
