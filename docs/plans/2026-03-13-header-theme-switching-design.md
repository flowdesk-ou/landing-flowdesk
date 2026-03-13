# Header Theme Switching Design

## Problem

The fixed header uses a scroll-position-based toggle (`header-scrolled` at 50px) to switch between white and dark text. This doesn't account for the actual background color of the section behind the header, causing readability issues on pages with alternating light/dark sections.

## Solution

Replace the scroll-position logic with an IntersectionObserver that detects which section is behind the header and applies the appropriate theme class.

## How It Works

1. Each `<section>` gets a `data-header-theme="light"` or `"dark"` attribute based on its background
2. An IntersectionObserver watches all themed sections with a `rootMargin` matching the header height (72px) — only detecting what overlaps the header zone
3. When a section enters the header zone, JS sets `.header-on-dark` or `.header-on-light` on the `<header>` element
4. CSS transitions (0.3s ease) handle smooth crossfade between states

## CSS Changes

- Remove `.header-scrolled` styles and replace with `.header-on-light` and `.header-on-dark`
- `.header-on-light`: dark text, dark logo filter, dark hamburger lines, light-tinted glassmorphic background
- `.header-on-dark`: white text, white logo, white hamburger lines, dark-tinted glassmorphic background
- All color properties get `transition: 0.3s ease`

## JS Changes

- Remove the `header-scrolled` scroll listener
- Add IntersectionObserver with `rootMargin: "0px 0px -calc(100% - 72px) 0px"` to observe only the header zone
- On intersection, read `data-header-theme` from the entering section and apply corresponding class

## Section Mapping

### index.html
| Section | Theme |
|---------|-------|
| Hero | dark |
| Feature Highlights | light |
| Founder Proof Strip | dark |
| Pricing Teaser | light |
| FAQ | light |
| Bottom CTA | light |
| Footer | dark |

### Other pages (features, pricing, about)
Same pattern: dark backgrounds get `dark`, light/white backgrounds get `light`.

## Mobile

Same logic applies — hamburger icon lines and all header elements adapt based on section theme.
