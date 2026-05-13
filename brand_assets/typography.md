# Alpine Shop Typography

> **Pairing: established serif display + clean modern sans.** Signals heritage + premium. Both fonts are free on Google Fonts.

---

## Font choices

### Display / Headlines
**Fraunces** — A modern serif with subtle warmth. Heritage feel without being old-fashioned. Used in publications like Apple and high-end magazine sites.
- Weights to load: 400, 600, 700, 900
- Use for: H1, H2, hero headlines, large quotes

### Body / UI
**Inter** — The standard for premium digital products. Optimized for screens, neutral, confident.
- Weights to load: 400, 500, 600, 700
- Use for: H3-H6, body text, navigation, buttons, captions

### Accent / Tagline (optional)
**Fraunces with `wonk` axis** for occasional flourish in pull quotes or large numerals. Used very sparingly.

---

## Load via Google Fonts

Add to `<head>` of every page:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700;9..144,900&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

---

## Type scale (apply in Tailwind config)

```html
<script>
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          display: ['Fraunces', 'Georgia', 'serif'],
          sans:    ['Inter', 'system-ui', 'sans-serif'],
        }
      }
    }
  }
</script>
```

Then use as:
- `font-display` for serif headings
- `font-sans` for everything else (default)

---

## Typographic rules

### Hero headline (H1)
- Font: `font-display` (Fraunces)
- Weight: 600 or 700 (NOT 900 except very rare cases)
- Size: 64-96px on desktop, 40-56px on mobile
- Tracking (letter-spacing): `-0.03em`
- Line-height: `1.05`

### Section headline (H2)
- Font: `font-display` (Fraunces)
- Weight: 600
- Size: 40-56px
- Tracking: `-0.025em`
- Line-height: `1.1`

### Subsection (H3)
- Font: `font-sans` (Inter)
- Weight: 600
- Size: 20-24px
- Tracking: `-0.01em`
- Line-height: `1.3`

### Body
- Font: `font-sans` (Inter)
- Weight: 400
- Size: 17-18px
- Line-height: `1.7` (generous — premium feel)
- Max paragraph width: 65ch

### Small / UI / Caption
- Font: `font-sans` (Inter)
- Weight: 500
- Size: 13-14px
- Tracking: `0.05em` (slightly opened up)
- Often UPPERCASE for labels (e.g., "EST. 1966", "SINCE 1966", "VISIT US")

### Eyebrow / Kicker labels (above headings)
- Font: `font-sans` (Inter)
- Weight: 600
- Size: 12-13px
- Tracking: `0.15em`
- UPPERCASE
- Color: Stone (#8A8A82) or Ember (#B8472C)
- Examples: "SINCE 1966", "OUR SERVICES", "VISIT THE SHOP"

---

## Special treatments

### The "1966" number
When showing the founding year as a hero stat, use Fraunces 900 weight at very large size (120-200px). Treat it like a badge of honor. Often paired with a small eyebrow label "SERVING SANDPOINT SINCE".

### The "100+ years" stat
Same treatment as "1966". Big Fraunces numeral with small descriptive text. *"100+ years"* "OF COMBINED BOOTFITTING EXPERIENCE."

### Pull quotes / testimonials
Fraunces 400, italic. Large quotation marks in Ember or Stone. Attribution in Inter 500 UPPERCASE with tracking.

---

## Do nots

- ❌ Don't use system fonts as fallback for headings — Fraunces specifically
- ❌ Don't go above Fraunces weight 700 except for the special "1966" / "100+" stat treatments
- ❌ Don't tighten body text tracking — body stays at default
- ❌ Don't use Inter for hero headlines — always Fraunces
- ❌ Don't use ALL CAPS for body text or for long headings — only short labels (3-5 words max)
