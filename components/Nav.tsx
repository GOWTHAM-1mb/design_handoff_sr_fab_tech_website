'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { BrandLockup } from './BrandLockup';

const LINKS = [
  { href: '/products', label: 'Products' },
  { href: '/for-brands', label: 'For Brands' },
  { href: '/marketing', label: 'Marketing' },
  { href: '/facility', label: 'Facility' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <header className="nav">
      <div className="nav__inner">
        <BrandLockup variant="nav" />

        <nav className="nav__links" aria-label="Primary">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? 'active' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="nav__cta-wrap">
          <Link className="nav__sign" href="/contact#sign-in">
            Sign in
          </Link>
          <Link className="nav__cta" href="/for-brands#inquire">
            Partner With Us
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M2 6h8M7 3l3 3-3 3" />
            </svg>
          </Link>
        </div>

        <button
          className="nav__hamburger"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav-mobile-panel"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
        </button>
      </div>

      <div id="nav-mobile-panel" className={`nav__mobile${open ? ' is-open' : ''}`}>
        <ul className="nav__mobile-links">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={isActive(l.href) ? 'active' : undefined}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nav__mobile-cta">
          <Link className="nav__sign" href="/contact#sign-in">
            Sign in
          </Link>
          <Link className="nav__cta" href="/for-brands#inquire">
            Partner With Us
            <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M2 6h8M7 3l3 3-3 3" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}
