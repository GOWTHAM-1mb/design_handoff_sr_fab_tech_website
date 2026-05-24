import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Marketing' };

const SERVICES = [
  {
    n: '01', tag: '— Studio',
    title: <>Product <em>Photography.</em></>,
    desc: 'Daylit, top-down, in-studio. Twelve hero shots, twenty-four lifestyle frames, and the unboxing sequence — shot in our Thirumudivakkam studio.',
    delivers: '36 frames · 14 days',
    icon: (
      <svg viewBox="0 0 40 40">
        <rect x="5" y="12" width="30" height="20" />
        <path d="M14 12 L16 8 L24 8 L26 12" />
        <circle cx="20" cy="22" r="6" />
        <circle cx="20" cy="22" r="3" />
        <circle cx="30" cy="16" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    n: '02', tag: '— Channels',
    title: <>Social Media <em>Content.</em></>,
    desc: 'Eight weeks of feed posts, reels, and stories — calendared, captioned, and dropped into your scheduler. Shot on the same set.',
    delivers: '56 posts · 8 weeks',
    icon: (
      <svg viewBox="0 0 40 40">
        <rect x="11" y="4" width="18" height="32" rx="2" />
        <line x1="11" y1="9" x2="29" y2="9" />
        <line x1="11" y1="31" x2="29" y2="31" />
        <rect x="14" y="13" width="5" height="5" />
        <rect x="21" y="13" width="5" height="5" />
        <rect x="14" y="20" width="5" height="5" />
        <rect x="21" y="20" width="5" height="5" />
        <circle cx="20" cy="33.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    n: '03', tag: '— Outreach',
    title: <>Influencer <em>Seeding.</em></>,
    desc: 'A curated list of 40–60 voices in your category, vetted, briefed, and shipped a personalized kit. We track posts and earn-back.',
    delivers: '60 kits · earn-back report',
    icon: (
      <svg viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="3" />
        <circle cx="6" cy="10" r="2" />
        <circle cx="6" cy="30" r="2" />
        <circle cx="34" cy="10" r="2" />
        <circle cx="34" cy="30" r="2" />
        <circle cx="20" cy="4" r="2" />
        <circle cx="20" cy="36" r="2" />
        <line x1="20" y1="20" x2="6" y2="10" />
        <line x1="20" y1="20" x2="6" y2="30" />
        <line x1="20" y1="20" x2="34" y2="10" />
        <line x1="20" y1="20" x2="34" y2="30" />
        <line x1="20" y1="20" x2="20" y2="4" />
        <line x1="20" y1="20" x2="20" y2="36" />
      </svg>
    ),
  },
  {
    n: '04', tag: '— Strategy',
    title: <>Launch Campaign <em>Strategy.</em></>,
    desc: 'A 90-day plan: tentpole moments, channel mix, paid budget, and the metrics we’ll review together. Quarterly recalibration.',
    delivers: 'Plan · KPIs · timeline',
    icon: (
      <svg viewBox="0 0 40 40">
        <rect x="6" y="10" width="28" height="24" />
        <line x1="6" y1="16" x2="34" y2="16" />
        <line x1="13" y1="6" x2="13" y2="13" />
        <line x1="27" y1="6" x2="27" y2="13" />
        <circle cx="12" cy="22" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="20" cy="26" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="28" cy="20" r="1.4" fill="currentColor" stroke="none" />
        <path d="M12 22 L20 26 L28 20" />
      </svg>
    ),
  },
  {
    n: '05', tag: '— Print',
    title: <>Packaging Story <em>Design.</em></>,
    desc: 'Outer carton, wrap, recipe card, and care insert — written and laid out by our editorial team in your brand voice.',
    delivers: 'Print-ready, FSC kraft',
    icon: (
      <svg viewBox="0 0 40 40">
        <path d="M14 6 L26 6 L30 12 L26 18 L14 18 L10 12 Z" />
        <path d="M14 18 L14 32 L26 32 L26 18" />
        <line x1="20" y1="18" x2="20" y2="32" strokeDasharray="2 2" />
        <path d="M14 32 L10 36 L26 36 L26 32" />
        <line x1="20" y1="32" x2="20" y2="36" />
      </svg>
    ),
  },
  {
    n: '06', tag: '— Field',
    title: <>Brand Activation <em>Kits.</em></>,
    desc: 'For pop-ups, retail counters, and press events. We assemble the displays, samples, and copy cards — boxed and shipped to your team.',
    delivers: '10–40 kits / region',
    icon: (
      <svg viewBox="0 0 40 40">
        <path d="M6 16 L20 8 L34 16 L34 32 L6 32 Z" />
        <path d="M6 16 L20 24 L34 16" />
        <line x1="20" y1="24" x2="20" y2="32" />
        <path d="M12 28 L16 28" />
        <path d="M24 28 L28 28" />
      </svg>
    ),
  },
];

export default function MarketingPage() {
  return (
    <>
      <section className="m-hero">
        <div className="m-hero__crumb">
          <div>
            No. 04 &nbsp;·&nbsp; <strong>Marketing services</strong> &nbsp;·&nbsp; Included with every partnership
          </div>
          <span className="now">In production · 4 launches this quarter</span>
        </div>

        <div className="m-hero__eyebrow">An end-to-end studio</div>

        <h1 className="m-hero__title">
          We Don&apos;t Just
          <br />
          Make Boxes<span className="stop">.</span>
          <br />
          We Make Them <em>Sell</em>
          <span className="stop">.</span>
        </h1>

        <div className="m-hero__grid">
          <p className="m-hero__sub">
            Every SR Fab Tech partnership includes{' '}
            <strong>end-to-end marketing support</strong> — from content creation to campaign
            strategy. <em>One studio, one calendar,</em> one launch ready to ship the day your
            samples are approved.
          </p>
          <div className="m-hero__chips">
            <span className="m-hero__chip">Photography</span>
            <span className="m-hero__chip">Social content</span>
            <span className="m-hero__chip">Influencer</span>
            <span className="m-hero__chip is-on">Campaign</span>
            <span className="m-hero__chip">Packaging story</span>
            <span className="m-hero__chip is-gold">Activation</span>
          </div>
        </div>
      </section>

      <section className="sect sect--beige" id="services">
        <div className="sect__inner">
          <div className="sect__head">
            <div>
              <div className="sect__num">No. 01 — The studio</div>
              <h2 className="sect__title">
                Six services,
                <br />
                <em>one workshop.</em>
              </h2>
            </div>
            <p className="sect__desc">
              Built around the production calendar so every photograph, post, and seeding kit lands
              the week your boxes ship. <strong>No third-party agencies, no surprise invoices</strong> —
              one fee, included in the partnership.
            </p>
          </div>

          <div className="services">
            {SERVICES.map((s) => (
              <article className="service" key={s.n}>
                <div className="service__head">
                  <div className="service__index">{s.n}</div>
                  <div className="service__tag">{s.tag}</div>
                </div>
                <div className="service__icon" aria-hidden="true">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="service__foot">
                  <span>— Delivers</span>
                  <strong>
                    {s.delivers} <span className="service__arrow">→</span>
                  </strong>
                </div>
              </article>
            ))}
          </div>

          <div className="meta-strip">
            <span>— Included with every partnership</span>
            <strong>
              One studio · One calendar · <em>One quarterly review</em>
            </strong>
            <span>No additional invoices</span>
          </div>
        </div>
      </section>

      <section className="sect" id="testimonial">
        <div className="sect__inner">
          <div className="sect__head">
            <div>
              <div className="sect__num">No. 02 — In the partners&apos; words</div>
              <h2 className="sect__title">
                A launch,
                <br />
                <em>not a delivery.</em>
              </h2>
            </div>
            <p className="sect__desc">
              The result of the studio working on the same calendar as the workshop.{' '}
              <strong>One quote, one program.</strong> Hand-picked from our partner-review file.
            </p>
          </div>

          <div className="testimonial">
            <div className="testimonial__media">
              {/* Real campaign photo — place file at public/images/marketing/marina-launch.jpg */}
              <Image
                src="/images/marketing/marina-launch.jpg"
                alt="Marina & Co. campaign hero — top-down daylit bento, branded carton open"
                fill
                className="object-cover"
                sizes="(max-width: 1100px) 100vw, 42vw"
              />
              <span className="corner tl">— Plate 02 / Launch</span>
              <span className="corner br">4 : 5 · campaign hero</span>
            </div>

            <div className="testimonial__body">
              <div className="testimonial__mark" aria-hidden="true">&ldquo;</div>
              <blockquote className="testimonial__quote">
                SR Fab Tech didn&apos;t just supply our boxes —{' '}
                <span className="emphasis">they helped us build a product launch.</span>
              </blockquote>

              <div className="testimonial__attribution">
                <div className="avatar">
                  <em>M</em>
                </div>
                <div className="testimonial__who">
                  <span className="name">Meera Thangavel</span>
                  <span className="role">
                    Director of Brand · <strong>Marina &amp; Co.</strong>
                  </span>
                </div>
                <div className="testimonial__metric">
                  <span>— Launch sell-through</span>
                  <strong>
                    92<em>%</em> in 14 days
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta" id="case-studies">
        <div className="cta__inner">
          <div>
            <div className="cta__eyebrow">— The Marina launch, in full</div>
            <h2 className="cta__title">
              See What a Full Launch Looks Like <span className="arrow">→</span>
            </h2>
          </div>
          <div className="cta__right">
            <div className="cta__case-meta">
              <strong>Marina &amp; Co. · Spring 2026</strong>
              From brief to 92% sell-through
              <br />
              in <em>fourteen days.</em>
            </div>
            <Link className="cta__button" href="/marketing#case-studies">
              View Case Study
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
        </div>
        <div className="cta__foot">
          <div>
            <span>— Timeline</span>
            <strong>14 days</strong>
          </div>
          <div>
            <span>— Sell-through</span>
            <strong>92%</strong>
          </div>
          <div>
            <span>— Earned reach</span>
            <strong>2.4M impressions</strong>
          </div>
          <div>
            <span>— Repeat order</span>
            <strong>Confirmed Q4</strong>
          </div>
        </div>
      </section>
    </>
  );
}
