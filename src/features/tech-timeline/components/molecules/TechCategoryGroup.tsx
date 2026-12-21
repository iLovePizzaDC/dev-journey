import { CATEGORY_FILTER_ICONS } from '@/features/tech-timeline/constants/categoryIcons';
import { TechItem } from '@/features/tech-timeline/components/molecules/TechItem';
import { Icon, Text } from '@/shared/components/atoms';
import { Reveal } from '@/shared/components/molecules';
import { useLocale } from '@/shared/i18n';
import type { TechCategory, Technology } from '@/shared/types';
import { categoryLabel } from '@/shared/utils/labels';

interface ITechCategoryGroup {
	category: TechCategory;
	techs: Technology[];
	delay?: number;
}

export function TechCategoryGroup({ category, techs, delay = 0 }: ITechCategoryGroup) {
	const { messages } = useLocale();
	const label = categoryLabel(category, messages.categories);

	return (
		<Reveal as='li' delay={delay}>
			<div className='rounded-[1.35rem] border border-line bg-paper-elevated px-4 py-4 shadow-[0_10px_30px_color-mix(in_srgb,var(--ink)_6%,transparent)] md:px-5 dark:shadow-none'>
				<div className='mb-3 flex items-center gap-2'>
					<Icon icon={CATEGORY_FILTER_ICONS[category]} className='h-4 w-4 text-muted' />
					<Text
						as='h3'
						variant='subtitle'
						className='font-display text-[1.15rem] leading-none font-bold tracking-[-0.03em] text-ink'
					>
						{label}
					</Text>
				</div>
				<ul className='flex flex-wrap gap-1.5'>
					{techs.map((tech) => (
						<TechItem key={tech.id} tech={tech} />
					))}
				</ul>
			</div>
		</Reveal>
	);
}
