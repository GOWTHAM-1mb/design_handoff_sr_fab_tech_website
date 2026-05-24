import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = { title: 'Contact' };

const CONTACTS = [
  {
    href: 'mailto:partners@srfabtech.co',
    label: '— Email',
    value: <>partners@<em>srfabtech.co</em></>,
    icon: (
      <svg viewBox="0 0 18 18">
        <rect x="2" y="4" width="14" height="10" />
        <path d="M2 5 L9 10 L16 5" />
      </svg>
    ),
  },
  {
    href: 'tel:+914455550142',
    label: '— Telephone',
    value: <>+91 44 5555 <em>0142</em></>,
    icon: (
      <svg viewBox="0 0 18 18">
        <path d="M4 3 L7 3 L8.5 6.5 L7 8 C 8 10, 10 12, 12 13 L 13.5 11.5 L 15.5 14 L 15.5 16 C 11 16, 4 12, 2 5.5 L 4 3 Z" />
      </svg>
    ),
  },
  {
    href: 'https://linkedin.com/company/srfabtech',
    label: '— LinkedIn',
    value: <>linkedin.com/company/<em>srfabtech</em></>,
    icon: (
      <svg viewBox="0 0 18 18">
        <rect x="2" y="2" width="14" height="14" />
        <line x1="5" y1="7" x2="5" y2="13" />
        <circle cx="5" cy="5" r="0.6" fill="currentColor" stroke="none" />
        <path d="M8 13 L8 7 M8 9 C 9 7, 13 7, 13 10 L 13 13" />
      </svg>
    ),
  },
  {
    href: '#visit',
    label: '— Workshop',
    value: <>Workshop 4, Thirumudivakkam, <em>Chennai</em></>,
    icon: (
      <svg viewBox="0 0 18 18">
        <path d="M9 2 C 5 2, 3 5, 3 8 C 3 12, 9 16, 9 16 C 9 16, 15 12, 15 8 C 15 5, 13 2, 9 2 Z" />
        <circle cx="9" cy="8" r="2.2" />
      </svg>
    ),
  },
];

const FAQS = [
  {
    n: '— 01',
    q: <>What is the <em>minimum order quantity?</em></>,
    body: (
      <>
        <p>
          MOQ varies by program. Our smallest run is <strong>60 units</strong> on the Heritage
          allocation (Cholan / Tanjore lacquer); the most common starting point is{' '}
          <strong>240 units</strong> on the Classic 3-Compartment.
        </p>
        <p>
          Volume programs scale up to 240,000 units per month across our four finishing lines.{' '}
          <em>Below 60 units</em> we ask partners to consider our sample kit instead — same quality,
          no production tooling.
        </p>
      </>
    ),
    aside: (
      <>
        <strong>From 60</strong>
        <em>Heritage</em> · 240 Classic · 480 Stackable
      </>
    ),
    open: true,
  },
  {
    n: '— 02',
    q: <>Do you ship <em>internationally?</em></>,
    body: (
      <>
        <p>
          Yes. We ship to{' '}
          <strong>partners in Asia, Europe, the Middle East, and North America</strong> — currently
          18 countries. Lead time is the same fourteen-day cycle; transit adds three to seven days
          by air or twenty-five by sea.
        </p>
        <p>
          We handle customs documentation, food-contact certifications (FDA / EU 10/2011), and{' '}
          <em>insurance to the point of arrival</em> as a standard part of every partnership.
        </p>
      </>
    ),
    aside: (
      <>
        <strong>18 countries</strong>
        <em>Air</em> 3–7 days · <em>Sea</em> ~25 days
      </>
    ),
  },
  {
    n: '— 03',
    q: <>How long does the <em>custom branding process take?</em></>,
    body: (
      <>
        <p>
          <strong>Fourteen weeks from signed brief to first shipment.</strong> Weeks one and two are
          discovery and quote; three through ten are tooling, sampling, and approvals; eleven onward
          is production and packaging.
        </p>
        <p>
          For partners returning with a repeat program, lead time drops to <em>eight weeks</em> —
          tooling and color formulas are kept on file and re-mixed against your standing brand
          reference.
        </p>
      </>
    ),
    aside: (
      <>
        <strong>14 weeks</strong>
        first program · <em>8 weeks</em> repeat
      </>
    ),
  },
];

export default function ContactPage() {
  return (
    <div className="page">
      <div className="page__crumb">
        <div>
          No. 06 &nbsp;·&nbsp; <strong>Contact &amp; collab</strong> &nbsp;·&nbsp; Partnerships desk · Chennai
        </div>
        <span className="now">Replies within 2 business days</span>
      </div>

      <section className="split" id="form">
        <div className="lhs">
          <div className="lhs__eyebrow">Begin the conversation</div>
          <h1 className="lhs__title">
            Let&apos;s Build
            <br />
            Something <em>Together</em>
            <span className="stop">.</span>
          </h1>

          <div className="lhs__body">
            <p>
              We work with <strong>brands of all sizes</strong> — from a hundred boxes for a hotel
              opening to a hundred thousand units for an airline relaunch. The same workshop floor.
              The same partnerships desk.
            </p>
            <p>
              Tell us what you&apos;re building. <em>If a partnership is the right fit,</em> our team
              in Thirumudivakkam replies with a sample kit, a quote, and a calendar invitation — usually
              within two business days.
            </p>
          </div>

          <div className="contact-card" id="sample">
            <div className="contact-card__head">
              <span>— Direct lines</span>
              <strong>Partnerships desk</strong>
            </div>
            <ul className="contact-card__list">
              {CONTACTS.map((c) => (
                <li key={c.label}>
                  <a href={c.href} aria-label={`${c.label.replace('— ', '')}: visit`}>
                    {c.label}
                  </a>
                  <div className="contact-card__icon" aria-hidden="true">{c.icon}</div>
                  <div className="contact-card__main">
                    <span className="contact-card__label">{c.label}</span>
                    <span className="contact-card__value">{c.value}</span>
                  </div>
                  <span className="contact-card__arrow" aria-hidden="true">→</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lhs__hours" id="visit">
            <div id="tour">
              <span>— Studio hours</span>
              <strong>Mon – Fri · 09:30 – 18:30 IST</strong>
              <small>Tours by appointment Tue / Thu / Fri.</small>
            </div>
            <div>
              <span>— Press inquiries</span>
              <strong>press@srfabtech.co</strong>
              <small>For features, interviews, sample loans.</small>
            </div>
          </div>
        </div>

        <ContactForm formNumber="06827" />
      </section>

      <div className="press-strip">
        <span>— Press</span>
        <strong>press@srfabtech.co</strong>
        <a href="mailto:press@srfabtech.co">Open press kit →</a>
      </div>

      <section className="faq" id="faq">
        <div className="faq__head">
          <div>
            <div className="faq__eyebrow">No. 02 — Before you write</div>
            <h2 className="faq__title">
              Three things,
              <br />
              <em>most often asked.</em>
            </h2>
          </div>
          <p className="faq__lede">
            The fastest path to a sample. If your question isn&apos;t here, send it through the form —
            we treat unusual asks as interesting ones.
          </p>
        </div>

        <div className="faq__list">
          {FAQS.map((f, i) => (
            <details className="faq__item" key={i} {...(f.open ? { open: true } : {})}>
              <summary>
                <span className="faq__num">{f.n}</span>
                <span className="faq__q">{f.q}</span>
                <span className="faq__toggle" aria-hidden="true" />
              </summary>
              <div className="faq__a">
                <div>{f.body}</div>
                <aside className="faq__a-aside">{f.aside}</aside>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
