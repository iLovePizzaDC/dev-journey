import { Text } from '@/shared/components/atoms';

interface IHeroKicker {
	children: string;
}

export function HeroKicker({ children }: IHeroKicker) {
	return (
		<Text
			as='p'
			variant='label'
			className='font-display text-sm font-bold tracking-normal text-accent normal-case dark:text-mark'
		>
			{children}
		</Text>
	);
}
