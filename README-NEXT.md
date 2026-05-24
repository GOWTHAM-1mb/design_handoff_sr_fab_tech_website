# SR Fab Tech — marketing site (Next.js)

Implementation of the six-page marketing site spec'd in `README.md` (the
design handoff). Pixel-ports the HTML references under
`Hero Landing.html`, `Product Showcase.html`, etc. into a Next.js 14 App
Router project.

## Stack

- Next.js 14 (App Router)
- React 18 + TypeScript (strict)
- Tailwind CSS (tokens ported into `tailwind.config.ts`)
- `next/font/google` — Playfair Display, Inter, JetBrains Mono
- react-hook-form + zod for forms

## Run

```bash
pnpm install        # or npm install / yarn
pnpm dev            # http://localhost:3000
pnpm build && pnpm start
pnpm typecheck      # tsc --noEmit
```

## Project layout

```
app/
  layout.tsx                  ← <html> shell, fonts, metadata
  globals.css                 ← all design tokens + ported page CSS
  not-found.tsx               ← 404 (uses same Nav + Footer)
  (marketing)/
    layout.tsx                ← shared Nav + Footer wrap
    page.tsx                  ← /        Hero Landing
    products/page.tsx         ← /products
    for-brands/page.tsx       ← /for-brands  (InquiryForm)
    marketing/page.tsx        ← /marketing
    about/page.tsx            ← /about
    contact/page.tsx          ← /contact  (ContactForm + FAQ)
  api/
    inquiry/route.ts          ← validates + TODO: send email
    newsletter/route.ts       ← validates + TODO: subscribe to list
components/
  BrandLockup.tsx             ← square-cross glyph + serif wordmark
  Nav.tsx                     ← sticky nav, usePathname active state, mobile panel
  Footer.tsx                  ← dark 5-col footer + NewsletterForm
  NewsletterForm.tsx          ← client form, POST /api/newsletter
  Button.tsx                  ← primary / secondary / gold-submit variants
  Input.tsx                   ← Field + Input + Textarea + Select
  Eyebrow.tsx                 ← mono 11px forest tracking
  Ticker.tsx                  ← CSS-only marquee (logos duplicated)
  ImagePlaceholder.tsx        ← striped SVG fallback w/ mono caption
  InquiryForm.tsx             ← /for-brands form
  ContactForm.tsx             ← /contact form
lib/
  validators.ts               ← zod schemas (shared by API + forms)
```

## Tokens / styling

The design specifies very specific colors, spacing, type, and layouts.
Rather than translating ~3,000 lines of hand-authored CSS into Tailwind
utility classes, the design CSS is ported into `app/globals.css` using
the same selectors that appear in the HTML references. Tailwind is
wired and the tokens are exposed in `tailwind.config.ts` for any new
work, but the bulk of the page chrome lives in `globals.css`.

Tokens live in three places (all in sync):

1. `tokens.css` — the original design-handoff source of truth
2. `tailwind.config.ts` — colors / spacing / fontFamily / boxShadow for Tailwind
3. `app/globals.css` — CSS custom properties for use in selectors

## Decisions on the README's Open Questions / TBD

| TBD item | Decision in this build |
|---|---|
| **Mobile nav** | Slide-down panel under the header (`.nav__mobile`). Restrained, full-width, matches the editorial tone — preferred per README hint. Hamburger replaces the right-side CTA cluster ≤1100px; active link gets `--forest` text. |
| **Form backend** | Stubbed. `/api/inquiry` and `/api/newsletter` validate with zod and log the payload. Inline `TODO` calls out Resend (`partners@srfabtech.co`) for inquiries and a list service (Mailchimp / Resend Audiences) for the newsletter. Wiring is one env var + a single fetch call away. |
| **Real domain** | `srfabtech.co` is used throughout — confirmed with handoff copy. `metadataBase` in `app/layout.tsx`, plus all `mailto:` / `linkedin.com/company/srfabtech` references. Change in one place if the domain shifts. |
| **Cookie / consent banner** | Not added. No analytics or third-party cookies ship in this build. Drop in (e.g. Vercel Web Analytics + a banner) when a real backend lands and the GDPR posture is known. |
| **404 / 500** | `app/not-found.tsx` uses the shared Nav + Footer, serif H1, mono error tag, and two CTAs — same restraint as the rest of the site. (Next 14 renders the built-in 500/error page; add `app/error.tsx` if a custom design is needed later.) |
| **Footer subpages** | Not scaffolded as full pages. Footer links route to `#` anchors on existing pages where one is meaningful (e.g. `/about#journal`, `/contact#sample`, `/products#classic`). `/privacy`, `/terms`, `/imprint`, `/press` link to clean URLs that 404 today — scaffold those when policy copy is approved; the 404 already uses the brand chrome. |

## Form wiring (next steps)

Both forms POST JSON. Plug in real services like so:

```ts
// app/api/inquiry/route.ts (sketch)
import { Resend } from 'resend';
const resend = new Resend(process.env.RESEND_API_KEY!);
await resend.emails.send({
  from: 'SR Fab Tech <hello@srfabtech.co>',
  to: process.env.INQUIRY_TO ?? 'partners@srfabtech.co',
  subject: `New ${parsed.data.source} inquiry — ${parsed.data.company}`,
  text: JSON.stringify(parsed.data, null, 2),
});
```

## Notes

- The original 6 HTML files + `tokens.css` + `design_system/` are kept in the
  repo as reference. They are excluded from the TypeScript project and not
  served by Next. Remove (or move under `/reference/`) once the team has
  cross-referenced the implementation.
- Redirects from the legacy `.html` URLs to the clean paths are wired in
  `next.config.mjs` so any bookmarked links still resolve.
- The brand string is **SR Fab Tech**. Do not reintroduce the older
  "BentoForge" name.
