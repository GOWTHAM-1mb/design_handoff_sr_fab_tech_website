import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'About' };

const TEAM = [
  {
    initials: <>S<em>R</em></>,
    photo: '/images/team/sundar-raman.jpg' as string | undefined,
    nameText: 'Sundar Raman',
    no: '— 01 / Founder',
    years: '8 yrs · since 2018',
    name: <>Sundar <em>Raman.</em></>,
    role: (
      <>
        <strong>Founder &amp; CEO</strong> · Lacquer apprentice, third generation. Sets the
        manufacturing standard and the partner ceiling.
      </>
    ),
    quote: '“The finest bento are assembled, not produced.”',
  },
  {
    initials: <>K<em>S</em></>,
    photo: '/images/team/karthik-subramanian.jpg' as string | undefined,
    nameText: 'Karthik Subramanian',
    no: '— 02 / Workshop',
    years: '6 yrs · since 2020',
    name: <>Karthik <em>Subramanian.</em></>,
    role: (
      <>
        <strong>Head of Manufacturing</strong> · Runs the four finishing lines, the lacquer
        cabinets, and the QA bench. Signs every shipment.
      </>
    ),
    quote: '“Every lid passes the bench, or it does not pass.”',
  },
  {
    initials: <>M<em>T</em></>,
    photo: '/images/team/meera-thangavel.jpg' as string | undefined,
    nameText: 'Meera Thangavel',
    no: '— 03 / Partners',
    years: '4 yrs · since 2022',
    name: <>Meera <em>Thangavel.</em></>,
    role: (
      <>
        <strong>Brand Partnerships Lead</strong> · Your first call. Walks the brief from kickoff
        through launch, with the studio and the workshop both on the line.
      </>
    ),
    quote: '“Manufacturing on time. Marketing on brand. Both, every time.”',
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="ab-hero">
        <div className="ab-hero__crumb">
          <div>
            No. 05 &nbsp;·&nbsp; <strong>About SR Fab Tech</strong> &nbsp;·&nbsp; The workshop &amp; the studio
          </div>
          <span className="estd">Est. 2018 · Thirumudivakkam, Chennai</span>
        </div>

        <div className="ab-hero__grid">
          <div className="ab-hero__left">
            <div className="ab-hero__eyebrow">A short history</div>
            <h1 className="ab-hero__title">
              Made in Craft<span className="stop">.</span>
              <br />
              Built for <em>Brands</em>
              <span className="stop">.</span>
            </h1>

            <div className="ab-hero__body">
              <p>
                SR Fab Tech began in 2018 with a single workshop in Thirumudivakkam and a single belief — that{' '}
                <strong>fine manufacturing and smart marketing belong under one roof.</strong> Most
                premium goods are made by craftspeople, then handed to agencies who don&apos;t know the
                material. We do both.
              </p>
              <p>
                Today, our craftspeople ship to forty-two brand partners across twelve industries —
                airlines, hospitality groups, meal-prep brands, lifestyle labels — each one served by
                the same workshop floor and the same studio next door.{' '}
                <em>One quote. One contract. One quarterly review.</em>
              </p>
            </div>

            <div className="ab-hero__sig">
              <span>
                — Sundar Raman, <em>Founder &amp; CEO</em>
              </span>
              <strong>Thirumudivakkam · 2026</strong>
            </div>
          </div>

          <div className="ab-hero__image">
            {/* Real workshop photo — place file at public/images/hero/about-workshop.jpg */}
            <Image
              src="/images/hero/about-workshop.png"
              alt="SR Fab Tech workshop floor, mid-morning daylight, lacquering bay"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1100px) 100vw, 50vw"
            />

            <span className="crop2 tl" />
            <span className="crop2 tr" />
            <span className="crop2 bl" />
            <span className="crop2 br" />

            <div className="ab-hero__image-meta">— Workshop / Daylight · 6:5</div>

            <div className="ab-hero__image-caption">
              <div>
                <strong>04</strong>finishing lines
              </div>
              <div>
                <strong>22</strong>craftspeople <em>· in-house</em>
              </div>
              <div>
                <strong>14d</strong>standard <em>lead time</em>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats" id="provenance">
        <div className="stats__inner">
          <div className="stats__label">
            <span className="stats__label-eyebrow">— By the numbers</span>
            <h3>Eight years, one workshop.</h3>
          </div>

          <div className="stat">
            <span className="stat__index">— 01 / Output</span>
            <p className="stat__value">
              500K<span className="unit">+</span>
            </p>
            <p className="stat__label">Boxes Manufactured</p>
            <div className="stat__sub">
              Cumulative through Q1 · <strong>+24% YoY</strong>
            </div>
          </div>

          <div className="stat">
            <span className="stat__index">— 02 / Network</span>
            <p className="stat__value">
              80<span className="unit">+</span>
            </p>
            <p className="stat__label">Brand Partners</p>
            <div className="stat__sub">
              Across three regions · <strong>87% repeat</strong>
            </div>
          </div>

          <div className="stat">
            <span className="stat__index">— 03 / Reach</span>
            <p className="stat__value">12</p>
            <p className="stat__label">Industries Served</p>
            <div className="stat__sub">
              Airlines to wellness · <strong>Since 2018</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="sect sect--beige" id="values">
        <div className="sect__inner">
          <div className="sect__head">
            <div>
              <div className="sect__num">No. 02 — Our values</div>
              <h2 className="sect__title">
                Three commitments,
                <br />
                <em>kept in writing.</em>
              </h2>
            </div>
            <p className="sect__desc">
              Every partnership signs against these three. <strong>If we fall short, it&apos;s on us</strong> —
              replacement run, re-shoot, re-launch. No clauses for our benefit.
            </p>
          </div>

          <div className="values">
            <div className="value">
              <div className="value__head">
                <div className="value__num">01</div>
                <div className="value__tag">— Manufacturing</div>
              </div>
              <h3>
                Quality Without
                <br />
                <em>Compromise.</em>
              </h3>
              <p>
                Every lid is inspected by hand. Every lacquer batch is cured to depth and tested for
                food safety. We refuse to ship a unit we wouldn&apos;t gift ourselves.
              </p>
              <div className="value__rule">
                Defect tolerance: 0.05%. Trailing twelve months: 0.02%.
              </div>
            </div>

            <div className="value">
              <div className="value__head">
                <div className="value__num">02</div>
                <div className="value__tag">— Marketing</div>
              </div>
              <h3>
                Brand-First
                <br />
                <em>Thinking.</em>
              </h3>
              <p>
                Your brand book sits on the workshop bench, not in a folder. We design the box to
                disappear behind your wordmark — never the other way around.
              </p>
              <div className="value__rule">Color tolerance: ΔE &lt; 1.5. Signed off on every batch.</div>
            </div>

            <div className="value">
              <div className="value__head">
                <div className="value__num">03</div>
                <div className="value__tag">— Partnership</div>
              </div>
              <h3>
                End-to-End
                <br />
                <em>Ownership.</em>
              </h3>
              <p>
                From brief to second order. We carry the manufacturing risk, the photography
                schedule, and the launch calendar — so your team doesn&apos;t.
              </p>
              <div className="value__rule">One contract, one invoice, one named partnerships lead.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto" id="journal">
        <div className="manifesto__inner">
          <div className="manifesto__mark" aria-hidden="true">&ldquo;</div>
          <p>
            We measure success in service hours, not units —{' '}
            <em>a bento should outlast the meal that fills it,</em> and very often the kitchen that
            orders it.
          </p>
        </div>
      </section>

      <section className="sect" id="team">
        <div className="sect__inner">
          <div className="sect__head">
            <div>
              <div className="sect__num">No. 03 — The desk</div>
              <h2 className="sect__title">
                Who you&apos;ll <em>work with.</em>
              </h2>
            </div>
            <p className="sect__desc">
              A small team, with the bench close to the desk. <strong>The same three names</strong>{' '}
              answer your email, walk your factory tour, and approve your final lot.
            </p>
          </div>

          <div className="team">
            {TEAM.map((p, i) => (
              <article className="person" key={i}>
                <div className="person__avatar">
                  {p.photo ? (
                    <Image
                      src={p.photo}
                      alt={`Portrait of ${p.nameText}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 320px"
                    />
                  ) : (
                    <>
                      <div className="person__monogram">{p.initials}</div>
                      <div className="person__placeholder-label">— Portrait placeholder</div>
                    </>
                  )}
                </div>
                <div className="person__head">
                  <span className="person__no">{p.no}</span>
                  <span className="person__years">{p.years}</span>
                </div>
                <h3 className="person__name">{p.name}</h3>
                <p className="person__role">{p.role}</p>
                <p className="person__quote">{p.quote}</p>
              </article>
            ))}
          </div>

          <div className="team__foot" id="careers">
            <span>— Workshop tours by appointment</span>
            <strong>Thirumudivakkam, Chennai · Tue / Thu / Fri</strong>
            <Link href="/for-brands#inquire">Request a visit →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
