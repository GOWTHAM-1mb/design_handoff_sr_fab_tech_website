import { Button } from '@/components/Button';
import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { Ticker } from '@/components/Ticker';

const PARTNER_LOGOS = [
  { key: 'marina', label: <>Marina &amp; <em>Co.</em></>, variant: 'serif' as const },
  { key: 'coromandel-co', label: <>The Coromandel Co.</>, variant: 'caps' as const },
  { key: 'atelier', label: <>ATELIER<span className="dot" />ADYAR</>, variant: 'sans' as const },
  { key: 'maison', label: <>Maison Mylapore</>, variant: 'ital' as const },
  { key: 'vimaan', label: <>Vimaan <em>Airways</em></>, variant: 'serif' as const },
  { key: 'anandam', label: <>— Anandam Catering —</>, variant: 'caps' as const },
  { key: 'kapali', label: <>The <em>Kapaleeshwar</em> Hotel</>, variant: 'serif' as const },
  { key: 'kaveri', label: <>KAVERI LAB</>, variant: 'sans' as const },
  { key: 'iyer', label: <>Iyer &amp; <em>Iyer</em></>, variant: 'serif' as const },
  { key: 'annamalai', label: <>Annamalai Hospitality</>, variant: 'caps' as const },
  { key: 'kumbakonam', label: <>Kumbakonam Coffee Works</>, variant: 'ital' as const },
  { key: 'madras', label: <>Madras <em>Cuisine</em></>, variant: 'serif' as const },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__top">
          <div>
            No. 04 &nbsp;·&nbsp; <strong>Brand partnerships</strong> &nbsp;·&nbsp; 2026 / Spring
          </div>
          <span>Now booking lead times for Q3 production</span>
        </div>

        <div className="hero__grid">
          <div className="hero__left">
            <div className="hero__eyebrow">A B2B Manufacturer</div>

            <h1 className="hero__title" id="hero-title">
              <span className="line">Your Brand.</span>
              <span className="line">
                <em>Beautifully</em> Boxed.
              </span>
            </h1>

            <p className="hero__sub">
              Custom bento lunch boxes <strong>crafted for brands</strong> — we manufacture, brand,
              and market for you. From the workshop to your customer&apos;s hands, measured in{' '}
              <em>service hours, not units.</em>
            </p>

            <div className="hero__ctas">
              <Button href="/for-brands" variant="primary" arrow>
                Become a Brand Partner
              </Button>
              <Button href="/products" variant="secondary">
                See Our Boxes
              </Button>
            </div>

            <div className="hero__foot">
              <div>
                <span>— Workshop</span>
                <strong>Thirumudivakkam, Chennai</strong>
                <small>Established 2018</small>
              </div>
              <div>
                <span>— Capacity</span>
                <strong>240,000 / mo</strong>
                <small>Across 4 finishing lines</small>
              </div>
              <div>
                <span>— On-time rate</span>
                <strong>99.4%</strong>
                <small>Trailing 12 months</small>
              </div>
            </div>
          </div>

          <ImagePlaceholder
            className="hero__image"
            src="/images/hero/home-hero.png"
            alt="Styled bento box on a daylit linen surface — SR Fab Tech hero"
            priority
            sizes="(max-width: 1100px) 100vw, 55vw"
            meta="— Lifestyle / Top-down · 5:7"
            title="Styled bento, daylit linen surface"
            description="Top-down hero plate. Brand-cobranded packaging, single seasonal arrangement, no people."
            corners
            caption
            captionLeft="Plate 01 · Cholan program"
            captionRight="Image · 5 : 7 · centered"
          >
            <div className="hero__seal" aria-hidden="true">
              <div className="hero__seal-text">
                Made to
                <br />
                order
                <em>— Lot 04 / 2026</em>
              </div>
            </div>
          </ImagePlaceholder>
        </div>
      </section>

      <Ticker
        label={
          <>
            <strong>Trusted by brands across industries</strong>
            12 hospitality groups · 4 carriers · 30+ corporate kitchens
          </>
        }
        logos={PARTNER_LOGOS}
      />
    </>
  );
}
