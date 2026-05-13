# Brand Assets — Image Manifest

> Reference list of all available photos in `brand_assets/photos/`. Use these for the Alpine Shop preview site. All are from Alpine Shop's current website.

## Hero / Editorial photos

| Filename | Description | Best use |
|---|---|---|
| `shop-hero-original.jpg` | Wide cinematic shot from current site hero — likely shop/outdoor scene | Homepage hero, About page header |
| `shop-exterior.jpg` | Alpine Shop building exterior in Sandpoint | About page, Contact page, "Visit Us" section |
| `summer-vibes.jpg` | Summer apparel/lifestyle scene | Shop page top, summer-season highlights |

## Category photos

| Filename | Description | Best use |
|---|---|---|
| `bikes.jpg` | Bike display inside the shop | Bikes category card on home, Bikes shop page |
| `apparel.jpg` | Apparel display | Apparel category card, Apparel shop page |
| `watersports.jpg` | Watersports gear | Watersports category card, Watersports shop page |

## Service & rentals

| Filename | Description | Best use |
|---|---|---|
| `service-shop.jpg` | Service shop header image | Services page hero |
| `tools.jpg` | Tools / tuning bench shot | Services page — tuning section |
| `rentals-hero.jpg` | Rentals page header image | Rentals page hero |

## Lifestyle gallery

| Filename | Description | Best use |
|---|---|---|
| `lifestyle-1.jpg` | Lifestyle/outdoor scene | Galleries, About page, ambient imagery |
| `lifestyle-2.jpg` | Lifestyle/outdoor scene | Galleries, About page, ambient imagery |
| `lifestyle-3.jpg` | Lifestyle/outdoor scene | Galleries, About page, ambient imagery |
| `lifestyle-4.jpg` | Lifestyle/outdoor scene | Galleries, About page, ambient imagery |

## Brand partner logos

All in `brand_assets/photos/` with `brand-` prefix. Use in the "trusted by" / brand partners grid section.

- `brand-arcteryx.png` — Arc'teryx
- `brand-norrona.png` — Norrøna
- `brand-vuori.png` — Vuori
- `brand-monsroyale.png` — Mons Royale
- `brand-billabong.png` — Billabong
- `brand-pivot.png` — Pivot Cycles
- `brand-santacruz.png` — Santa Cruz Bicycles
- `brand-specialized.png` — Specialized

### Display notes for brand logos
- Show all on a single row or 2-row grid in the "Trusted partners" / "In Town & on The Mountain" section
- Background: Cream (#F2EDE4) — logos are dark and need light background
- Generous spacing between logos (min 48px)
- Subtle hover: opacity 100% → 70%, smooth transition
- Section eyebrow: "TRUSTED PARTNERS" or "WE'RE PROUD TO CARRY"

## Usage rules

- **Always apply image treatment** per CLAUDE.md anti-generic rules: gradient overlay (`bg-gradient-to-t from-black/60`) for hero images, color treatment layer with `mix-blend-multiply` where appropriate
- **For dark hero sections:** the gradient overlay should be heavier (`from-black/80 via-black/40 to-black/30`) so cream text reads clearly
- **For category cards:** lighter overlay (`from-black/40 to-transparent`) plus the title sitting in the lower-left
- **Never stretch or distort images** — use `object-cover` consistently
- **Lazy load all non-hero images** — `loading="lazy"` attribute

## Note on what we're missing

These are placeholders/preview-quality. In a real production site:
- Higher-res versions of all of these (current Wix delivery downsized them)
- New photography commissioned: staff portraits, in-shop service photos, bootfitting in action
- Drone footage / video for hero possibilities
- Schweitzer location photos in winter
