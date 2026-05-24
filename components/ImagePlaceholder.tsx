import Image from 'next/image';
import type { ReactNode } from 'react';

type Props = {
  /** mono caption shown in the centered plate (e.g. "Styled bento, daylit linen surface") */
  title: string;
  /** smaller descriptive paragraph */
  description?: string;
  /** mono ratio/format meta strip at top of image (e.g. "Lifestyle / Top-down · 5:7") */
  meta?: string;
  /** bottom-left caption inside the dark strip (e.g. "Plate 01 · Cholan program") */
  captionLeft?: string;
  /** bottom-right caption inside the dark strip (e.g. "Image · 5 : 7 · centered") */
  captionRight?: string;
  /** placeholder header above the title (default: "— Photography placeholder") */
  plateLabel?: string;
  /** include corner registration marks */
  corners?: boolean;
  /** dark caption strip at bottom */
  caption?: boolean;
  /** wrapping classname for the outer media container; lets each page swap aspect/min-height */
  className?: string;
  /** extras rendered inside (e.g. hero seal) */
  children?: ReactNode;
  /**
   * Local image path (relative to /public), e.g. "/images/hero/home-hero.jpg".
   * When provided the real photo fills the container and the placeholder plate is hidden.
   * The component degrades gracefully to the striped placeholder when absent.
   */
  src?: string;
  /** Accessible alt text. Falls back to `title` when omitted. */
  alt?: string;
  /**
   * Set true for above-the-fold images so Next.js preloads them.
   * Only relevant when `src` is also provided.
   */
  priority?: boolean;
  /** sizes attribute forwarded to next/image for responsive optimisation */
  sizes?: string;
};

export function ImagePlaceholder({
  title,
  description,
  meta,
  captionLeft,
  captionRight,
  plateLabel = '— Photography placeholder',
  corners = true,
  caption = false,
  className = 'hero__image',
  children,
  src,
  alt,
  priority = false,
  sizes = '(max-width: 1100px) 100vw, 50vw',
}: Props) {
  return (
    <div className={className} style={{ position: 'relative' }}>
      {/* Real photo — rendered below every overlay layer */}
      {src && (
        <Image
          src={src}
          alt={alt ?? title}
          fill
          className="object-cover"
          priority={priority}
          sizes={sizes}
        />
      )}

      {corners && (
        <>
          <span className="crop crop--tl" />
          <span className="crop crop--tr" />
          <span className="crop crop--bl" />
          <span className="crop crop--br" />
        </>
      )}
      {meta && <div className="hero__image-meta">{meta}</div>}

      {/* Plate is the placeholder description card — hide it once a real photo is present */}
      {!src && (
        <div className="hero__plate">
          <div className="hero__plate-inner">
            <div className="label">{plateLabel}</div>
            <h4>{title}</h4>
            {description && <p>{description}</p>}
          </div>
        </div>
      )}

      {children}
      {caption && (
        <div className="hero__caption">
          <span>{captionLeft}</span>
          <span className="right">{captionRight}</span>
        </div>
      )}
    </div>
  );
}
