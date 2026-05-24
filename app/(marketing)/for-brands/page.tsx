import type { Metadata } from 'next';
import Image from 'next/image';
import { InquiryForm } from '@/components/InquiryForm';

export const metadata: Metadata = { title: 'For Brands' };

const STEPS = [
  {
    num: '01',
    tag: '— Week 01 / 02',
    title: <>Tell Us <em>Your Vision.</em></>,
    desc: 'A two-hour discovery call. Industry, audience, distribution, brand guidelines. We listen, write a brief, and quote back within a week.',
    delivers: 'Brief & quote',
    icon: (
      <svg viewBox="0 0 44 44">
        <rect x="9" y="6" width="22" height="28" />
        <line x1="13" y1="12" x2="27" y2="12" />
        <line x1="13" y1="17" x2="27" y2="17" />
        <line x1="13" y1="22" x2="22" y2="22" />
        <path d="M28 30 L34 36 L32 38 L26 32 Z" />
        <line x1="26" y1="32" x2="22" y2="36" strokeDasharray="1.5 2" />
      </svg>
    ),
  },
  {
    num: '02',
    tag: '— Week 03 / 10',
    title: <>We Craft Your <em>Custom Bento.</em></>,
    desc: 'Tooling, lacquer mixing, hand-finishing, packaging design, and photography. You receive samples at weeks four and eight for approval.',
    delivers: 'Approved sample',
    icon: (
      <svg viewBox="0 0 44 44">
        <rect x="6" y="10" width="32" height="22" />
        <line x1="6" y1="20" x2="38" y2="20" />
        <line x1="22" y1="20" x2="22" y2="32" />
        <circle cx="34" cy="14" r="2" fill="currentColor" stroke="none" />
        <path d="M9 6 L14 6 L14 10" />
        <path d="M30 6 L35 6 L35 10" />
      </svg>
    ),
  },
  {
    num: '03',
    tag: '— Week 11 / 14+',
    title: <>We Launch &amp; <em>Market It Together.</em></>,
    desc: 'Photography, copy, retail-ready packaging, and a co-funded campaign across your channels and ours. Quarterly review of performance.',
    delivers: 'Launch + report',
    icon: (
      <svg viewBox="0 0 44 44">
        <path d="M6 36 C 14 30, 20 22, 38 8" />
        <circle cx="6" cy="36" r="2" fill="currentColor" stroke="none" />
        <circle cx="18" cy="26" r="2" fill="currentColor" stroke="none" />
        <circle cx="30" cy="16" r="2" fill="currentColor" stroke="none" />
        <path d="M34 6 L40 6 L40 12" />
        <path d="M34 12 L40 6" />
      </svg>
    ),
  },
];

const PARTNERS = [
  {
    num: '01',
    photo: '/images/for-brands/gifting.jpg' as string | undefined,
    media: 'Gifting · 3:2',
    title: <>Corporate <em>Gifting.</em></>,
    desc: 'Holiday programs, client retention, milestone boxes. Co-branded packaging, hand-tied bands, direct-to-recipient fulfilment.',
    tags: ['Tier 1 banks', 'Law firms', 'Hotels'],
    from: '120 units / order',
    svg: (
      <svg viewBox="0 0 200 130">
        <rect x="30" y="40" width="140" height="60" />
        <line x1="30" y1="60" x2="170" y2="60" />
        <path d="M100 40 L100 100" />
        <path d="M90 25 Q100 15, 110 25 L100 40 Z" />
        <path d="M100 25 L100 40" />
      </svg>
    ),
  },
  {
    num: '02',
    photo: '/images/for-brands/meal-prep.jpg' as string | undefined,
    media: 'Meal prep · 3:2',
    title: <>Meal Prep <em>Brands.</em></>,
    desc: 'Weekly subscriptions, dietary programs, athletic prep. Dishwasher-safe boxes, calibrated compartment volumes, returnable shipping.',
    tags: ['D2C subscription', 'Athlete', 'Office'],
    from: '800 units / week',
    svg: (
      <svg viewBox="0 0 200 130">
        <rect x="20" y="30" width="50" height="70" />
        <rect x="75" y="30" width="50" height="70" />
        <rect x="130" y="30" width="50" height="70" />
        <line x1="20" y1="65" x2="180" y2="65" />
        <circle cx="45" cy="48" r="6" />
        <circle cx="100" cy="48" r="6" />
        <circle cx="155" cy="48" r="6" />
      </svg>
    ),
  },
  {
    num: '03',
    photo: '/images/for-brands/restaurant.jpg' as string | undefined,
    media: 'Restaurant · 3:2',
    title: <>Restaurant <em>Chains.</em></>,
    desc: 'Multi-location service. Replacement programs, consistent dimensions across kitchens, embossed logo on the lid or band.',
    tags: ['3+ locations', 'Quick service', 'Fine dining'],
    from: '2,400 units / month',
    svg: (
      <svg viewBox="0 0 200 130">
        <path d="M30 100 L30 30 L170 30 L170 100" />
        <line x1="20" y1="100" x2="180" y2="100" />
        <line x1="30" y1="55" x2="170" y2="55" />
        <line x1="80" y1="30" x2="80" y2="100" />
        <line x1="120" y1="30" x2="120" y2="100" />
        <circle cx="100" cy="75" r="3" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    num: '04',
    photo: '/images/for-brands/lifestyle.jpg' as string | undefined,
    media: 'Lifestyle · 3:2',
    title: <>Lifestyle &amp; <em>Wellness.</em></>,
    desc: 'Brands selling a sensibility — slow living, mindful eating, ritual. We collaborate on photography, voice, and the unboxing.',
    tags: ['Mindful eating', 'Yoga / studio', 'Editorial'],
    from: '240 units / season',
    svg: (
      <svg viewBox="0 0 200 130">
        <circle cx="100" cy="65" r="36" />
        <circle cx="100" cy="65" r="22" />
        <line x1="100" y1="29" x2="100" y2="101" strokeDasharray="2 3" />
        <line x1="64" y1="65" x2="136" y2="65" strokeDasharray="2 3" />
        <circle cx="100" cy="65" r="3" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function ForBrandsPage() {
  return (
    <>
      <section className="fb-hero">
        <div className="fb-hero__crumb">
          <div>
            No. 03 &nbsp;·&nbsp; <strong>For brands</strong> &nbsp;·&nbsp; Manufacturing · Brand · Marketing
          </div>
          <span className="now">Onboarding new partners for Q3</span>
        </div>

        <div className="fb-hero__grid">
          <div>
            <div className="fb-hero__eyebrow">A B2B partnership</div>
            <h1 className="fb-hero__title">
              We Build<span className="stop">.</span>
              <br />
              You <em>Grow</em>
              <span className="stop">.</span>
            </h1>
          </div>
          <div className="fb-hero__right">
            <p className="fb-hero__sub">
              SR Fab Tech handles <strong>manufacturing, branding, and marketing</strong> — so you
              can focus on <em>what you do best.</em> One workshop. One contract. One quarterly
              review.
            </p>
            <div className="fb-hero__meta">
              <div>
                <span>— Partners</span>
                <strong>42 active</strong>
              </div>
              <div>
                <span>— On-time rate</span>
                <strong>99.4%</strong>
              </div>
              <div>
                <span>— Repeat orders</span>
                <strong>87%</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sect sect--beige" id="process">
        <div className="sect__inner">
          <div className="sect__head">
            <div>
              <div className="sect__num">No. 01 — How it works</div>
              <h2 className="sect__title">
                Three steps,
                <br />
                <em>fourteen weeks</em>.
              </h2>
            </div>
            <p className="sect__desc">
              From the first brief to the first shipment, our partnership runs on a single timeline.{' '}
              <strong>We carry the manufacturing risk</strong>; you carry the brand decisions.
            </p>
          </div>

          <div className="process">
            {STEPS.map((s) => (
              <div className="step" key={s.num}>
                <div className="step__head">
                  <div className="step__num">{s.num}</div>
                  <div className="step__tag">{s.tag}</div>
                </div>
                <div className="step__icon" aria-hidden="true">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="step__meta">
                  <span>— Delivers</span>
                  <strong>{s.delivers}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sect" id="partners">
        <div className="sect__inner">
          <div className="sect__head">
            <div>
              <div className="sect__num">No. 02 — The partnership</div>
              <h2 className="sect__title">
                Who we <em>work with.</em>
              </h2>
            </div>
            <p className="sect__desc">
              Four kinds of brand fit our workshop. <strong>We don&apos;t take consumer one-offs;</strong> we
              take programs — recurring runs, with a brand owner on the other end of the table.
            </p>
          </div>

          <div className="partners">
            {PARTNERS.map((p) => (
              <div className="partner" key={p.num}>
                <div className="partner__num">— {p.num}</div>
                <div className="partner__media">
                  <span>{p.media}</span>
                  {p.svg}
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="partner__tags">
                  {p.tags.map((t) => (
                    <span className="partner__tag" key={t}>{t}</span>
                  ))}
                </div>
                <div className="partner__foot">
                  <span>— From</span>
                  <strong>{p.from}</strong>
                  <span className="partner__arrow">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inquiry" id="inquire">
        <div className="inquiry__inner">
          <div className="inquiry__grid">
            <div className="inquiry__intro">
              <div className="sect__num">No. 03 — Begin the conversation</div>
              <h2>
                Tell us about <em>your brand.</em>
              </h2>
              <p>
                The shortest path to a sample kit and a quote. Replies usually arrive within two
                business days from our partnerships desk in Thirumudivakkam.
              </p>
              <p>
                Not a brand owner? <em>Press &amp; press inquiries:</em>{' '}
                <strong style={{ color: 'var(--charcoal)' }}>press@srfabtech.co</strong>
              </p>

              <div className="inquiry__contact">
                <div>
                  <span>— Email</span>
                  <strong>partners@<br />srfabtech.co</strong>
                </div>
                <div>
                  <span>— Workshop</span>
                  <strong>Workshop 4,<br />Thirumudivakkam, Chennai</strong>
                </div>
                <div>
                  <span>— Phone</span>
                  <strong>+91 44 5555 0142</strong>
                </div>
                <div>
                  <span>— Lead time</span>
                  <strong>14 weeks<br />from brief</strong>
                </div>
              </div>
            </div>

            <InquiryForm formNumber="04821" />
          </div>
        </div>
      </section>
    </>
  );
}
