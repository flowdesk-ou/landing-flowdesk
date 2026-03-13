# Flowdesk Site Redesign — Design Document

**Date:** 2026-03-13
**Goal:** Full redesign of all pages (homepage + Features, Pricing, About, Demo) in a modern Chatbeat/Monexa-inspired style with cohesive color palette.

## Design References

- **Chatbeat**: Clean top nav, bold centered hero, floating screenshot, whitespace-driven
- **Monexa**: Full-width colored sections, alternating tinted backgrounds, bold visual blocks
- **No floating decorative squares** — whitespace does the work

## Color Palette — Option A "Clean Blue"

| Role | Color | Usage |
|------|-------|-------|
| Primary | `#4E6AFF` | Buttons, links, logo accent, active states |
| Ink | `#0F1629` | Headings, dark hero/CTA backgrounds, nav bar |
| Surface | `#F4F6FA` | Alternating section backgrounds, hero backgrounds |
| Accent | `#10B981` | Primary CTA buttons (Book a Demo), success states |
| White | `#FFFFFF` | Cards, alternating sections, page background |

## CSS Custom Properties

```css
--primary: #4E6AFF;
--ink: #0F1629;
--surface: #F4F6FA;
--accent: #10B981;
--white: #FFFFFF;
--text: #33394C;
--text-muted: #6B7280;
--gradient-hero: linear-gradient(135deg, #0F1629 0%, #1a2440 50%, #4E6AFF 100%);
```

## Shared Components

### Header (all pages)
- Sticky, white background with subtle bottom border
- Logo left, nav links center (Features, Pricing, About), "Book a Demo" green CTA button right, language switcher
- Mobile: hamburger menu

### Footer (all pages)
- Dark ink (#0F1629) background
- Logo, nav links, contact info, language switcher
- Copyright line

### Bottom CTA Band (all pages except homepage)
- Full-width dark ink (#0F1629) background
- Centered headline + green CTA button
- Used as the final section before footer

## Page Designs

### Homepage (index.html)

1. **Hero**: Gradient background (#0F1629 → #4E6AFF), centered bold headline + subtitle, green CTA button, floating dashboard screenshot below
2. **Feature highlights**: 3 alternating sections (white / #F4F6FA), each with text on one side + screenshot on the other. Cover: tickets/kanban, receipts/invoicing, inventory
3. **Founder proof strip**: #F4F6FA background, Aigar's quote about revenue growth (€50k → €100k), link to kauplusrattapood.ee
4. **Pricing teaser**: White background, single card showing "€75/kuu" with key bullet points, CTA to pricing page
5. **FAQ accordion**: 5-6 most common questions, clean minimal style
6. **Dark bottom CTA**: Ink background, centered text + green button

### Features Page (features.html)

1. **Hero**: Centered headline + subtitle on #F4F6FA, no screenshot
2. **Sticky sub-nav**: Horizontal pill bar (Tickets, Receipts, Inventory, Bookings, Customers, Team, Analytics) sticks below header on scroll
3. **7 feature sections**: Alternating layout — odd: text left + screenshot right on white, even: screenshot left + text right on #F4F6FA. Each has title, paragraph, 4-6 bullet points with checkmark icons
4. **Bottom CTA band**: Dark ink background

### Pricing Page (pricing.html)

1. **Hero**: Centered headline + subtitle on #F4F6FA
2. **Two cards side by side**: Standard (white card, green CTA, blue border highlight) and Enterprise (navy card, white text, outline CTA)
3. **Value reframe**: Full-width #F4F6FA section, bold quote-style text ("Mida maksab sulle töökoja kaos?")
4. **Includes checklist**: 4-column grid of 12 items with checkmark icons on white
5. **FAQ accordion**: 7 pricing-specific questions
6. **Bottom CTA band**: Dark ink background

### About Page (about.html)

1. **Hero**: Centered headline on #F4F6FA
2. **Story section**: 3 paragraphs, clean readable layout (max-width ~700px centered) on white
3. **Proof section**: Full-width #F4F6FA band, revenue stat displayed large, link to kauplusrattapood.ee
4. **Mission section**: Short paragraph on white
5. **Bottom CTA band**: Dark ink background

### Demo Page (demo.html)

1. **Hero**: Centered headline + subtitle on #F4F6FA
2. **Two-column layout**: Left = "What to expect" (3 numbered steps), Right = Calendly inline embed
3. **Alternative contact**: Small section below with email/phone option
4. **Bottom CTA band**: Dark ink background

## Technical Details

- Vanilla HTML/CSS/JS — no frameworks
- Bilingual ET/EN via existing i18n system (data-i18n attributes + translations.json)
- Poppins font (Google Fonts, weights 400-800)
- IntersectionObserver for reveal-on-scroll animations
- Shared header/footer copy-pasted across pages (no templating)
- `data-page` attribute on `<body>` for active nav state
- Translations already exist in translations.json for all page content
- Existing script.js handles multi-page nav, i18n, FAQ accordion — no JS changes needed
