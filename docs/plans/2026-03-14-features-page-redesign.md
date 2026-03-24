# Features Page Redesign

## Problem

The current features page has 7 identical sections, each with a headline + paragraph + 4-6 bullet points (~100 words per section, ~700 words total). Every section uses the same 50/50 text/image alternating layout. This creates a wall of text that nobody will read through.

Research into top SaaS companies (Stripe, Notion, Linear, Slack, Shopify, Vercel, Figma, Intercom) shows they use ~20-30 words per feature with no bullet lists — just a bold headline + single sentence + visual.

## Design

### Structure

1. **Hero** — keep as-is (headline + subtitle)
2. **4 Spotlight Features** — alternating left/right, each with short headline + one sentence + large visual
3. **3-column Compact Grid** — remaining features as cards (icon + bold title + single sentence)
4. **Bottom CTA** — keep as-is

### Removed

- Sticky subnav — removed entirely
- All bullet points — removed
- Long paragraph descriptions — replaced with single sentences
- ~70% text reduction (from ~700 to ~200 words)

### Spotlight Features (alternating sections)

| # | Feature | Headline (ET) | Headline (EN) | One-liner (ET) | One-liner (EN) |
|---|---------|---------------|---------------|-----------------|-----------------|
| 1 | Tickets | Iga töö jälgitud | Every job tracked | Loo töölehed sekunditega, lohista kanban-tahvlil vastavalt edenemisele. | Create tickets in seconds, drag them across your kanban board as work progresses. |
| 2 | Customers | Tunne oma kliente | Know your customers | Täielik teenuste ajalugu, kliendiportaal ja automaatsed kaardid — vähem kõnesid sulle. | Full service history, client portal, and automatic records — fewer phone calls for you. |
| 3 | Analytics | Numbrid, mis otsustavad | Numbers that decide | Käive, tulemuslikkus ja prognoosid — päeva, nädala või kuu kaupa. | Revenue, performance, and forecasts — by day, week, or month. |
| 4 | Invoicing | Arved klikkidega | Receipts in clicks | Koosta arved kataloogist, prindi või saada SMS — valmis. | Build invoices from your catalog, print or send SMS — done. |

### Compact Feature Grid (3-column cards)

| Feature | Title (ET) | Title (EN) | One-liner (ET) | One-liner (EN) |
|---------|------------|------------|-----------------|-----------------|
| Inventory | Ladu | Inventory | Laoseis uueneb automaatselt, hoiatused kui midagi otsa saab. | Stock updates automatically, alerts when something runs low. |
| Bookings | Broneeringud | Bookings | Planeeri ajad, muuda broneering tööleheks ühe klikiga. | Schedule appointments, convert to tickets with one click. |
| Team | Tiim | Team | Rollid, vahetused ja tulemuslikkus — igaüks näeb seda, mida peab. | Roles, shifts, and performance — everyone sees what they need. |

### Visual Approach

- Spotlight sections keep the existing alternating 50/50 layout but with drastically less text
- Compact grid uses equal-height cards with consistent padding
- Background alternation (white / surface) stays for visual rhythm
- Each spotlight section keeps its existing SVG illustration

### CSS Changes

- Remove `.features-subnav` styles
- Remove `.feature-bullets` and `.feature-bullet` styles
- Add `.feature-grid` — 3-column card layout for compact features
- Add `.feature-card` — card styles with title + one-liner
- Responsive: grid collapses to 1 column on mobile
