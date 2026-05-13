# Alpine Shop Color Palette

> **Aesthetic: premium, heritage, mountain-rooted.** Reference points: Arc'teryx and Norrøna for polish; Filson for warmth. Dark dramatic sections paired with warm cream content sections.

---

## Core palette

### Primary
- **Charcoal:** `#1A1D1B`   — deep near-black for hero sections, headers, navigation. NOT pure black.
- **Cream:** `#F2EDE4`      — warm off-white for content sections and contrast text on dark
- **Forest:** `#2D3F2E`     — deep evergreen — secondary backgrounds, accents

### Accent (use sparingly)
- **Ember:** `#B8472C`      — warm, restrained orange-red. Reserved for primary CTAs and rare emphasis. NOT bright.
- **Bark:** `#5A4632`       — warm brown for hover states, leather/wood feel

### Neutrals
- **Stone:** `#8A8A82`      — muted gray-brown for secondary text
- **Mist:** `#DDD8CE`       — subtle dividers, muted backgrounds, borders on cream
- **Ink:** `#0E0F0E`        — true deep contrast for body text on cream

---

## Usage rules

### Hero sections
- Background: Charcoal (#1A1D1B) or dark photo with gradient overlay (`bg-gradient-to-b from-black/40 via-black/20 to-black/70`)
- Headline: Cream (#F2EDE4)
- Body text: Cream at ~85% opacity

### Content sections (most of the site)
- Background: Cream (#F2EDE4)
- Headlines: Ink (#0E0F0E)
- Body text: Ink at ~88%
- Secondary text: Stone (#8A8A82)
- Dividers: Mist (#DDD8CE)

### Forest sections (occasional, for variety)
- Background: Forest (#2D3F2E)
- Text: Cream

### Buttons
- **Primary CTA:** Ember (#B8472C) background, Cream text. Hover: Bark (#5A4632).
- **Secondary CTA:** Cream background with 1px Ink border, Ink text. Hover: Cream fills with Ink/5%.
- **Tertiary / quiet CTA:** Underlined text only, Ink color. Hover: Ember.
- **On-dark CTA:** Cream background, Ink text. Hover: Mist.

### Critical
- ❌ Do NOT use default Tailwind blues, indigos, or any "tech-y" colors
- ❌ Do NOT use pure black `#000000` — use Charcoal `#1A1D1B`
- ❌ Do NOT use pure white `#FFFFFF` — use Cream `#F2EDE4`
- ❌ Avoid using Ember in more than one place per viewport — it should feel reserved
- ✅ The site should look like it could be a real outdoor brand catalog, not a tech product

---

## Tailwind config snippet

Since we're using Tailwind via CDN, customize via the inline config script in `index.html`:

```html
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          charcoal: '#1A1D1B',
          cream:    '#F2EDE4',
          forest:   '#2D3F2E',
          ember:    '#B8472C',
          bark:     '#5A4632',
          stone:    '#8A8A82',
          mist:     '#DDD8CE',
          ink:      '#0E0F0E',
        }
      }
    }
  }
</script>
```

Place this script tag immediately after the Tailwind CDN script tag in `<head>`.
