import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'gold-submit';

type CommonProps = {
  variant?: Variant;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

type ButtonOnlyProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
  href?: undefined;
};
type LinkOnlyProps = CommonProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps | 'href'> & {
  href: string;
};

export type ButtonProps = ButtonOnlyProps | LinkOnlyProps;

const cls = (variant: Variant) =>
  variant === 'gold-submit' ? 'btn--gold-submit' : `btn btn--${variant}`;

const Arrow = () => (
  <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M2 7h10M8 3l4 4-4 4" />
  </svg>
);

export function Button(props: ButtonProps) {
  const { variant = 'primary', arrow = false, className = '', children } = props;
  const c = `${cls(variant)}${className ? ` ${className}` : ''}`;

  if (typeof props.href === 'string') {
    const { variant: _v, arrow: _a, className: _c, children: _ch, href, ...rest } = props;
    return (
      <Link href={href} className={c} {...rest}>
        {children}
        {arrow && <Arrow />}
      </Link>
    );
  }

  const { variant: _v, arrow: _a, className: _c, children: _ch, href: _h, ...rest } = props;
  return (
    <button className={c} {...rest}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
