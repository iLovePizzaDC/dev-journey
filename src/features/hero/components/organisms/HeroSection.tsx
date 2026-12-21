import { profile } from '@/shared/content';
import { HeroKicker } from '@/features/hero/components/atoms/HeroKicker';
import { HeroActions } from '@/features/hero/components/molecules/HeroActions';
import { ContributionGraph } from '@/features/hero/components/organisms/ContributionGraph';
import { Text } from '@/shared/components/atoms';
import { SECTION_IDS } from '@/shared/constants';
import { splitProfileName } from '@/features/hero/utils/splitProfileName';
import { localize, useLocale } from '@/shared/i18n';

export function HeroSection() {
	const { locale, messages } = useLocale();

	const title = localize(locale, profile.title);
	const summary = localize(locale, profile.summary);
	const { givenName, familyName } = splitProfileName(profile.name);

	return (
		<section
			id={SECTION_IDS.top}
			className='relative mt-4 scroll-mt-20 overflow-hidden rounded-[1.75rem] bg-paper-elevated px-6 py-12 text-ink shadow-[0_18px_48px_color-mix(in_srgb,var(--ink)_8%,transparent)] ring-1 ring-line md:px-12 md:py-16 dark:bg-stage dark:text-on-stage dark:shadow-none dark:ring-line'
			aria-labelledby='hero-name'
		>
			<div
				className='pointer-events-none absolute inset-0 opacity-[0.07] dark:opacity-[0.11]'
				style={{
					backgroundImage:
						'linear-gradient(to right, color-mix(in srgb, currentColor 22%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, currentColor 22%, transparent) 1px, transparent 1px)',
					backgroundSize: '2.4rem 2.4rem',
				}}
				aria-hidden='true'
			/>
			<div className='relative z-10'>
				<div className='mb-8 flex items-center gap-3'>
					<HeroKicker>{messages.hero.kicker}</HeroKicker>
					<span className='h-px w-8 bg-mark' aria-hidden='true' />
					<span className='text-xs font-semibold tracking-[0.14em] text-muted uppercase dark:text-on-stage/70'>
						{profile.location}
					</span>
				</div>

				<Text as='h1' variant='display' id='hero-name' className='text-ink dark:text-on-stage'>
					{givenName}
					{familyName ? (
						<>
							{' '}
							<span className='block'>{familyName}</span>
						</>
					) : null}
				</Text>

				<Text
					as='p'
					className='font-display mt-5 text-[clamp(1.2rem,2vw,1.6rem)] leading-tight font-bold tracking-[-0.03em] text-accent dark:text-mark'
				>
					{title}
				</Text>

				<Text variant='body' className='mt-4 max-w-md text-ink-soft dark:text-on-stage/80'>
					{summary}
				</Text>

				<div className='mt-8'>
					<HeroActions />
				</div>

				<ContributionGraph />
			</div>
		</section>
	);
}
