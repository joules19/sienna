# The Phone Shop — Design System

## Overview

**The Phone Shop** is a retail brand selling phones and mobile accessories. The brand identity is bold, high-contrast, and retro-modern — built around a striking black-and-yellow palette with a distinctive inline striped wordmark.

### Sources
- **Logo:** `assets/logo.png` — provided PNG wordmark
- **Brand color:** `#FFC107` (amber yellow) + black, provided by the team
- No codebase or Figma file was attached; this design system was built from the logo asset and brand color specification.

---

## CONTENT FUNDAMENTALS

**Tone:** Direct, punchy, confident. The Phone Shop is a no-nonsense retailer — copy is short, impactful, and action-oriented. Think: "Best deals. Best phones. Full stop."

**Voice:**
- Friendly but not cutesy
- Confident without being arrogant
- Speaks *to* the customer ("you / your"), not at them
- Uses "we" for the shop's perspective ("We stock every flagship")

**Casing:**
- Headlines: Title Case or ALL CAPS for maximum impact
- Body copy: Sentence case
- CTAs: ALL CAPS (e.g. "SHOP NOW", "SEE ALL DEALS")

**Emoji:** Not used in formal brand contexts. May appear informally in social media.

**Vibe:** Bold, retro-modern retail energy. Think record shop meets tech boutique — knowledgeable, cool, unpretentious.

**Example copy:**
- "The latest phones. Unbeatable prices."
- "SHOP NOW"
- "Find your next phone."
- "We've got every flagship, every network, every budget."

---

## VISUAL FOUNDATIONS

### Colors
- **Primary Yellow:** `#FFC107` — main brand accent, used for CTAs, highlights, tags
- **Black:** `#0D0D0D` — primary text, backgrounds, logo
- **White:** `#FFFFFF` — backgrounds, reversed text
- **Yellow Dark:** `#E6AC00` — hover/pressed state for yellow elements
- **Yellow Light:** `#FFD54F` — tints, subtle backgrounds
- **Gray 100:** `#F5F5F5` — light backgrounds
- **Gray 300:** `#E0E0E0` — borders, dividers
- **Gray 600:** `#757575` — secondary text
- **Gray 900:** `#212121` — near-black text

### Typography
- **Display/Logo font:** *Bungee Inline* (Google Fonts) — the inline-striped bold sans used in the wordmark. Use for headlines and hero text only.
- **Headline font:** *Bungee* (Google Fonts) — the solid bold companion to Bungee Inline. For section headers, cards, labels.
- **Body font:** *Barlow* (Google Fonts) — clean, slightly condensed sans for body text, UI, and metadata.
- **Mono font:** `monospace` system font for specs, model numbers, pricing details.

### Spacing
- Base unit: `8px`
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px

### Backgrounds
- Primarily flat: black or white
- Yellow used as full-bleed section backgrounds for high-impact CTAs
- No gradients, no textures
- Grid or stripe patterns may echo the logo's inline aesthetic

### Cards
- Sharp corners (border-radius: 0) for a bold, no-nonsense look
- 2px black border, or drop shadow: `4px 4px 0px #0D0D0D`
- Background: white or yellow
- Dense padding (16–24px)

### Borders & Radius
- Minimal radius: `0px` to `4px` max
- 2px solid black borders on interactive elements

### Shadows
- Hard offset shadow: `4px 4px 0 #0D0D0D` — retro/comic feel
- No soft blurs

### Hover States
- Buttons: shift shadow to `2px 2px 0`, translate element `2px 2px` (press-in effect)
- Color: yellow → yellow-dark (`#E6AC00`)
- Links: underline appear

### Press/Active States
- Translate `4px 4px`, shadow collapses to `0`

### Animation
- Minimal: short, snappy transitions (100–150ms)
- Easing: `ease-out` or linear
- No bounces or springs — keep it sharp

### Imagery
- Product photography: clean, white/light backgrounds
- High contrast, well-lit
- No heavy filters or grain
- Color grading: neutral to slightly warm

### Iconography
- See ICONOGRAPHY section below

---

## ICONOGRAPHY

No custom icon font was provided. The brand's retro-bold aesthetic pairs well with **solid/filled icons**. Recommended: [Lucide Icons](https://lucide.dev/) (via CDN) for UI — clean, consistent stroke weight.

- **Usage:** Lucide icons loaded from CDN (`lucide.dev`)
- **Style:** Stroke icons, 2px weight, black or white depending on background
- **Size:** 20px (UI), 24px (feature), 32px (hero)
- **Emoji:** Not used as icons in brand contexts

Assets:
- `assets/logo.png` — main wordmark (black on transparent)

---

## FILE INDEX

```
README.md                        ← This file
SKILL.md                         ← Agent skill descriptor
colors_and_type.css              ← CSS custom properties for colors & type
assets/
  logo.png                       ← Brand wordmark
preview/
  colors-primary.html            ← Primary color swatches
  colors-semantic.html           ← Semantic color tokens
  type-display.html              ← Display typography specimen
  type-body.html                 ← Body type scale
  spacing-tokens.html            ← Spacing + radius tokens
  shadows.html                   ← Shadow system
  button-states.html             ← Button component states
  cards.html                     ← Card components
  badges-tags.html                ← Badges and tags
  logo-brand.html                ← Logo display
ui_kits/
  website/
    README.md
    index.html                   ← Interactive website prototype
    Header.jsx
    Hero.jsx
    ProductCard.jsx
    Footer.jsx
```
