import Link from 'next/link';

type Props = {
  variant?: 'nav' | 'footer';
  href?: string;
};

export function BrandLockup({ variant = 'nav', href = '/' }: Props) {
  if (variant === 'footer') {
    return (
      <Link href={href} className="footer__brand-lockup">
        <div className="footer__brand-glyph" aria-hidden="true" />
        <div className="footer__brand-word">
          SR <em>Fab Tech</em>
        </div>
      </Link>
    );
  }
  return (
    <Link href={href} className="nav__brand" aria-label="SR Fab Tech home">
      <div className="nav__glyph" aria-hidden="true" />
      <div className="nav__word">
        SR <em>Fab Tech</em>
      </div>
    </Link>
  );
}
