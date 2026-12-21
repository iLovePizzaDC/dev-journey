import type { ButtonVariant, TextVariant } from '@/shared/types';

export const TEXT_VARIANT_CLASS: Record<TextVariant, string> = {
	display:
		'font-display text-[clamp(3.4rem,8vw,6.25rem)] font-bold leading-[0.9] tracking-[-0.04em] text-ink',
	title:
		'font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink',
	subtitle: 'font-display text-[1.25rem] font-bold leading-snug tracking-[-0.03em] text-ink',
	body: 'text-[1.02rem] leading-relaxed text-ink-soft',
	meta: 'text-sm leading-relaxed text-muted',
	label: 'text-xs font-semibold tracking-[0.14em] text-muted uppercase',
};

export const BUTTON_VARIANT_CLASS: Record<ButtonVariant, string> = {
	primary: 'border-transparent bg-ink text-paper hover:bg-mark hover:text-stage',
	ghost: 'border-ink bg-transparent text-ink hover:bg-ink hover:text-paper',
	link: 'border-none bg-transparent p-0 font-semibold text-accent-strong underline decoration-1 underline-offset-[0.22em] hover:text-ink',
};
