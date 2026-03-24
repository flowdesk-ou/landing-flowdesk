# Analytics Scroll Animation — Design

## Overview
Replace the static SVG image in the "Numbrid, mis otsustavad" section on features.html with an animated analytics dashboard preview. The animation simulates scrolling through the analytics page content.

## Structure
- Container styled as an app window (rounded corners, shadow), reusing `feature-media--screen` patterns
- **Fixed sidebar** (left): dark navy HTML/CSS mimicking the app's navigation — stays static, stays crisp
- **Scrolling content viewport** (right): clips a tall stitched screenshot image that auto-scrolls vertically

## Image
- Stitch the 4 analytics screenshots' content area (sidebar cropped out) into one tall image
- Apply `filter: blur(1.5px)` to obscure real client names/data while keeping layout, colors, and charts readable
- Save as WebP for performance

## Animation
- CSS `@keyframes`: scroll down over ~8s → pause 2s → scroll back up ~8s → pause 2s → loop
- Triggered via existing IntersectionObserver (`animation-play-state: paused` until `.is-visible`)
- Smooth `transform: translateY()` for 60fps performance

## Sidebar
- Pure HTML/CSS, not part of the blurred image
- Colored rectangles and dots mimicking nav items — no real text
- Matches the dark navy (#1e2a4a or similar) from the screenshots

## Responsive
- Scales proportionally on mobile via existing `feature-media` responsive styles
- Sidebar can be hidden on very small screens if needed

## Files
- `features.html` — replace `<img>` in analytics section with new markup
- `styles.css` — add animation styles (~60 lines)
- `assets/analytics-scroll.webp` — stitched content-area screenshot

## Data Privacy
- Light global blur (1.5px) on the scrolling image ensures no real client data is readable
- Sidebar is rebuilt as generic HTML — no real navigation text
