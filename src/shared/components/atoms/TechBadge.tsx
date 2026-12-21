import type { TechCategory } from '@/shared/types';
import { cn } from '@/shared/utils/cn';
import type { HTMLAttributes } from 'react';

interface ITechBadge extends HTMLAttributes<HTMLSpanElement> {
	name: string;
	category?: TechCategory;
	className?: string;
}

export function TechBadge({ name, category, className, ...rest }: ITechBadge) {
	return (
		<span
			className={cn(
				'inline-flex items-center rounded-full border border-line bg-paper px-2 py-0.5 text-[0.78rem] font-medium tracking-normal text-ink normal-case',
				className,
			)}
			data-testid='tech-badge'
			data-category={category}
			{...rest}
		>
			{name}
		</span>
	);
}
