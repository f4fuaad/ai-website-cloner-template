# Audemars Piguet — Behaviors Bible

## Global

- **Smooth scroll:** native (no Lenis/Locomotive detected)
- **DPR:** 1.5 (renders at 1.5× screen pixels but layout in CSS px)
- **Body color:** transparent bg, white default text (sections override per theme)

## Header (fixed)

- **Position:** `position: fixed; top: 0; z-index: 60; height: 120px`
- **Background:** transparent over hero (dark theme); becomes white/solid when scrolled past dark sections OR over light sections
- **Color theme switch:**
  - On dark hero: logo `audemars-piguet-logo-white.svg` (white)
  - On light section: logo `audemars-piguet-logo.svg` (black)
  - Mechanism: site uses `--dark-theme` variant images activated when an `IntersectionObserver` detects the section under the header is light-themed
- **Right icons:** Search (22w x 26h), Locale (19w x 26h), Account (24w x 26h) — at x=1681,1731,1776 (right padding ~95px)
- **Anniversary badge (left):** 53x45 link to 150th anniversary site
- **Nav links spacing:** Watches, Our World, Stories, Services horizontal, gap ~20px between

## Hero S0 (main video)

- **Type:** Full-viewport (`100vh`) autoplay+loop+muted background video
- **Play overlay:** small "Play" affordance — toggles full-sound playback
- **Headline:** centered (Times Now italic display)
- **Behavior:** as user scrolls, S1 reveals beneath; possible parallax

## S1, S2 — Editorial Heroes ("Experiences", "Inside the Dream")

- **Type:** full-viewport hero with overlaid headline/CTAs
- **Background:** image or video
- **Reveal animation:** likely fade-in of text on scroll-into-view (IntersectionObserver, opacity 0 → 1, delay stagger 100-200ms between elements)
- **Heading:** Times Now italic, ExtraLight, large display size (~64-96px)
- **CTAs:** outline pill buttons "Discover the X"

## S3 — Novelties Carousel

- **Library:** Swiper.js (CSS vars `--swiper-theme-color`, `--swiper-navigation-size: 44px`)
- **Visible cards:** ~3-4 at desktop
- **Card:** image + product name + tagline + Discover link
- **Nav:** prev/next arrows
- **Drag/swipe enabled** on touch

## S4 — Crafting since 1875

- **Layout:** two-column text/eyebrow + headline + CTA
- **Type:** static editorial block
- **Headline:** Times Now italic display

## S6 — AP Chronicles

- **Layout:** horizontal split: image one side, text the other
- **Eyebrow:** "AP CHRONICLES" (uppercase letterspaced)
- **CTA:** "Discover" pill

## S7 — Services Carousel

- **Layout:** Swiper of 3 service cards on light beige bg
- **Card:** icon/image top + title + description + "Discover more" link

## S8 — Find a boutique

- **Layout:** image full-bleed with text overlay or two-column
- **CTA:** "Explore all boutiques"

## S9 — Newsletter

- **Type:** email signup form
- **BG:** dark (brand-color `#02291f`)
- **Field:** email input + Subscribe button

## S10 — Footer

- **BG:** dark teal `#2b4f4f` (palette green24)
- **Layout:** multi-column links + region/language selector + social icons + legal

## Carousel implementation

- Library: Swiper (CSS vars present in stylesheet)
- For clone: use `swiper` npm package OR a CSS scroll-snap implementation

## Lazy loading

- Many components have `ap-lazy-content` class — IntersectionObserver triggers React init
- Hidden CMS placeholders (textimage i=5, dualtextimage i=6) render h=0 → skip in clone

## Responsive (estimate; verify in QA)

- **Desktop ≥1024px:** full nav, multi-column layouts
- **Tablet 640-1023:** condensed nav, 2-column → 1-column transitions
- **Mobile <640:** hamburger nav, stacked single column

## Hover states (typical pattern)

- Pill buttons: bg lightens/inverts on hover, transition 0.2s ease
- Carousel arrows: opacity 0.7 → 1.0 on hover
- Links: underline appears on hover (or color shift to white-gold `#c9b586`)
