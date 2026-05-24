import Link from 'next/link';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Facility' };

const MACHINES = [
  {
    index: '— 01 / Forming',
    name: 'Hydraulic Press Machines',
    qty: 12,
    qtyLabel: '— Units',
    iconClass: 'icon-press',
    hasI: true,
    desc: 'High-force forming of stainless steel and PP plastic bento compartments. 200-ton capacity, programmable tonnage curves for delicate lacquerware shells.',
    footLabel: '— Tonnage',
    footValue: '200 t max',
  },
  {
    index: '— 02 / Surface',
    name: 'UV Printing Machines',
    qty: 8,
    qtyLabel: '— Units',
    iconClass: 'icon-uv',
    hasI: false,
    desc: 'Full-color, high-resolution brand printing directly onto box surfaces. CMYK + white + spot-gold capability, 1440 dpi, food-contact-safe inks.',
    footLabel: '— Resolution',
    footValue: '1440 dpi',
  },
  {
    index: '— 03 / Components',
    name: 'Injection Molding Machines',
    qty: 10,
    qtyLabel: '— Units',
    iconClass: 'icon-mold',
    hasI: false,
    desc: 'Precision molding of lids, clips, and silicone seals. ±0.05 mm tolerance, multi-cavity tooling for high-volume runs, low-particulate clean-room enclosure.',
    footLabel: '— Tolerance',
    footValue: '±0.05 mm',
  },
  {
    index: '— 04 / Detail',
    name: 'CNC Laser Cutting Machines',
    qty: 6,
    qtyLabel: '— Units',
    iconClass: 'icon-cnc',
    hasI: true,
    desc: 'Clean, accurate cutting of custom shapes and logo engravings. Fiber-laser, 0.1 mm kerf, capable of 0.3 mm engraving depth on hardwood lids.',
    footLabel: '— Kerf',
    footValue: '0.1 mm',
  },
  {
    index: '— 05 / Build',
    name: 'Automated Assembly Lines',
    qty: 3,
    qtyLabel: '— Lines',
    iconClass: 'icon-assembly',
    hasI: true,
    desc: 'End-to-end assembly with quality checks at every station. 14-station configuration, machine vision inspection at stations 7, 11, and 14.',
    footLabel: '— Stations',
    footValue: '14 / line',
  },
  {
    index: '— 06 / Finish',
    name: 'Industrial Heat Sealing Machines',
    qty: 5,
    qtyLabel: '— Units',
    iconClass: 'icon-seal',
    hasI: true,
    desc: 'Airtight sealing of compartment liners and food-safe packaging. 180°C operating range, nitrogen-flush option for extended shelf life.',
    footLabel: '— Operating temp',
    footValue: '140–180 °C',
  },
];

const STEPS = [
  {
    num: '01',
    iconClass: 'step-icon-raw',
    name: <>Raw Material <em>Sourcing</em></>,
    desc: 'Cedar from Hokkaido, stainless from Niigata, lacquer from Wajima.',
  },
  {
    num: '02',
    iconClass: 'step-icon-mold-process',
    name: <>Molding &amp; <em>Pressing</em></>,
    desc: 'Shells formed, lids molded, dividers cut to spec.',
  },
  {
    num: '03',
    iconClass: 'step-icon-print',
    name: <>Surface Printing <em>&amp; Engraving</em></>,
    desc: 'UV print, laser-engraved logos, lacquer-finish cure.',
  },
  {
    num: '04',
    iconClass: 'step-icon-check',
    name: <>Assembly &amp; <em>Quality Check</em></>,
    desc: '14 stations, machine vision + human eye at every gate.',
  },
  {
    num: '05',
    iconClass: 'step-icon-package',
    name: <>Packaging <em>&amp; Dispatch</em></>,
    desc: 'Heat-sealed, boxed, palletised, scanned out the dock.',
  },
];

const BADGES = [
  {
    sealTop: '— ISO',
    sealMain: '9001',
    sealBot: 'Certified',
    label: '— Quality management',
    name: 'ISO 9001 Certified',
    desc: 'Audited annually since 2019. Quality-management systems documented end-to-end. Certificate on file for procurement review.',
  },
  {
    sealTop: '— Food-safe',
    sealMain: 'FDA',
    sealBot: 'Compliant',
    label: '— Food contact',
    name: 'FDA Food-Safe Materials',
    desc: 'All food-contact surfaces — coatings, liners, seals — comply with 21 CFR Part 175–178. Migration testing on every new material introduction.',
  },
  {
    sealTop: '— BPA',
    sealMain: 'Free',
    sealBot: 'Verified',
    label: '— Material safety',
    name: 'BPA-Free Certified',
    desc: 'Zero BPA, BPS, or phthalates across the plastics inventory. Third-party verification on each polymer batch; reports available on request.',
  },
];

export default function FacilityPage() {
  return (
    <>
      <div className="crumb">
        <div>No. 07 &nbsp;·&nbsp; <strong>The facility</strong> &nbsp;·&nbsp; Production capability brief</div>
        <em>Thirumudivakkam · Chennai · Est. 2018</em>
      </div>

      <section className="hero">
        <div className="hero__inner">
          <div className="hero__left">
            <div className="hero__eyebrow">Our Manufacturing Facility</div>
            <h1 className="hero__title">Built to scale.<br /><em>Engineered to impress.</em></h1>
            <p className="hero__sub">A state-of-the-art facility purpose-built for premium bento box manufacturing — where heritage craft meets industrial-grade precision.</p>
            <dl className="hero__meta">
              <div>
                <dt>— Footprint</dt>
                <dd>120,000 sq ft, two floors</dd>
              </div>
              <div>
                <dt>— Established</dt>
                <dd>2018, expanded 2023</dd>
              </div>
              <div>
                <dt>— Location</dt>
                <dd>Thirumudivakkam, Chennai</dd>
              </div>
              <div>
                <dt>— Certifications</dt>
                <dd>ISO 9001 · FDA · BPA-Free</dd>
              </div>
            </dl>
          </div>

          <ImagePlaceholder
            className="hero__image"
            src="/images/facility/workshop-floor.png"
            alt="SR Fab Tech workshop floor, looking east — Thirumudivakkam"
            priority
            sizes="(max-width: 1100px) 100vw, 55vw"
            meta="— No. 01 / Production floor · Wide"
            title="The production floor, looking east"
            description="Daylit, 12m ceiling, three assembly lines visible."
            corners
            caption
            captionLeft="The production floor, looking east"
            captionRight="Image · 7 : 5 · daylight"
          />
        </div>
      </section>

      <section className="fac-stats" aria-label="Production capability at a glance">
        <div className="fac-stats__inner">
          <div className="fac-stat">
            <div className="fac-stat__num">120,000<sup>SQ FT</sup></div>
            <div className="fac-stat__label">— Facility footprint</div>
          </div>
          <div className="fac-stat">
            <div className="fac-stat__num"><em>3</em></div>
            <div className="fac-stat__label">— Assembly lines</div>
          </div>
          <div className="fac-stat">
            <div className="fac-stat__num">24/7</div>
            <div className="fac-stat__label">— Production capacity</div>
          </div>
          <div className="fac-stat">
            <div className="fac-stat__num">500K<sup>+</sup></div>
            <div className="fac-stat__label">— Units monthly</div>
          </div>
        </div>
      </section>

      <section className="fac-section" id="machinery">
        <div className="fac-section__inner">
          <div className="fac-section__head">
            <div className="fac-section__num">7.2 — Equipment register</div>
            <h2 className="fac-section__title">Our machinery <em>&amp; equipment.</em></h2>
            <p className="fac-section__desc">Six categories of plant. Forty-four machines in total. Maintained on a four-week cycle, inspected daily. The list below is the floor as it stands today — January 2026.</p>
          </div>

          <div className="machines">
            {MACHINES.map((m) => (
              <article className="machine" key={m.name}>
                <div className="machine__head">
                  <div className={`machine__icon ${m.iconClass}`}>
                    {m.hasI && <i></i>}
                  </div>
                  <div className="machine__qty">
                    <div className="machine__qty-num">{m.qty}</div>
                    <div className="machine__qty-label">{m.qtyLabel}</div>
                  </div>
                </div>
                <div className="machine__body">
                  <div className="machine__index">{m.index}</div>
                  <h3 className="machine__name">{m.name}</h3>
                  <p className="machine__desc">{m.desc}</p>
                </div>
                <div className="machine__foot">
                  <span>{m.footLabel}</span>
                  <strong>{m.footValue}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="fac-section fac-section--alt" id="process">
        <div className="fac-section__inner">
          <div className="fac-section__head">
            <div className="fac-section__num">7.3 — Production process</div>
            <h2 className="fac-section__title">From raw material to <em>dispatched crate.</em></h2>
            <p className="fac-section__desc">Five stages, measured at every handover. The same flow whether you're ordering 2,000 units or 200,000 — only the cycle time changes.</p>
          </div>

          <div className="fac-process">
            {STEPS.map((s, idx) => (
              <div className="fac-step" key={idx}>
                <div className="fac-step__node">
                  <div className="fac-step__node-num">{s.num}</div>
                  <div className={`fac-step__icon ${s.iconClass}`}></div>
                </div>
                <h3 className="fac-step__name">{s.name}</h3>
                <p className="fac-step__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fac-section" id="quality">
        <div className="fac-section__inner">
          <div className="fac-section__head">
            <div className="fac-section__num">7.4 — Quality &amp; compliance</div>
            <h2 className="fac-section__title">Audited. Certified. <em>On record.</em></h2>
            <p className="fac-section__desc">Every line, every batch, every shipment — documented to a standard your procurement team can paste straight into a vendor file.</p>
          </div>

          <div className="fac-quality">
            {BADGES.map((b) => (
              <article className="fac-badge" key={b.name}>
                <div className="fac-badge__seal" aria-hidden="true">
                  <div className="fac-badge__seal-top">{b.sealTop}</div>
                  <div className="fac-badge__seal-main">{b.sealMain}</div>
                  <div className="fac-badge__seal-bot">{b.sealBot}</div>
                </div>
                <div className="fac-badge__body">
                  <div className="fac-badge__label">{b.label}</div>
                  <h3 className="fac-badge__name">{b.name}</h3>
                  <p className="fac-badge__desc">{b.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="cta-banner__inner">
          <div>
            <p className="cta-banner__eyebrow">— Half-day tour · 2 hours on the floor · Lunch in the workshop</p>
            <h2 className="cta-banner__title">Want to see the facility <em>in action?</em></h2>
            <div className="cta-banner__meta">
              <div><strong>— Tuesdays &amp; Thursdays</strong></div>
              <div><strong>— By appointment only</strong></div>
              <div><strong>— 10:00 – 14:00 IST</strong></div>
            </div>
          </div>
          <Link className="cta-banner__cta" href="/contact#tour">
            Book a Factory Tour
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
