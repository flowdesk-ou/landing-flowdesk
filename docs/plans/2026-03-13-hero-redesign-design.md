# Hero Redesign — Design Document

**Goal:** Transform the static hero section into a modern, depth-rich experience with an animated mesh gradient background, dual CTAs with social proof, and a smooth entrance animation — using existing Flowdesk colors, fonts, and typography.

**Constraints:**
- Pure CSS only (no JS libraries, no canvas)
- Keep existing color scheme: `#4E6AFF`, `#10B981`, `#0F1629`, `#ACBDFB`
- Keep Poppins font, existing weight 900 titles and weight 300 subtitles
- Keep rotating hero text animation untouched
- Keep dashboard screenshot as-is
- All new text must have `data-i18n` attributes for i18n support

---

## 1. Animated Mesh Gradient Background

Replace the current static `--gradient-hero` radial gradient with an animated mesh of 3-4 soft color blobs that drift and morph continuously.

**Technical approach:** A dedicated `.hero-mesh` container with 3-4 pseudo-elements or child divs, each a large radial gradient with heavy CSS `filter: blur()`. Each blob animates `transform: translate() scale()` on a long cycle (15-25s) with `animation-timing-function: ease-in-out` and `infinite alternate`.

**Blob definitions:**

| Blob | Color | Size | Position | Blur | Cycle |
|------|-------|------|----------|------|-------|
| 1 | `#4E6AFF` (primary) | ~60vw | top-left | 100px | 20s |
| 2 | `#ACBDFB` (light blue) | ~50vw | center-right | 120px | 25s |
| 3 | `#10B981` (green accent) | ~35vw | bottom-right | 100px | 18s |
| 4 | `rgba(255,255,255,0.4)` | ~40vw | top-center | 80px | 22s |

**Base:** `background-color: #0F1629` (ink) on `.hero`.

**Layering (bottom to top):**
1. Ink base color
2. Mesh blobs container (`.hero-mesh`, `position: absolute`, `inset: 0`, `overflow: hidden`)
3. Noise texture overlay (existing `.hero::before`)
4. Content (`.hero-content`, `z-index: 2`)

**Performance:** Use `will-change: transform` on animated blobs. Blobs use `border-radius: 50%` and `opacity` to stay soft. The `mix-blend-mode` on noise stays `hard-light`.

---

## 2. Dual CTA Buttons

Add a secondary outline button alongside the existing green "Broneeri demo" button.

**HTML structure:**
```html
<div class="hero-actions">
  <a href="./demo.html" class="btn btn--accent btn--lg" data-i18n="nav.demo">Broneeri demo</a>
  <a href="./features.html" class="btn btn--outline btn--lg" data-i18n="hero.cta2">Vaata funktsioone</a>
</div>
```

The `btn--outline` style already exists in the stylesheet. No new button styles needed.

---

## 3. Social Proof Trust Line

A small text line below the CTA buttons providing reassurance.

**HTML:**
```html
<p class="hero-proof" data-i18n="hero.proof">14 päeva tasuta · Kaarti pole vaja · Seadista 5 minutiga</p>
```

**CSS:**
```css
.hero-proof {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  font-weight: 400;
  margin-top: 16px;
  letter-spacing: 0.02em;
}
```

---

## 4. Entrance Animation

The entire `.hero-content` block fades in with a subtle upward slide on page load.

```css
.hero-content {
  animation: heroFadeIn 0.8s ease-out both;
}

@keyframes heroFadeIn {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
}
```

No JavaScript needed — CSS animation fires on paint.

---

## 5. Responsive Considerations

- Mesh blobs scale with viewport (`vw` units) — no breakpoint changes needed
- At 768px: blobs naturally shrink, blur keeps them soft
- Trust line wraps naturally at narrow widths
- Dual CTAs stack vertically at 480px (existing `.hero-actions` flex-wrap handles this)

---

## 6. Files to Modify

| File | Changes |
|------|---------|
| `styles.css` | Remove `--gradient-hero`, add `.hero-mesh` + blob styles + keyframes, add `.hero-proof`, add entrance animation |
| `index.html` | Add `.hero-mesh` div, add secondary CTA button, add trust line |
| `assets/translations.json` | Add `hero.cta2` and `hero.proof` keys for et/en |

---

## What stays unchanged

- Rotating text animation (CSS keyframes + HTML structure)
- Dashboard screenshot (placement, sizing, responsive picture element)
- Noise texture overlay (stays layered on top of mesh)
- All other page sections
- Responsive breakpoints (existing rules sufficient)
