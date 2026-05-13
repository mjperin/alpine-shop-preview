# CLAUDE.md — Alpine Shop Preview Site

## Project context

This is the **Alpine Shop preview website** — an unofficial portfolio piece built by Michael Perin after a job conversation with the Alpine Shop General Manager. Goal: blow them away with care, craft, and strategic thinking.

**Before doing anything else, read these files in `brand_assets/`:**
1. `brand_context.md` — Who Alpine Shop is, their positioning ("we're not another EVO"), voice, content, every real detail
2. `colors.md` — The palette (dark Charcoal + warm Cream + Forest, with restrained Ember accents)
3. `typography.md` — Fraunces (display serif) + Inter (sans). Type scale and rules.
4. `image_manifest.md` — What photos exist and what each is for

These four files are the source of truth. Everything else (this CLAUDE.md included) is execution guidance.

## Pages to build (multi-page site)

1. **Home** (`index.html`) — Hero → 3 category cards → "Since 1966" heritage → brand partners → 2 locations → real testimonial → footer
2. **Shop** (`shop.html`) — Category-led product browse. Curated, un-Shopify product cards.
3. **Services** (`services.html`) — Ski services (bootfitting first), bike services with real Sport Tune / Shop Service pricing, light watersports mention
4. **Rentals** (`rentals.html`) — Specialized Status 2 detail, call-to-reserve CTA, winter ski rental mention
5. **About** (`about.html`) — The 1966 story, Schweitzer connection, two-location story, testimonials
6. **Contact** (`contact.html`) — Both locations, maps, hours, click-to-call, contact form (non-functional)

Build pages **one at a time**. Home first, full screenshot/compare loop, then I approve before moving on.

## Must appear on every page

- **Disclaimer banner or footer**: *"Unofficial Preview — Built by Michael Perin as a demonstration. Not affiliated with or endorsed by Alpine Shop."*
- **Navigation** linking all 6 pages
- **Footer** with both location addresses, phones, hours, social links, tagline ("Now get outside & explore!"), © 2026 Alpine Shop disclaimer

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.
- **Read all four `brand_assets/` markdown files** at the start of every session.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly. Swap in placeholder content (images via `https://placehold.co/`, generic copy). Do not improve or add to the design.
- If no reference image: design from scratch with high craft (see guardrails below).

## Local Server
- **Always serve on localhost** — never screenshot a `file:///` URL.
- Start the dev server: `node serve.mjs` (serves the project root at `http://localhost:3000`)
- `serve.mjs` lives in the project root. Start it in the background before taking any screenshots.
- If the server is already running, do not start a second instance.

## Screenshot Workflow
- Puppeteer is installed at `C:/Users/mjper/AppData/Local/Temp/puppeteer-test/`. Chrome cache is at `C:/Users/mjper/.cache/puppeteer/`.
- **Always screenshot from localhost:** `node screenshot.mjs http://localhost:3000`
- For specific pages: `node screenshot.mjs http://localhost:3000/services.html services-v1`
- Screenshots are saved automatically to `./temporary screenshots/screenshot-N.png` (auto-incremented, never overwritten).
- Optional label suffix: `node screenshot.mjs http://localhost:3000 label` → saves as `screenshot-N-label.png`
- `screenshot.mjs` lives in the project root. Use it as-is

## Output Defaults
- **Multiple HTML files** (one per page) — overrides the single-file default for this project
- All styles **inline** (or in a shared `<style>` block per file) — no external stylesheets
- Tailwind CSS via CDN: `<script src="https://cdn.tailwindcss.com"></script>`
- **Tailwind config inline** — define custom colors (charcoal, cream, forest, ember, bark, stone, mist, ink) and fonts (display: Fraunces, sans: Inter) via the inline `tailwind.config = {...}` script block. See `colors.md` and `typography.md` for the exact config.
- Fonts via Google Fonts (Fraunces + Inter) — see `typography.md` for the exact link tag
- Real images from `brand_assets/photos/` — see `image_manifest.md`
- Mobile-first responsive — every page must work cleanly at 375px wide
- All product images and photos: lazy-loaded with `loading="lazy"`

## Brand Assets
- Photos: `brand_assets/photos/` — see `image_manifest.md` for what each is
- Brand logos: same folder, `brand-` prefix
- Always check the `brand_assets/` folder before designing. Use real Alpine Shop photos. Do not use Unsplash or placeholders if a real photo is available.

## Anti-Generic Guardrails
- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Use ONLY the custom palette in `colors.md`.
- **Shadows:** Never use flat `shadow-md`. Use layered, color-tinted shadows with low opacity. Example: `shadow: 0 1px 2px rgba(26,29,27,0.04), 0 8px 24px rgba(26,29,27,0.08)`.
- **Typography:** Fraunces for display, Inter for body. Never the same font for both. Tight tracking (`-0.03em`) on large headings, generous line-height (`1.7`) on body. Detailed in `typography.md`.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter for depth on hero sections.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing like `cubic-bezier(0.34, 1.56, 0.64, 1)` for entrances, `cubic-bezier(0.4, 0, 0.2, 1)` for normal transitions.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states. No exceptions.
- **Images:** Add a gradient overlay (`bg-gradient-to-t from-black/60`) on heroes and category cards. Color treatment layer with `mix-blend-multiply` where appropriate.
- **Spacing:** Intentional, consistent. Use a scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (px). No random Tailwind steps.
- **Depth:** Surfaces should have a layering system (base → elevated → floating), not all sit at the same z-plane.

## Content & voice rules (Alpine Shop-specific)

- **Voice:** Confident but warm. Plain English. Conversational. Slight dry humor occasional. Examples in `brand_context.md`.
- **Product copy on Shop page:** "Un-Shopify" — for each product: short conversational description, *"Why we carry it"* paragraph, *"Best for"* note, *"Pickup in store / Local delivery"* options with pickup as primary
- **Shipping/pickup framing:** Pickup-in-store = primary, free, same-day. Local delivery = secondary, low flat rate. Standard shipping = present but with honest "we recommend pickup if you're nearby" note
- **Never invent prices** for ski services — they're not publicly listed. Use "Starting at" / "Contact for quote" / "Book in-store" language. Bike service prices ARE listed and should be used as-is ($80 Sport Tune, $80/hr Shop Service).
- **Never invent staff names or photos.** TJ is mentioned on their site but with placeholder bio — don't make one up.
- **Use real testimonials** from `brand_context.md` (RT and Sherry B.). Don't fabricate others.
- **Use real product names** from real brands they carry (see `brand_context.md` for list)

## Hard Ruleso
- Do not use `transition-all`
- Do not use default Tailwind blue/indigo/anything outside the custom palette
- Do not use pure black `#000` or pure white `#FFF` — use Charcoal `#1A1D1B` and Cream `#F2EDE4`
- Do not fabricate Alpine Shop content not grounded in `brand_context.md`
- Do not skip the disclaimer banner / footer notice on any page
- Do not use generic stock photos when real Alpine Shop photos exist for that purpose
