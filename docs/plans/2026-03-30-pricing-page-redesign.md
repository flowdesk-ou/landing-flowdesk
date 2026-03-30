# Pricing Page Redesign — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:executing-plans to implement this plan task-by-task.

**Goal:** Transform the pricing page from plain bullet lists into a scannable, trust-building page with categorized dark-card features, social proof stats bar, and expanded value framing.

**Architecture:** Static HTML page with CSS styling. All text uses `data-i18n` attributes with ET/EN translations in `assets/translations.json`. Reuses existing `.benefit-card` dark card pattern from features page. New CSS components for stats bar and enterprise card structure.

**Tech Stack:** HTML, CSS, vanilla JS (existing `script.js` handles i18n and reveal animations)

---

### Task 1: Update Hero Section

**Files:**
- Modify: `pricing.html:73-78` (hero section)
- Modify: `assets/translations.json` (pricing hero keys)

**Step 1: Update hero HTML**

Replace the hero content in `pricing.html` lines 73-78:

```html
<!-- Page Hero -->
<section class="page-hero" data-header-theme="dark">
  <div class="container">
    <h1 data-i18n="pages.pricing.hero.title">Üks hind. Kõik kaasas.</h1>
    <p data-i18n="pages.pricing.hero.subtitle">Pole kasutajapõhiseid tasusid ega peidetud lisakulusid. €75/kuu asukoha kohta.</p>
  </div>
</section>
```

**Step 2: Update translations in `assets/translations.json`**

Update ET keys (lines ~457-458):
```json
"pages.pricing.hero.title": "Üks hind. Kõik kaasas.",
"pages.pricing.hero.subtitle": "Pole kasutajapõhiseid tasusid ega peidetud lisakulusid. €75/kuu asukoha kohta.",
```

Update EN keys (lines ~177-178):
```json
"pages.pricing.hero.title": "One price. Everything included.",
"pages.pricing.hero.subtitle": "No per-user fees or hidden costs. €75/month per location.",
```

**Step 3: Verify in browser**

Open `pricing.html`, confirm hero text displays correctly in both languages.

**Step 4: Commit**

```bash
git add pricing.html assets/translations.json
git commit -m "feat(pricing): update hero headline to frame simplicity as strength"
```

---

### Task 2: Restructure Baas (Standard) Pricing Card

**Files:**
- Modify: `pricing.html:80-98` (standard card section)
- Modify: `styles.css:1597-1741` (pricing card styles)
- Modify: `assets/translations.json` (standard card keys)

**Step 1: Replace the Standard card HTML**

Replace the standard card in `pricing.html` (inside `.pricing-cards-grid`) with:

```html
<!-- Baas Card -->
<div class="pricing-card pricing-card--standard">
  <div class="pricing-card-header">
    <h3 data-i18n="pages.pricing.standard.title">Baas</h3>
    <span class="pricing-badge" data-i18n="pages.pricing.standard.badge">14 päeva tasuta</span>
  </div>
  <p class="pricing-card-subtitle" data-i18n="pages.pricing.standard.subtitle">Kõik-ühes töökoja ja müügi haldus – valmis skaleerimiseks.</p>
  <div class="pricing-card-price">&euro;75</div>
  <div class="pricing-card-period" data-i18n="pages.pricing.standard.period">/kuu asukoha kohta</div>
  <ul class="features-list">
    <li><strong data-i18n="pages.pricing.standard.f1name">Töökoja haldus</strong> <span data-i18n="pages.pricing.standard.f1desc">(kanban, töölehed, staatused, vastutaja/töölised)</span></li>
    <li><strong data-i18n="pages.pricing.standard.f2name">Kliendid ja ajalugu</strong> <span data-i18n="pages.pricing.standard.f2desc">(varasemad tööd, märkmed)</span></li>
    <li><strong data-i18n="pages.pricing.standard.f3name">Pakkumised, kviitungid/arved</strong></li>
    <li><strong data-i18n="pages.pricing.standard.f4name">Lao- ja tootearvestus</strong> <span data-i18n="pages.pricing.standard.f4desc">(laoseis, liikumised, müük)</span></li>
    <li><strong data-i18n="pages.pricing.standard.f5name">Planeerimine ja koormuse ülevaade</strong> <span data-i18n="pages.pricing.standard.f5desc">(tööde maht, tiimi võimekus)</span></li>
    <li><strong data-i18n="pages.pricing.standard.f6name">Rollid ja õigused + tegevuslogi</strong></li>
    <li><strong data-i18n="pages.pricing.standard.f7name">Teavitused ja automaatsed olekumuutused</strong> <span data-i18n="pages.pricing.standard.f7desc">(nt "valmis", "ootab varuosa")</span></li>
    <li><strong data-i18n="pages.pricing.standard.f8name">Ärianalüütika</strong> <span data-i18n="pages.pricing.standard.f8desc">(jälgi tulemuslikkust igal hetkel)</span></li>
    <li><strong data-i18n="pages.pricing.standard.f9name">Kliendibaas</strong> <span data-i18n="pages.pricing.standard.f9desc">(loo/seadista erinevaid kliendiprogramme)</span></li>
    <li><strong data-i18n="pages.pricing.standard.f10name">Lojaalsusprogramm</strong> <span data-i18n="pages.pricing.standard.f10desc">(loo/seadista lojaalsusprogramme)</span></li>
  </ul>
  <p class="pricing-card-vat" data-i18n="pages.pricing.standard.vat">Hinnale lisandub käibemaks</p>
  <a href="./demo.html" class="btn btn--accent" data-i18n="pages.pricing.standard.cta">Broneeri demo</a>
</div>
```

**Step 2: Add CSS for new card elements**

Add to `styles.css` in the Pricing Page section:

```css
.pricing-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.pricing-badge {
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
  background: rgba(16, 185, 129, 0.1);
  padding: 4px 12px;
  border-radius: 20px;
  white-space: nowrap;
}

.pricing-card-subtitle {
  font-size: 14px;
  color: var(--text-muted);
  line-height: 1.5;
  margin-bottom: 8px;
}

.pricing-card .features-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
  list-style: none;
  padding-left: 0;
}

.pricing-card .features-list li {
  font-size: 14px;
  line-height: 1.5;
  padding-left: 24px;
  position: relative;
}

.pricing-card .features-list li::before {
  content: '';
  display: block;
  position: absolute;
  left: 0;
  top: 4px;
  width: 14px;
  height: 14px;
  background: var(--accent);
  border-radius: 50%;
  background-image: url("data:image/svg+xml,%3Csvg width='8' height='8' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 6L5 9L10 3' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
}

.pricing-card .features-list li span {
  color: var(--text-muted);
}

.pricing-card-vat {
  font-size: 12px;
  color: var(--text-light);
  margin-bottom: 8px;
}
```

**Step 3: Update translations**

Replace the old `pages.pricing.standard.f1`–`f6` keys in both ET and EN sections with the new `f1name`/`f1desc` through `f10name`/`f10desc` keys. Also add `subtitle`, `badge`, and `vat` keys.

ET:
```json
"pages.pricing.standard.title": "Baas",
"pages.pricing.standard.badge": "14 päeva tasuta",
"pages.pricing.standard.subtitle": "Kõik-ühes töökoja ja müügi haldus – valmis skaleerimiseks.",
"pages.pricing.standard.price": "€75",
"pages.pricing.standard.period": "/kuu asukoha kohta",
"pages.pricing.standard.f1name": "Töökoja haldus",
"pages.pricing.standard.f1desc": "(kanban, töölehed, staatused, vastutaja/töölised)",
"pages.pricing.standard.f2name": "Kliendid ja ajalugu",
"pages.pricing.standard.f2desc": "(varasemad tööd, märkmed)",
"pages.pricing.standard.f3name": "Pakkumised, kviitungid/arved",
"pages.pricing.standard.f4name": "Lao- ja tootearvestus",
"pages.pricing.standard.f4desc": "(laoseis, liikumised, müük)",
"pages.pricing.standard.f5name": "Planeerimine ja koormuse ülevaade",
"pages.pricing.standard.f5desc": "(tööde maht, tiimi võimekus)",
"pages.pricing.standard.f6name": "Rollid ja õigused + tegevuslogi",
"pages.pricing.standard.f7name": "Teavitused ja automaatsed olekumuutused",
"pages.pricing.standard.f7desc": "(nt \"valmis\", \"ootab varuosa\")",
"pages.pricing.standard.f8name": "Ärianalüütika",
"pages.pricing.standard.f8desc": "(jälgi tulemuslikkust igal hetkel)",
"pages.pricing.standard.f9name": "Kliendibaas",
"pages.pricing.standard.f9desc": "(loo/seadista erinevaid kliendiprogramme)",
"pages.pricing.standard.f10name": "Lojaalsusprogramm",
"pages.pricing.standard.f10desc": "(loo/seadista lojaalsusprogramme)",
"pages.pricing.standard.vat": "Hinnale lisandub käibemaks",
"pages.pricing.standard.cta": "Broneeri demo",
```

EN:
```json
"pages.pricing.standard.title": "Base",
"pages.pricing.standard.badge": "14-day free trial",
"pages.pricing.standard.subtitle": "All-in-one workshop and sales management – ready to scale.",
"pages.pricing.standard.price": "€75",
"pages.pricing.standard.period": "/month per location",
"pages.pricing.standard.f1name": "Workshop management",
"pages.pricing.standard.f1desc": "(kanban, job sheets, statuses, assignees/workers)",
"pages.pricing.standard.f2name": "Clients and history",
"pages.pricing.standard.f2desc": "(previous jobs, notes)",
"pages.pricing.standard.f3name": "Quotes, receipts/invoices",
"pages.pricing.standard.f4name": "Inventory and product tracking",
"pages.pricing.standard.f4desc": "(stock levels, movements, sales)",
"pages.pricing.standard.f5name": "Planning and capacity overview",
"pages.pricing.standard.f5desc": "(workload, team capacity)",
"pages.pricing.standard.f6name": "Roles and permissions + activity log",
"pages.pricing.standard.f7name": "Notifications and automatic status updates",
"pages.pricing.standard.f7desc": "(e.g. \"ready\", \"waiting for parts\")",
"pages.pricing.standard.f8name": "Business analytics",
"pages.pricing.standard.f8desc": "(track performance in real time)",
"pages.pricing.standard.f9name": "Customer database",
"pages.pricing.standard.f9desc": "(create/configure client programs)",
"pages.pricing.standard.f10name": "Loyalty program",
"pages.pricing.standard.f10desc": "(create/configure loyalty programs)",
"pages.pricing.standard.vat": "VAT is added to the price",
"pages.pricing.standard.cta": "Book a Demo",
```

**Step 4: Verify in browser**

Check card renders with checkmarks, bold names, muted descriptions, badge, and VAT note.

**Step 5: Commit**

```bash
git add pricing.html styles.css assets/translations.json
git commit -m "feat(pricing): restructure Baas card with detailed feature descriptions"
```

---

### Task 3: Restructure Enterprise Pricing Card

**Files:**
- Modify: `pricing.html:100-114` (enterprise card)
- Modify: `styles.css` (enterprise card styles)
- Modify: `assets/translations.json` (enterprise keys)

**Step 1: Replace Enterprise card HTML**

Replace the enterprise card in `pricing.html` with:

```html
<!-- Enterprise Card -->
<div class="pricing-card pricing-card--enterprise">
  <div class="pricing-card-header">
    <h3 data-i18n="pages.pricing.enterprise.title">Enterprise</h3>
  </div>
  <p class="pricing-card-subtitle" data-i18n="pages.pricing.enterprise.desc">Säilita kasumlikkus ka kasvades, tänu detailsele protsessikontrollile ja paindlikele, edasijõudnud kohandamisvõimalustele.</p>

  <div class="enterprise-divider"></div>

  <p class="enterprise-audience" data-i18n="pages.pricing.enterprise.audience">Suurematele tiimidele ja keerukamatele protsessidele.</p>

  <p class="enterprise-includes-label" data-i18n="pages.pricing.enterprise.includesLabel">Kõik Baas plaanis, lisaks:</p>
  <ul class="features-list">
    <li data-i18n="pages.pricing.enterprise.f1">Mitme filiaali / mitme üksuse haldus</li>
    <li data-i18n="pages.pricing.enterprise.f2">SSO (Single Sign-On), kasutajate provisioning</li>
    <li data-i18n="pages.pricing.enterprise.f3">Kohandatud integratsioonid ja erilahendused (raamatupidamine, POS, e-pood jne)</li>
    <li data-i18n="pages.pricing.enterprise.f4">SLA, prioriteetne tugi, eraldi onboarding ja koolitus</li>
    <li data-i18n="pages.pricing.enterprise.f5">Täiendavad turva- ja vastavusnõuded (auditid, poliitikad)</li>
  </ul>

  <p class="enterprise-highlight" data-i18n="pages.pricing.enterprise.highlight">Selle valikuga saab töötukassa toetust</p>

  <div class="enterprise-divider"></div>

  <div class="enterprise-features-row">
    <div class="enterprise-feature-block">
      <img src="./assets/icons/pilvepohine.svg" alt="" class="enterprise-feature-icon" aria-hidden="true" />
      <div>
        <strong data-i18n="pages.pricing.enterprise.block1title">Eraldatud pilvepõhine andmebaas</strong>
        <p data-i18n="pages.pricing.enterprise.block1desc">Jälgi tulemuslikkust igal hetkel</p>
      </div>
    </div>
    <div class="enterprise-feature-block">
      <img src="./assets/icons/turvaline.svg" alt="" class="enterprise-feature-icon" aria-hidden="true" />
      <div>
        <strong data-i18n="pages.pricing.enterprise.block2title">Turvaline andmehaldus</strong>
        <p data-i18n="pages.pricing.enterprise.block2desc">Loo/seadista erinevaid kliendiprogramme</p>
      </div>
    </div>
  </div>

  <div class="enterprise-divider"></div>

  <div class="enterprise-price-block">
    <div class="pricing-card-price" data-i18n="pages.pricing.enterprise.price">Custom</div>
    <a href="mailto:info@flowdesk.ee" class="btn btn--outline" data-i18n="pages.pricing.enterprise.cta">Võta ühendust</a>
  </div>
</div>
```

**Step 2: Add CSS for enterprise-specific elements**

Add to `styles.css` after existing enterprise styles:

```css
.pricing-card--enterprise .pricing-card-subtitle {
  color: rgba(255,255,255,0.7);
}

.enterprise-divider {
  width: 100%;
  height: 1px;
  background: rgba(255,255,255,0.12);
  margin: 16px 0;
}

.enterprise-audience {
  font-size: 15px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 8px;
}

.enterprise-includes-label {
  font-size: 14px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 12px;
}

.pricing-card--enterprise .features-list li::before {
  background: rgba(255,255,255,0.3);
  background-image: url("data:image/svg+xml,%3Csvg width='8' height='8' viewBox='0 0 12 12' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2 6L5 9L10 3' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
}

.enterprise-highlight {
  font-size: 14px;
  font-weight: 700;
  color: var(--accent);
  margin-top: 8px;
}

.enterprise-features-row {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.enterprise-feature-block {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.enterprise-feature-icon {
  width: 36px;
  height: 36px;
  filter: brightness(0) invert(1);
  flex-shrink: 0;
  opacity: 0.8;
}

.enterprise-feature-block strong {
  display: block;
  font-size: 14px;
  font-weight: 700;
  color: var(--white);
  margin-bottom: 2px;
}

.enterprise-feature-block p {
  font-size: 13px;
  color: rgba(255,255,255,0.6);
}

.enterprise-price-block {
  text-align: center;
}

.enterprise-price-block .pricing-card-price {
  font-size: 36px;
  margin-bottom: 12px;
}
```

**Step 3: Update translations**

Remove old `pages.pricing.enterprise.f1`–`f5` keys and replace with new structure in both ET and EN.

ET:
```json
"pages.pricing.enterprise.title": "Enterprise",
"pages.pricing.enterprise.desc": "Säilita kasumlikkus ka kasvades, tänu detailsele protsessikontrollile ja paindlikele, edasijõudnud kohandamisvõimalustele.",
"pages.pricing.enterprise.audience": "Suurematele tiimidele ja keerukamatele protsessidele.",
"pages.pricing.enterprise.includesLabel": "Kõik Baas plaanis, lisaks:",
"pages.pricing.enterprise.f1": "Mitme filiaali / mitme üksuse haldus",
"pages.pricing.enterprise.f2": "SSO (Single Sign-On), kasutajate provisioning",
"pages.pricing.enterprise.f3": "Kohandatud integratsioonid ja erilahendused (raamatupidamine, POS, e-pood jne)",
"pages.pricing.enterprise.f4": "SLA, prioriteetne tugi, eraldi onboarding ja koolitus",
"pages.pricing.enterprise.f5": "Täiendavad turva- ja vastavusnõuded (auditid, poliitikad)",
"pages.pricing.enterprise.highlight": "Selle valikuga saab töötukassa toetust",
"pages.pricing.enterprise.block1title": "Eraldatud pilvepõhine andmebaas",
"pages.pricing.enterprise.block1desc": "Jälgi tulemuslikkust igal hetkel",
"pages.pricing.enterprise.block2title": "Turvaline andmehaldus",
"pages.pricing.enterprise.block2desc": "Loo/seadista erinevaid kliendiprogramme",
"pages.pricing.enterprise.price": "Custom",
"pages.pricing.enterprise.cta": "Võta ühendust",
```

EN:
```json
"pages.pricing.enterprise.title": "Enterprise",
"pages.pricing.enterprise.desc": "Stay profitable as you grow, with detailed process control and flexible, advanced customization options.",
"pages.pricing.enterprise.audience": "For larger teams and more complex processes.",
"pages.pricing.enterprise.includesLabel": "Everything in Base, plus:",
"pages.pricing.enterprise.f1": "Multi-branch / multi-unit management",
"pages.pricing.enterprise.f2": "SSO (Single Sign-On), user provisioning",
"pages.pricing.enterprise.f3": "Custom integrations and solutions (accounting, POS, e-commerce, etc.)",
"pages.pricing.enterprise.f4": "SLA, priority support, dedicated onboarding and training",
"pages.pricing.enterprise.f5": "Advanced security and compliance requirements (audits, policies)",
"pages.pricing.enterprise.highlight": "Eligible for employment agency support",
"pages.pricing.enterprise.block1title": "Dedicated cloud database",
"pages.pricing.enterprise.block1desc": "Track performance at any time",
"pages.pricing.enterprise.block2title": "Secure data management",
"pages.pricing.enterprise.block2desc": "Create/configure different client programs",
"pages.pricing.enterprise.price": "Custom",
"pages.pricing.enterprise.cta": "Contact Us",
```

**Step 4: Verify in browser**

Check enterprise card with dividers, icon blocks, highlight text, and Custom price/CTA.

**Step 5: Commit**

```bash
git add pricing.html styles.css assets/translations.json
git commit -m "feat(pricing): restructure Enterprise card with detailed content and icon blocks"
```

---

### Task 4: Add Stats Bar (Social Proof)

**Files:**
- Modify: `pricing.html` (add new section after pricing cards)
- Modify: `styles.css` (add stats bar styles)
- Modify: `assets/translations.json` (add stats keys)

**Step 1: Add stats bar HTML**

Insert after the pricing cards `</section>` and before the value reframe section:

```html
<!-- Stats Bar -->
<section class="section section--surface stats-bar reveal" data-header-theme="light">
  <div class="container">
    <div class="stats-grid">
      <div class="stat-item">
        <span class="stat-number">1000+</span>
        <span class="stat-label" data-i18n="pages.pricing.stats.jobs">töötellimust täidetud</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">100 000&euro;+</span>
        <span class="stat-label" data-i18n="pages.pricing.stats.revenue">käive läbi Flowdeski</span>
      </div>
      <div class="stat-item">
        <span class="stat-number">1000+</span>
        <span class="stat-label" data-i18n="pages.pricing.stats.customers">klienti hallatud</span>
      </div>
    </div>
  </div>
</section>
```

**Step 2: Add CSS**

Add a new section in `styles.css` after the pricing card styles:

```css
/* Stats bar */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  text-align: center;
  max-width: 840px;
  margin: 0 auto;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-number {
  font-family: 'Poppins', system-ui, sans-serif;
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 900;
  color: var(--ink);
  line-height: 1.2;
}

.stat-label {
  font-size: 14px;
  color: var(--text-muted);
  font-weight: 500;
}
```

**Step 3: Add responsive rule**

In the `@media (max-width: 480px)` block:

```css
.stats-grid { grid-template-columns: 1fr; gap: 24px; }
```

**Step 4: Add translations**

ET:
```json
"pages.pricing.stats.jobs": "töötellimust täidetud",
"pages.pricing.stats.revenue": "käive läbi Flowdeski",
"pages.pricing.stats.customers": "klienti hallatud",
```

EN:
```json
"pages.pricing.stats.jobs": "work orders completed",
"pages.pricing.stats.revenue": "revenue through Flowdesk",
"pages.pricing.stats.customers": "customers managed",
```

**Step 5: Verify in browser**

Check stats bar displays 3 numbers centered, responsive on mobile.

**Step 6: Commit**

```bash
git add pricing.html styles.css assets/translations.json
git commit -m "feat(pricing): add social proof stats bar with key metrics"
```

---

### Task 5: Build Categorized Features Section

**Files:**
- Modify: `pricing.html:128-146` (replace includes-grid section)
- Modify: `styles.css` (add categorized features styles)
- Modify: `assets/translations.json` (replace includes keys)

**Step 1: Replace the "Kõik kaasas" section HTML**

Replace the current `includes-grid` section with categorized dark cards. Reuse the existing `.benefit-card` pattern from features page:

```html
<!-- What's Included — Categorized -->
<section class="section reveal" data-header-theme="light">
  <div class="container">
    <h2 data-i18n="pages.pricing.includes.title">Kõik kaasas</h2>

    <!-- Category: Töökorraldus -->
    <h4 class="pricing-category-label" data-i18n="pages.pricing.cat1.label">Töökorraldus</h4>
    <div class="pricing-features-grid">
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat1.f1title">Töölehed ja kanban</h4>
        <p data-i18n="pages.pricing.cat1.f1desc">Loo ja halda töid visuaalsel tahvlil</p>
      </div>
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat1.f2title">Tiimihaldus</h4>
        <p data-i18n="pages.pricing.cat1.f2desc">Määra vastutajad ja jälgi koormust</p>
      </div>
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat1.f3title">Vahetuste graafik</h4>
        <p data-i18n="pages.pricing.cat1.f3desc">Planeeri meeskonna tööaegu</p>
      </div>
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat1.f4title">Broneeringud ja kalender</h4>
        <p data-i18n="pages.pricing.cat1.f4desc">Kliendid broneerivad ise sobiva aja</p>
      </div>
    </div>

    <!-- Category: Kliendid ja suhtlus -->
    <h4 class="pricing-category-label" data-i18n="pages.pricing.cat2.label">Kliendid ja suhtlus</h4>
    <div class="pricing-features-grid">
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat2.f1title">Kliendibaas</h4>
        <p data-i18n="pages.pricing.cat2.f1desc">Täielik ajalugu ja kontaktid ühes kohas</p>
      </div>
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat2.f2title">Kliendiportaal</h4>
        <p data-i18n="pages.pricing.cat2.f2desc">Klient näeb oma töid ja staatuseid</p>
      </div>
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat2.f3title">SMS-teavitused</h4>
        <p data-i18n="pages.pricing.cat2.f3desc">Automaatsed uuendused klientidele</p>
      </div>
    </div>

    <!-- Category: Raha ja laoseis -->
    <h4 class="pricing-category-label" data-i18n="pages.pricing.cat3.label">Raha ja laoseis</h4>
    <div class="pricing-features-grid">
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat3.f1title">Arved ja arveldamine</h4>
        <p data-i18n="pages.pricing.cat3.f1desc">Koosta arved kataloogist paari klikiga</p>
      </div>
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat3.f2title">Laohaldus</h4>
        <p data-i18n="pages.pricing.cat3.f2desc">Jälgi laoseisu, liikumisi ja müüki</p>
      </div>
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat3.f3title">Analüütika ja aruandlus</h4>
        <p data-i18n="pages.pricing.cat3.f3desc">Käive, tulemuslikkus ja prognoosid</p>
      </div>
    </div>

    <!-- Category: Muu -->
    <h4 class="pricing-category-label" data-i18n="pages.pricing.cat4.label">Muu</h4>
    <div class="pricing-features-grid">
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat4.f1title">QR-koodi skaneerimine</h4>
        <p data-i18n="pages.pricing.cat4.f1desc">Kiire tuvastus ja otsing</p>
      </div>
      <div class="benefit-card">
        <h4 data-i18n="pages.pricing.cat4.f2title">Mitmekeelne (ET/EN)</h4>
        <p data-i18n="pages.pricing.cat4.f2desc">Liides ja arved eraldi keeles</p>
      </div>
    </div>
  </div>
</section>
```

**Step 2: Add CSS for pricing category layout**

```css
/* Pricing categorized features */
.pricing-category-label {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-top: 32px;
  margin-bottom: 16px;
}

.pricing-category-label:first-of-type {
  margin-top: 40px;
}

.pricing-features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}
```

Add responsive rules:

In `@media (max-width: 1024px)`:
```css
.pricing-features-grid { grid-template-columns: repeat(2, 1fr); }
```

In `@media (max-width: 480px)`:
```css
.pricing-features-grid { grid-template-columns: 1fr; }
```

**Step 3: Add translations for all category/feature keys**

Add all `pages.pricing.cat1.*` through `pages.pricing.cat4.*` keys in both ET and EN sections. (Full key list in design doc section 4.)

**Step 4: Remove old includes-grid CSS**

Remove the `.includes-grid` and `.includes-grid li` and `.includes-grid li::before` styles (lines ~1716-1741) since they are no longer used. Also remove the responsive overrides for `.includes-grid` in the media queries.

**Step 5: Verify in browser**

Check 4 categories with dark cards, responsive grid behavior.

**Step 6: Commit**

```bash
git add pricing.html styles.css assets/translations.json
git commit -m "feat(pricing): replace flat feature list with categorized dark cards"
```

---

### Task 6: Expand Value Reframe Section

**Files:**
- Modify: `pricing.html:119-125` (value section)
- Modify: `styles.css` (value section styles)
- Modify: `assets/translations.json` (value keys)

**Step 1: Replace value section HTML**

```html
<!-- Value Reframe -->
<section class="section section--surface reveal" data-header-theme="light">
  <div class="container">
    <div class="value-section">
      <h3 class="value-heading" data-i18n="pages.pricing.value.heading">Mõtle nii:</h3>
      <ul class="value-points">
        <li data-i18n="pages.pricing.value.point1">Üks unustatud remont = rohkem kahju kui kuu Flowdeski</li>
        <li data-i18n="pages.pricing.value.point2">Excel + paber + WhatsApp + eraldi arved = rohkem aega kui €75 väärt</li>
        <li data-i18n="pages.pricing.value.point3">Kolmas, viies, kümnes kasutaja? Tasuta.</li>
      </ul>
    </div>
  </div>
</section>
```

**Step 2: Add CSS**

```css
.value-heading {
  font-size: 20px;
  font-weight: 800;
  color: var(--ink);
  margin-bottom: 20px;
}

.value-points {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.value-points li {
  font-size: 17px;
  color: var(--text);
  line-height: 1.6;
  padding-left: 24px;
  position: relative;
}

.value-points li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: var(--primary);
  font-weight: 700;
}
```

**Step 3: Update translations**

Remove old `pages.pricing.value.text` key. Add new keys:

ET:
```json
"pages.pricing.value.heading": "Mõtle nii:",
"pages.pricing.value.point1": "Üks unustatud remont = rohkem kahju kui kuu Flowdeski",
"pages.pricing.value.point2": "Excel + paber + WhatsApp + eraldi arved = rohkem aega kui €75 väärt",
"pages.pricing.value.point3": "Kolmas, viies, kümnes kasutaja? Tasuta.",
```

EN:
```json
"pages.pricing.value.heading": "Think about it:",
"pages.pricing.value.point1": "One forgotten repair = more damage than a month of Flowdesk",
"pages.pricing.value.point2": "Excel + paper + WhatsApp + separate invoicing = more time than €75 worth",
"pages.pricing.value.point3": "Third, fifth, tenth team member? Free.",
```

**Step 4: Verify and commit**

```bash
git add pricing.html styles.css assets/translations.json
git commit -m "feat(pricing): expand value reframe to 3 concrete comparisons"
```

---

### Task 7: Reorder FAQ and Update Bottom CTA

**Files:**
- Modify: `pricing.html:149-291` (FAQ section + bottom CTA)
- Modify: `assets/translations.json` (bottom CTA keys)

**Step 1: Reorder FAQ items**

Move the FAQ `<article>` elements in `pricing.html` to this order:
1. q2 — "Kas saan igal ajal tühistada?"
2. q3 — "Mis juhtub pärast 14-päevast prooviperioodi?"
3. q1 — "Mis on asukoht?"
4. q4 — "Kuidas SMS arveldamine töötab?"
5. q5 — "Kas mu andmed on turvalised?"
6. q6 — "Kas pean midagi paigaldama?"
7. q7 — "Mis keeltes Flowdesk töötab?"

No content changes — just reorder the `<article class="faq-item">` blocks.

**Step 2: Update bottom CTA HTML**

Add reassurance text below the button:

```html
<!-- Bottom CTA Band -->
<section class="cta-band reveal" data-header-theme="dark">
  <div class="container cta-inner">
    <h2 data-i18n="pages.pricing.bottomCta.title">Alusta 14-päevast tasuta prooviperioodi</h2>
    <a href="./demo.html" class="btn btn--accent" data-i18n="pages.pricing.bottomCta.button">Broneeri demo</a>
    <p class="cta-reassurance" data-i18n="pages.pricing.bottomCta.reassurance">Krediitkaarti pole vaja. Tühista igal ajal.</p>
  </div>
</section>
```

**Step 3: Add CSS for reassurance text**

```css
.cta-reassurance {
  font-size: 14px;
  color: rgba(255,255,255,0.6);
  margin-top: 12px;
}
```

**Step 4: Add translations for reassurance**

ET:
```json
"pages.pricing.bottomCta.reassurance": "Krediitkaarti pole vaja. Tühista igal ajal.",
```

EN:
```json
"pages.pricing.bottomCta.reassurance": "No credit card required. Cancel anytime.",
```

**Step 5: Verify FAQ order and CTA in browser**

**Step 6: Commit**

```bash
git add pricing.html styles.css assets/translations.json
git commit -m "feat(pricing): reorder FAQ by conversion priority, add CTA reassurance text"
```

---

### Task 8: Final Cleanup and Cross-Browser Check

**Files:**
- Modify: `styles.css` (remove unused old styles)
- Modify: `assets/translations.json` (remove orphaned keys)

**Step 1: Remove unused CSS**

Remove old `.includes-grid` styles if not removed in Task 5. Remove any orphaned old pricing key styles (old `.features-list` disc-based styles replaced by new checkmark styles).

**Step 2: Remove orphaned translation keys**

Remove old `pages.pricing.standard.f1` through `f6` keys (replaced by `f1name`/`f1desc` pattern). Remove old `pages.pricing.includes.i1` through `i12` keys (replaced by `cat1`–`cat4` keys). Remove old `pages.pricing.value.text` key.

**Step 3: Test both languages**

Switch between ET and EN, verify all sections translate correctly.

**Step 4: Test responsive breakpoints**

Check at 1024px, 768px, and 480px widths. Verify:
- Pricing cards stack on mobile
- Stats grid stacks on 480px
- Feature category grid goes 2-col then 1-col
- FAQ and CTA look correct

**Step 5: Final commit**

```bash
git add styles.css assets/translations.json
git commit -m "chore(pricing): clean up unused styles and orphaned translation keys"
```
