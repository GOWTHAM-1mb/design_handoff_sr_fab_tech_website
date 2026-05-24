# Handoff: SR Fab Tech — Marketing Website

## Overview

This package contains the complete design for the **SR Fab Tech** marketing website — a 6-page site for a Tokyo-based premium bento-box manufacturer that also offers branding and marketing services to its B2B partners (hospitality groups, airlines, corporate dining programs).

The 6 customer-facing pages:

| # | Page | Purpose |
|---|---|---|
| 1 | `Hero Landing.html` | Homepage. Brand introduction, hero, partner ticker, primary CTAs. |
| 2 | `Product Showcase.html` | The catalog of boxes, lids, inserts, packaging. |
| 3 | `For Brands.html` | Sales page for the partnership program. Inquiry form. |
| 4 | `Marketing Services.html` | Sells the in-house marketing studio. Case studies, testimonials. |
| 5 | `About.html` | Workshop & studio story. Manifesto, stats, team. |
| 6 | `Contact.html` | Contact form, FAQ, multi-channel contact cards. |

A 7-file **design-system reference** is also included under `design_system/` (foundations, typography, color, spacing, components, brand expression). These are **internal documentation pages**, not part of the production site — use them as the source of truth for design tokens and component patterns.

---

## About the Design Files

The files in this bundle are **design references created in static HTML/CSS** — they are prototypes showing the intended look, layout, copy, and behavior of the site. **They are not production code to copy-paste.**

Your job is to **recreate these designs in the target codebase's environment** (React/Next.js, Astro, Vue/Nuxt, SvelteKit, etc.) using its established patterns, routing, component library, and build setup.

If there is no existing codebase yet, **Next.js (App Router) with Tailwind CSS** is the recommended starting point — the design tokens map cleanly to a `tailwind.config` and the page structure is a natural fit for the file-system router.

---

## Fidelity

**High-fidelity (hifi).** Final colors, typography, spacing, copy, hover states, and layout are all locked in. Recreate pixel-perfectly. Every value used is documented in **Design Tokens** below.

---

## Site Architecture

```
/                   → Hero Landing.html         (home)
/products           → Product Showcase.html
/for-brands         → For Brands.html
/marketing          → Marketing Services.html
/about              → About.html
/contact            → Contact.html
```

Use clean URLs in the real implementation (paths shown above), not the `.html` filenames. Internal links in the HTML currently point to `Filename.html` — rewrite them to the routes above when porting.

### Shared chrome

Every page has the **same top nav** and **same bottom footer**. Build these as shared layout components — do not duplicate per-page.

**Top nav** (`<header class="nav">`):
- Brand lockup (glyph + "SR *Fab Tech*" wordmark) on the left, links to `/`
- 5 center links: Products, For Brands, Marketing, About, Contact
- Right side: "Sign in" text link + "Partner With Us →" filled CTA button
- Active page link has a 1px forest-green underline
- At ≤1100px the center links collapse (mobile menu work is **TBD** — design has no spec; build a reasonable hamburger)

**Footer** (`<footer class="footer">`):
- Dark charcoal background with a 4px gold top border and a subtle 45° diagonal-stripe overlay
- Grid layout: `4fr 2fr 2fr 2fr 2fr`
  - Col 1: brand lockup (white), italic tagline "We make the box, not the marketing.", Tokyo address, 5 social icons
  - Col 2: **Products** link list
  - Col 3: **Partnership** link list
  - Col 4: **Workshop** link list
  - Col 5: **The Quarterly** newsletter signup
- Bottom strip: © 2026 SR Fab Tech Manufacturing K.K. + Privacy / Terms / Imprint / Press kit links
- Responsive: 2-col at ≤1100px (brand spans full width), 1-col at ≤640px

---

## Brand Identity

- **Name:** SR Fab Tech (formerly "BentoForge" — do not reintroduce that string)
- **Wordmark:** "SR" set roman, "*Fab Tech*" set italic, both in Playfair Display
- **Glyph:** A square with an equal-armed cross inside (cross-section of a four-compartment bento). 1.5px stroke at small sizes, 2px at ≥44px. 8% inset.
- **Lockup gap:** glyph-width × 0.4
- **Tagline:** "We make the box, not the marketing."
- **Voice:** Restrained, craftsman-tone. Em-dashes are heavily used. Italics emphasize key phrases.

---

## Design Tokens

These are the single source of truth. See `tokens.css` for the exact CSS custom properties.

### Color

| Token | Hex | Usage |
|---|---|---|
| `--warm-white` | `#F9F6F1` | Page background |
| `--matte-beige` | `#E8E0D5` | Secondary surface |
| `--beige-50` | `#F4EFE6` | Soft tint |
| `--beige-200` | `#DDD2C2` | Borders, dividers (warm) |
| `--beige-300` | `#C9BBA8` | Hover borders |
| `--charcoal` | `#2C2C2C` | Primary text, dark surface (footer) |
| `--forest` / `--forest-500` | `#2D4A3E` | Accent, active underlines, primary buttons |
| `--forest-700` | `#213A30` | Hover state for forest |
| `--forest-300` | `#5B7A6E` | Muted forest |
| `--gold` | `#C9A84C` | Premium accent — footer top border, badges, buttons |
| `--gold-700` | `#A88A35` | Hover state for gold |
| `--gold-300` | `#DEC57F` | Subtle gold for dark surfaces |
| `--ink-60` | `#6F6F6F` | Secondary text |
| `--ink-40` | `#9A9A9A` | Tertiary text |
| `--ink-20` | `#C9C9C9` | Disabled |
| `--line` | `#E2DBD0` | Hairline dividers |
| `--line-strong` | `#C9BFB0` | Stronger dividers |

### Typography

Three families, loaded from Google Fonts:

- **Serif — Playfair Display** (400, 500, 600, italic 400) — display, headings, brand wordmark
- **Sans — Inter** (300, 400, 500, 600, 700) — UI, body, nav
- **Mono — JetBrains Mono** (400, 500) — eyebrows, captions, micro-labels, all-caps tags

`body` font-feature-settings: `"ss01", "cv11"` (Inter stylistic alternates).

**Type scale** (size / line-height):

| Role | Family | Size / LH | Tracking |
|---|---|---|---|
| Display | Serif | 96 / 94 | −0.02em |
| H1 | Serif | 56 / 59 | −0.01em |
| H2 | Serif | 36 / 41 | −0.005em |
| H3 | Sans 500 | 22 / 29 | 0 |
| Lede | Serif | 20 / 30 | 0 |
| Body | Sans 400 | 15 / 24 | 0 |
| Small | Sans 400 | 13 / 20 | 0 |
| Caps (eyebrow) | Mono 500 | 11 / 14 | 0.18em, uppercase |

### Spacing scale (4px base)

`--s-1` 4 · `--s-2` 8 · `--s-3` 12 · `--s-4` 16 · `--s-5` 24 · `--s-6` 32 · `--s-7` 48 · `--s-8` 64 · `--s-9` 96 · `--s-10` 128

### Radii

`--r-0` 0 · `--r-1` 2px · `--r-2` 4px · `--r-3` 8px · `--r-full` 999px

This brand uses **very restrained radii** — most surfaces are sharp. Buttons and cards use `--r-1` or `--r-2`. Avoid pill shapes outside of badges.

### Shadows

`--sh-1` 0 1px 2px rgba(44,44,44,.04), 0 1px 1px rgba(44,44,44,.03)
`--sh-2` 0 4px 12px rgba(44,44,44,.06), 0 1px 2px rgba(44,44,44,.04)
`--sh-3` 0 12px 32px rgba(44,44,44,.10), 0 2px 4px rgba(44,44,44,.04)

Used sparingly. Most cards rely on a 1px `--line` border instead.

### Breakpoints

- **≤1100px** — collapse 5-link nav, reduce multi-col grids to fewer columns
- **≤640px** — single column, smaller paddings (`--s-5` instead of `--s-7/8`)

---

## Page-by-Page Spec

### 1. Hero Landing (`/`)

**Purpose:** First impression. Convince a brand or hospitality buyer to start a partnership conversation.

**Sections (top → bottom):**
1. **Top nav** (shared)
2. **Hero** — split layout. Left: serif headline ("Your brand. Beautifully boxed."), italic-emphasized sub copy, two CTAs ("Become a Brand Partner →" primary forest, "See Our Boxes" secondary). Right: large image placeholder labeled "Photography placeholder — Styled bento, daylit linen surface" with notes about what shot belongs there.
3. **Partner ticker** — horizontally-scrolling marquee of partner brand names ("Hoshi *Group*", "Kintaro & Co.", "ATELIER•NORTH", etc.) styled with mixed font treatments. CSS `@keyframes` translateX(-50%) animation, content duplicated for seamless loop.
4. **Footer** (shared)

**Hero CTAs:**
- Primary: bg `--charcoal`, text `--warm-white`, hover bg `--forest`. → `/for-brands`
- Secondary: 1.5px `--charcoal` border, transparent bg, hover bg `--charcoal` text `--warm-white`. → `/products`

### 2. Product Showcase (`/products`)

**Purpose:** Browse the catalog. Each card invites a sample request or a spec-sheet view.

**Sections:**
1. Top nav (Products active)
2. Sub-header strip: "No. 02 · The catalog · 2026 / Spring" + sub-tab links (Boxes / Lids & bands / Inserts / Packaging)
3. **3-column product grid** of cards. Each card has: large image placeholder, eyebrow tag, product name (serif), price band, brief description, foot row with "Request Sample" tag-button (links to `/contact#sample`) + "Spec sheet →" link
4. **Custom-features section** — numbered feature blocks (01 Custom Logo Engraving, etc.) with method/depth metadata
5. **CTA banner** — "Ready to see your brand *on a SR Fab Tech box?*" with "Get a Free Sample Kit →" button (links to `/contact#sample`)
6. Footer (shared)

### 3. For Brands (`/for-brands`)

**Purpose:** Sell the full partnership program (manufacturing + branding + marketing under one roof).

**Sections:**
1. Top nav (For Brands active)
2. Hero — two-column. Left: serif "Built *for brands.*" with sub copy explaining the one-workshop-one-contract proposition. Right: image placeholder + numbered chips.
3. **Process** — multi-step process visualization (numbered stages)
4. **Brand-types we serve** — "Restaurant *Chains.*" etc. cards
5. **Inquiry section** — split: left = "Tell us about *your brand.*" + email contacts (partners@srfabtech.co), right = inquiry form (name, company, role, brand type, volume, message)
6. Footer (shared)

### 4. Marketing Services (`/marketing`)

**Purpose:** Pitch the in-house marketing studio as a value-add for partners.

**Sections:**
1. Top nav (Marketing active)
2. Hero — "Marketing, *included.*" Bold pitch about end-to-end marketing support included in every partnership.
3. **Services grid** — content creation, campaign strategy, photography, etc.
4. **Testimonial** — large pull-quote ("SR Fab Tech didn't just supply our boxes — *they helped us build a product launch.*"), attributed to a partner.
5. **Case-study CTA** — "View Case Study →" button (links to `/marketing#case-studies`)
6. Footer (shared)

### 5. About (`/about`)

**Purpose:** Tell the workshop's story. Build trust through provenance.

**Sections:**
1. Top nav (About active)
2. Crumb strip: "No. 05 · About SR Fab Tech · The workshop & the studio" + "Est. 2018 · Kuramae, Tokyo"
3. Hero with body copy — manifesto about fine manufacturing + smart marketing under one roof
4. **Manifesto** — left/right split with eyebrow + copy
5. **Stats** — multi-column stat cards (years, partners, units/year, etc.)
6. **Team** — Yuto Mori (Founder & Master Craftsman) + others, contact details
7. Footer (shared)

### 6. Contact (`/contact`)

**Purpose:** Convert. Multiple paths to a conversation.

**Sections:**
1. Top nav (Contact active)
2. **Hero** with copy
3. **Contact cards grid** — Email (partners@srfabtech.co), Phone, LinkedIn (linkedin.com/company/srfabtech), Address. Each card has a square icon, label, value, hover arrow.
4. **Form** — Full inquiry form (name, company, role, brand type, volume estimate, timeline, message)
5. **Press contact strip** — press@srfabtech.co
6. **FAQ** — `<details>`/`<summary>` accordion
7. **Visit / Workshop hours** card with map placeholder
8. Footer (shared, already in source file)

---

## Components Inventory

Build these as reusable components (already documented in `design_system/05-components.html`):

- **Button** — primary (charcoal), secondary (border), gold accent, with `→` arrow variant
- **Input** — text, email, textarea — sharp corners, 1px line border, focus = forest border
- **Card** — product, feature, contact, stat — all share 1px `--line` border + warm white bg
- **Badge / Tag** — mono-uppercase micro labels
- **Eyebrow** — mono-uppercase 11px, forest color, 0.18em tracking
- **Tabs** — horizontal underline tabs
- **Accordion** — FAQ disclosure pattern using `<details>`
- **Toast** — notification chip with dot + text + action link
- **Top-bar / Nav** — shared layout
- **Footer** — shared layout (complex, 5-col grid)
- **Ticker** — infinite horizontal marquee (Hero Landing)
- **Image placeholder** — striped SVG fallback with mono caption (use until real photography is delivered)

---

## Interactions & Behavior

- **Nav link hover** — bottom 1px border fades from transparent to `--charcoal`; active state uses `--forest`; transition `border-color 200ms ease`
- **Button hover** — primary swaps to forest bg; secondary inverts to charcoal bg + white text; 200ms ease
- **Card hover** — none by default; some cards show a subtle border-color darken to `--beige-300`
- **Footer link hover** — text color shifts `rgba(249,246,241,.85)` → `--gold`; arrow `.arr` fades in and slides right
- **Newsletter form submit** — `preventDefault`, clear input, swap button text to "✓ Subscribed" (no real backend yet — wire to your mailing service)
- **FAQ items** — native `<details>` open/close, with custom `summary` styling
- **Ticker** — CSS-only infinite scroll (`transform: translateX(0 → -50%)`, content duplicated, 60s linear infinite)

---

## Imagery & Assets

**All photography is currently striped SVG placeholders with mono-typed captions describing the shot needed** (e.g. "Styled bento, daylit linen surface — Top-down hero plate. Brand-cobranded packaging, single seasonal arrangement, no people.").

Replace each placeholder with the real photo when shot. Photography direction notes:
- Daylit, soft shadows, no harsh studio lighting
- Linen / paper / wood surfaces
- Single subject per shot, generous negative space
- No people in product hero shots
- 4:5 or 3:4 portrait crops for grid, 16:9 for hero

**Icons** are inline SVG, simple line work at 1.4–1.6 stroke. No icon library — copy the SVG markup from the HTML files as-is, or rebuild with `lucide-react` (closest match).

**Glyph (brand mark)** is built with CSS pseudo-elements on a `<div>` — see `.nav__glyph`, `.footer__brand-glyph`, `.brandmark__glyph`. Easy to port to an inline SVG component.

---

## State Management

Mostly static marketing site — minimal state needed.

- **Newsletter form** — local form state, POST to your mail service (Mailchimp / Resend / etc.)
- **Inquiry form** (For Brands / Contact) — local form state with validation, POST to a server route or form service (Formspree, Resend, custom API)
- **FAQ accordion** — native `<details>` keeps own state, no JS state needed
- **Mobile nav** — boolean open/closed when you build the hamburger
- **Ticker** — pure CSS, no state

---

## Files in This Bundle

```
design_handoff_sr_fab_tech_website/
├── README.md                       ← this file
├── tokens.css                      ← design tokens (port to tailwind config / CSS vars)
├── Hero Landing.html               ← homepage
├── Product Showcase.html           ← /products
├── For Brands.html                 ← /for-brands
├── Marketing Services.html         ← /marketing
├── About.html                      ← /about
├── Contact.html                    ← /contact  (canonical footer source)
└── design_system/                  ← internal documentation reference
    ├── index.html
    ├── 01-foundations.html
    ├── 02-typography.html
    ├── 03-color.html
    ├── 04-spacing.html
    ├── 05-components.html          ← all component patterns
    └── 06-brand.html               ← logo lockup + misuse rules
```

---

## Implementation Recommendations

1. **Stack:** Next.js 14+ App Router + Tailwind CSS + TypeScript. Use `next/font` for the 3 Google Fonts.
2. **Tokens:** Port `tokens.css` into `tailwind.config.ts` `theme.extend` (colors, spacing, fontFamily, boxShadow). Keep the CSS-variable layer for runtime override flexibility.
3. **Layouts:** One root `app/layout.tsx` for HTML shell + fonts. One marketing `app/(marketing)/layout.tsx` that wraps every page with `<Nav>` and `<Footer>`.
4. **Components:** Extract `Nav`, `Footer`, `Button`, `Input`, `Card`, `Eyebrow`, `Ticker`, `ImagePlaceholder` first. Then page-specific components.
5. **Forms:** Use `react-hook-form` + `zod`. Send to a `/api/inquiry` route that emails partners@srfabtech.co (Resend recommended).
6. **Routing:** Use the clean paths in **Site Architecture**, not `.html` filenames. Set up redirects in case anyone bookmarks the legacy URLs.
7. **Active nav state:** Read the pathname in the `Nav` component (`usePathname()`) and apply the `active` class.
8. **Accessibility:** All `<a>` and `<button>` have visible focus rings — add a `:focus-visible` outline using `--forest`. The footer social icons have `aria-label`s already; preserve them. FAQ uses native `<details>` which is keyboard-accessible by default.
9. **Don't ship the HTML files** — they are references. The production build should be a real Next.js/whatever app.
10. **Do not reintroduce the old "BentoForge" name anywhere.** Brand is **SR Fab Tech**.

---

## Open Questions / TBD

Things the design doesn't fully spec — flag with the design owner before implementing:

- **Mobile nav** — no hamburger menu was designed; pick a pattern consistent with the brand restraint (slide-down panel preferred over off-canvas drawer)
- **Form back-end** — which mail service?
- **Real domain** — `srfabtech.co` is used in copy; confirm before deploying
- **Cookie / consent banner** — none designed; add if required by jurisdiction
- **404 / 500 pages** — not designed; create using the same nav + footer + a serif H1 and small mono caption
- **Subpages linked from footer** that don't yet exist as full pages: "Classic 3-Comp", "Stackable Duo", "Executive Single", "Heritage program", "Partner portal", "The Journal", "Provenance", "Tours", "Careers", "Privacy", "Terms", "Imprint", "Press kit". Decide which to scaffold; the design system covers the patterns needed.
