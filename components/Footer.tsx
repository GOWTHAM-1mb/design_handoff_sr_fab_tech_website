import Link from 'next/link';
import { BrandLockup } from './BrandLockup';
import { NewsletterForm } from './NewsletterForm';

const productLinks = [
  { href: '/products', label: 'Catalog' },
  { href: '/products#classic', label: 'Classic 3-Comp' },
  { href: '/products#stackable', label: 'Stackable Duo' },
  { href: '/products#executive', label: 'Executive Single' },
  { href: '/products#heritage', label: 'Heritage program' },
];

const partnershipLinks = [
  { href: '/for-brands', label: 'For brands' },
  { href: '/marketing', label: 'Marketing studio' },
  { href: '/contact#sample', label: 'Sample kit' },
  { href: '/marketing#case-studies', label: 'Case studies' },
  { href: '/contact#sign-in', label: 'Partner portal' },
];

const workshopLinks = [
  { href: '/about', label: 'About' },
  { href: '/facility', label: 'The facility' },
  { href: '/contact#tour', label: 'Factory tours' },
  { href: '/about#provenance', label: 'Provenance' },
  { href: '/about#careers', label: 'Careers' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <BrandLockup variant="footer" />
          <p className="footer__tagline">&ldquo;We make the box, not the marketing.&rdquo;</p>
          <p className="footer__address">
            <strong>Workshop 4, Thirumudivakkam</strong>
            <br />
            Chennai 600 044
            <br />
            Tamil Nadu, India
          </p>
          <div className="footer__social" aria-label="Social">
            <a href="https://instagram.com/srfabtech" aria-label="Instagram" className="fill-glyph" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="2" y="2" width="12" height="12" rx="3" fill="none" stroke="currentColor" />
                <circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" />
                <circle cx="11.5" cy="4.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://linkedin.com/company/srfabtech" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 16 16">
                <rect x="2" y="2" width="12" height="12" />
                <line x1="5" y1="6.5" x2="5" y2="12" strokeWidth="1.6" />
                <circle cx="5" cy="4.6" r="0.8" fill="currentColor" stroke="none" />
                <path d="M7.5 12 L7.5 6.5 M7.5 8.5 C 9 6.5, 12 6.8, 12 9.5 L 12 12" strokeWidth="1.6" />
              </svg>
            </a>
            <a href="https://x.com/srfabtech" aria-label="X / Twitter" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 16 16">
                <path d="M3 3 L13 13 M13 3 L3 13" strokeWidth="1.4" />
              </svg>
            </a>
            <a href="https://pinterest.com/srfabtech" aria-label="Pinterest" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 16 16">
                <circle cx="8" cy="8" r="6" />
                <path d="M8.5 4 C 11 4, 12 6, 11 8 C 10 10, 8 10, 7.5 8.5" />
                <path d="M7.5 8.5 L 6.5 13" />
              </svg>
            </a>
            <a href="https://youtube.com/@srfabtech" aria-label="YouTube" className="fill-glyph" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 16 16">
                <rect x="2" y="4" width="12" height="8" rx="1.5" fill="none" stroke="currentColor" />
                <path d="M7 6.5 L10 8 L7 9.5 Z" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer__col">
          <h4>— Products</h4>
          <ul>
            {productLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  {l.label} <span className="arr">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>— Partnership</h4>
          <ul>
            {partnershipLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  {l.label} <span className="arr">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>— Workshop</h4>
          <ul>
            {workshopLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  {l.label} <span className="arr">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col footer__news">
          <h4>— The Quarterly</h4>
          <p>One letter every three months. Workshop notes, new releases, the occasional recipe.</p>
          <NewsletterForm />
        </div>
      </div>

      <div className="footer__bottom">
        <div className="left">
          © 2026 SR Fab Tech Manufacturing K.K. &nbsp;·&nbsp;{' '}
          <em>Made to order from Thirumudivakkam, Chennai.</em>
        </div>
        <div className="right">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/imprint">Imprint</Link>
          <Link href="/press">Press kit</Link>
        </div>
      </div>
    </footer>
  );
}
