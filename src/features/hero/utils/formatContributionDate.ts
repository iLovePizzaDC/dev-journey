import { localeTag } from '@/shared/i18n/locale';
import type { Locale } from '@/shared/types';

export function formatContributionDate(date: string, locale: Locale): string {
	return new Date(`${date}T00:00:00Z`).toLocaleDateString(localeTag(locale), {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	});
}

export function formatContributionTotal(total: number, locale: Locale): string {
	return total.toLocaleString(localeTag(locale));
}
