import { ContributionCalendar } from '@/features/hero/components/molecules/ContributionCalendar';
import { useContributions } from '@/features/hero/hooks/useContributions';
import { formatContributionTotal } from '@/features/hero/utils/formatContributionDate';
import { Text } from '@/shared/components/atoms';
import { profile } from '@/shared/content';
import { useLocale } from '@/shared/i18n';

export function ContributionGraph() {
	const { locale, messages } = useLocale();
	const contributions = useContributions(profile.githubUsername);
	const formattedTotal =
		contributions.status === 'ready'
			? formatContributionTotal(contributions.year.total, locale)
			: null;

	return (
		<figure
			data-testid='contribution-graph'
			className='m-0 mt-10 rounded-[1.35rem] border border-line bg-paper p-4 dark:border-line dark:bg-paper/35'
		>
			<figcaption className='mb-3'>
				<Text
					as='p'
					variant='label'
					className='font-display text-[0.7rem] font-bold tracking-[0.14em] text-accent uppercase dark:text-mark'
				>
					{messages.hero.contributionsLabel}
				</Text>
				<Text variant='meta' className='mt-1 text-muted dark:text-on-stage/75'>
					{formattedTotal
						? messages.hero.contributionsTotal(formattedTotal)
						: messages.hero.contributionsCaption}
				</Text>
			</figcaption>

			{contributions.status === 'ready' ? (
				<ContributionCalendar days={contributions.year.days} />
			) : (
				<div className='flex min-h-[7.5rem] items-center'>
					<Text variant='meta' className='text-muted dark:text-on-stage/70'>
						{contributions.status === 'loading'
							? messages.hero.contributionsLoading
							: messages.hero.contributionsUnavailable}
					</Text>
				</div>
			)}
		</figure>
	);
}
