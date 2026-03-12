# Flowdesk Multi-Page Expansion — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:executing-plans to implement this plan task-by-task.

**Goal:** Add 4 new pages (Features, Pricing, About, Demo) to the existing Flowdesk single-page landing site. Homepage stays unchanged.

**Architecture:** Multi-page vanilla HTML site. Each page is a standalone `.html` file sharing `styles.css`, `script.js`, and `assets/translations.json`. Header/footer are copy-pasted HTML (no templating). Each page sets `data-page` on `<body>` for nav highlighting. The existing i18n system works unchanged — it uses `data-i18n` attributes and loads translations from JSON.

**Tech Stack:** HTML5, CSS3 (custom properties), vanilla JavaScript, PHP (contact form), Poppins font (Google Fonts)

**Design doc:** `docs/plans/2026-03-12-multipage-expansion-design.md`

---

## Key Decisions

- **Homepage untouched:** `index.html` is not modified at all. No content changes, no nav changes on homepage.
- **Shared header/footer:** Copy-pasted from `index.html` into each new page, but with nav links changed from hash anchors to page links.
- **Active nav state:** Each page sets `data-page` attribute on `<body>`. Script.js reads this to highlight the correct nav link.
- **Translation keys:** New keys namespaced per page: `pages.features.*`, `pages.pricing.*`, `pages.about.*`, `pages.demo.*`.
- **CTA everywhere:** "Broneeri demo" / "Book a Demo" linking to `./demo.html`.
- **No TDD:** Static HTML/CSS site with no test framework. Verification is visual (browser check).
- **Estonian copy style:** Must match existing frontpage tone — natural, conversational, practical. Not translated-from-English marketing speak.

---

## Task 0: Update script.js for multi-page nav support

**Files:**
- Modify: `script.js`

**Why first:** All new pages depend on the shared script.js handling page-aware navigation correctly. Currently, scrollspy assumes all nav links are hash anchors. We need it to handle both homepage (hash anchors) and other pages (file links) without breaking the homepage.

**Step 1: Add page-aware nav logic to script.js**

At the top of the Scrollspy section (after line 49), add detection for `data-page` attribute:

```javascript
// ============================================
// Page-Aware Navigation
// ============================================
const currentPage = document.body.dataset.page;

// If we're on a sub-page, update nav links to point to pages instead of hash anchors
if (currentPage) {
  const pageNavMap = {
    'features': './features.html',
    'pricing': './pricing.html',
    'about': './about.html',
    'demo': './demo.html'
  };

  // Set active state based on data-page
  navLinks.forEach(a => {
    const href = a.getAttribute('href');
    a.classList.remove('is-active');
    // Check if this nav link matches the current page
    if (href === `./${currentPage}.html` || href === `${currentPage}.html`) {
      a.classList.add('is-active');
    }
  });
}
```

**Step 2: Disable scrollspy on sub-pages**

Wrap the existing scrollspy `updateActiveLink()` call and scroll listener so they only fire on the homepage:

```javascript
// Only run scrollspy on homepage (no data-page attribute)
if (!currentPage) {
  updateActiveLink();
  window.addEventListener('scroll', updateActiveLink, { passive: true });
}
```

**Step 3: Ensure FAQ accordion, reveal animations, and i18n still work on all pages**

These systems use generic selectors (`.faq-item`, `.reveal`, `[data-i18n]`) and don't need changes — they'll work on any page that includes `script.js`.

**Step 4: Verify homepage still works exactly as before**

Open `index.html` in browser. Confirm:
- Scrollspy works (active nav link changes on scroll)
- Mobile nav opens/closes
- Language switcher works
- FAQ accordion works
- Pricing calculator works

**Step 5: Commit**

```bash
git add script.js
git commit -m "Add multi-page nav support to script.js"
```

---

## Task 1: Add translation keys for all new pages

**Files:**
- Modify: `assets/translations.json`

**Why second:** All new pages depend on translation keys existing. Adding them all at once means we can build pages without interruption.

**Step 1: Add all new translation keys**

Add the following keys to both `"en"` and `"et"` objects in `translations.json`. Keep existing keys untouched.

**New nav keys:**

```json
"nav.about": "About" / "Meist",
"nav.demo": "Book a Demo" / "Broneeri demo"
```

**Features page keys (`pages.features.*`):**

```json
"pages.features.hero.title": "Everything your workshop needs" / "Kõik, mida su töökoda vajab",
"pages.features.hero.subtitle": "From intake to invoice, one platform handles it all." / "Vastuvõtust arveni, üks platvorm teeb kõik ära.",

"pages.features.nav.tickets": "Tickets" / "Töölehed",
"pages.features.nav.receipts": "Receipts" / "Arved",
"pages.features.nav.inventory": "Inventory" / "Ladu",
"pages.features.nav.bookings": "Bookings" / "Broneeringud",
"pages.features.nav.customers": "Customers" / "Kliendid",
"pages.features.nav.team": "Team" / "Tiim",
"pages.features.nav.analytics": "Analytics" / "Analüütika",

"pages.features.tickets.title": "Every job tracked, nothing forgotten" / "Iga töö jälgitud, mitte midagi ei unune",
"pages.features.tickets.text": "Create service tickets in seconds. Drag them across your kanban board as work progresses. Attach a printed QR receipt to the item so any team member can scan and see the full picture." / "Loo töölehed sekunditega. Lohista neid kanban-tahvlil vastavalt töö edenemisele. Kinnita prinditud QR-kviitung eseme külge, et iga tiimiliige saaks skannida ja kogu pilti näha.",
"pages.features.tickets.bullet1": "Full intake form with customer and equipment details" / "Täielik vastuvõtuvorm kliendi ja seadme andmetega",
"pages.features.tickets.bullet2": "Drag-and-drop kanban board with customizable columns" / "Lohistatav kanban-tahvel kohandatavate tulpadega",
"pages.features.tickets.bullet3": "QR code on every receipt for instant mobile lookup" / "QR-kood igal kviitungil kiireks mobiilseks otsinguks",
"pages.features.tickets.bullet4": "Comments and notes thread on each ticket" / "Kommentaarid ja märkmed iga töölehe juures",
"pages.features.tickets.bullet5": "Mechanic assignment and workload visibility" / "Mehaaniku määramine ja töökoormuse ülevaade",
"pages.features.tickets.bullet6": "Archive completed work to keep the board clean" / "Arhiveeri lõpetatud tööd, et tahvel oleks puhas",

"pages.features.receipts.title": "Receipts and invoices, ready in clicks" / "Arved ja kviitungid, valmis klikkidega",
"pages.features.receipts.text": "Build receipts from your product catalog. Print on thermal or A4. Send the customer an SMS when the job is done. Walk-in sales work too, no ticket needed." / "Koosta arved oma tootekataloogist. Prindi termoprinteriga või A4-le. Saada kliendile SMS, kui töö on valmis. Letimüük toimib ka ilma tööleheta.",
"pages.features.receipts.bullet1": "Search and add products from your catalog" / "Otsi ja lisa tooteid oma kataloogist",
"pages.features.receipts.bullet2": "Thermal (80mm) and A4 print formats" / "Termoprinter (80mm) ja A4 vormingud",
"pages.features.receipts.bullet3": "Automatic VAT calculation" / "Automaatne käibemaksu arvutus",
"pages.features.receipts.bullet4": "SMS notification to customer with one click" / "SMS-teavitus kliendile ühe klikiga",
"pages.features.receipts.bullet5": "Link receipts to service tickets or sell standalone" / "Seo arved töölehtedega või müü eraldiseisvalt",
"pages.features.receipts.bullet6": "Pin frequently used products for fast access" / "Kinnita sageli kasutatavad tooted kiireks ligipääsuks",

"pages.features.inventory.title": "Stock that tracks itself" / "Laoseis, mis jälgib ennast ise",
"pages.features.inventory.text": "Add products with prices, suppliers, and barcodes. Stock updates automatically when you create a receipt. Get a warning on your dashboard when something runs low." / "Lisa tooted hindade, tarnijate ja triipkoodidega. Laoseis uueneb automaatselt, kui arve koostad. Saa töölaualt hoiatus, kui midagi otsa saab.",
"pages.features.inventory.bullet1": "Central product and service catalog" / "Tsentraalne toodete ja teenuste kataloog",
"pages.features.inventory.bullet2": "Auto-deduction when receipts are created" / "Automaatne mahaarvamine arve koostamisel",
"pages.features.inventory.bullet3": "Low stock alerts on your dashboard" / "Madala laoseisu hoiatused töölaual",
"pages.features.inventory.bullet4": "Search by name, barcode, or keyword" / "Otsi nime, triipkoodi või märksõna järgi",
"pages.features.inventory.bullet5": "Filter by type, category, supplier, stock level" / "Filtreeri tüübi, kategooria, tarnija, laoseisu järgi",
"pages.features.inventory.bullet6": "Category management for organized catalog" / "Kategooriate haldus korrastatud kataloogi jaoks",

"pages.features.bookings.title": "Appointments that turn into jobs" / "Broneeringud, millest saavad tööd",
"pages.features.bookings.text": "Schedule service appointments with date, time, and duration. When the customer arrives, convert the booking into a service ticket with one click. All details carry over." / "Planeeri hooldusajad kuupäeva, kellaaja ja kestusega. Kui klient saabub, muuda broneering tööleheks ühe klikiga. Kõik andmed kanduvad üle.",
"pages.features.bookings.bullet1": "Date, time, and duration picker" / "Kuupäeva, kellaaja ja kestuse valik",
"pages.features.bookings.bullet2": "Calendar view with open and booked slots" / "Kalendrivaade avatud ja broneeritud aegadega",
"pages.features.bookings.bullet3": "Convert booking to ticket with one click" / "Muuda broneering tööleheks ühe klikiga",
"pages.features.bookings.bullet4": "Work size selection: Small, Medium, Large" / "Töömahu valik: väike, keskmine, suur",

"pages.features.customers.title": "Know your customers, keep them coming back" / "Tunne oma kliente, too nad tagasi",
"pages.features.customers.text": "Every customer gets a record with full service history. They can even log in themselves to check repair status and download receipts. Less phone calls for you." / "Iga klient saab kaardi koos täieliku teenuste ajalooga. Nad saavad ka ise sisse logida, et remondi seisu vaadata ja arveid alla laadida. Vähem telefonikõnesid sulle.",
"pages.features.customers.bullet1": "Automatic customer creation from intake" / "Automaatne kliendi loomine vastuvõtul",
"pages.features.customers.bullet2": "Full service history per customer" / "Täielik teenuste ajalugu kliendi kaupa",
"pages.features.customers.bullet3": "Client portal with repair status tracking" / "Kliendiportaal remondi seisu jälgimisega",
"pages.features.customers.bullet4": "Duplicate detection by email or name" / "Duplikaatide tuvastamine e-posti või nime järgi",
"pages.features.customers.bullet5": "Marketing consent tracking" / "Turunduse nõusoleku jälgimine",

"pages.features.team.title": "Your team, organized" / "Su tiim, korras",
"pages.features.team.text": "Invite team members, assign roles, plan shifts. Everyone sees what they need to see, nothing more. Track who did what and how much they earned." / "Kutsu tiimiliikmeid, määra rolle, planeeri vahetusi. Igaüks näeb seda, mida peab, mitte rohkem. Jälgi, kes mida tegi ja kui palju teenis.",
"pages.features.team.bullet1": "Four role levels: Admin, Manager, Worker, Client" / "Neli rolli: Admin, Juht, Töötaja, Klient",
"pages.features.team.bullet2": "Weekly shift scheduler" / "Nädalane vahetuste graafik",
"pages.features.team.bullet3": "Dashboard shows who is working today" / "Töölaud näitab, kes täna tööl on",
"pages.features.team.bullet4": "Performance tracking per mechanic" / "Tulemuslikkuse jälgimine mehaaniku kaupa",

"pages.features.analytics.title": "Numbers that help you decide" / "Numbrid, mis aitavad otsustada",
"pages.features.analytics.text": "See revenue by day, week, or month. Break it down by service type or product sales. Know exactly how much each mechanic earned and how many jobs they completed." / "Vaata käivet päeva, nädala või kuu kaupa. Jaota teenuse tüübi või tootemüügi järgi. Tea täpselt, kui palju iga mehaaniku teenis ja mitu tööd ta lõpetas.",
"pages.features.analytics.bullet1": "Revenue tracking: daily, weekly, monthly" / "Käive jälgimine: päeva, nädala, kuu kaupa",
"pages.features.analytics.bullet2": "Service vs. product revenue split" / "Teenuste ja toodete käive eraldi",
"pages.features.analytics.bullet3": "Mechanic earnings and job counts" / "Mehaaniku teenistus ja tööde arv",
"pages.features.analytics.bullet4": "Estimated revenue from current queue" / "Prognoositav käive hetke järjekorrast",

"pages.features.cta": "Book a demo to see this in action" / "Broneeri demo, et näha seda päriselt",
"pages.features.bottomCta.title": "See it all in action" / "Vaata kõike päriselt",
"pages.features.bottomCta.text": "15-minute walkthrough, tailored to your workshop." / "15-minutiline tutvustus, kohandatud su töökojale.",
"pages.features.bottomCta.button": "Book a Demo" / "Broneeri demo"
```

**Pricing page keys (`pages.pricing.*`):**

```json
"pages.pricing.hero.title": "Simple pricing. No surprises." / "Lihtne hinnakiri. Üllatusi ei ole.",
"pages.pricing.hero.subtitle": "One flat rate per location. Everything included." / "Üks kindel hind asukoha kohta. Kõik kaasas.",

"pages.pricing.standard.title": "Standard" / "Standard",
"pages.pricing.standard.price": "€75",
"pages.pricing.standard.period": "/month per location" / "/kuu asukoha kohta",
"pages.pricing.standard.f1": "All features included" / "Kõik funktsioonid kaasas",
"pages.pricing.standard.f2": "Unlimited users" / "Piiramatu arv kasutajaid",
"pages.pricing.standard.f3": "100 SMS/month included" / "100 SMS/kuus kaasa arvatud",
"pages.pricing.standard.f4": "Additional SMS €0.10 each" / "Lisa-SMS €0.10/tk",
"pages.pricing.standard.f5": "Email support" / "E-posti tugi",
"pages.pricing.standard.f6": "14-day free trial, no card needed" / "14 päeva tasuta, kaarti pole vaja",
"pages.pricing.standard.cta": "Book a Demo" / "Broneeri demo",

"pages.pricing.enterprise.title": "Enterprise",
"pages.pricing.enterprise.price": "Custom" / "Kohandatud",
"pages.pricing.enterprise.f1": "Multi-location management (5+)" / "Mitme asukoha haldus (5+)",
"pages.pricing.enterprise.f2": "Priority support" / "Prioriteetne tugi",
"pages.pricing.enterprise.f3": "Custom integrations" / "Kohandatud integratsioonid",
"pages.pricing.enterprise.f4": "Dedicated onboarding" / "Eraldi onboarding",
"pages.pricing.enterprise.f5": "SLA guarantee" / "SLA garantii",
"pages.pricing.enterprise.cta": "Contact Us" / "Võta ühendust",

"pages.pricing.value.title": "What's workshop chaos costing you?" / "Mida maksab sulle töökoja kaos?",
"pages.pricing.value.text": "A forgotten repair here, a lost customer there. €75 is less than one lost job." / "Üks ununenud remont siin, üks kaotatud klient seal. €75 on vähem kui ühe kaotatud töö hind.",

"pages.pricing.includes.title": "Everything included" / "Kõik kaasas",
"pages.pricing.includes.i1": "Service tickets & kanban" / "Töölehed ja kanban",
"pages.pricing.includes.i2": "Receipts & invoicing" / "Arved ja arveldamine",
"pages.pricing.includes.i3": "Inventory management" / "Laohaldus",
"pages.pricing.includes.i4": "Bookings & calendar" / "Broneeringud ja kalender",
"pages.pricing.includes.i5": "Customer database" / "Kliendibaas",
"pages.pricing.includes.i6": "Client portal" / "Kliendiportaal",
"pages.pricing.includes.i7": "Analytics & reporting" / "Analüütika ja aruandlus",
"pages.pricing.includes.i8": "SMS notifications" / "SMS-teavitused",
"pages.pricing.includes.i9": "QR code scanning" / "QR-koodi skaneerimine",
"pages.pricing.includes.i10": "Team management" / "Tiimihaldus",
"pages.pricing.includes.i11": "Shift scheduling" / "Vahetuste graafik",
"pages.pricing.includes.i12": "Multi-language (ET/EN)" / "Mitmekeelne (ET/EN)",

"pages.pricing.faq.title": "Pricing questions" / "Küsimused hindade kohta",
"pages.pricing.faq.q1": "What counts as a location?" / "Mis on \"asukoht\"?",
"pages.pricing.faq.a1": "A location is one physical workshop or shop address. If you have two shops in different places, that's two locations." / "Asukoht on üks füüsiline töökoda või poe aadress. Kui sul on kaks poodi eri kohtades, on see kaks asukohta.",
"pages.pricing.faq.q2": "Can I cancel anytime?" / "Kas saan igal ajal tühistada?",
"pages.pricing.faq.a2": "Yes. No long-term contracts. Cancel your subscription whenever you want, your data stays accessible until the billing period ends." / "Jah. Pikaajalisi lepinguid ei ole. Tühista tellimus, millal soovid, su andmed jäävad kättesaadavaks kuni arveldusperioodi lõpuni.",
"pages.pricing.faq.q3": "What happens after the 14-day trial?" / "Mis juhtub pärast 14-päevast prooviperioodi?",
"pages.pricing.faq.a3": "You choose to subscribe or your account pauses. No automatic charges, no credit card required upfront." / "Vali, kas tellid edasi, või su konto peatub. Automaatseid makseid ei ole, krediitkaarti pole vaja ette anda.",
"pages.pricing.faq.q4": "How does SMS billing work?" / "Kuidas SMS arveldamine töötab?",
"pages.pricing.faq.a4": "100 SMS per month are included. Each additional SMS costs €0.10. You can see your usage in the settings." / "100 SMS kuus on kaasas. Iga lisa-SMS maksab €0.10. Kasutust näed seadetes.",
"pages.pricing.faq.q5": "Is my data secure?" / "Kas mu andmed on turvalised?",
"pages.pricing.faq.a5": "Your data is encrypted and stored in secure EU-based databases. Regular backups, full data isolation between workspaces." / "Su andmed on krüpteeritud ja hoitud turvalistes EU-põhistes andmebaasides. Regulaarsed varundused, täielik andmete eraldatus tööruumide vahel.",
"pages.pricing.faq.q6": "Do I need to install anything?" / "Kas pean midagi paigaldama?",
"pages.pricing.faq.a6": "No. Flowdesk runs in your browser. Works on computer, tablet, and phone." / "Ei. Flowdesk töötab brauseris. Toimib arvutis, tahvlis ja telefonis.",
"pages.pricing.faq.q7": "What languages does Flowdesk support?" / "Mis keeltes Flowdesk töötab?",
"pages.pricing.faq.a7": "Estonian and English. Both the interface and receipts can be set independently." / "Eesti ja inglise keeles. Nii liidese kui arvete keel on eraldi seadistatav.",

"pages.pricing.bottomCta.title": "Start your 14-day free trial" / "Alusta 14-päevast tasuta prooviperioodi",
"pages.pricing.bottomCta.button": "Book a Demo" / "Broneeri demo"
```

**About page keys (`pages.about.*`):**

```json
"pages.about.hero.title": "Built by a shop owner, for shop owners" / "Ehitatud töökoja omaniku poolt, töökoja omanikele",

"pages.about.story.title": "The story" / "Lugu",
"pages.about.story.p1": "I'm Aigar. I run a bicycle workshop called Kauplusrattapood in Tallinn. A few years ago, my workshop was a mess. Jobs written on paper slips. Customer details scattered across WhatsApp threads. I'd forget about repairs, lose track of parts orders, and spend evenings catching up on paperwork." / "Ma olen Aigar. Juhin Tallinnas jalgratta töökoda nimega Kauplusrattapood. Mõned aastad tagasi oli mu töökoda segaduses. Tööd kirjutatud paberilipikutele. Kliendi andmed laiali WhatsAppi vestlustes. Unustasin remonditöid, kaotasin varuosade tellimused silmist ja veetsin õhtud paberimajandusega.",
"pages.about.story.p2": "I looked for software that could help, but everything was either too complex, too expensive, or built for industries that had nothing to do with a repair shop. So I started building my own." / "Otsisin tarkvara, mis aitaks, aga kõik oli kas liiga keeruline, liiga kallis või ehitatud tööstustele, millel polnud remonditöökojaga midagi pistmist. Nii hakkasin ise ehitama.",
"pages.about.story.p3": "Flowdesk started as a simple kanban board for tracking bike repairs. Then came receipts, inventory, customer records, bookings, analytics. Every feature exists because I needed it in my own shop first." / "Flowdesk sai alguse lihtsast kanban-tahvlist jalgrattaremontide jälgimiseks. Siis tulid arved, ladu, kliendikaardid, broneeringud, analüütika. Iga funktsioon on olemas sellepärast, et mul oli seda enda töökojasse esmalt vaja.",

"pages.about.proof.title": "The result" / "Tulemus",
"pages.about.proof.p1": "After implementing Flowdesk at Kauplusrattapood, our revenue grew from €50,000 to over €100,000. Not because we got more customers overnight, but because we stopped losing jobs, started tracking everything, and could finally make decisions based on real numbers." / "Pärast Flowdeski kasutuselevõttu Kauplusrattapoes kasvas meie käive 50 000 eurolt üle 100 000 euro. Mitte sellepärast, et saime üleöö rohkem kliente, vaid sest lõpetasime tööde kaotamise, hakkasime kõike jälgima ja saime lõpuks teha otsuseid päris numbrite põhjal.",
"pages.about.proof.link": "See the real shop: kauplusrattapood.ee" / "Vaata päris poodi: kauplusrattapood.ee",

"pages.about.mission.title": "The mission" / "Missioon",
"pages.about.mission.p1": "I want to bring that same transformation to every repair and service shop. You shouldn't need an IT department or a six-figure budget to run an organized workshop. Flowdesk is built to be simple, practical, and affordable." / "Tahan tuua sama muutuse igasse remondi- ja teenindustöökotta. Sul ei peaks vaja olema IT-osakonda ega kuuekohalise eelarvega projekti, et korrastatud töökoda pidada. Flowdesk on ehitatud lihtsaks, praktiliseks ja taskukohaseks.",

"pages.about.cta.title": "Let me show you what Flowdesk can do for your shop" / "Lase mul näidata, mida Flowdesk su töökoja jaoks teha saab",
"pages.about.cta.button": "Book a Demo" / "Broneeri demo"
```

**Demo page keys (`pages.demo.*`):**

```json
"pages.demo.hero.title": "See Flowdesk in action" / "Vaata Flowdeski töös",
"pages.demo.hero.subtitle": "15 minutes that could change how you run your shop" / "15 minutit, mis võivad muuta su töökoja tööd",

"pages.demo.expect.title": "What to expect" / "Mida oodata",
"pages.demo.expect.step1": "We look at your current workflow together" / "Vaatame su praegust töövoogu koos",
"pages.demo.expect.step2": "I show you how Flowdesk handles it" / "Näitan, kuidas Flowdesk seda lahendab",
"pages.demo.expect.step3": "Ask anything — no pressure, no commitment" / "Küsi mida tahad — survet ei ole",

"pages.demo.alt.title": "Prefer email or phone?" / "Eelistad e-maili või telefoni?",
"pages.demo.alt.text": "No problem. Reach out directly and we'll find a time that works." / "Pole probleemi. Võta otse ühendust ja leiame sobiva aja."
```

**Step 2: Structure the JSON correctly**

Add all keys above into `translations.json`, keeping the existing keys untouched. The "en" and "et" values shown above are separated by `/` — put the English value in the `"en"` object and Estonian in the `"et"` object.

**Step 3: Verify JSON is valid**

```bash
python3 -c "import json; json.load(open('assets/translations.json')); print('Valid JSON')"
```

**Step 4: Commit**

```bash
git add assets/translations.json
git commit -m "Add translation keys for Features, Pricing, About, and Demo pages"
```

---

## Task 2: Create shared page template and features.html

**Files:**
- Create: `features.html`
- Modify: `styles.css` (append new styles)

**Step 1: Create features.html**

Use the same `<head>` structure as `index.html` but with page-specific meta tags:

```html
<!DOCTYPE html>
<html lang="et">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Flowdesk — Features</title>
  <meta name="description" content="Service tickets, inventory, receipts, bookings, analytics and more. See everything Flowdesk can do for your workshop." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,600;0,700;0,800;0,900;1,900&display=swap" rel="stylesheet" />
  <link rel="icon" type="image/svg+xml" href="./assets/favv.svg" />
  <link rel="canonical" href="https://www.flowdesk.ee/features.html" />
  <link rel="stylesheet" href="./styles.css" />
</head>
<body data-page="features">
```

**Header:** Copy from `index.html` lines 35-76, but change nav links:
- Replace `href="#flowdesk-features"` with `href="./index.html#flowdesk-features"`
- Replace `href="#platform"` with `href="./index.html#platform"`
- Replace `href="#security"` with `href="./index.html#security"`
- Replace `href="#pricing"` with `href="./pricing.html"`
- Replace `href="#faq"` with `href="./index.html#faq"`
- Replace `href="#get-started"` with `href="./demo.html"`
- Change nav item text/data-i18n to match: Features (active), Pricing, About, Demo
- Logo `href="#top"` becomes `href="./index.html"`

The nav items for sub-pages should be: **Funktsionaalsus** (features, active on this page), **Hinnakiri** (pricing), **Meist** (about), **Broneeri demo** (demo). Keep the language switcher as-is.

**Nav structure for sub-pages (reuse on all 4 new pages):**

```html
<ul id="nav-list">
  <li><a href="./features.html" data-i18n="nav.features">Funktsionaalsus</a></li>
  <li><a href="./pricing.html" data-i18n="nav.pricing">Hinnakiri</a></li>
  <li><a href="./about.html" data-i18n="nav.about">Meist</a></li>
  <li><a href="./demo.html" data-i18n="nav.demo">Broneeri demo</a></li>
  <li class="nav-lang">
    <!-- same language switcher HTML as index.html -->
  </li>
</ul>
```

**Features page body structure:**

```html
<main>
  <!-- Hero -->
  <section class="page-hero">
    <div class="container">
      <h1 data-i18n="pages.features.hero.title">Kõik, mida su töökoda vajab</h1>
      <p class="page-hero-subtitle" data-i18n="pages.features.hero.subtitle">Vastuvõtust arveni, üks platvorm teeb kõik ära.</p>
    </div>
  </section>

  <!-- Feature Anchor Nav -->
  <nav class="feature-anchor-nav" aria-label="Feature sections">
    <div class="container">
      <ul class="feature-anchor-list">
        <li><a href="#tickets" data-i18n="pages.features.nav.tickets">Töölehed</a></li>
        <li><a href="#receipts" data-i18n="pages.features.nav.receipts">Arved</a></li>
        <li><a href="#inventory" data-i18n="pages.features.nav.inventory">Ladu</a></li>
        <li><a href="#bookings" data-i18n="pages.features.nav.bookings">Broneeringud</a></li>
        <li><a href="#customers" data-i18n="pages.features.nav.customers">Kliendid</a></li>
        <li><a href="#team" data-i18n="pages.features.nav.team">Tiim</a></li>
        <li><a href="#analytics" data-i18n="pages.features.nav.analytics">Analüütika</a></li>
      </ul>
    </div>
  </nav>

  <!-- 7 feature sections, alternating layout -->
  <section id="tickets" class="feature-detail reveal">
    <div class="container feature-detail-grid">
      <div class="feature-detail-content">
        <h2 data-i18n="pages.features.tickets.title">Iga töö jälgitud, mitte midagi ei unune</h2>
        <p data-i18n="pages.features.tickets.text">...</p>
        <ul class="feature-bullet-list">
          <li data-i18n="pages.features.tickets.bullet1">...</li>
          <li data-i18n="pages.features.tickets.bullet2">...</li>
          <li data-i18n="pages.features.tickets.bullet3">...</li>
          <li data-i18n="pages.features.tickets.bullet4">...</li>
          <li data-i18n="pages.features.tickets.bullet5">...</li>
          <li data-i18n="pages.features.tickets.bullet6">...</li>
        </ul>
        <a href="./demo.html" class="feature-mini-cta" data-i18n="pages.features.cta">Broneeri demo, et näha seda päriselt</a>
      </div>
      <div class="feature-detail-image">
        <img src="./assets/worksh.svg" alt="Kanban board" loading="lazy" />
      </div>
    </div>
  </section>

  <!-- Repeat same pattern for receipts (id="receipts", reversed layout), inventory, bookings, customers, team, analytics -->
  <!-- Reversed sections get class "feature-detail-reverse" -->

  <!-- Bottom CTA -->
  <section class="section cta reveal dark">
    <div class="cta-bg-decoration"></div>
    <div class="container cta-inner">
      <h2 data-i18n="pages.features.bottomCta.title">Vaata kõike päriselt</h2>
      <p class="lead" data-i18n="pages.features.bottomCta.text">15-minutiline tutvustus, kohandatud su töökojale.</p>
      <a href="./demo.html" class="btn btn--primary" data-i18n="pages.features.bottomCta.button">Broneeri demo</a>
    </div>
  </section>
</main>

<!-- Footer: copy from index.html -->
```

**Step 2: Add CSS for new page components**

Append to `styles.css`:

```css
/* ============================================
   Sub-Page Shared Styles
   ============================================ */

/* Page Hero (used on Features, Pricing, About, Demo) */
.page-hero {
  padding: 160px 0 80px;
  text-align: center;
  background: var(--gradient-hero);
  color: #fff;
}

.page-hero h1 {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  margin: 0 0 16px;
  text-shadow: var(--shadow-text);
}

.page-hero-subtitle {
  font-size: clamp(1rem, 2vw, 1.25rem);
  font-weight: 300;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
}

/* ============================================
   Features Page
   ============================================ */

/* Sticky Anchor Nav */
.feature-anchor-nav {
  position: sticky;
  top: var(--header-h);
  z-index: 90;
  background: var(--box);
  border-bottom: 1px solid var(--surface-300);
  padding: 0;
}

.feature-anchor-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 8px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.feature-anchor-list::-webkit-scrollbar {
  display: none;
}

.feature-anchor-list li a {
  display: block;
  padding: 16px 20px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text);
  text-decoration: none;
  white-space: nowrap;
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s, color 0.2s;
}

.feature-anchor-list li a:hover,
.feature-anchor-list li a.is-active {
  color: var(--primary-500);
  border-bottom-color: var(--primary-500);
}

/* Feature Detail Sections */
.feature-detail {
  padding: 80px 0;
}

.feature-detail:nth-child(even) {
  background: var(--surface-300);
}

.feature-detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}

.feature-detail-reverse .feature-detail-grid {
  direction: rtl;
}

.feature-detail-reverse .feature-detail-grid > * {
  direction: ltr;
}

.feature-detail-content h2 {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  color: var(--text-dark);
  margin: 0 0 16px;
}

.feature-detail-content > p {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--text);
  margin: 0 0 24px;
}

.feature-bullet-list {
  list-style: none;
  padding: 0;
  margin: 0 0 32px;
}

.feature-bullet-list li {
  position: relative;
  padding-left: 28px;
  margin-bottom: 12px;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: var(--text);
}

.feature-bullet-list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 8px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--primary-500);
}

.feature-mini-cta {
  display: inline-block;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--primary-500);
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s;
}

.feature-mini-cta:hover {
  border-bottom-color: var(--primary-500);
}

.feature-detail-image img {
  width: 100%;
  height: auto;
  border-radius: var(--radius-lg);
}

/* ============================================
   Pricing Page
   ============================================ */
.pricing-page-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  max-width: 900px;
  margin: 0 auto;
  padding: 60px 0;
}

.pricing-page-card {
  background: var(--box);
  border-radius: var(--radius-lg);
  padding: 40px;
  border: 1px solid var(--surface-300);
}

.pricing-page-card.is-featured {
  border-color: var(--primary-500);
  box-shadow: 0 4px 24px rgba(78, 124, 255, 0.12);
}

.pricing-page-card h3 {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-dark);
  margin: 0 0 8px;
}

.pricing-page-price {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--text-dark);
  margin: 0 0 4px;
}

.pricing-page-price span {
  font-size: 1rem;
  font-weight: 400;
  color: var(--text);
}

.pricing-page-features {
  list-style: none;
  padding: 0;
  margin: 24px 0 32px;
}

.pricing-page-features li {
  padding: 8px 0;
  padding-left: 28px;
  position: relative;
  font-size: 0.9375rem;
  color: var(--text);
  border-bottom: 1px solid var(--surface-300);
}

.pricing-page-features li:last-child {
  border-bottom: none;
}

.pricing-page-features li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--primary-500);
  font-weight: 700;
}

.pricing-page-cta {
  display: block;
  width: 100%;
  padding: 14px 24px;
  text-align: center;
  font-size: 1rem;
  font-weight: 600;
  border-radius: var(--radius-sm);
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}

.pricing-page-cta.primary {
  background: var(--btn-blue);
  color: #fff;
}

.pricing-page-cta.primary:hover {
  background: var(--primary-700);
}

.pricing-page-cta.secondary {
  background: var(--surface-300);
  color: var(--text-dark);
}

.pricing-page-cta.secondary:hover {
  background: var(--neutral-400);
  color: #fff;
}

/* Value reframe section */
.pricing-value {
  text-align: center;
  padding: 60px 0;
  max-width: 700px;
  margin: 0 auto;
}

.pricing-value h2 {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  color: var(--text-dark);
  margin: 0 0 16px;
}

.pricing-value p {
  font-size: 1.125rem;
  line-height: 1.7;
  color: var(--text);
}

/* Includes checklist grid */
.pricing-includes {
  padding: 60px 0;
}

.pricing-includes h2 {
  text-align: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-dark);
  margin: 0 0 40px;
}

.pricing-includes-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  max-width: 900px;
  margin: 0 auto;
}

.pricing-includes-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 0.9375rem;
  color: var(--text);
}

.pricing-includes-item::before {
  content: '✓';
  color: var(--primary-500);
  font-weight: 700;
  flex-shrink: 0;
}

/* ============================================
   About Page
   ============================================ */
.about-story {
  padding: 80px 0;
}

.about-story-inner {
  max-width: 740px;
  margin: 0 auto;
}

.about-story h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-dark);
  margin: 48px 0 16px;
}

.about-story h2:first-child {
  margin-top: 0;
}

.about-story p {
  font-size: 1.0625rem;
  line-height: 1.8;
  color: var(--text);
  margin: 0 0 20px;
}

.about-proof-link {
  display: inline-block;
  font-weight: 600;
  color: var(--primary-500);
  text-decoration: none;
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s;
}

.about-proof-link:hover {
  border-bottom-color: var(--primary-500);
}

/* ============================================
   Demo Page
   ============================================ */
.demo-content {
  padding: 80px 0;
}

.demo-expect {
  max-width: 700px;
  margin: 0 auto 60px;
  text-align: center;
}

.demo-expect h2 {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-dark);
  margin: 0 0 24px;
}

.demo-steps {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.demo-steps li {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 1rem;
  color: var(--text);
}

.demo-step-number {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--primary-500);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.875rem;
  flex-shrink: 0;
}

/* Calendly embed container */
.demo-calendly {
  max-width: 900px;
  margin: 0 auto;
  min-height: 650px;
}

.demo-alt-contact {
  text-align: center;
  padding: 60px 0 0;
  max-width: 500px;
  margin: 0 auto;
}

.demo-alt-contact h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-dark);
  margin: 0 0 12px;
}

.demo-alt-contact p {
  color: var(--text);
  margin: 0 0 16px;
}

/* ============================================
   Sub-Page Responsive
   ============================================ */
@media (max-width: 880px) {
  .feature-detail-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .feature-detail-reverse .feature-detail-grid {
    direction: ltr;
  }

  .pricing-page-cards {
    grid-template-columns: 1fr;
  }

  .pricing-includes-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .page-hero {
    padding: 120px 0 60px;
  }

  .pricing-includes-grid {
    grid-template-columns: 1fr;
  }
}
```

**Step 3: Build the full features.html**

The page should contain all 7 feature sections using the pattern from Step 1. Sections alternate between normal and `feature-detail-reverse` class. Use the existing SVG images:
- Tickets: `./assets/worksh.svg`
- Receipts: `./assets/ladu.svg` (or create placeholder)
- Inventory: `./assets/ladu.svg`
- Bookings: `./assets/dashb.svg` (or create placeholder)
- Customers: `./assets/analyyt.svg` (or create placeholder)
- Team: `./assets/dashb.svg` (or create placeholder)
- Analytics: `./assets/analyyt.svg`

Use the best matching existing SVGs. The exact screenshots can be swapped later.

**Step 4: Verify in browser**

Open `features.html` in browser. Confirm:
- Page loads with correct styles
- Translations work (switch between ET/EN)
- Anchor nav scrolls to correct sections
- Mobile layout works (single column)
- All links work (demo CTA, nav links)
- Reveal animations work

**Step 5: Commit**

```bash
git add features.html styles.css
git commit -m "Add Features page with 7 workflow sections and page styles"
```

---

## Task 3: Create pricing.html

**Files:**
- Create: `pricing.html`

**Step 1: Create pricing.html**

Same `<head>` pattern as features.html but with pricing-specific meta:

```html
<title>Flowdesk — Pricing</title>
<meta name="description" content="€75/month per location. Unlimited users, all features included. 14-day free trial, no credit card required." />
<link rel="canonical" href="https://www.flowdesk.ee/pricing.html" />
```

`<body data-page="pricing">`

**Page structure:**

```html
<main>
  <!-- Hero -->
  <section class="page-hero">
    <div class="container">
      <h1 data-i18n="pages.pricing.hero.title">Lihtne hinnakiri. Üllatusi ei ole.</h1>
      <p class="page-hero-subtitle" data-i18n="pages.pricing.hero.subtitle">Üks kindel hind asukoha kohta. Kõik kaasas.</p>
    </div>
  </section>

  <!-- Pricing Cards -->
  <section class="section">
    <div class="container pricing-page-cards">
      <!-- Standard Card (is-featured) -->
      <article class="pricing-page-card is-featured">
        <h3 data-i18n="pages.pricing.standard.title">Standard</h3>
        <div class="pricing-page-price">
          <span data-i18n="pages.pricing.standard.price">€75</span>
          <span data-i18n="pages.pricing.standard.period">/kuu asukoha kohta</span>
        </div>
        <ul class="pricing-page-features">
          <li data-i18n="pages.pricing.standard.f1">Kõik funktsioonid kaasas</li>
          <li data-i18n="pages.pricing.standard.f2">Piiramatu arv kasutajaid</li>
          <li data-i18n="pages.pricing.standard.f3">100 SMS/kuus kaasa arvatud</li>
          <li data-i18n="pages.pricing.standard.f4">Lisa-SMS €0.10/tk</li>
          <li data-i18n="pages.pricing.standard.f5">E-posti tugi</li>
          <li data-i18n="pages.pricing.standard.f6">14 päeva tasuta, kaarti pole vaja</li>
        </ul>
        <a href="./demo.html" class="pricing-page-cta primary" data-i18n="pages.pricing.standard.cta">Broneeri demo</a>
      </article>

      <!-- Enterprise Card -->
      <article class="pricing-page-card">
        <h3 data-i18n="pages.pricing.enterprise.title">Enterprise</h3>
        <div class="pricing-page-price">
          <span data-i18n="pages.pricing.enterprise.price">Kohandatud</span>
        </div>
        <ul class="pricing-page-features">
          <li data-i18n="pages.pricing.enterprise.f1">Mitme asukoha haldus (5+)</li>
          <li data-i18n="pages.pricing.enterprise.f2">Prioriteetne tugi</li>
          <li data-i18n="pages.pricing.enterprise.f3">Kohandatud integratsioonid</li>
          <li data-i18n="pages.pricing.enterprise.f4">Eraldi onboarding</li>
          <li data-i18n="pages.pricing.enterprise.f5">SLA garantii</li>
        </ul>
        <a href="mailto:info@flowdesk.ee" class="pricing-page-cta secondary" data-i18n="pages.pricing.enterprise.cta">Võta ühendust</a>
      </article>
    </div>
  </section>

  <!-- Value Reframe -->
  <section class="section pricing-value">
    <div class="container">
      <h2 data-i18n="pages.pricing.value.title">Mida maksab sulle töökoja kaos?</h2>
      <p data-i18n="pages.pricing.value.text">Üks ununenud remont siin, üks kaotatud klient seal. €75 on vähem kui ühe kaotatud töö hind.</p>
    </div>
  </section>

  <!-- What's Included Grid -->
  <section class="section pricing-includes">
    <div class="container">
      <h2 data-i18n="pages.pricing.includes.title">Kõik kaasas</h2>
      <div class="pricing-includes-grid">
        <!-- 12 items using pages.pricing.includes.i1 through i12 -->
      </div>
    </div>
  </section>

  <!-- Pricing FAQ -->
  <section class="section faq-section">
    <div class="container faq-container">
      <div class="faq-header">
        <h2 data-i18n="pages.pricing.faq.title">Küsimused hindade kohta</h2>
      </div>
      <div class="faq-accordion">
        <!-- 7 FAQ items using same HTML pattern as index.html FAQ -->
        <!-- Keys: pages.pricing.faq.q1/a1 through q7/a7 -->
      </div>
    </div>
  </section>

  <!-- Bottom CTA -->
  <section class="section cta reveal dark">
    <div class="cta-bg-decoration"></div>
    <div class="container cta-inner">
      <h2 data-i18n="pages.pricing.bottomCta.title">Alusta 14-päevast tasuta prooviperioodi</h2>
      <a href="./demo.html" class="btn btn--primary" data-i18n="pages.pricing.bottomCta.button">Broneeri demo</a>
    </div>
  </section>
</main>

<!-- Footer: same as features.html -->
```

**Step 2: Verify in browser**

Open `pricing.html`. Confirm:
- Two pricing cards display side by side (single column on mobile)
- Value reframe section renders
- Includes grid shows 12 items (4 columns desktop, 2 mobile, 1 small mobile)
- FAQ accordion works (reuses existing JS from script.js)
- Translations work

**Step 3: Commit**

```bash
git add pricing.html
git commit -m "Add Pricing page with Standard and Enterprise tiers"
```

---

## Task 4: Create about.html

**Files:**
- Create: `about.html`

**Step 1: Create about.html**

```html
<title>Flowdesk — About</title>
<meta name="description" content="Built by Aigar Sild, owner of Kauplusrattapood.ee. The workshop management tool a shop owner built for shop owners." />
<link rel="canonical" href="https://www.flowdesk.ee/about.html" />
```

`<body data-page="about">`

**Page structure:**

```html
<main>
  <!-- Hero -->
  <section class="page-hero">
    <div class="container">
      <h1 data-i18n="pages.about.hero.title">Ehitatud töökoja omaniku poolt, töökoja omanikele</h1>
    </div>
  </section>

  <!-- Story -->
  <section class="section about-story">
    <div class="container about-story-inner">
      <h2 data-i18n="pages.about.story.title">Lugu</h2>
      <p data-i18n="pages.about.story.p1">...</p>
      <p data-i18n="pages.about.story.p2">...</p>
      <p data-i18n="pages.about.story.p3">...</p>

      <h2 data-i18n="pages.about.proof.title">Tulemus</h2>
      <p data-i18n="pages.about.proof.p1">...</p>
      <a href="https://kauplusrattapood.ee" target="_blank" rel="noopener" class="about-proof-link" data-i18n="pages.about.proof.link">Vaata päris poodi: kauplusrattapood.ee</a>

      <h2 data-i18n="pages.about.mission.title">Missioon</h2>
      <p data-i18n="pages.about.mission.p1">...</p>
    </div>
  </section>

  <!-- CTA -->
  <section class="section cta reveal dark">
    <div class="cta-bg-decoration"></div>
    <div class="container cta-inner">
      <h2 data-i18n="pages.about.cta.title">Lase mul näidata, mida Flowdesk su töökoja jaoks teha saab</h2>
      <a href="./demo.html" class="btn btn--primary" data-i18n="pages.about.cta.button">Broneeri demo</a>
    </div>
  </section>
</main>

<!-- Footer -->
```

**Step 2: Verify in browser**

Open `about.html`. Confirm:
- Story text is readable and well-spaced
- Link to kauplusrattapood.ee opens in new tab
- CTA links to demo page
- Translations work

**Step 3: Commit**

```bash
git add about.html
git commit -m "Add About page with founder story and proof"
```

---

## Task 5: Create demo.html with Calendly embed

**Files:**
- Create: `demo.html`

**Step 1: Create demo.html**

```html
<title>Flowdesk — Book a Demo</title>
<meta name="description" content="Book a free 15-minute demo. See how Flowdesk can organize your workshop." />
<link rel="canonical" href="https://www.flowdesk.ee/demo.html" />
```

Add Calendly CSS in `<head>`:
```html
<link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
```

`<body data-page="demo">`

**Page structure:**

```html
<main>
  <!-- Hero -->
  <section class="page-hero">
    <div class="container">
      <h1 data-i18n="pages.demo.hero.title">Vaata Flowdeski töös</h1>
      <p class="page-hero-subtitle" data-i18n="pages.demo.hero.subtitle">15 minutit, mis võivad muuta su töökoja tööd</p>
    </div>
  </section>

  <!-- Content -->
  <section class="section demo-content">
    <div class="container">
      <!-- What to expect -->
      <div class="demo-expect">
        <h2 data-i18n="pages.demo.expect.title">Mida oodata</h2>
        <ol class="demo-steps">
          <li>
            <span class="demo-step-number">1</span>
            <span data-i18n="pages.demo.expect.step1">Vaatame su praegust töövoogu koos</span>
          </li>
          <li>
            <span class="demo-step-number">2</span>
            <span data-i18n="pages.demo.expect.step2">Näitan, kuidas Flowdesk seda lahendab</span>
          </li>
          <li>
            <span class="demo-step-number">3</span>
            <span data-i18n="pages.demo.expect.step3">Küsi mida tahad — survet ei ole</span>
          </li>
        </ol>
      </div>

      <!-- Calendly Inline Embed -->
      <div class="demo-calendly" id="calendly-embed"></div>

      <!-- Alternative Contact -->
      <div class="demo-alt-contact">
        <h3 data-i18n="pages.demo.alt.title">Eelistad e-maili või telefoni?</h3>
        <p data-i18n="pages.demo.alt.text">Pole probleemi. Võta otse ühendust ja leiame sobiva aja.</p>
        <a href="mailto:info@flowdesk.ee">info@flowdesk.ee</a> · <a href="tel:+37256861763">+372 5686 1763</a>
      </div>
    </div>
  </section>
</main>

<!-- Footer -->
```

Before `</body>`, add Calendly script:

```html
<script src="https://assets.calendly.com/assets/external/widget.js" type="text/javascript" async></script>
<script>
  // Initialize Calendly inline widget after script loads
  function initCalendly() {
    if (typeof Calendly !== 'undefined') {
      Calendly.initInlineWidget({
        url: 'https://calendly.com/aigarsild/30min',
        parentElement: document.getElementById('calendly-embed'),
        prefill: {},
        utm: {}
      });
    } else {
      // Retry after a short delay if Calendly hasn't loaded yet
      setTimeout(initCalendly, 200);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCalendly);
  } else {
    initCalendly();
  }
</script>
```

**Step 2: Verify in browser**

Open `demo.html`. Confirm:
- 3 steps display correctly
- Calendly embed loads and shows booking interface
- Alternative contact info shows with working links
- Translations work
- Mobile layout works

**Step 3: Commit**

```bash
git add demo.html
git commit -m "Add Demo page with Calendly booking embed"
```

---

## Task 6: Cross-page verification and polish

**Files:**
- May modify: `styles.css`, `script.js`, any `.html` file

**Step 1: Test all navigation flows**

Verify these paths work:
- Homepage → Features (nav link)
- Features → Pricing (nav link)
- Pricing → About (nav link)
- About → Demo (nav link)
- Demo → Homepage (logo click)
- Any page → Homepage (logo click)
- Any feature mini-CTA → Demo page
- Pricing CTA → Demo page
- About CTA → Demo page
- Enterprise CTA → opens email to info@flowdesk.ee

**Step 2: Test language switching on every page**

On each page, switch between ET and EN. Confirm:
- All text updates
- Language preference persists across page navigation
- No missing translation keys in console

**Step 3: Test mobile layout on all pages**

Check at 375px width:
- Mobile nav opens/closes
- Feature detail sections stack to single column
- Pricing cards stack to single column
- Anchor nav scrolls horizontally
- All touch targets are large enough (48px+)

**Step 4: Fix any issues found**

Make targeted fixes. Keep changes minimal.

**Step 5: Commit**

```bash
git add -A
git commit -m "Cross-page polish and responsive fixes"
```

---

## Task Summary

| Task | Description | Creates/Modifies |
|------|-------------|-----------------|
| 0 | Multi-page nav support in script.js | `script.js` |
| 1 | Translation keys for all 4 pages | `translations.json` |
| 2 | Features page + page CSS | `features.html`, `styles.css` |
| 3 | Pricing page | `pricing.html` |
| 4 | About page | `about.html` |
| 5 | Demo page with Calendly | `demo.html` |
| 6 | Cross-page testing and polish | Any file |
