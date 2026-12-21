import { CONTRIBUTION_LEVELS, WEEKDAY_LABELS } from '@/features/hero/constants/contributions';
import {
	contributionColor,
	monthMarkers,
	placeContributions,
	weekCount,
} from '@/features/hero/utils/contributionLayout';
import { formatContributionDate } from '@/features/hero/utils/formatContributionDate';
import type { ContributionDay } from '@/shared/api/contributions.types';
import { useLocale } from '@/shared/i18n';
import type { CSSProperties } from 'react';

interface IContributionCalendar {
	days: ContributionDay[];
}

export function ContributionCalendar({ days }: IContributionCalendar) {
	const { locale, messages } = useLocale();
	const placed = placeContributions(days);
	const weeks = Math.max(weekCount(placed), 1);
	const months = monthMarkers(placed, locale);
	const weekdayLabels = WEEKDAY_LABELS[locale];

	return (
		<div
			className='contribution-calendar @container overflow-x-auto pb-1'
			style={{ '--weeks': weeks } as CSSProperties}
		>
			<div
				className='grid w-max'
				style={{
					gap: 'var(--gap)',
					gridTemplateColumns: `var(--weekdays) repeat(${weeks}, var(--cell))`,
					gridTemplateRows: `1rem repeat(7, var(--cell))`,
				}}
			>
				{months.map((month) => (
					<span
						key={`${month.week}-${month.label}`}
						className='text-[0.65rem] leading-none whitespace-nowrap text-muted dark:text-on-stage/65'
						style={{ gridColumn: month.week + 2, gridRow: 1 }}
					>
						{month.label}
					</span>
				))}

				{weekdayLabels.map((label, weekday) =>
					label ? (
						<span
							key={label}
							className='hidden self-center text-[0.62rem] leading-none text-muted min-[520px]:block dark:text-on-stage/65'
							style={{ gridColumn: 1, gridRow: weekday + 2 }}
						>
							{label}
						</span>
					) : null,
				)}

				{placed.map((day) => {
					const label = messages.hero.contributionsDay(
						day.count,
						formatContributionDate(day.date, locale),
					);

					return (
						<span
							key={day.date}
							title={label}
							aria-label={label}
							className='rounded-[2px]'
							style={{
								gridColumn: day.week + 2,
								gridRow: day.weekday + 2,
								backgroundColor: contributionColor(day.level),
							}}
						/>
					);
				})}
			</div>

			<div className='mt-3 flex items-center justify-end gap-1.5 text-[0.65rem] text-muted dark:text-on-stage/65'>
				<span>{messages.hero.contributionsLess}</span>
				{CONTRIBUTION_LEVELS.map((level) => (
					<span
						key={level}
						className='rounded-[2px]'
						style={{
							width: 'var(--cell)',
							height: 'var(--cell)',
							backgroundColor: contributionColor(level),
						}}
					/>
				))}
				<span>{messages.hero.contributionsMore}</span>
			</div>
		</div>
	);
}
