import { Fragment, type ReactNode } from 'react';

type TickerLogo = {
  key: string;
  /** Pre-rendered label nodes — usually a JSX fragment with <em> emphasis */
  label: ReactNode;
  /** Optional visual variant. Maps to one of the .logo modifier classes from the design system. */
  variant?: 'serif' | 'sans' | 'caps' | 'ital';
};

type Props = {
  label: ReactNode;
  logos: TickerLogo[];
};

const variantClass: Record<NonNullable<TickerLogo['variant']>, string> = {
  serif: '',
  sans: ' logo--sans',
  caps: ' logo--caps',
  ital: ' logo--ital',
};

export function Ticker({ label, logos }: Props) {
  // Duplicate the set for seamless 50% marquee loop
  const sets = [logos, logos];
  return (
    <section className="ticker" aria-label="Trusted by">
      <div className="ticker__inner">
        <div className="ticker__label">{label}</div>
        <div className="ticker__strip" aria-hidden="true">
          <div className="ticker__track">
            {sets.map((set, i) => (
              <Fragment key={i}>
                {set.map((logo) => (
                  <span key={`${i}-${logo.key}`} className={`logo${variantClass[logo.variant ?? 'serif']}`}>
                    {logo.label}
                  </span>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
