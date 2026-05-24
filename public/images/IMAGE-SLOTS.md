# SR Fab Tech — Image Slots

Drop your files into the paths below. Next.js will pick them up automatically on the next `dev` reload or `build`.
The site degrades gracefully to the striped placeholder when a file is absent.

---

## Recommended minimum dimensions & file format

| Slot | File path | Aspect | Min size | What to show |
|------|-----------|--------|----------|--------------|
| Home hero | `hero/home-hero.jpg` | 5 : 7 | 800 × 1120 px | Top-down product shot, daylit linen surface, branded bento, no people |
| About workshop | `hero/about-workshop.jpg` | 6 : 5 | 900 × 750 px | Workshop floor, mid-morning daylight, hands at work on a lid — no faces |
| Classic 3-Compartment | `products/classic-bento.jpg` | 4 : 5 | 600 × 750 px | Clean top-down, white background or linen, product centred |
| Stackable Duo | `products/stackable-duo.jpg` | 4 : 5 | 600 × 750 px | Both tiers visible, fabric tie, top-down or 3/4 angle |
| Executive Single | `products/executive-single.jpg` | 4 : 5 | 600 × 750 px | Walnut-edge bento, engraving detail, no people |
| Founder portrait | `team/sundar-raman.jpg` | 1 : 1 | 400 × 400 px | Professional headshot — **square crop**, will be clipped to circle |
| Manufacturing head portrait | `team/karthik-subramanian.jpg` | 1 : 1 | 400 × 400 px | Same style as above |
| Partnerships lead portrait | `team/meera-thangavel.jpg` | 1 : 1 | 400 × 400 px | Same style as above |
| Marina launch testimonial | `marketing/marina-launch.jpg` | 4 : 5 | 600 × 750 px | Top-down, daylit, branded carton open, lid askew, single arrangement, no people |
| Corporate gifting | `for-brands/gifting.jpg` | 3 : 2 | 600 × 400 px | Gift-wrapped bento box, ribbon, premium setting |
| Meal prep brands | `for-brands/meal-prep.jpg` | 3 : 2 | 600 × 400 px | Stacked bento boxes ready for delivery, clean kitchen backdrop |
| Restaurant chains | `for-brands/restaurant.jpg` | 3 : 2 | 600 × 400 px | Restaurant counter / plating scene with bento |
| Lifestyle & wellness | `for-brands/lifestyle.jpg` | 3 : 2 | 600 × 400 px | Slow-living/mindful-eating scene — natural materials, no clutter |
| Facility overview | `facility/workshop-floor.jpg` | 3 : 2 | 1200 × 800 px | Wide-angle shot of the Thirumudivakkam workshop floor, four finishing lines, daylight casting over organized wood stocks — no faces |

---

## Tips

- **Format**: JPEG is fine for photos. Use WebP for best file-size. Next.js auto-converts to AVIF/WebP on delivery anyway.
- **File names matter**: use the exact file names in the table above (lowercase, hyphens, `.jpg`).
- **Missing files**: if a file isn't there yet, the component shows the striped placeholder — nothing breaks.
- **After dropping files**: restart `next dev` (or it hot-reloads) and do a hard-refresh (Ctrl + Shift + R).
