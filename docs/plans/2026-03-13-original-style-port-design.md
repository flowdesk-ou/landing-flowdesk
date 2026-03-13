# Original Style Port — Design Document

**Date:** 2026-03-13
**Goal:** Port visual styles from original flowdesk.ee to new multi-page design, keeping new color scheme.

## Color Scheme (unchanged)

```css
--primary: #4E6AFF;
--primary-hover: #3B54E0;
--ink: #0F1629;
--accent: #10B981;
--accent-hover: #0EA472;
```

## 1. Typography

- All headings: `font-weight: 900` (was 700-800)
- Hero title: 60px, `text-shadow: 5px 5px 20px rgba(78,106,255,0.31)`
- Section h2: 40px, weight 900, color `--ink`
- Feature h3: 40px, weight 900 (was 32px/700)
- FAQ question text: weight 900 (was 600)
- Body/description text: weight 300 (lighter, more contrast with bold headings)

## 2. Buttons — Brutalist Offset Shadow

```css
/* Primary CTA style */
.btn--accent {
  background: rgba(16,185,129,0.1);
  border: 1px solid var(--accent);
  color: var(--accent);
  box-shadow: 6px 6px 0px var(--accent);
  border-radius: 10px;
}
.btn--accent:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0px var(--accent);
}
.btn--accent:active {
  transform: translate(1px, 1px);
  box-shadow: 2px 2px 0px var(--accent);
}

/* Hero CTA (white variant) */
.hero .btn {
  background: rgba(255,255,255,0.1);
  border: 1px solid #fff;
  box-shadow: 6px 6px 0px #fff;
  color: #fff;
}
```

## 3. Border Radius

- Cards, pricing, FAQ items: `40px` (was 12-24px)
- Buttons: `10px` (was 8px)
- Keep `--radius-full: 40px` as main card radius

## 4. Card & Glassmorphism Style

```css
/* Standard card */
background: linear-gradient(180deg, rgba(255,255,255,0.25) -13%, rgba(255,255,255,0.89) 83%);
border: 1px solid #FFFFFF;
box-shadow: 0px 0px 40px 4px rgba(0,0,0,0.2), inset 0px 4px 10px rgba(255,255,255,0.3);
border-radius: 40px;
```

## 5. Section Backgrounds

- **Hero**: Radial gradient `radial-gradient(102.71% 126.37% at 15.53% 3.68%, #FFFFFF 0%, #ACBDFB 29.57%, #101833 97.12%)` adapted to our colors + noise.svg overlay
- **Feature sections**: Subtle radial gradient with purple/blue tint
- **Pricing section**: Radial gradient (white to primary)
- **CTA section**: Soft gradient with decorative pseudo-elements (large rounded rectangles)

## 6. Pricing Cards

- Light card: Glassmorphism gradient background, heavy shadow, 40px radius
- Dark card: `--ink` background, white text, same shadow + inset glow
- Price number: `font-size: 44px`, weight 900, color `--primary` (blue)
- Period text: weight 700, smaller
- Icon (72px) in top-right corner of card header
- Features list: `list-style: disc`, weight 300

## 7. FAQ Items

- Convert from line-separator to individual card items
- Each item: glassmorphism card style, 40px radius
- Hover: `translateY(-2px)` lift
- Active: stronger shadow
- Question padding: `24px 32px`
- Answer: border-top separator, slide-in animation

## 8. Hero — Rotating Text

- Static title line: "Lihtne ja mugav teenusehaldus"
- Rotating words below: cycle through "ladu ja müük", "ärianalüütika ja CRM", "broneeringud ja töölehed"
- White text with blue glow text-shadow
- 9s animation cycle, 3s per word
- Fade + translateY animation

## 9. Hero Background

- Radial gradient adapted to our palette
- Noise texture overlay (assets/noise.svg exists) with `mix-blend-mode: hard-light`, opacity 0.3
- Remove the bottom white gradient fade

## 10. Shadow Tokens

```css
--shadow-card: 0px 0px 40px 4px rgba(0,0,0,0.2), inset 0px 4px 10px rgba(255,255,255,0.3);
--shadow-btn: 6px 6px 0px;
--shadow-text: 5px 5px 20px rgba(78,106,255,0.31);
```

## Files to Modify

1. `styles.css` — All style changes
2. `index.html` — Hero rotating text markup
3. `pricing.html` — Pricing card structure updates (icons, layout)
4. `features.html` — May need minor class adjustments
5. `about.html` — Minor class adjustments
6. `demo.html` — Minor class adjustments

## Out of Scope

- No content/copy changes
- No new pages
- No JavaScript logic changes (except rotating text animation)
- No color scheme changes
