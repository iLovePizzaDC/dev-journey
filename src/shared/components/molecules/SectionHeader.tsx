import type { ReactNode } from 'react';
import { Text } from '@/shared/components/atoms';

interface ISectionHeader {
	eyebrow?: string;
	title: string;
	description?: string;
	action?: ReactNode;
}

export function SectionHeader({ eyebrow, title, description, action }: ISectionHeader) {
	return (
		<header className='mb-8 flex max-w-3xl items-end justify-between gap-6'>
			<div>
				{eyebrow ? (
					<div className='mb-3 flex items-center gap-2'>
						<span className='h-2 w-2 rounded-full bg-mark' aria-hidden='true' />
						<Text as='span' variant='label'>
							{eyebrow}
						</Text>
					</div>
				) : null}

				<Text as='h2' variant='title'>
					{title}
				</Text>

				{description ? (
					<Text variant='body' className='mt-3 max-w-lg'>
						{description}
					</Text>
				) : null}
			</div>

			{action ? <div>{action}</div> : null}
		</header>
	);
}
