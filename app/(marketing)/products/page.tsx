import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Products' };

type Product = {
  id: string;
  num: string;
  category: string;
  sku: string;
  badge: string;
  name: React.ReactNode;
  desc: string;
  specs: { label: string; value: string }[];
  silhouette: React.ReactNode;
  /** Local image path (e.g. "/images/products/classic-bento.jpg"). When present, replaces the silhouette placeholder. */
  photo?: string;
};

const PRODUCTS: Product[] = [
  {
    id: 'classic',
    num: '01',
    category: 'Classic',
    sku: 'B-04',
    badge: 'Made-to-order',
    name: <>The Classic<br /><em>3-Compartment.</em></>,
    desc: 'Three even bays for a balanced meal — rice, main, sides. Lacquered ash with a hand-oiled finish.',
    photo: '/images/products/classic-bento.png',
    specs: [
      { label: 'Compartments', value: '3' },
      { label: 'Material', value: 'Ash' },
      { label: 'MOQ', value: '240' },
    ],
    silhouette: (
      <svg viewBox="0 0 200 240" fill="none" stroke="#2D4A3E" strokeWidth="1.2">
        <rect x="20" y="40" width="160" height="160" />
        <line x1="20" y1="120" x2="180" y2="120" />
        <line x1="100" y1="120" x2="100" y2="200" />
      </svg>
    ),
  },
  {
    id: 'stackable',
    num: '02',
    category: 'Stackable',
    sku: 'B-08',
    badge: 'Most ordered',
    name: <>The Stackable<br /><em>Duo.</em></>,
    desc: 'Two tiers, banded with a fabric tie. Built for grab-and-go service and brand-forward unboxings.',
    photo: '/images/products/stackable-duo.png',
    specs: [
      { label: 'Compartments', value: '2 + 2' },
      { label: 'Material', value: 'Teak' },
      { label: 'MOQ', value: '480' },
    ],
    silhouette: (
      <svg viewBox="0 0 200 240" fill="none" stroke="#2D4A3E" strokeWidth="1.2">
        <rect x="20" y="30" width="160" height="80" />
        <rect x="20" y="130" width="160" height="80" />
        <line x1="20" y1="70" x2="180" y2="70" />
        <line x1="20" y1="170" x2="180" y2="170" />
      </svg>
    ),
  },
  {
    id: 'executive',
    num: '03',
    category: 'Executive',
    sku: 'B-22',
    badge: 'Engraving ready',
    name: <>The Executive<br /><em>Single.</em></>,
    desc: 'One generous bay, walnut-edged with a beeswax finish. Engraving and brand inlay is welcomed.',
    photo: '/images/products/executive-single.png',
    specs: [
      { label: 'Compartments', value: '1' },
      { label: 'Material', value: 'Walnut' },
      { label: 'MOQ', value: '120' },
    ],
    silhouette: (
      <svg viewBox="0 0 200 240" fill="none" stroke="#2D4A3E" strokeWidth="1.2">
        <rect x="20" y="50" width="160" height="140" />
        <rect x="60" y="90" width="80" height="60" />
        <line x1="20" y1="120" x2="55" y2="120" />
        <line x1="145" y1="120" x2="180" y2="120" />
      </svg>
    ),
  },
];

export default function ProductsPage() {
  return (
    <>
      <section className="ph">
        <div className="ph__crumb">
          <div>
            No. 02 &nbsp;·&nbsp; <strong>The catalog</strong> &nbsp;·&nbsp; 2026 / Spring
          </div>
          <div className="pages">
            <a href="#products" className="on">Boxes</a>
            <a href="#lids">Lids &amp; bands</a>
            <a href="#inserts">Inserts</a>
            <a href="#packaging">Packaging</a>
          </div>
        </div>

        <div className="ph__grid">
          <div>
            <div className="ph__eyebrow">No. 02 — Products</div>
            <h1 className="ph__title">
              Crafted to <em>Carry</em>
              <br />
              Your Brand.
            </h1>
          </div>
          <p className="ph__desc">
            Three working forms, finished to a brand&apos;s specification.{' '}
            <strong>Same workshop, same hands</strong> — the compartment count, the lid, and the wood
            shift to fit your service. Photographed, packaged, and delivered to your accounts on a
            fourteen-day cycle.
          </p>
        </div>
      </section>

      <div className="strip">
        <div className="strip__count">
          03 <span>core forms · 48 finishes</span>
        </div>
        <div className="strip__tags">
          <span className="chip on">All</span>
          <span className="chip">Single-tier</span>
          <span className="chip">Stackable</span>
          <span className="chip">Executive</span>
          <span className="chip">Heritage</span>
        </div>
      </div>

      <section className="grid-wrap" id="products">
        <div className="pgrid">
          {PRODUCTS.map((p) => (
            <article className="pcard" key={p.id} id={p.id}>
              <div className="pcard__media">
                {p.photo ? (
                  <Image
                    src={p.photo}
                    alt={`${p.category} bento box — SR Fab Tech`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                ) : (
                  <>
                    <div className="silhouette" aria-hidden="true">
                      {p.silhouette}
                    </div>
                    <span className="preview">Image · 4:5 · daylight</span>
                  </>
                )}
                <div className="pcard__corner-tl">— {p.num} / {p.category}</div>
                <div className="pcard__corner-br">4 : 5 · top-down</div>
              </div>
              <div className="pcard__body">
                <div className="pcard__sku">
                  SKU · {p.sku}
                  <strong>{p.badge}</strong>
                </div>
                <h3 className="pcard__name">{p.name}</h3>
                <p className="pcard__desc">{p.desc}</p>
                <div className="pcard__specs">
                  {p.specs.map((s) => (
                    <div className="pcard__spec" key={s.label}>
                      <span>{s.label}</span>
                      <strong>{s.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pcard__foot">
                <Link className="tag--sample" href="/contact#sample">
                  Request Sample
                </Link>
                <Link className="pcard__detail" href={`/products#${p.id}-spec`}>
                  Spec sheet <span className="pcard__arrow">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="customize" id="customize">
        <div className="customize__inner">
          <div className="customize__head">
            <div>
              <div className="customize__eyebrow">No. 03 — Customization</div>
              <h2 className="customize__title">
                Every Detail,
                <br />
                <em>Your Brand.</em>
              </h2>
            </div>
            <p className="customize__lede">
              The form is ours. The signature is yours. We pair workshop with brand — three points of
              customization, all included in the manufacturing run.
            </p>
          </div>

          <div className="features">
            <div className="feature">
              <div className="feature__num">— 01</div>
              <div className="feature__icon" aria-hidden="true">
                <svg viewBox="0 0 40 40">
                  <path d="M8 30 L14 24 L20 24 L26 18" />
                  <path d="M26 18 L32 12" />
                  <path d="M14 24 L18 28" />
                  <rect x="5" y="33" width="30" height="1.5" strokeWidth="1.5" />
                  <circle cx="22" cy="20" r="1.2" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <h3>Custom Logo Engraving.</h3>
              <p>Laser-etched into the wood at 0.3 mm depth — your wordmark or seal, integrated into the lid or the band.</p>
              <div className="feature__meta">
                <span>— Method</span>
                <strong>CO₂ laser</strong>
              </div>
            </div>

            <div className="feature">
              <div className="feature__num">— 02</div>
              <div className="feature__icon" aria-hidden="true">
                <svg viewBox="0 0 40 40">
                  <rect x="6" y="8" width="28" height="24" />
                  <rect x="10" y="13" width="6" height="14" fill="#2D4A3E" stroke="none" />
                  <rect x="17" y="13" width="6" height="14" fill="#C9A84C" stroke="none" />
                  <rect x="24" y="13" width="6" height="14" fill="#E8E0D5" stroke="none" />
                  <path d="M6 36 L34 36" strokeWidth="1.2" />
                </svg>
              </div>
              <h3>Brand Color Matching.</h3>
              <p>Lacquer, fabric ties, and printed inserts mixed to a Pantone or HKS reference, sampled before production.</p>
              <div className="feature__meta">
                <span>— Tolerance</span>
                <strong>ΔE &lt; 1.5</strong>
              </div>
            </div>

            <div className="feature">
              <div className="feature__num">— 03</div>
              <div className="feature__icon" aria-hidden="true">
                <svg viewBox="0 0 40 40">
                  <rect x="6" y="10" width="28" height="22" />
                  <path d="M6 17 L34 17" />
                  <path d="M14 10 L14 32" />
                  <path d="M14 14 L20 18 L26 14" strokeWidth="1.2" />
                  <path d="M6 22 L34 22" strokeDasharray="2 2" />
                </svg>
              </div>
              <h3>Custom Packaging &amp; Inserts.</h3>
              <p>Outer carton, printed wrap, and recipe or care cards. Shipped to your fulfilment or directly to the end customer.</p>
              <div className="feature__meta">
                <span>— Includes</span>
                <strong>FSC kraft, ribbon, card</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner" id="sample">
        <div className="cta-banner__inner">
          <div>
            <div className="cta-banner__eyebrow">
              — A free sample kit, posted within five days
            </div>
            <h2 className="cta-banner__title">
              Ready to see your brand <em>on a SR Fab Tech box?</em>{' '}
              <span className="arrow">→</span>
            </h2>
          </div>
          <Link className="cta-banner__cta" href="/contact#sample">
            Get a Free Sample Kit
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>
        <div className="cta-banner__foot">
          <span>Posted from Thirumudivakkam, Chennai</span>
          <span>
            <strong>No commitment</strong> · 5–7 business days · Includes spec sheet, finish chips, and one B-04 sample
          </span>
        </div>
      </section>
    </>
  );
}
