import type { ReactNode } from 'react';
import { profile } from '@/shared/content';
import { Text } from '@/shared/components/atoms';

interface ISiteFooter {
	children?: ReactNode;
}

export function SiteFooter({ children }: ISiteFooter) {
	const year = new Date().getFullYear();
	return (
		<footer className='mt-16 flex flex-col gap-3 border-t border-line py-8 sm:flex-row sm:items-baseline sm:justify-between'>
			<Text variant='meta'>© {year}</Text>
			<p className='font-display text-lg leading-none font-bold tracking-[-0.04em] text-ink'>
				{profile.name}
			</p>
			<Text variant='meta'>{profile.location}</Text>
			{children}
		</footer>
	);
}
