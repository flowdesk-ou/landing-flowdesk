# Font Pairing Design: Poppins + Inter

## Goal

Replace single-font (Poppins-only) approach with a Poppins + Inter pairing to improve readability and add typographic hierarchy.

## Font Assignment

| Element | Font | Weight |
|---------|------|--------|
| h1–h3 | Poppins | 700–900 |
| h4–h6 | Inter | 600–700 |
| Nav links | Inter | 500 |
| Body text | Inter | 400 |
| Buttons | Inter | 600 |
| Inputs/forms | Inter | 400 |
| Captions/small text | Inter | 400–500 |
| Proof stats (large numbers) | Poppins | 800 |
| Pricing card prices | Poppins | 800 |

## Loading Strategy

- Add Inter from Google Fonts: weights 400, 500, 600, 700
- Trim Poppins to: 700, 800, 900 (drop 300, 400, 500, 600)
- Net reduction in total font weight loaded

## Rationale

- Poppins stays where its geometric character shines — large display headings and numbers
- Inter takes over utility/body text — designed for screens with superior legibility at small sizes
- h4 is the natural crossover point where text size approaches body scale
- Nav in Inter keeps header clean and functional
