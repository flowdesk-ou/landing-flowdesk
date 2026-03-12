# Flowdesk Landing Site Redesign — Design Document

**Date:** 2026-03-12
**Author:** AI-assisted design session with Aigar Sild

---

## Context

Flowdesk is a SaaS workshop management platform for small repair and service shops (bikes, electronics, appliances, etc.). Built by Aigar Sild, who owns Kauplusrattapood.ee — a bike shop that grew from €50k to €100k revenue after implementing Flowdesk. One shop is using it full-time, another is onboarding, with many leads in the pipeline.

Current site: single-page vanilla HTML/CSS/JS landing with Estonian/English support. Needs to become a multi-page lead generation machine.

---

## Strategy

### Hormozi Value Equation Applied

```
Value = (Dream Outcome × Perceived Likelihood) / (Time Delay × Effort & Sacrifice)
```

- **Dream Outcome:** Go from workshop chaos to organized, profitable operations
- **Perceived Likelihood:** Built by a shop owner, real shop with verifiable results (€50k → €100k)
- **Time Delay:** Up and running in one day, results in the first week
- **Effort & Sacrifice:** €75/month flat, unlimited users, no app install, browser-based

### Grand Slam Offer

- **Core:** Full platform at €75/month per location (unlimited users, 100 SMS included)
- **Bonus:** Free setup and data migration assistance
- **Guarantee:** 14-day free trial, no credit card required
- **Urgency:** "We onboard 5 new shops per month to ensure quality support"

### Target Audience

Small repair and service shop owners (1-10 employees) who currently manage their workshop with paper, WhatsApp, spreadsheets, or memory. Primary pain points: chaos (lost jobs, no system) and no visibility (don't know what's happening in the workshop).

### Primary CTA

"Book a Demo" — live 15-minute personalized walkthrough via Calendly or similar.

### Languages

- Estonian (default) and English
- Auto-detect browser language (existing system)
- Language switcher in header nav (visible on all pages)

---

## Site Structure: 5 Pages

### Page 1: Home (Conversion Engine)

**Section 1 — Hero**
- Headline: "Stop Losing Jobs to Workshop Chaos" (outcome-focused, short)
- Subheadline: Bring order to repairs, inventory, and customers — all in one place
- Dual CTA: "Book a Demo" (primary) + "Watch How It Works" (secondary → scrolls to video)
- Product screenshot: dashboard or kanban board

**Section 2 — Proof Bar**
- "Built by a repair shop owner. Tested in a real workshop."
- Result: "Kauplusrattapood.ee grew from €50k to €100k revenue after implementing Flowdesk"
- Link to the real shop for verification

**Section 3 — Problem Agitation (3 pain cards)**
- "Jobs slip through the cracks" — paper notes, WhatsApp chaos, forgotten repairs
- "You don't know what's happening" — no real-time visibility into workshop status
- "Evenings spent on admin" — paperwork instead of living your life

**Section 4 — Solution: 3 Value Pillars**
- **Workshop Control** — Kanban board, ticket tracking, QR scanning, team assignment
- **Sales & Inventory** — Receipts, stock management, POS for walk-ins, SMS notifications
- **Business Intelligence** — Revenue analytics, mechanic performance, customer database
- Each: icon, headline, 3-4 bullets, screenshot

**Section 5 — Product Video**
- 2-3 minute walkthrough of the actual product
- Embedded on page

**Section 6 — How It Works (3 steps)**
1. Book a demo (15 min)
2. We set up your workspace (free)
3. Start managing your workshop today

**Section 7 — Pricing Preview**
- €75/month per location — everything included
- Highlights: unlimited users, 100 SMS/month, all features
- Link to full pricing page
- CTA: "Start 14-Day Free Trial"

**Section 8 — FAQ (6-8 items)**
- Objection handling: switching fears, technical concerns, language support, data security

**Section 9 — Final CTA**
- Hormozi reframe: "What's workshop chaos costing you every month?"
- "Book a Demo" button

---

### Page 2: Features

Detailed breakdown by workflow area:

1. **Service Tickets & Workshop** — intake forms, kanban drag-and-drop, QR codes, comments, mechanic assignment, archive
2. **Receipts & Invoicing** — receipt builder, thermal + A4 printing, VAT, SMS notifications, quick sales
3. **Inventory Management** — stock tracking, auto-deduction, low stock alerts, barcode search, categories
4. **Bookings & Calendar** — appointment scheduling, calendar view, booking-to-ticket conversion, duration options
5. **Customer Database & Client Portal** — CRM, service history, marketing consent, client self-service portal with status tracking
6. **Team Management & Scheduling** — roles (admin/manager/worker/client), shift planning, mechanic performance
7. **Analytics & Reporting** — revenue by period, service type breakdown, mechanic earnings, revenue split model

Each section: headline, 4-6 bullet points, screenshot, mini-CTA ("Book a Demo to See This in Action")

---

### Page 3: Pricing

**Standard Plan — €75/month per location**
- All features included
- Unlimited users
- 100 SMS/month included
- Additional SMS: €0.10 each
- Email support
- 14-day free trial, no credit card required

**Enterprise — Custom Pricing**
- Multi-location management (5+ locations)
- Priority support
- Custom integrations
- Dedicated onboarding
- "Contact Us for a Quote"

**Pricing FAQ**
- Billing cycle, cancellation, what counts as a location, SMS overage, trial details

---

### Page 4: About / Our Story

- Aigar Sild's story: shop owner who built the tool he needed
- The problem at Kauplusrattapood.ee before Flowdesk
- The result: revenue doubled (€50k → €100k)
- Mission: bring that transformation to every repair shop
- Photo of Aigar / the shop (authentic, not stock)
- Link to aigarsild.com
- CTA: "Let me show you what Flowdesk can do for your shop" → Book a Demo

---

### Page 5: Book a Demo

- Calendly embed (or similar scheduling tool)
- What to expect: "15-minute personalized walkthrough"
- What we cover: your current workflow, how Flowdesk fits, live Q&A
- No commitment, no pressure
- Alternative contact: phone number and email for those who prefer

---

## Technical Decisions

### Stack
- **Keep vanilla HTML/CSS/JS** — no framework migration
- **Multi-page:** separate HTML files (index.html, features.html, pricing.html, about.html, demo.html)
- **Shared:** styles.css and script.js across all pages
- **PHP:** keep contact.php for form handling

### Translation System
- Keep existing i18n system from script.js
- Expand translations.json with keys for all new pages
- Language detection priority: URL param → localStorage → browser language → Estonian default
- Language switcher in header nav (desktop + mobile), using flag icons

### URL Structure
- `/` or `/index.html` — Home
- `/features.html` — Features
- `/pricing.html` — Pricing
- `/about.html` — About
- `/demo.html` — Book a Demo
- No /en/ or /et/ subpaths (language handled client-side)

### Shared Components
- Header (nav + language switcher) — identical HTML across pages, active state per page
- Footer — identical across pages
- CTA sections — reusable pattern with translation keys

### Demo Booking
- Calendly embed (or user's preferred scheduling tool)
- Embedded directly on demo.html
- Also linked from CTAs across all pages

### Content Approach
- All copy run through humanizer principles (no AI-sounding language)
- Conversational, direct tone — shop owner talking to shop owner
- Estonian as primary language, English as secondary
- Feature descriptions focus on outcomes, not technical specs

---

## Pricing Summary

| Plan | Price | Includes |
|------|-------|----------|
| Standard | €75/month per location | All features, unlimited users, 100 SMS/month |
| SMS overage | €0.10 per SMS | Beyond 100/month |
| Enterprise | Custom quote | 5+ locations, priority support, custom integrations |
| Trial | Free 14 days | Full access, no credit card |

---

## Content Tone Guidelines

- Write as a shop owner talking to another shop owner
- Short sentences, active voice
- Lead with the problem or outcome, not the feature
- No jargon: "drag jobs between columns" not "kanban workflow management"
- Specific over vague: "€50k to €100k" not "significant revenue growth"
- Hormozi framing: always answer "what's in it for me?" and "why should I believe you?"
