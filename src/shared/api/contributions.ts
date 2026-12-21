import { CONTRIBUTIONS_API } from '@/shared/constants';
import type {
	ContributionDay,
	ContributionLevel,
	ContributionYear,
} from '@/shared/api/contributions.types';

export class ContributionsApiError extends Error {
	readonly status?: number;

	constructor(message: string, status?: number) {
		super(message);
		this.name = 'ContributionsApiError';
		this.status = status;
	}
}

function isContributionLevel(value: unknown): value is ContributionLevel {
	return value === 0 || value === 1 || value === 2 || value === 3 || value === 4;
}

function parseDay(value: unknown): ContributionDay | null {
	if (!value || typeof value !== 'object') return null;

	const day = value as { date?: unknown; count?: unknown; level?: unknown };
	if (typeof day.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day.date)) return null;
	if (typeof day.count !== 'number' || !Number.isFinite(day.count) || day.count < 0) return null;
	if (!isContributionLevel(day.level)) return null;

	return {
		date: day.date,
		count: day.count,
		level: day.level,
	};
}

export function parseContributionYear(payload: unknown): ContributionYear {
	if (!payload || typeof payload !== 'object') {
		throw new ContributionsApiError('Contribution payload is not an object');
	}

	const body = payload as { total?: unknown; contributions?: unknown };
	const totalValue =
		body.total && typeof body.total === 'object'
			? (body.total as { lastYear?: unknown }).lastYear
			: undefined;

	if (typeof totalValue !== 'number' || !Number.isFinite(totalValue) || totalValue < 0) {
		throw new ContributionsApiError('Contribution total is missing');
	}

	if (!Array.isArray(body.contributions) || body.contributions.length === 0) {
		throw new ContributionsApiError('Contribution days are missing');
	}

	const days = body.contributions.map(parseDay);
	if (days.some((day) => day === null)) {
		throw new ContributionsApiError('Contribution day is invalid');
	}

	return {
		total: totalValue,
		days: days as ContributionDay[],
	};
}

export function contributionsUrl(username: string): string {
	return `${CONTRIBUTIONS_API.baseUrl}/${encodeURIComponent(username)}?y=last`;
}

export async function fetchContributionYear(
	username: string,
	fetchFn: typeof fetch = fetch,
): Promise<ContributionYear> {
	const response = await fetchFn(contributionsUrl(username));

	if (!response.ok) {
		throw new ContributionsApiError(
			`Contribution API error for ${username}: ${response.status}`,
			response.status,
		);
	}

	return parseContributionYear(await response.json());
}
