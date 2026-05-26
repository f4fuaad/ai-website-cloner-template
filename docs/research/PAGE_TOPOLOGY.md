# Audemars Piguet Home — Page Topology

**URL:** https://www.audemarspiguet.com/com/en/home.html
**Viewport:** 1912x903 (CSS px, DPR 1.5)
**Total page height:** ~6254px (newsletter end at 5668 + footer 586)

## Layer Stack

| Layer | Element | Position | z-index | Height |
|-------|---------|----------|---------|--------|
| Cookie filter (hidden) | `.onetrust-pc-dark-filter.ot-hide` | fixed | 2147483646 | viewport |
| Header | `.ap-header.js-header` | fixed, top:0 | 60 | 120px |
| Main flow | `.ap-main-page` | static | auto | 5669px |
| Footer (overlapping) | `.ap-footer-main` | static (in 0-height parent) | auto | 586px |

## Body / Defaults

- Body bg: transparent (white visually)
- Body color: `rgb(255,255,255)` (overridden per section)
- Default font: `"Helvetica Neue Web", sans-serif` weight 300, line-height 1.49 (~23.84px / 16px)

## Sections (top → bottom)

### S0 — Hero (main video) — h≈903 (full viewport)
- **Selector:** `main > .ap-main-page > .hero` (first)
- **Type:** Full-viewport autoplay video hero
- **Content:** "Play" button overlay + (presumed headline) + AP logo center
- **BG:** dark video background, white text
- **Interaction:** scroll-driven (next section appears below)

### S1 — parsys[0] Hero "Experiences unveiling the secrets of watchmaking" — h=903
- **Selector:** `main .parsys > .hero:nth-child(1)`
- **Headline (Times Now italic):** "Experiences unveiling / the secrets of watchmaking"
- **Body:** "Explore the world of Haute Horlogerie at the AP Lab Geneva and through immersive Masterclasses, where creativity, passion and ingenuity converge."
- **CTAs:** "Discover the AP Lab" / "Discover the Masterclasses" (likely)
- **BG:** dark image (likely Manufacture / atelier imagery)

### S2 — parsys[1] Hero "Inside the Dream" — h=903
- **Selector:** `main .parsys > .hero:nth-child(2)`
- **Type:** Hero with embedded video Play button
- **Eyebrow:** "A Behind-the-Scenes Movie"
- **Headline (Times Now italic):** "Inside the Dream"
- **Body:** "Enter the world of Haute Horlogerie through the lens of the camera, …"
- **CTA:** "Play" (video)

### S3 — parsys[2] Carousel "Our 2026 novelties" — h=424
- **Selector:** `main .parsys > .carousel:nth-child(3)`
- **Layout:** horizontal scroll/carousel of watch product cards
- **Header:** "Our 2026 novelties" + "Explore our novelties" link
- **Cards seen:** "Établisseurs Galets — A sculptural timepiece inspired by the water-polished stones of the Vallée de Joux, shaped around the hand‑finished Calibre 3098. — Discover"
- **BG:** white/cream

### S4 — parsys[3] DualText "Crafting time since 1875" — h=536
- **Selector:** `main .parsys > .dualtext:nth-child(4)`
- **Type:** Two-column text/quote block
- **Headline (Times Now italic):** "Crafting time since 1875"
- **Body:** "Our craftsmanship thrives at the crossroads of tradition and innovation. Guided by the collective expertise of artisans across generations, every line, component and gesture brings aesthetic expression and technical …"

### S5 — parsys[4] Grid spacer — h=66 (decorative gap)

### S6 — parsys[7] TextImage "AP CHRONICLES" — h=569
- **Selector:** `main .parsys > .textimage:nth-of-type(2)` (textimage with content)
- **Layout:** Image left/right + text block
- **Eyebrow:** "AP CHRONICLES"
- **Body:** "Travel back in time and immerse yourself into Audemars Piguet's universe through enriched articles, technical sheets of models and calibres as well as exclusive anecdotes and archival footages uncovered by our Heritage team."
- **CTA:** "Discover"

### S7 — parsys[8] Carousel "Our Services" — h=352
- **Selector:** `main .parsys > .carousel:nth-of-type(2)`
- **Cards:**
  1. "Find your watch — Compare models to find your perfect timepiece. — Discover more"
  2. "Book an appointment — Experience our collections in person and receive expert watch servicing… — Discover more"
  3. "Online services — …"
- **BG:** light beige `#f6f5f3`

### S8 — parsys[9] TextImage "Find a boutique" — h=546
- **Headline:** "Find a boutique"
- **Body:** "We invite you to visit our AP Houses and boutiques to explore a variety of Audemars Piguet timepieces and receive expert watch servicing from our skilled professionals, by appointment or walk-in."
- **CTA:** "Explore all boutiques"

### S9 — Newsletter — h=478
- **Selector:** `.ap-main-page > .newsletter`
- **Headline:** "Get the Latest News"
- **Body:** "Be the first to receive the latest news on our brand, products and upcoming events."
- **Form:** email input + Subscribe button
- **BG:** dark (likely brand-color `#02291f`)

### S10 — Footer (.ap-footer-main) — h=586
- **BG:** `rgb(43, 79, 79)` ≈ palette `--color-palette-green24` (`#2b4f4f`)
- **Color:** white
- **Content:** AP logo, link columns (Watches / Our World / Stories / Services / About), social icons, region selector, legal/copyright

## Header (fixed)
- **h:** 120px, **fixed** top:0, z:60, transparent bg
- **Left cluster:** 150th Anniversary logo badge (link, w=53,h=45) + nav buttons: **Watches** | **Our World** | **Stories** | **Services**
- **Center:** AP logotype (wide horizontal logo, w=285, h=39) → `/etc.clientlibs/ap-com/ui/clientlibs/publish/resources/static/audemars-piguet-logo-white.svg`
- **Right cluster:** Search icon, Region/locale icon, Account/heart icon (3 icon links)
- **Theme:** white text on first hero (dark theme); switches when over light section

## Key CSS Tokens (extracted)

### Colors
```css
--color-brand-color: #02291f;       /* dark forest green */
--color-brand-green: #456148;
--color-enrichment-color: #31663a;
--color-white-gold: #c9b586;
--color-light-beige: #f6f5f3;
--color-palette-beige89: #e7e4df;
--color-palette-green24: #2b4f4f;   /* footer bg */
--color-grey-1-ui: #c4c4c4;
--color-grey-2-ui: #818181;
--color-grey-3-ui: #757575;
--color-grey-5-ui: #656565;
--color-grey-8-ui: #eee;
--color-gunsmoke: #8b8c8c;
--color-boulder: #757575;
--color-black: #000;
--color-white: #fff;
```

### Typography
```css
--font-family-primary: "Helvetica Neue Web", sans-serif;   /* body, UI */
--font-family-secondary: "Times Now", serif;               /* display headlines, italic */
--letter-spacing-lg: .2em;
--letter-spacing-md: .15em;
--letter-spacing-sm: .05em;
```

### Sizing/Radius
```css
--radius-2xs: 4px;
--radius-xs: 8px;
--radius-sm: 12px;
--radius-md: 16px;
--radius-lg: 24px;
--radius-xl: 32px;
--radius-2xl: 56px;
--border-width-sm: 1px;
--border-width-md: 2px;
--shadow-primary: 0 5px 15px 0 #00000010;
--shadow-secondary: 0 2px 4px 0 #00000030;
```

## Brand voice
- Headlines: Times Now ExtraLightItalic (display serif, italic) — e.g. "Inside the Dream", "Crafting time since 1875"
- Eyebrow labels: Helvetica Neue Web uppercase letterspaced — e.g. "AP CHRONICLES"
- Body: Helvetica Neue Web 300/400, generous line-height
