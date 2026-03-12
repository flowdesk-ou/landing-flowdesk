# Flowdesk Multi-Page Expansion — Design Document

**Date:** 2026-03-12
**Context:** Adding 4 new pages to the existing single-page Flowdesk landing site. Homepage stays unchanged.

---

## Scope

- **Homepage (index.html):** No changes. Current content, structure, and styling stay as-is.
- **New pages:** Features, Pricing, About, Demo
- **Tech stack:** Same vanilla HTML/CSS/JS — no frameworks, no build tools

---

## Content & Copy Rules

### Estonian Writing Style (CRITICAL)

All Estonian copy must match the tone of the existing frontpage translations. The Estonian must sound like natural spoken Estonian, not translated-from-English marketing copy.

**Do:**
- Short, clear sentences
- Direct address ("sinu", "sa")
- Practical, no-nonsense language
- Keep Estonian terms where natural: "töökäsu", "laoseis", "tööleht", "kanban"
- Keep English terms where Estonians actually use them: CRM, SSO, QR, SMS
- Conversational tone — shop owner talking to another shop owner

**Don't:**
- Translated-sounding phrases
- Marketing superlatives ("revolutsiooniline", "maailmaklassi")
- AI vocabulary: "sujuvalt integreeritud", "võimaldab", "optimeerib"
- Overly formal business Estonian
- Em dash overuse, rule-of-three patterns

### English Copy
- Same principles: direct, practical, outcome-focused
- No AI-sounding words: avoid "revolutionize", "empower", "seamlessly", "leverage"
- Specific numbers over vague claims

---

## Navigation Changes

### Header Nav Update
- Current hash-anchor links become page links on non-homepage pages
- On homepage: nav items still scroll to sections (existing behavior unchanged)
- New nav items: Funktsionaalsus (Features), Hinnakiri (Pricing), Meist (About), Broneeri demo (Book a Demo)
- Each new page sets `data-page` attribute on `<body>` for active nav highlighting
- Header/footer HTML copy-pasted to each page (no templating)

---

## Page 1: Features (features.html)

### Purpose
Show detailed proof of capability. Visitors who want to know "what exactly does this do?" before booking a demo.

### Structure

**Hero section**
- Headline: outcome-focused, not "our features"
- ET: "Kõik, mida su töökoda vajab"
- EN: "Everything your workshop needs"

**Anchor navigation bar**
- Sticky row of 7 links for quick jumps between sections
- Links: Töölehed, Arved, Ladu, Broneeringud, Kliendid, Tiim, Analüütika

**7 workflow sections — alternating image/text layout:**

1. **Service Tickets & Workshop (Töölehed ja töökoda)**
   - Intake forms, kanban drag-and-drop, QR codes, comments, mechanic assignment, archive
   - Screenshot: kanban board

2. **Receipts & Invoicing (Arved ja arveldamine)**
   - Receipt builder, thermal + A4 printing, VAT, SMS notifications, quick sales
   - Screenshot: receipt builder

3. **Inventory Management (Laohaldus)**
   - Stock tracking, auto-deduction, low stock alerts, barcode search, categories
   - Screenshot: inventory list

4. **Bookings & Calendar (Broneeringud ja kalender)**
   - Appointment scheduling, calendar view, booking-to-ticket conversion, duration options
   - Screenshot: calendar view

5. **Customer Database & Client Portal (Kliendibaas ja kliendiportaal)**
   - CRM, service history, client self-service portal with repair status tracking
   - Screenshot: customer detail view

6. **Team Management & Scheduling (Tiimihaldus ja graafik)**
   - Roles (admin/manager/worker/client), shift planning, performance tracking
   - Screenshot: team scheduler

7. **Analytics & Reporting (Analüütika ja aruandlus)**
   - Revenue by period, service type breakdown, mechanic earnings, revenue split model
   - Screenshot: analytics dashboard

**Each section includes:**
- Outcome-focused headline (not feature name)
- 4-6 bullet points describing what it does in practical terms
- Product screenshot
- Mini-CTA: "Broneeri demo, et näha seda päriselt" / "Book a Demo to See This in Action"

**Bottom CTA section**
- "Vaata kõike päriselt" / "See it all in action"
- Book a Demo button

---

## Page 2: Pricing (pricing.html)

### Purpose
Transparent pricing builds trust. Remove the "how much does it cost?" objection.

### Structure

**Hero section**
- ET: "Lihtne hinnakiri. Üllatusi ei ole."
- EN: "Simple Pricing. No Surprises."
- Subheadline about flat per-location rate

**Two pricing cards side by side:**

| Standard | Enterprise |
|----------|-----------|
| €75/kuu asukoha kohta | Kohandatud hind |
| Kõik funktsioonid | Mitme filiaali haldus (5+) |
| Piiramatu arv kasutajaid | Prioriteetne tugi |
| 100 SMS/kuus kaasa arvatud | Kohandatud integratsioonid |
| Lisa-SMS: €0.10/tk | Eraldi onboarding |
| E-posti tugi | SLA garantii |
| 14 päeva tasuta prooviaeg, kaarti pole vaja | "Võta ühendust" |
| CTA: "Broneeri demo" | CTA: "Võta ühendust" |

**Value reframe section**
- ET: "Mida maksab sulle töökoja kaos iga kuu? Üks ununenud remont siin, üks kaotatud klient seal. €75 on vähem kui ühe kaotatud töö hind."
- EN: "What's workshop chaos costing you every month? A forgotten repair here, a lost customer there. €75 is less than one lost job."

**What's included — visual checklist grid**
- All features with checkmarks: tickets, kanban, receipts, inventory, bookings, CRM, analytics, SMS, client portal, QR codes, team management, multi-language

**Pricing FAQ (7 items)**
1. Mis on "asukoht"? / What counts as a location?
2. Kas saan igal ajal tühistada? / Can I cancel anytime?
3. Mis juhtub pärast prooviperioodi? / What happens after the trial?
4. Kuidas SMS arveldamine töötab? / How does SMS billing work?
5. Kas mu andmed on turvalised? / Is my data secure?
6. Kas pean midagi paigaldama? / Do I need to install anything?
7. Mis keeles Flowdesk töötab? / What languages are supported?

**Bottom CTA**
- "Alusta 14-päevast tasuta prooviperioodi" / "Start your 14-day free trial"
- Book a Demo button

---

## Page 3: About (about.html)

### Purpose
Build trust through founder credibility. "Built by someone like you" is the strongest differentiator.

### Structure

**Hero section**
- ET: "Ehitatud töökoja omaniku poolt, töökoja omanikele"
- EN: "Built by a Shop Owner, for Shop Owners"

**The Story section**
- Aigar's journey running Kauplusrattapood.ee
- The chaos before: paper notes, WhatsApp, forgotten repairs, evenings doing admin
- The breaking point that led to building something
- Building Flowdesk to solve his own problems first
- The result: €50k to €100k revenue, organized workshop, happy customers
- Authentic photo of Aigar / the shop (placeholder until real photo provided)

**The Proof section**
- Kauplusrattapood.ee as live case study
- Before/after: chaos vs. organized
- Link to the real shop for verification

**Mission section**
- "Tuua see muutus igasse töökotta" / "Bring that transformation to every repair shop"
- Not a software company guessing — a shop owner who knows the pain

**CTA section**
- ET: "Lase mul näidata, mida Flowdesk su töökoja jaoks teha saab"
- EN: "Let me show you what Flowdesk can do for your shop"
- Book a Demo button

---

## Page 4: Demo (demo.html)

### Purpose
Convert interested visitors into booked demos. Remove friction.

### Structure

**Hero section**
- ET: "Vaata Flowdeski töös"
- EN: "See Flowdesk in Action"
- Subheadline: "15 minutit, mis võivad muuta su töökoja tööd" / "15 minutes that could change how you run your shop"

**What to expect — 3 items**
1. Vaatame su praegust töövoogu koos / We look at your current workflow together
2. Näitan, kuidas Flowdesk seda lahendab / I show you how Flowdesk handles it
3. Küsi mida tahad — survet ei ole / Ask anything — no pressure, no commitment

**Calendly embed**
- Full inline embed of `calendly.com/aigarsild/30min`
- Proper inline embed (not the badge widget)
- Takes up main content area

**Alternative contact**
- ET: "Eelistad e-maili või telefoni?"
- EN: "Prefer email or phone?"
- Direct contact info: email + phone number

---

## Technical Details

### New Files
- `features.html`
- `pricing.html`
- `about.html`
- `demo.html`

### Modified Files
- `styles.css` — new page-specific styles appended
- `script.js` — page-aware nav (detect `data-page`, adjust nav behavior)
- `assets/translations.json` — new keys for all 4 pages

### SEO
Each page gets unique:
- `<title>` with primary keyword + brand
- `<meta name="description">` with CTA language
- `<link rel="canonical">`
- `<html lang="">` handled by existing i18n system

### Translation Key Namespacing
```
features.hero.title, features.tickets.title, features.tickets.bullet1, ...
pricing.hero.title, pricing.standard.title, pricing.standard.price, ...
about.hero.title, about.story.paragraph1, ...
demo.hero.title, demo.expect.step1, ...
```

### Nav Behavior
- On homepage (`data-page="home"` or no attribute): existing hash-anchor scrolling
- On other pages: nav links point to `.html` files
- Active state set via `data-page` attribute matching nav link
- Script.js updated to handle both modes

### Calendly Integration
- CSS: `https://assets.calendly.com/assets/external/widget.css`
- JS: `https://assets.calendly.com/assets/external/widget.js`
- Inline embed on demo.html using `Calendly.initInlineWidget()`
- URL: `https://calendly.com/aigarsild/30min`

### Primary CTA Everywhere
- "Broneeri demo" / "Book a Demo"
- Links to `./demo.html`
- Appears in every section-ending CTA and in the header nav
