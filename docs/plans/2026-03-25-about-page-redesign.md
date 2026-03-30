# About Page Redesign — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:executing-plans to implement this plan task-by-task.

**Goal:** Redesign the "Meist" (About) page with a founder-led narrative approach — photo-driven story, metrics bar, values grid, photo-background proof section, and vision section.

**Architecture:** Replace current text-heavy about.html with 7 sections reusing existing CSS patterns (feature-row, feature-card, section--surface) plus new styles for metrics bar, impact cards, and photo-overlay proof. Update translations.json with new keys for both ET and EN.

**Tech Stack:** HTML, CSS (no new dependencies), existing i18n system via translations.json

---

### Task 1: Update translations.json with all new About page keys

**Files:**
- Modify: `assets/translations.json`

**Step 1: Add new translation keys**

Add these keys to both the EN and ET sections of translations.json. Insert after existing `pages.about.*` keys.

**New EN keys:**
```json
"pages.about.hero.subtitle": "Flowdesk was born from a real workshop's needs.",
"pages.about.metrics.revenue": "€50k → €100k",
"pages.about.metrics.revenueLabel": "Revenue growth",
"pages.about.metrics.efficiency": "2x",
"pages.about.metrics.efficiencyLabel": "Efficiency gain",
"pages.about.metrics.lost": "0",
"pages.about.metrics.lostLabel": "Lost jobs",
"pages.about.impact.mechanics.title": "Mechanics loved it",
"pages.about.impact.mechanics.text": "Everything organized, not a single paper slip",
"pages.about.impact.queue.title": "Queues got shorter",
"pages.about.impact.queue.text": "Faster intake and job delivery",
"pages.about.impact.professional.title": "Customers felt professionalism",
"pages.about.impact.professional.text": "Everything documented, nothing gets lost",
"pages.about.values.title": "What we believe in",
"pages.about.values.simplicity.title": "Simplicity",
"pages.about.values.simplicity.text": "No IT department needed. If you can use a phone, you can use Flowdesk.",
"pages.about.values.practical.title": "Practical first",
"pages.about.values.practical.text": "Every feature exists because someone actually needed it. Not a single extra.",
"pages.about.values.affordable.title": "Affordable",
"pages.about.values.affordable.text": "An organized workshop shouldn't cost a six-figure budget.",
"pages.about.values.workshop.title": "Built from the workshop",
"pages.about.values.workshop.text": "Tested with real customers, real repairs, and real chaos.",
"pages.about.vision.title": "Where we're heading",
"pages.about.vision.p1": "We want to bring the same transformation to every repair and service workshop. Simple tools, fair pricing, no IT department required. That's where we're going."
```

**New ET keys:**
```json
"pages.about.hero.subtitle": "Flowdesk sündis päris töökoja vajadustest.",
"pages.about.metrics.revenue": "€50k → €100k",
"pages.about.metrics.revenueLabel": "Käive kasv",
"pages.about.metrics.efficiency": "2x",
"pages.about.metrics.efficiencyLabel": "Efektiivsuse kasv",
"pages.about.metrics.lost": "0",
"pages.about.metrics.lostLabel": "Kaotatud tööd",
"pages.about.impact.mechanics.title": "Mehaanikud armastasid seda",
"pages.about.impact.mechanics.text": "Kõik organiseeritud, mitte ühtki paberilipikut",
"pages.about.impact.queue.title": "Järjekorrad lühenesid",
"pages.about.impact.queue.text": "Kiirem vastuvõtt ja töö väljastamine",
"pages.about.impact.professional.title": "Kliendid tundsid professionaalsust",
"pages.about.impact.professional.text": "Kõik kirjas, mitte midagi ei lähe kaduma",
"pages.about.values.title": "Mida me usume",
"pages.about.values.simplicity.title": "Lihtsus",
"pages.about.values.simplicity.text": "Pole vaja IT-osakonda. Kui sa oskad telefoni kasutada, oskad ka Flowdeski.",
"pages.about.values.practical.title": "Praktilisus",
"pages.about.values.practical.text": "Iga funktsioon on olemas, sest keegi seda päriselt vajas. Mitte ühtegi lisa niisama.",
"pages.about.values.affordable.title": "Taskukohasus",
"pages.about.values.affordable.text": "Korrastatud töökoda ei peaks maksma kuuekohalise eelarvega projekti.",
"pages.about.values.workshop.title": "Ehitatud töökojast",
"pages.about.values.workshop.text": "Testitud päris klientide, päris remontide ja päris segadusega.",
"pages.about.vision.title": "Kuhu me liigume",
"pages.about.vision.p1": "Tahame tuua sama muutuse igasse remondi- ja teenindustöökotta. Lihtsad tööriistad, aus hind, IT-osakonda pole vaja. Sinna me liigume."
```

**Step 2: Verify JSON is valid**

Run: `python3 -c "import json; json.load(open('assets/translations.json'))"`
Expected: No output (valid JSON)

**Step 3: Commit**

```bash
git add assets/translations.json
git commit -m "feat(about): add translation keys for redesigned about page"
```

---

### Task 2: Rewrite about.html structure

**Files:**
- Modify: `about.html`

**Step 1: Replace the `<main>` content**

Keep `<head>`, `<header>`, `<footer>`, and `<script>` unchanged. Replace everything inside `<main>` with:

```html
<main>
  <!-- Section 1: Hero -->
  <section class="page-hero" data-header-theme="dark">
    <div class="container">
      <h1 data-i18n="pages.about.hero.title">Ehitatud töökoja omaniku poolt, töökoja omanikele</h1>
      <p class="page-hero-subtitle" data-i18n="pages.about.hero.subtitle">Flowdesk sündis päris töökoja vajadustest.</p>
    </div>
  </section>

  <!-- Section 2: Founder Story (photo left, text right) -->
  <section class="section about-story reveal" data-header-theme="light">
    <div class="container">
      <div class="feature-row">
        <div class="about-photo">
          <img src="./assets/founder-placeholder.svg" alt="Aigar Sild — Flowdesk founder" class="about-photo-img" />
        </div>
        <div class="feature-text">
          <h3 data-i18n="pages.about.story.title">Lugu</h3>
          <p data-i18n="pages.about.story.p1">Ma olen Aigar. Juhin Tallinnas jalgratta töökoda nimega Kauplusrattapood. Mõned aastad tagasi oli mu töökoda segaduses. Tööd kirjutatud paberilipikutele. Kliendi andmed laiali WhatsAppi vestlustes. Unustasin remonditöid, kaotasin varuosade tellimused silmist ja veetsin õhtud paberimajandusega.</p>
          <p data-i18n="pages.about.story.p2">Otsisin tarkvara, mis aitaks, aga kõik oli kas liiga keeruline, liiga kallis või ehitatud tööstustele, millel polnud remonditöökojaga midagi pistmist. Nii hakkasin ise ehitama.</p>
          <p data-i18n="pages.about.story.p3">Flowdesk sai alguse lihtsast kanban-tahvlist jalgrattaremontide jälgimiseks. Siis tulid arved, ladu, kliendikaardid, broneeringud, analüütika. Iga funktsioon on olemas sellepärast, et mul oli seda enda töökojasse esmalt vaja.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 3: Metrics Bar -->
  <section class="section section--surface about-metrics reveal" data-header-theme="light">
    <div class="container">
      <div class="metrics-row">
        <div class="metric">
          <span class="metric-value" data-i18n="pages.about.metrics.revenue">€50k → €100k</span>
          <span class="metric-label" data-i18n="pages.about.metrics.revenueLabel">Käive kasv</span>
        </div>
        <div class="metric">
          <span class="metric-value" data-i18n="pages.about.metrics.efficiency">2x</span>
          <span class="metric-label" data-i18n="pages.about.metrics.efficiencyLabel">Efektiivsuse kasv</span>
        </div>
        <div class="metric">
          <span class="metric-value" data-i18n="pages.about.metrics.lost">0</span>
          <span class="metric-label" data-i18n="pages.about.metrics.lostLabel">Kaotatud tööd</span>
        </div>
      </div>
      <div class="impact-grid">
        <div class="impact-card">
          <div class="impact-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M14 9V5a3 3 0 0 0-6 0v1m0 0H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2H8z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 12v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
          </div>
          <h4 data-i18n="pages.about.impact.mechanics.title">Mehaanikud armastasid seda</h4>
          <p data-i18n="pages.about.impact.mechanics.text">Kõik organiseeritud, mitte ühtki paberilipikut</p>
        </div>
        <div class="impact-card">
          <div class="impact-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h4 data-i18n="pages.about.impact.queue.title">Järjekorrad lühenesid</h4>
          <p data-i18n="pages.about.impact.queue.text">Kiirem vastuvõtt ja töö väljastamine</p>
        </div>
        <div class="impact-card">
          <div class="impact-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h4 data-i18n="pages.about.impact.professional.title">Kliendid tundsid professionaalsust</h4>
          <p data-i18n="pages.about.impact.professional.text">Kõik kirjas, mitte midagi ei lähe kaduma</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 4: Values -->
  <section class="section about-values reveal" data-header-theme="light">
    <div class="container">
      <h2 class="section-heading" data-i18n="pages.about.values.title">Mida me usume</h2>
      <div class="feature-grid feature-grid--4">
        <div class="feature-card">
          <img src="./assets/icons/kiire seadsitada.svg" alt="" class="feature-card-icon" />
          <h4 data-i18n="pages.about.values.simplicity.title">Lihtsus</h4>
          <p data-i18n="pages.about.values.simplicity.text">Pole vaja IT-osakonda. Kui sa oskad telefoni kasutada, oskad ka Flowdeski.</p>
        </div>
        <div class="feature-card">
          <img src="./assets/icons/vahem andmete sisestamist.svg" alt="" class="feature-card-icon" />
          <h4 data-i18n="pages.about.values.practical.title">Praktilisus</h4>
          <p data-i18n="pages.about.values.practical.text">Iga funktsioon on olemas, sest keegi seda päriselt vajas. Mitte ühtegi lisa niisama.</p>
        </div>
        <div class="feature-card">
          <img src="./assets/icons/hinnapoliitika.svg" alt="" class="feature-card-icon" />
          <h4 data-i18n="pages.about.values.affordable.title">Taskukohasus</h4>
          <p data-i18n="pages.about.values.affordable.text">Korrastatud töökoda ei peaks maksma kuuekohalise eelarvega projekti.</p>
        </div>
        <div class="feature-card">
          <img src="./assets/ladu-icon.svg" alt="" class="feature-card-icon" />
          <h4 data-i18n="pages.about.values.workshop.title">Ehitatud töökojast</h4>
          <p data-i18n="pages.about.values.workshop.text">Testitud päris klientide, päris remontide ja päris segadusega.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Section 5: Proof (workshop photo background) -->
  <section class="about-proof-photo reveal" data-header-theme="dark">
    <div class="about-proof-overlay"></div>
    <div class="container about-proof-content">
      <h2 data-i18n="pages.about.proof.title">Tulemus</h2>
      <p data-i18n="pages.about.proof.p1">Pärast Flowdeski kasutuselevõttu Kauplusrattapoes kasvas meie käive 50 000 eurolt üle 100 000 euro. Mitte sellepärast, et saime üleöö rohkem kliente, vaid sest lõpetasime tööde kaotamise, hakkasime kõike jälgima ja saime lõpuks teha otsuseid päris numbrite põhjal.</p>
      <a href="https://kauplusrattapood.ee" target="_blank" rel="noopener" class="btn btn--white" data-i18n="pages.about.proof.link">Vaata päris poodi: kauplusrattapood.ee</a>
    </div>
  </section>

  <!-- Section 6: Vision -->
  <section class="section about-vision reveal" data-header-theme="light">
    <div class="container">
      <h2 data-i18n="pages.about.vision.title">Kuhu me liigume</h2>
      <p data-i18n="pages.about.vision.p1">Tahame tuua sama muutuse igasse remondi- ja teenindustöökotta. Lihtsad tööriistad, aus hind, IT-osakonda pole vaja. Sinna me liigume.</p>
    </div>
  </section>

  <!-- Section 7: Bottom CTA -->
  <section class="cta-band reveal" data-header-theme="dark">
    <div class="container">
      <h2 data-i18n="pages.about.cta.title">Lase mul näidata, mida Flowdesk su töökoja jaoks teha saab</h2>
      <a href="./demo.html" class="btn btn--accent" data-i18n="pages.about.cta.button">Broneeri demo</a>
    </div>
  </section>
</main>
```

**Step 2: Create founder placeholder SVG**

Create `assets/founder-placeholder.svg` — a simple gray rectangle with "Photo" text, 600x700 aspect ratio.

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="700" viewBox="0 0 600 700">
  <rect width="600" height="700" rx="16" fill="#E5E7EB"/>
  <text x="300" y="350" text-anchor="middle" font-family="Inter, sans-serif" font-size="24" fill="#9CA3AF">Founder Photo</text>
</svg>
```

**Step 3: Commit**

```bash
git add about.html assets/founder-placeholder.svg
git commit -m "feat(about): rewrite about page HTML with new section structure"
```

---

### Task 3: Add new About page CSS — metrics bar and impact cards

**Files:**
- Modify: `styles.css` (replace About Page section starting at line ~1701)

**Step 1: Replace the About Page CSS block**

Remove the old `.story-section`, `.about-proof`, `.mission-section` styles (lines 1701–1765). Replace with:

```css
/* ============================================
   About Page
   ============================================ */

/* Founder story — uses .feature-row grid, just style the photo */
.about-photo-img {
  width: 100%;
  height: auto;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  object-fit: cover;
  aspect-ratio: 6 / 7;
}

.about-story .feature-text h3 {
  font-size: clamp(28px, 3.5vw, 40px);
  font-weight: 900;
  margin-bottom: 20px;
  letter-spacing: -0.02em;
}

.about-story .feature-text p {
  font-size: 17px;
  line-height: 1.8;
  color: var(--text);
  margin-bottom: 16px;
  max-width: 100%;
}

.about-story .feature-text p:last-child {
  margin-bottom: 0;
}

/* Metrics bar */
.metrics-row {
  display: flex;
  justify-content: center;
  gap: 64px;
  padding-bottom: 48px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 48px;
}

.metric {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.metric-value {
  font-family: 'Poppins', system-ui, sans-serif;
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 900;
  color: var(--ink);
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.metric-label {
  font-size: 14px;
  color: var(--text-muted);
  margin-top: 8px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Impact cards */
.impact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.impact-card {
  text-align: center;
  padding: 32px 24px;
  background: var(--white);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.impact-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.impact-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(78, 106, 255, 0.1);
  color: var(--primary);
  margin-bottom: 16px;
}

.impact-card h4 {
  font-size: 17px;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 8px;
}

.impact-card p {
  font-size: 15px;
  color: var(--text-muted);
  line-height: 1.6;
}

/* Values section heading */
.about-values .section-heading {
  text-align: center;
  font-size: clamp(28px, 3.5vw, 40px);
  font-weight: 900;
  margin-bottom: 48px;
  letter-spacing: -0.02em;
}

/* 4-column value grid variant */
.feature-grid--4 {
  grid-template-columns: repeat(4, 1fr);
}

/* Proof section with photo background */
.about-proof-photo {
  position: relative;
  padding: 120px 0;
  /* Placeholder gray bg — replace with background-image when photo is ready */
  background: var(--ink) url('./assets/workshop-placeholder.svg') no-repeat center / cover;
  text-align: center;
}

.about-proof-overlay {
  position: absolute;
  inset: 0;
  background: rgba(15, 22, 41, 0.65);
}

.about-proof-content {
  position: relative;
  z-index: 1;
}

.about-proof-photo h2 {
  font-size: clamp(28px, 3.5vw, 40px);
  font-weight: 900;
  color: var(--white);
  margin-bottom: 24px;
}

.about-proof-photo p {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.85);
  max-width: 640px;
  margin: 0 auto 32px;
  line-height: 1.7;
}

.btn--white {
  display: inline-block;
  padding: 14px 32px;
  background: var(--white);
  color: var(--ink);
  font-weight: 600;
  border-radius: var(--radius-sm);
  text-decoration: none;
  transition: transform var(--transition), box-shadow var(--transition);
}

.btn--white:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

/* Vision section */
.about-vision {
  text-align: center;
  max-width: 680px;
  margin: 0 auto;
}

.about-vision h2 {
  font-size: clamp(28px, 3.5vw, 40px);
  font-weight: 900;
  margin-bottom: 20px;
  letter-spacing: -0.02em;
}

.about-vision p {
  font-size: 18px;
  line-height: 1.8;
  color: var(--text-muted);
}
```

**Step 2: Create workshop placeholder SVG**

Create `assets/workshop-placeholder.svg`:

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="600" viewBox="0 0 1920 600">
  <rect width="1920" height="600" fill="#1a2440"/>
  <text x="960" y="300" text-anchor="middle" font-family="Inter, sans-serif" font-size="32" fill="#4E6AFF">Workshop Photo</text>
</svg>
```

**Step 3: Commit**

```bash
git add styles.css assets/workshop-placeholder.svg
git commit -m "feat(about): add CSS for metrics bar, impact cards, proof photo overlay, values grid"
```

---

### Task 4: Add responsive styles for new About page sections

**Files:**
- Modify: `styles.css` (add to existing media query blocks)

**Step 1: Add to `@media (max-width: 1024px)` block (line ~1857)**

```css
/* About page responsive */
.feature-grid--4 { grid-template-columns: repeat(2, 1fr); }
.metrics-row { gap: 40px; }
```

**Step 2: Add to `@media (max-width: 768px)` block (line ~1864)**

```css
/* About page responsive */
.about-story .feature-row {
  grid-template-columns: 1fr;
  gap: 32px;
}
.about-photo-img {
  max-width: 320px;
  margin: 0 auto;
  display: block;
}
.metrics-row {
  flex-direction: column;
  gap: 32px;
  align-items: center;
}
.impact-grid {
  grid-template-columns: 1fr;
  gap: 16px;
}
.feature-grid--4 {
  grid-template-columns: 1fr;
}
.about-proof-photo {
  padding: 80px 0;
}
```

**Step 3: Verify in browser**

Open about.html at various viewport widths: 1440px, 1024px, 768px, 375px.

**Step 4: Commit**

```bash
git add styles.css
git commit -m "feat(about): add responsive breakpoints for new about page sections"
```

---

### Task 5: Final review and cleanup

**Files:**
- Review: `about.html`, `styles.css`, `assets/translations.json`

**Step 1: Verify all i18n keys work**

Open about.html in browser, switch between ET and EN languages. All text should translate.

**Step 2: Verify header theme switching**

Scroll through the page — header should switch between dark (hero, proof, CTA) and light (story, metrics, values, vision) themes correctly.

**Step 3: Verify reveal animations**

All sections with `.reveal` class should animate in on scroll.

**Step 4: Remove old unused CSS**

Confirm that `.story-section`, `.about-proof` (old class), and `.mission-section` CSS are fully removed and not referenced anywhere.

**Step 5: Commit**

```bash
git add -A
git commit -m "feat(about): complete about page redesign with founder-led narrative"
```
