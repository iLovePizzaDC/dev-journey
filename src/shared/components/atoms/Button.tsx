import { BUTTON_VARIANT_CLASS } from '@/shared/constants';
import type { ButtonVariant } from '@/shared/types';
import { cn } from '@/shared/utils/cn';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

interface IButtonCommon {
	children: ReactNode;
	variant?: ButtonVariant;
	className?: string;
}

interface IButtonAsButton
	extends IButtonCommon, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
	href?: undefined;
}

interface IButtonAsLink
	extends IButtonCommon, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> {
	href: string;
}

type IButton = IButtonAsButton | IButtonAsLink;

export function Button(props: IButton) {
	const { children, variant = 'primary', className, ...rest } = props;

	const classes = cn(
		'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border px-[1.15rem] py-[0.7rem] font-body text-[0.95rem] font-semibold no-underline transition duration-200',
		BUTTON_VARIANT_CLASS[variant],
		className,
	);

	const isLink = 'href' in props && Boolean(props.href);

	if (isLink) {
		const { href, ...linkRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;

		return (
			<a className={classes} href={href} {...linkRest}>
				{children}
			</a>
		);
	}

	return (
		<button
			type='button'
			className={classes}
			{...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
		>
			{children}
		</button>
	);
}
