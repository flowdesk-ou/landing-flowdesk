# Pixelated Gradient Mesh — Design

## Goal
Replace the external colorflow.ls.graphics iframe in the homepage hero with a local canvas-based pixelated gradient mesh that animates smoothly.

## Architecture
- Offscreen canvas (full width, ~40 rows) → drawImage → Display canvas (full resolution)
- `imageSmoothingEnabled = false` creates the scanline/pixelation bands (~22px each)
- `requestAnimationFrame` loop drifts gradient centers via sine waves

## Color Palette (matched from colorflow embed)
- Base: deep navy `#0a0e27` → `#0F1629`
- Flow: teal/mint `#7ecfc0` → white `#e8eff5`
- Accent: warm orange-red `#e85d20` (bottom-right corner)
- Soft cyan glow `#5bb8b0` in mid-section

## Files
- **New**: `gradient-mesh.js` (~100-120 lines) — canvas rendering module
- **Edit**: `index.html` — replace iframe with canvas element, add script tag
- **Edit**: `styles.css` — replace `.hero-bg-iframe` with `.hero-bg-canvas`

## Scope
- Homepage hero only (no other pages)

## Performance
- Offscreen canvas keeps pixel ops cheap (~40 rows)
- rAF pauses automatically when tab is hidden
- No external dependencies
