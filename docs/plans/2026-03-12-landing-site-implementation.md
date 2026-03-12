# Flowdesk Landing Site Redesign — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers-extended-cc:executing-plans to implement this plan task-by-task.

**Goal:** Transform the single-page Flowdesk landing into a 5-page lead-generation site with Hormozi-style conversion copy, new pricing (€75/location), bilingual ET/EN support, and "Book a Demo" as the primary CTA.

**Architecture:** Multi-page vanilla HTML site. Each page is a standalone `.html` file sharing `styles.css`, `script.js`, and `assets/translations.json`. The existing i18n system (data-i18n attributes + JSON translations) works unchanged — it loads translations relative to each page. No build tools or frameworks.

**Tech Stack:** HTML5, CSS3 (custom properties), vanilla JavaScript, PHP (contact form), Poppins font (Google Fonts)

**Design doc:** `docs/plans/2026-03-12-landing-site-redesign-design.md`

---

## Key Decisions

- **Shared HTML pattern:** Header and footer are copy-pasted into each page (no templating engine). Nav links use relative paths (`./features.html`) instead of hash anchors (`#features`).
- **Active nav state:** Each page sets a `data-page` attribute on `<body>` so script.js can highlight the correct nav link.
- **Translation keys:** New keys are namespaced per page: `home.hero.title`, `features.tickets.title`, `pricing.standard.title`, `about.story.title`, `demo.heading`.
- **Old content:** The current index.html sections (platform, security, old pricing, old FAQ) will be replaced entirely. Old translation keys will be removed.
- **Styling:** New CSS sections are appended to styles.css. Old section styles that are no longer used are removed.
- **No TDD:** This is a static HTML/CSS site with no test framework. Verification is visual (browser check).

---

## Task 0: Backup Current Site and Create Branch

**Files:**
- Modify: git branch

**Step 1: Create feature branch**
```bash
git checkout -b redesign/multi-page-landing
```

**Step 2: Verify clean state**
```bash
git status
```
Expected: clean working tree on `redesign/multi-page-landing`

---

## Task 1: Refactor script.js for Multi-Page Support

**Files:**
- Modify: `script.js`

The current script.js has page-specific code (scrollspy for hash anchors, pricing calculator, FAQ accordion) that will break on pages without those elements. We need to make each feature guard against missing DOM elements (most already do, but scrollspy and pricing need fixes).

**Step 1: Replace scrollspy with multi-page nav highlighting**

Replace the scrollspy section (lines 48-77) with page-based active nav detection:

```javascript
// ============================================
// Navigation Active State (Multi-Page)
// ============================================
function initNavActiveState() {
  const page = document.body.dataset.page || 'home';
  const pageNavMap = {
    'home': './',
    'features': './features.html',
    'pricing': './pricing.html',
    'about': './about.html',
    'demo': './demo.html'
  };

  document.querySelectorAll('.main-nav a').forEach(link => {
    const href = link.getAttribute('href');
    const isActive = href === pageNavMap[page] ||
      (page === 'home' && (href === './' || href === './index.html' || href === '#top'));
    link.classList.toggle('is-active', isActive);
  });
}

initNavActiveState();
```

**Step 2: Guard pricing calculator**

The pricing calculator (lines 311-346) already checks for DOM elements, but update `BASE_PRICE` at the top of the file:

```javascript
const BASE_PRICE = 75; // €75 per location per month
```

Remove the addon checkbox pricing logic since new pricing has no add-ons. Replace `updateBaasPrice` and `initPricing` with a no-op or remove entirely.

**Step 3: Ensure FAQ, mobile nav, reveal, and i18n all guard against missing elements**

These already do (`if (!question || !answer) return;`, etc.) — verify and leave as-is.

**Step 4: Update translation path to work from any page depth**

The current `fetch('./assets/translations.json')` uses a relative path. Since all pages are at root level, this works without changes.

**Step 5: Commit**
```bash
git add script.js
git commit -m "refactor: update script.js for multi-page site support"
```

---

## Task 2: Write All Translation Content (translations.json)

**Files:**
- Modify: `assets/translations.json`

This is the largest task. We replace the entire translations.json with new keys organized by page. All content must be written in both English and Estonian, using natural conversational tone (humanizer principles: no AI-sounding language, no inflated symbolism, direct and specific).

**Step 1: Write the complete new translations.json**

Key structure (abbreviated — full content in implementation):

```json
{
  "en": {
    // --- Shared (header, footer, CTA buttons) ---
    "nav.home": "Home",
    "nav.features": "Features",
    "nav.pricing": "Pricing",
    "nav.about": "About",
    "nav.demo": "Book a Demo",
    "cta.demo": "Book a Demo",
    "cta.watch": "Watch How It Works",
    "cta.trial": "Start 14-Day Free Trial",
    "cta.contact": "Contact Us",
    "footer.tagline": "Workshop management built by a shop owner, for shop owners.",
    "footer.email": "info@flowdesk.ee",
    "footer.phone": "+372 5686 1763",
    "footer.copyright": "Flowdesk 2025",
    "footer.lang.et": "Eesti keeles",
    "footer.lang.en": "In English",

    // --- HOME PAGE ---
    "home.hero.title": "Stop Losing Jobs to Workshop Chaos",
    "home.hero.subtitle": "Bring order to repairs, inventory, and customers. One tool. No app install. Works in your browser.",
    "home.proof.badge": "Built by a repair shop owner. Tested in a real workshop.",
    "home.proof.result": "Kauplusrattapood.ee grew from €50k to €100k annual revenue after switching to Flowdesk",
    "home.proof.link": "See the shop",
    "home.pain.title": "Sound familiar?",
    "home.pain.card1.title": "Jobs slip through the cracks",
    "home.pain.card1.text": "Paper notes get lost. WhatsApp threads pile up. A customer calls and nobody knows where their equipment is.",
    "home.pain.card2.title": "You can't see what's happening",
    "home.pain.card2.text": "Which jobs are waiting? Who's working on what? You end up walking around the shop asking people.",
    "home.pain.card3.title": "Evenings go to admin",
    "home.pain.card3.text": "Typing invoices, counting stock, figuring out what sold today. The paperwork never ends.",
    "home.solution.title": "One tool to run your whole workshop",
    "home.solution.pillar1.title": "Workshop Control",
    "home.solution.pillar1.text": "Drag-and-drop kanban board for every job. Assign mechanics, track progress, scan QR codes on printed tickets. Everyone sees the same board in real time.",
    "home.solution.pillar2.title": "Sales & Inventory",
    "home.solution.pillar2.text": "Receipts, invoices, stock tracking. Sell parts to walk-in customers. Send SMS when repairs are done. Stock updates itself when you create a receipt.",
    "home.solution.pillar3.title": "Business Intelligence",
    "home.solution.pillar3.text": "Revenue by day, week, month. See which services make money. Track mechanic performance. Know your numbers without a spreadsheet.",
    "home.how.title": "Up and running in a day",
    "home.how.step1.title": "Book a demo",
    "home.how.step1.text": "15 minutes. We walk you through the platform live.",
    "home.how.step2.title": "We set up your workspace",
    "home.how.step2.text": "Free setup. We import your products, configure your services, invite your team.",
    "home.how.step3.title": "Start working",
    "home.how.step3.text": "Your workshop runs from Flowdesk starting today. Browser-based, no installation.",
    "home.pricing.title": "Simple pricing, no surprises",
    "home.pricing.price": "€75",
    "home.pricing.period": "/month per location",
    "home.pricing.includes": "Everything included. Unlimited users. 100 SMS/month.",
    "home.pricing.link": "See full pricing",
    "home.faq.title": "Questions",
    "home.faq.q1": "What kind of shops use Flowdesk?",
    "home.faq.a1": "Bike shops, electronics repair, appliance service, phone repair, equipment rental — any business that takes in items, works on them, and returns them to customers.",
    "home.faq.q2": "Do I need to install anything?",
    "home.faq.a2": "No. Flowdesk runs in your browser. Open it on your computer, tablet, or phone. No app downloads, no IT setup.",
    "home.faq.q3": "How long does setup take?",
    "home.faq.a3": "Most shops are up and running within a day. We handle the initial setup for you — products, services, team invites — so you can focus on your work.",
    "home.faq.q4": "Is my data safe?",
    "home.faq.a4": "Yes. Encrypted storage, EU-compliant hosting, automatic backups. Each workspace is fully isolated.",
    "home.faq.q5": "Can I try before committing?",
    "home.faq.a5": "Yes — 14-day free trial, no credit card required. Cancel anytime if it's not for you.",
    "home.faq.q6": "What if I need help?",
    "home.faq.a6": "Email support included. We're a small team and we actually answer.",
    "home.final.title": "What's workshop chaos costing you every month?",
    "home.final.subtitle": "Lost jobs, forgotten repairs, unhappy customers. For €75/month, find out what organized feels like.",

    // --- FEATURES PAGE ---
    "features.hero.title": "Everything your workshop needs. Nothing it doesn't.",
    "features.hero.subtitle": "Built for shops that fix things — from intake to invoice, all in one browser tab.",
    "features.tickets.title": "Service Tickets",
    "features.tickets.text": "Create a job ticket in 30 seconds. Customer name, equipment, service type, estimated cost. Print a receipt with a QR code and attach it to the item. The customer record is created automatically.",
    "features.tickets.bullets": "Full intake form with customer details|Equipment brand and service type selection|Multiple service lines per ticket|Automatic PDF receipt with QR code|Customer auto-creation and duplicate detection",
    "features.workshop.title": "Workshop Board",
    "features.workshop.text": "A kanban board your whole team sees. Drag jobs between columns: To Do, In Progress, Waiting for Parts, Done. Assign mechanics, leave comments, search by customer or ticket ID. Works on phones too.",
    "features.workshop.bullets": "Drag-and-drop on desktop and mobile|Customizable columns for your workflow|Real-time updates for all team members|Mechanic assignment and comments|Archive completed tickets to keep it clean",
    "features.receipts.title": "Receipts & Invoicing",
    "features.receipts.text": "Build a receipt, print it, send an SMS to the customer. Works with thermal printers (80mm) and A4. Pin your most-used products for quick access. VAT calculated automatically.",
    "features.receipts.bullets": "Thermal (80mm) and A4 print formats|Search and add products from inventory|SMS notification when the job is done|Link receipts to service tickets|Quick sales for walk-in customers",
    "features.inventory.title": "Inventory Management",
    "features.inventory.text": "Add products with prices, quantities, suppliers, barcodes. Stock goes down automatically when you create a receipt. Get alerts when items run low.",
    "features.inventory.bullets": "Product catalog with categories and suppliers|Stock auto-updates on receipt creation|Low stock alerts on your dashboard|Search by name, barcode, or keyword|Manual adjustments for stock takes",
    "features.bookings.title": "Bookings & Calendar",
    "features.bookings.text": "Schedule appointments. Pick a date, time, duration. When the customer arrives, convert the booking into a service ticket with one click — all details carry over.",
    "features.bookings.bullets": "Date, time, and duration picker|Calendar view with open and booked slots|Convert booking to ticket in one click|Booking statuses: Scheduled, Completed, Cancelled|Notes for special instructions or parts to pre-order",
    "features.customers.title": "Customer Database & Client Portal",
    "features.customers.text": "Every customer who walks through your door gets a record. Full service history, receipts, contact info. Customers can log in to check their repair status and download receipts themselves.",
    "features.customers.bullets": "Automatic customer creation from tickets|Full service history per customer|Client portal for self-service status checks|PDF receipt downloads for customers|Marketing consent tracking",
    "features.team.title": "Team Management & Scheduling",
    "features.team.text": "Invite your team, set roles (admin, manager, worker, client). Plan shifts on a weekly calendar. See who's working today right from your dashboard.",
    "features.team.bullets": "Four permission levels|Weekly shift planning calendar|Dashboard shows today's team availability|Mechanic performance tracking|Activate or deactivate members anytime",
    "features.analytics.title": "Sales & Analytics",
    "features.analytics.text": "Revenue by day, week, month. Products vs services breakdown. See which mechanic generates the most revenue. Know exactly where your money comes from.",
    "features.analytics.bullets": "Revenue tracking by time period|Service type revenue analysis|Mechanic earnings and job counts|Workshop queue revenue estimate|Admin and manager access only",
    "features.qr.title": "QR Code Scanning",
    "features.qr.text": "Every ticket receipt has a QR code. Scan it with your phone camera to open the ticket instantly. Update status, add comments, check parts — all from the scan view. No app needed.",
    "features.qr.bullets": "Scan with any phone camera (browser-based)|Quick status updates from scan view|Add comments and parts notes|Mobile-optimized large buttons|Attach printed receipt to equipment as a tag",
    "features.cta.title": "See it in action",
    "features.cta.text": "Book a 15-minute demo and we'll walk you through every feature with your specific workflow in mind.",

    // --- PRICING PAGE ---
    "pricing.hero.title": "One plan. Everything included.",
    "pricing.hero.subtitle": "No per-user fees, no hidden costs, no module upsells. Just one price for your whole shop.",
    "pricing.standard.title": "Standard",
    "pricing.standard.price": "€75",
    "pricing.standard.period": "/month per location",
    "pricing.standard.subtitle": "Everything your workshop needs to run smoothly.",
    "pricing.standard.f1": "Full workshop management (kanban, tickets, statuses)",
    "pricing.standard.f2": "Unlimited users — add your whole team",
    "pricing.standard.f3": "Inventory & product management",
    "pricing.standard.f4": "Receipts & invoicing (thermal + A4)",
    "pricing.standard.f5": "Customer database & service history",
    "pricing.standard.f6": "Bookings & appointment calendar",
    "pricing.standard.f7": "Team scheduling & shift planning",
    "pricing.standard.f8": "Sales analytics & revenue tracking",
    "pricing.standard.f9": "Client portal for customer self-service",
    "pricing.standard.f10": "QR code scanning & mobile workflow",
    "pricing.standard.f11": "100 SMS notifications per month",
    "pricing.standard.f12": "Roles & permissions (admin, manager, worker, client)",
    "pricing.standard.sms": "Additional SMS: €0.10 each",
    "pricing.standard.vat": "VAT will be added to the price",
    "pricing.standard.trial": "14-day free trial — no credit card required",
    "pricing.enterprise.title": "Enterprise",
    "pricing.enterprise.subtitle": "For larger operations with multiple locations and custom needs.",
    "pricing.enterprise.f1": "Everything in Standard",
    "pricing.enterprise.f2": "Multi-location management (5+ locations)",
    "pricing.enterprise.f3": "Priority support with dedicated onboarding",
    "pricing.enterprise.f4": "Custom integrations (accounting, POS, e-commerce)",
    "pricing.enterprise.f5": "SSO and user provisioning",
    "pricing.enterprise.f6": "Additional security and compliance (audits, policies)",
    "pricing.enterprise.custom": "Custom pricing",
    "pricing.enterprise.contact": "Contact us for a quote",
    "pricing.faq.title": "Pricing questions",
    "pricing.faq.q1": "What counts as a location?",
    "pricing.faq.a1": "One physical shop or workshop. If you have one address, that's one location. Multiple locations get the Enterprise plan.",
    "pricing.faq.q2": "Is there really no per-user fee?",
    "pricing.faq.a2": "Really. Add your whole team — mechanics, managers, front desk — all included in the €75/month.",
    "pricing.faq.q3": "What happens after the free trial?",
    "pricing.faq.a3": "If you want to continue, you start paying. If not, no charge. We don't ask for a credit card upfront.",
    "pricing.faq.q4": "Can I cancel anytime?",
    "pricing.faq.a4": "Yes. Monthly billing, cancel anytime. No contracts, no exit fees.",
    "pricing.faq.q5": "What about SMS costs?",
    "pricing.faq.a5": "100 SMS per month are included. If you send more, each additional SMS costs €0.10. Most shops stay well within the 100.",
    "pricing.compare.title": "What does doing nothing cost you?",
    "pricing.compare.text": "A forgotten repair costs you a customer. A missed invoice costs you revenue. A confused team costs you hours every week. €75/month buys you peace of mind.",

    // --- ABOUT PAGE ---
    "about.hero.title": "Built in a bike shop. For every repair shop.",
    "about.hero.subtitle": "Flowdesk exists because spreadsheets and sticky notes don't scale.",
    "about.story.title": "The story",
    "about.story.p1": "I'm Aigar Sild. I own Kauplusrattapood.ee, a bike shop in Estonia. A few years ago, the shop was doing around €50,000 a year. Not bad, but I knew we were leaving money on the table.",
    "about.story.p2": "The problem wasn't skill — my mechanics are good at what they do. The problem was everything around the actual repair work. Jobs got lost in WhatsApp threads. We couldn't tell how many bikes were waiting. Invoicing happened at the end of the day, if it happened at all. Parts ran out because nobody tracked stock.",
    "about.story.p3": "I looked for software that could handle our workflow. Everything was either built for car dealerships with 50 employees, or it was a generic project management tool that needed months of customization.",
    "about.story.p4": "So I built Flowdesk. Specifically for shops like mine — small teams that fix things and sell parts.",
    "about.story.p5": "After putting Flowdesk into our daily workflow, the shop went from €50,000 to €100,000 in annual revenue. Not because we got more customers overnight — because we stopped losing the ones we had. Jobs tracked properly. Invoices sent on time. Stock managed automatically.",
    "about.story.p6": "Now I'm making Flowdesk available to every repair shop that faces the same problems we did.",
    "about.shop.title": "See it in the real world",
    "about.shop.text": "Kauplusrattapood.ee runs on Flowdesk every day. Real shop, real results.",
    "about.shop.link": "Visit the shop",
    "about.cta.title": "Let me show you what Flowdesk can do for your shop",

    // --- DEMO PAGE ---
    "demo.hero.title": "Book a Demo",
    "demo.hero.subtitle": "15 minutes. We walk you through Flowdesk with your specific workflow in mind.",
    "demo.expect.title": "What to expect",
    "demo.expect.item1": "A live walkthrough of the platform — not a sales pitch",
    "demo.expect.item2": "We'll look at your current workflow and show how Flowdesk fits",
    "demo.expect.item3": "Bring your questions — we'll answer all of them",
    "demo.expect.item4": "No commitment, no pressure",
    "demo.alternative.title": "Prefer email or phone?",
    "demo.alternative.text": "Reach us at info@flowdesk.ee or call +372 5686 1763"
  },
  "et": {
    // --- Shared ---
    "nav.home": "Avaleht",
    "nav.features": "Funktsionaalsus",
    "nav.pricing": "Hinnad",
    "nav.about": "Meist",
    "nav.demo": "Broneeri demo",
    "cta.demo": "Broneeri demo",
    "cta.watch": "Vaata, kuidas toimib",
    "cta.trial": "Alusta 14-päevast prooviperioodi",
    "cta.contact": "Võta ühendust",
    "footer.tagline": "Töökoja haldus, mille lõi töökoja omanik teistele töökoja omanikele.",
    "footer.email": "info@flowdesk.ee",
    "footer.phone": "+372 5686 1763",
    "footer.copyright": "Flowdesk 2025",
    "footer.lang.et": "Eesti keeles",
    "footer.lang.en": "In English",

    // --- HOME PAGE ---
    "home.hero.title": "Lõpeta tööde kaotamine töökoja kaoses",
    "home.hero.subtitle": "Too kord remontidesse, lattu ja klientidesse. Üks tööriist. Midagi ei pea installima. Töötab brauseris.",
    "home.proof.badge": "Loodud remonditöökoja omaniku poolt. Testitud päris töökojas.",
    "home.proof.result": "Kauplusrattapood.ee käive kasvas €50k-lt €100k-ni aastas pärast Flowdeski kasutuselevõttu",
    "home.proof.link": "Vaata poodi",
    "home.pain.title": "Tundub tuttav?",
    "home.pain.card1.title": "Tööd kaovad vahelt ära",
    "home.pain.card1.text": "Paberimärkmed lähevad kaduma. WhatsApp-lõimed kuhjuvad. Klient helistab ja keegi ei tea, kus tema seade on.",
    "home.pain.card2.title": "Sa ei näe, mis töökojas toimub",
    "home.pain.card2.text": "Millised tööd ootavad? Kes millega tegeleb? Lõpuks kõnnid mööda töökoda ja küsid inimeste käest.",
    "home.pain.card3.title": "Õhtud kuluvad adminile",
    "home.pain.card3.text": "Arvete trükkimine, lao lugemine, tänase müügi kokku ajamine. Paberimajandusele ei tule lõppu.",
    "home.solution.title": "Üks tööriist kogu töökoja juhtimiseks",
    "home.solution.pillar1.title": "Töökoja kontroll",
    "home.solution.pillar1.text": "Lohista-ja-aseta kanban-tahvel iga töö jaoks. Määra mehaanikud, jälgi edenemist, skanni prinditud piletite QR-koode. Kõik näevad sama tahvlit reaalajas.",
    "home.solution.pillar2.title": "Müük ja laohaldus",
    "home.solution.pillar2.text": "Kviitungid, arved, laoseisu jälgimine. Müü varuosi ka sisseastujatele. Saada SMS, kui remont on valmis. Laoseis uueneb automaatselt kviitungi loomisel.",
    "home.solution.pillar3.title": "Äriteave",
    "home.solution.pillar3.text": "Käive päeva, nädala, kuu lõikes. Vaata, millised teenused toovad raha. Jälgi mehaaniku tulemuslikkust. Tea oma numbreid ilma tabelita.",
    "home.how.title": "Tööle ühe päevaga",
    "home.how.step1.title": "Broneeri demo",
    "home.how.step1.text": "15 minutit. Näitame platvormi elavalt.",
    "home.how.step2.title": "Seadistame sinu tööruumi",
    "home.how.step2.text": "Tasuta seadistus. Impordime su tooted, häälestame teenused, kutsume meeskonna.",
    "home.how.step3.title": "Hakka tööle",
    "home.how.step3.text": "Sinu töökoda jookseb Flowdeskis alates tänasest. Brauseripõhine, installimist pole vaja.",
    "home.pricing.title": "Lihtne hind, ilma üllatusteta",
    "home.pricing.price": "€75",
    "home.pricing.period": "/kuu asukoha kohta",
    "home.pricing.includes": "Kõik kaasa arvatud. Piiramatu kasutajate arv. 100 SMS/kuus.",
    "home.pricing.link": "Vaata täielikku hinnastamist",
    "home.faq.title": "Küsimused",
    "home.faq.q1": "Millised poed kasutavad Flowdeski?",
    "home.faq.a1": "Jalgrattapoed, elektroonikaremont, kodumasinate teenindus, telefoniremont, varustuse rent — iga ettevõte, mis võtab asju vastu, parandab neid ja tagastab klientidele.",
    "home.faq.q2": "Kas ma pean midagi installima?",
    "home.faq.a2": "Ei. Flowdesk töötab su brauseris. Ava see arvutis, tahvlis või telefonis. Mingeid äppe alla laadida pole vaja.",
    "home.faq.q3": "Kui kaua seadistamine aega võtab?",
    "home.faq.a3": "Enamik poode on töökorras ühe päevaga. Meie teeme algse seadistuse sinu eest — tooted, teenused, tiimikutsed — et sina saaksid keskenduda oma tööle.",
    "home.faq.q4": "Kas mu andmed on kaitstud?",
    "home.faq.a4": "Jah. Krüpteeritud salvestamine, EL-i nõuetele vastav hostimine, automaatsed varukoopiad. Iga tööruum on täielikult eraldatud.",
    "home.faq.q5": "Kas saan enne sidumist proovida?",
    "home.faq.a5": "Jah — 14-päevane tasuta prooviperiood, krediitkaarti pole vaja. Tühista igal ajal, kui see sulle ei sobi.",
    "home.faq.q6": "Mis siis, kui mul on abi vaja?",
    "home.faq.a6": "E-posti tugi on kaasa arvatud. Me oleme väike tiim ja me vastame tegelikult.",
    "home.final.title": "Mida töökoja kaos sulle igakuiselt maksma läheb?",
    "home.final.subtitle": "Kaotatud tööd, unustatud remondid, rahulolematud kliendid. €75/kuus ja saad teada, milline on kord.",

    // --- FEATURES PAGE ---
    "features.hero.title": "Kõik, mida su töökoda vajab. Mitte midagi üleliigset.",
    "features.hero.subtitle": "Loodud poodidele, mis asju parandavad — vastuvõtust arveni, kõik ühes brauseri vahelehel.",
    "features.tickets.title": "Töölehed",
    "features.tickets.text": "Loo tööleht 30 sekundiga. Kliendi nimi, seade, teenuse tüüp, eeldatav maksumus. Prindi kviitung QR-koodiga ja kinnita see eseme külge. Kliendikirje luuakse automaatselt.",
    "features.tickets.bullets": "Täielik vastuvõtuvorm kliendi andmetega|Seadme brändi ja teenuse tüübi valik|Mitu teenust ühe pileti kohta|Automaatne PDF-kviitung QR-koodiga|Kliendi automaatne loomine ja duplikaatide tuvastamine",
    "features.workshop.title": "Töökoja tahvel",
    "features.workshop.text": "Kanban-tahvel, mida kogu meeskond näeb. Lohista töid tulpade vahel: Teha, Töös, Ootab varuosi, Valmis. Määra mehaanikuid, lisa kommentaare, otsi kliendi või pileti ID järgi. Töötab ka telefonidel.",
    "features.workshop.bullets": "Lohista-ja-aseta arvutis ja mobiiilis|Kohandatavad tulbad sinu töövoole|Reaalajas uuendused kogu meeskonnale|Mehaaniku määramine ja kommentaarid|Arhiveeri lõpetatud piletid, et tahvel puhas oleks",
    "features.receipts.title": "Kviitungid ja arveldus",
    "features.receipts.text": "Koosta kviitung, prindi välja, saada kliendile SMS. Töötab termoprinteritega (80mm) ja A4-ga. Kinnita enimkasutatud tooted kiireks ligipääsuks. KM arvutatakse automaatselt.",
    "features.receipts.bullets": "Termo (80mm) ja A4 prindivorming|Otsi ja lisa tooteid laost|SMS-teavitus, kui töö on valmis|Seo kviitungid töölehtedega|Kiirmüük sisseastujatele",
    "features.inventory.title": "Laohaldus",
    "features.inventory.text": "Lisa tooted hindade, koguste, tarnijate, triipkoodidega. Laoseis langeb automaatselt, kui kviitungi lood. Saa hoiatusi, kui kaup otsa saab.",
    "features.inventory.bullets": "Tootekataloog kategooriate ja tarnijatega|Laoseis uueneb automaatselt kviitungi loomisel|Madala laoseisu hoiatused töölaual|Otsing nime, triipkoodi või märksõna järgi|Käsitsi korrigeerimised inventuuride jaoks",
    "features.bookings.title": "Broneeringud ja kalender",
    "features.bookings.text": "Planeeri kohtumisi. Vali kuupäev, kellaaeg, kestus. Kui klient saabub, muuda broneering tööleheks ühe klikiga — kõik andmed kanduvad üle.",
    "features.bookings.bullets": "Kuupäeva, kellaaja ja kestuse valik|Kalendrivaade avatud ja broneeritud aegadega|Muuda broneering piletiks ühe klikiga|Broneeringu staatused: Planeeritud, Lõpetatud, Tühistatud|Märkmed erisoovide või eeltellimistavate osade jaoks",
    "features.customers.title": "Kliendibaas ja kliendiportaal",
    "features.customers.text": "Iga klient, kes su uksest sisse astub, saab kirje. Täielik teenusajalugu, kviitungid, kontaktinfo. Kliendid saavad ise sisse logida, remondi staatust kontrollida ja kviitungeid alla laadida.",
    "features.customers.bullets": "Automaatne kliendi loomine piletitelt|Täielik teenusajalugu kliendi kohta|Kliendiportaal iseteeninduslikuks staatuse jälgimiseks|PDF-kviitungite allalaadimine klientidele|Turundusnõusoleku jälgimine",
    "features.team.title": "Meeskonna haldus ja graafik",
    "features.team.text": "Kutsu oma meeskond, määra rollid (admin, juht, töötaja, klient). Planeeri vahetusi nädalase kalendri peal. Vaata töölaual, kes täna tööl on.",
    "features.team.bullets": "Neli õiguste taset|Nädalane vahetuste planeerimine|Töölaud näitab tänast meeskonna saadavust|Mehaaniku tulemuslikkuse jälgimine|Aktiveeri või deaktiveeri liikmeid igal ajal",
    "features.analytics.title": "Müük ja analüütika",
    "features.analytics.text": "Käive päeva, nädala, kuu lõikes. Toodete vs teenuste jaotus. Vaata, milline mehhaanik toodab enim käivet. Tea täpselt, kust su raha tuleb.",
    "features.analytics.bullets": "Käive jälgimine perioodi kaupa|Teenuse tüübi käive analüüs|Mehaaniku teenistus ja tööde arv|Töökoja järjekorra käive hinnang|Ainult adminile ja juhile",
    "features.qr.title": "QR-koodi skaneerimine",
    "features.qr.text": "Igal pileti kviitungil on QR-kood. Skanni telefoniga ja pilet avaneb kohe. Uuenda staatust, lisa kommentaare, kontrolli varuosi — kõik skaneerimise vaatest. Äppi pole vaja.",
    "features.qr.bullets": "Skanni mis tahes telefonikaameraga (brauseripõhine)|Kiired staatuse uuendused skaneerimise vaatest|Lisa kommentaare ja varuosade märkmeid|Mobiilile optimeeritud suured nupud|Kinnita prinditud kviitung seadme külge sildina",
    "features.cta.title": "Vaata tegevuses",
    "features.cta.text": "Broneeri 15-minutiline demo ja näitame sulle iga funktsiooni just sinu töövoo kontekstis.",

    // --- PRICING PAGE ---
    "pricing.hero.title": "Üks plaan. Kõik kaasa arvatud.",
    "pricing.hero.subtitle": "Kasutajapõhiseid tasusid pole, varjatud kulusid pole, moodulite lisamüüki pole. Lihtsalt üks hind kogu su poe jaoks.",
    "pricing.standard.title": "Standard",
    "pricing.standard.price": "€75",
    "pricing.standard.period": "/kuu asukoha kohta",
    "pricing.standard.subtitle": "Kõik, mida su töökoda vajab sujuvaks tööks.",
    "pricing.standard.f1": "Täielik töökoja haldus (kanban, piletid, staatused)",
    "pricing.standard.f2": "Piiramatu kasutajate arv — lisa kogu meeskond",
    "pricing.standard.f3": "Lao- ja tootehaldus",
    "pricing.standard.f4": "Kviitungid ja arveldus (termo + A4)",
    "pricing.standard.f5": "Kliendibaas ja teenusajalugu",
    "pricing.standard.f6": "Broneeringud ja kohtumiste kalender",
    "pricing.standard.f7": "Meeskonna graafik ja vahetuste planeerimine",
    "pricing.standard.f8": "Müügianalüütika ja käive jälgimine",
    "pricing.standard.f9": "Kliendiportaal iseteeninduseks",
    "pricing.standard.f10": "QR-koodi skaneerimine ja mobiilne töövoog",
    "pricing.standard.f11": "100 SMS-teavitust kuus",
    "pricing.standard.f12": "Rollid ja õigused (admin, juht, töötaja, klient)",
    "pricing.standard.sms": "Lisanduvad SMS-id: €0.10 tükk",
    "pricing.standard.vat": "Hinnale lisandub käibemaks",
    "pricing.standard.trial": "14-päevane tasuta prooviperiood — krediitkaarti pole vaja",
    "pricing.enterprise.title": "Enterprise",
    "pricing.enterprise.subtitle": "Suurematele operatsioonidele mitme asukohaga ja kohandatud vajadustega.",
    "pricing.enterprise.f1": "Kõik Standardis",
    "pricing.enterprise.f2": "Mitme asukoha haldus (5+ asukohta)",
    "pricing.enterprise.f3": "Prioriteetne tugi eraldi onboardinguga",
    "pricing.enterprise.f4": "Kohandatud integratsioonid (raamatupidamine, POS, e-pood)",
    "pricing.enterprise.f5": "SSO ja kasutajate provisioning",
    "pricing.enterprise.f6": "Täiendav turvalisus ja vastavus (auditid, poliitikad)",
    "pricing.enterprise.custom": "Kohandatud hinnastamine",
    "pricing.enterprise.contact": "Võta ühendust hinnapakkumise saamiseks",
    "pricing.faq.title": "Küsimused hindade kohta",
    "pricing.faq.q1": "Mis loeb asukohaks?",
    "pricing.faq.a1": "Üks füüsiline pood või töökoda. Kui sul on üks aadress, see on üks asukoht. Mitu asukohta saavad Enterprise plaani.",
    "pricing.faq.q2": "Kas tõesti pole kasutajapõhist tasu?",
    "pricing.faq.a2": "Tõesti. Lisa kogu meeskond — mehaanikud, juhid, letitöötajad — kõik on kaasa arvatud €75/kuus.",
    "pricing.faq.q3": "Mis juhtub pärast tasuta prooviperioodi?",
    "pricing.faq.a3": "Kui soovid jätkata, hakkad maksma. Kui ei, siis tasu ei võeta. Me ei küsi ette krediitkaarti.",
    "pricing.faq.q4": "Kas saan igal ajal tühistada?",
    "pricing.faq.a4": "Jah. Kuupõhine arveldus, tühista igal ajal. Lepinguid pole, lahkumistasusid pole.",
    "pricing.faq.q5": "Aga SMS-i kulud?",
    "pricing.faq.a5": "100 SMS-i kuus on kaasa arvatud. Kui saadad rohkem, iga lisandud SMS maksab €0.10. Enamik poode jääb 100 piiresse.",
    "pricing.compare.title": "Mida mitte-midagi-tegemine sulle maksab?",
    "pricing.compare.text": "Unustatud remont kaotab sulle kliendi. Tegemata arve kaotab sulle tulu. Segaduses meeskond maksab sulle tunde igal nädalal. €75/kuus ostab meelerahu.",

    // --- ABOUT PAGE ---
    "about.hero.title": "Loodud jalgrattapoes. Iga remonditöökoja jaoks.",
    "about.hero.subtitle": "Flowdesk on olemas, sest tabelid ja kleeppaberid ei skaleeru.",
    "about.story.title": "Lugu",
    "about.story.p1": "Mina olen Aigar Sild. Mulle kuulub Kauplusrattapood.ee, jalgrattapood Eestis. Paar aastat tagasi tegi pood umbes €50 000 aastas käivet. Pole paha, aga ma teadsin, et raha jääb lauale.",
    "about.story.p2": "Probleem polnud oskustes — mu mehaanikud on head selles, mida nad teevad. Probleem oli kõiges selle ümber. Tööd kadusid WhatsAppi lõimedesse. Me ei teadnud, mitu ratast ootas. Arveldamine toimus päeva lõpus, kui üldse. Varuosad said otsa, sest keegi ei jälginud laoseisu.",
    "about.story.p3": "Otsisin tarkvara, mis meie töövoogu haldaks. Kõik oli kas ehitatud autokauplustele 50 töötajaga, või oli see üldine projektihalduse tööriist, mis vajas kuude kaupa kohandamist.",
    "about.story.p4": "Nii ma ehitasingi Flowdeski. Spetsiaalselt poodidele nagu minu oma — väikesed meeskonnad, kes asju parandavad ja varuosi müüvad.",
    "about.story.p5": "Pärast Flowdeski igapäevasesse töövoolu panemist kasvas poe käive €50 000-lt €100 000-le aastas. Mitte sellepärast, et me üleöö rohkem kliente saime — vaid sellepärast, et me lõpetasime olemasolevate kaotamise. Tööd korralikult jälgitud. Arved õigel ajal saadetud. Laoseis automaatselt hallatud.",
    "about.story.p6": "Nüüd teen Flowdeski kättesaadavaks igale remonditöökojale, kes seisab silmitsi samade probleemidega, mis meil olid.",
    "about.shop.title": "Vaata pärismaailmas",
    "about.shop.text": "Kauplusrattapood.ee töötab Flowdeskil iga päev. Päris pood, päris tulemused.",
    "about.shop.link": "Külasta poodi",
    "about.cta.title": "Las ma näitan, mida Flowdesk su poe jaoks teha saab",

    // --- DEMO PAGE ---
    "demo.hero.title": "Broneeri demo",
    "demo.hero.subtitle": "15 minutit. Näitame Flowdeski just sinu töövoo kontekstis.",
    "demo.expect.title": "Mida oodata",
    "demo.expect.item1": "Elav platvormi läbikäik — mitte müügikõne",
    "demo.expect.item2": "Vaatame su praegust töövoogu ja näitame, kuidas Flowdesk sobib",
    "demo.expect.item3": "Too oma küsimused kaasa — vastame kõigile",
    "demo.expect.item4": "Kohustusi pole, survet pole",
    "demo.alternative.title": "Eelistad e-posti või telefoni?",
    "demo.alternative.text": "Kirjuta meile info@flowdesk.ee või helista +372 5686 1763"
  }
}
```

**Step 2: Commit**
```bash
git add assets/translations.json
git commit -m "content: rewrite all translations for multi-page site with Hormozi-style copy"
```

---

## Task 3: Create Shared Header & Footer HTML Pattern

Before building individual pages, define the shared header/footer pattern that all pages will use.

**Files:**
- Reference: `index.html` (current header lines 35-76, footer lines 605-637)

**Shared Header Pattern (for all pages):**

```html
<header class="site-header">
  <div class="container header-inner">
    <a href="./" class="logo">
      <img src="./assets/flowdesk.svg" alt="Flowdesk" class="logo-mark" />
    </a>
    <nav class="main-nav" aria-label="Primary">
      <ul id="nav-list">
        <li><a href="./" data-i18n="nav.home">Avaleht</a></li>
        <li><a href="./features.html" data-i18n="nav.features">Funktsionaalsus</a></li>
        <li><a href="./pricing.html" data-i18n="nav.pricing">Hinnad</a></li>
        <li><a href="./about.html" data-i18n="nav.about">Meist</a></li>
        <li><a href="./demo.html" class="nav-cta" data-i18n="nav.demo">Broneeri demo</a></li>
        <li class="nav-lang">
          <div class="lang-inline">
            <button class="lang-item" data-lang="et" aria-label="Eesti"><img class="flag" src="./assets/est.svg" alt="" /></button>
            <button class="lang-item" data-lang="en" aria-label="English"><img class="flag" src="./assets/eng.svg" alt="" /></button>
          </div>
        </li>
      </ul>
    </nav>
    <div class="header-right">
      <button class="nav-toggle" aria-expanded="false" aria-controls="nav-list">
        <span class="sr-only">Menu</span>
        <span class="hamburger" aria-hidden="true"></span>
      </button>
      <div class="lang-dropdown">
        <button class="lang-button" aria-haspopup="menu" aria-expanded="false" aria-label="Change language">
          <img class="flag" src="./assets/est.svg" alt="" />
        </button>
        <ul class="lang-menu" role="menu">
          <li role="menuitem"><button class="lang-item" data-lang="et" aria-label="Eesti"><img class="flag" src="./assets/est.svg" alt="" /></button></li>
          <li role="menuitem"><button class="lang-item" data-lang="en" aria-label="English"><img class="flag" src="./assets/eng.svg" alt="" /></button></li>
        </ul>
      </div>
    </div>
  </div>
</header>
<div class="nav-overlay" aria-hidden="true"></div>
```

**Shared Footer Pattern (for all pages):**

```html
<footer class="site-footer">
  <div class="container footer-top">
    <div class="footer-left">
      <img src="./assets/flowdesk-white.svg" alt="Flowdesk" class="footer-logo" />
      <p class="footer-tagline" data-i18n="footer.tagline">Töökoja haldus, mille lõi töökoja omanik.</p>
    </div>
    <div class="footer-center">
      <nav class="footer-nav" aria-label="Footer">
        <a href="./" data-i18n="nav.home">Avaleht</a>
        <a href="./features.html" data-i18n="nav.features">Funktsionaalsus</a>
        <a href="./pricing.html" data-i18n="nav.pricing">Hinnad</a>
        <a href="./about.html" data-i18n="nav.about">Meist</a>
        <a href="./demo.html" data-i18n="nav.demo">Broneeri demo</a>
      </nav>
    </div>
    <div class="footer-right">
      <a class="footer-contact" href="mailto:info@flowdesk.ee">
        <span class="icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm0 2 8 5 8-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
        <span>info@flowdesk.ee</span>
      </a>
      <a class="footer-contact" href="tel:+37256861763">
        <span class="icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 17.5v2a2 2 0 0 1-2.2 2 19 19 0 0 1-8.3-3.1 18.5 18.5 0 0 1-6-6A19 19 0 0 1 2.4 4.1 2 2 0 0 1 4.3 2h2a2 2 0 0 1 2 1.7c.1.8.3 1.6.6 2.3a2 2 0 0 1-.4 2.1l-1 1a16 16 0 0 0 6 6l1-1a2 2 0 0 1 2.1-.4c.7.3 1.5.5 2.3.6A2 2 0 0 1 22 17.5z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </span>
        <span>+372 5686 1763</span>
      </a>
      <div class="footer-lang">
        <button class="lang-item" data-lang="et" aria-label="Eesti keeles" data-i18n="footer.lang.et">Eesti keeles</button>
        <span class="footer-lang-divider">|</span>
        <button class="lang-item" data-lang="en" aria-label="In English" data-i18n="footer.lang.en">In English</button>
      </div>
    </div>
  </div>
  <div class="container footer-bottom">
    <div class="footer-copy" data-i18n="footer.copyright">Flowdesk 2025</div>
  </div>
</footer>
```

This task is documentation-only — the HTML gets used in Tasks 4-8.

---

## Task 4: Rebuild index.html (Home Page)

**Files:**
- Modify: `index.html` (complete rewrite of `<body>` content)

**Step 1: Rewrite index.html**

Replace the entire body content with the new home page structure. Keep the `<head>` section mostly intact (update title/description meta tags).

Key changes:
- `<body data-page="home">` attribute for nav highlighting
- New shared header (Task 3 pattern) with page links instead of hash anchors
- Remove old sections: flowdesk-features, platform, security, old pricing, old FAQ, old CTA
- Add new sections in order:
  1. Hero (new headline, subtitle, dual CTA: "Book a Demo" + "Watch How It Works")
  2. Proof bar (badge + Kauplusrattapood.ee result)
  3. Pain cards (3 cards: chaos, no visibility, admin burden)
  4. Solution pillars (3 pillars: Workshop Control, Sales & Inventory, Business Intelligence)
  5. Product video placeholder (section with embed area — use a placeholder image until video is ready)
  6. How it works (3 steps)
  7. Pricing preview (€75 with link to pricing page)
  8. FAQ (6 items, reuse existing accordion pattern)
  9. Final CTA (Hormozi reframe)
- New shared footer (Task 3 pattern)

**Step 2: Update `<head>` meta tags**

```html
<title>Flowdesk — Workshop Management for Repair Shops</title>
<meta name="description" content="Stop losing jobs to workshop chaos. Flowdesk brings repairs, inventory, and customers together in one tool. Built by a shop owner. €75/month." />
<meta property="og:title" content="Flowdesk — Workshop Management for Repair Shops" />
<meta property="og:description" content="Stop losing jobs to workshop chaos. Manage your entire workshop from one browser tab. €75/month, unlimited users." />
```

**Step 3: Verify in browser**

Open `index.html` in browser. Check:
- [ ] Hero renders with translated text
- [ ] Language switcher works
- [ ] Navigation links point to correct pages
- [ ] FAQ accordion works
- [ ] Mobile responsive layout works

**Step 4: Commit**
```bash
git add index.html
git commit -m "feat: rebuild home page with Hormozi-style conversion sections"
```

---

## Task 5: Create features.html

**Files:**
- Create: `features.html`

**Step 1: Create features.html**

Structure:
- Same `<head>` as index.html (adjust title/description)
- `<body data-page="features">`
- Shared header
- Hero section: "Everything your workshop needs. Nothing it doesn't."
- 9 feature sections in alternating left-right layout (reuse `.flowdesk-feature` and `.flowdesk-feature-reverse` CSS classes from current site):
  1. Service Tickets
  2. Workshop Board
  3. Receipts & Invoicing
  4. Inventory Management
  5. Bookings & Calendar
  6. Customer Database & Client Portal
  7. Team Management & Scheduling
  8. Sales & Analytics
  9. QR Code Scanning
- Each section: heading, description paragraph, bullet list (split from `|` delimiter in translations), screenshot placeholder, mini-CTA
- Final CTA section
- Shared footer

**Note on bullet lists:** The translations store bullets as pipe-separated strings (e.g., `"Feature A|Feature B|Feature C"`). Add a small JS function in script.js that splits these and renders as `<li>` elements:

```javascript
// ============================================
// Bullet List Renderer (for feature pages)
// ============================================
function initBulletLists() {
  document.querySelectorAll('[data-i18n-bullets]').forEach(ul => {
    const key = ul.getAttribute('data-i18n-bullets');
    const text = i18n.t(key);
    if (text && !text.startsWith('[')) {
      ul.innerHTML = text.split('|').map(item => `<li>${item.trim()}</li>`).join('');
    }
  });
}
```

Call `initBulletLists()` after `i18n.setLanguage()` in the i18n init flow.

**Step 2: Verify in browser**

- [ ] All 9 feature sections render with content
- [ ] Language switching updates all text including bullet lists
- [ ] CTAs link to demo page
- [ ] Mobile layout works

**Step 3: Commit**
```bash
git add features.html script.js
git commit -m "feat: add features page with 9 detailed feature sections"
```

---

## Task 6: Create pricing.html

**Files:**
- Create: `pricing.html`

**Step 1: Create pricing.html**

Structure:
- `<body data-page="pricing">`
- Shared header
- Hero: "One plan. Everything included."
- Two pricing cards (reuse existing `.pricing-card` CSS pattern):
  - **Standard card (light):** €75/month, 12-item feature list, SMS note, VAT note, trial badge
  - **Enterprise card (dark):** Custom pricing, 6 features, contact CTA
- No add-on checkboxes (removed — everything included in €75)
- Pricing FAQ section (5 items, reuse accordion pattern)
- "Cost of doing nothing" CTA section
- Shared footer

**Step 2: Remove old pricing calculator from script.js**

Delete `updateBaasPrice()` and `initPricing()` functions (lines 312-346 in current script.js) and the `BASE_PRICE` constant at the top.

**Step 3: Verify in browser**

- [ ] Pricing cards render correctly
- [ ] No JS errors from removed pricing calculator
- [ ] FAQ accordion works
- [ ] Language switching works

**Step 4: Commit**
```bash
git add pricing.html script.js
git commit -m "feat: add pricing page with €75/location model"
```

---

## Task 7: Create about.html

**Files:**
- Create: `about.html`

**Step 1: Create about.html**

Structure:
- `<body data-page="about">`
- Shared header
- Hero: "Built in a bike shop. For every repair shop."
- Story section: 6 paragraphs telling Aigar's story (uses `about.story.p1` through `about.story.p6`)
- Real world proof section: link to kauplusrattapood.ee
- CTA: "Let me show you what Flowdesk can do for your shop" → Book a Demo
- Shared footer

CSS for the story section: simple centered text layout, max-width 720px, generous line-height. Use existing typography classes.

**Step 2: Verify in browser**

- [ ] Story text is readable and well-formatted
- [ ] Links to kauplusrattapood.ee and aigarsild.com work
- [ ] CTA links to demo page
- [ ] Language switching works

**Step 3: Commit**
```bash
git add about.html
git commit -m "feat: add about page with founder story"
```

---

## Task 8: Create demo.html

**Files:**
- Create: `demo.html`

**Step 1: Create demo.html**

Structure:
- `<body data-page="demo">`
- Shared header
- Hero: "Book a Demo" with subtitle
- "What to expect" section with 4 items
- Calendly embed placeholder (use an `<div id="calendly-embed">` with a note to add Calendly script later — or embed directly if Calendly URL is known)
- Alternative contact section (email + phone)
- Shared footer

For the Calendly embed, add this pattern:

```html
<div class="demo-calendar">
  <!-- Replace CALENDLY_URL with actual Calendly link -->
  <div class="calendly-inline-widget" data-url="CALENDLY_URL" style="min-width:320px;height:700px;"></div>
  <script type="text/javascript" src="https://assets.calendly.com/assets/external/widget.js" async></script>
</div>
```

**Step 2: Verify in browser**

- [ ] Page renders with all text content
- [ ] Calendly placeholder area visible
- [ ] Alternative contact info displayed
- [ ] Language switching works

**Step 3: Commit**
```bash
git add demo.html
git commit -m "feat: add demo booking page with Calendly embed"
```

---

## Task 9: Update styles.css for New Sections

**Files:**
- Modify: `styles.css`

**Step 1: Add new section styles**

Add CSS for new sections that don't have existing styles:

1. **Proof bar** (`.proof-bar`) — horizontal strip, light background, centered text, small font
2. **Pain cards** (`.pain-section`, `.pain-card`) — 3-column grid, cards with icon + heading + text
3. **Solution pillars** (`.solution-section`, `.solution-pillar`) — 3-column with screenshots
4. **How it works** (`.how-section`, `.how-step`) — 3 numbered steps, horizontal on desktop, stacked on mobile
5. **Pricing preview** (`.pricing-preview`) — centered card with price, highlights, link
6. **Final CTA** (`.final-cta`) — dark background, large text, centered CTA button
7. **Story section** (`.story-section`) — centered text, max-width 720px, generous spacing
8. **Demo page** (`.demo-section`, `.demo-calendar`) — two-column: expectations left, calendar right
9. **Feature bullets** (`.feature-bullets`) — styled list inside feature sections
10. **Nav CTA button** (`.nav-cta`) — styled button in nav for "Book a Demo"
11. **Footer nav** (`.footer-nav`) — horizontal link list in footer
12. **Footer language switcher** (`.footer-lang`) — inline text buttons

**Step 2: Remove obsolete styles**

Remove CSS for sections that no longer exist:
- `.platform-section`, `.platform-container`, `.platform-grid`, `.platform-card`, `.platform-icon`, `.platform-header`, `.platform-title` (old platform section)
- `.security-section`, `.security-container`, `.security-grid`, `.security-card`, `.security-icon`, `.security-header`, `.security-title` (old security section)

Keep: `.pricing-card`, `.pricing-card-light`, `.pricing-card-dark`, `.faq-*`, `.flowdesk-feature`, `.flowdesk-feature-reverse`, `.hero-*`, `.btn-*`, `.cta-*` — these are reused.

**Step 3: Update responsive styles**

Add mobile breakpoints for new sections (pain cards stack to single column, solution pillars stack, how-it-works steps stack, demo page stacks calendar below expectations).

**Step 4: Commit**
```bash
git add styles.css
git commit -m "style: add new section styles and remove obsolete platform/security styles"
```

---

## Task 10: Final Integration and Cleanup

**Files:**
- Modify: `index.html`, `features.html`, `pricing.html`, `about.html`, `demo.html`, `script.js`, `styles.css`

**Step 1: Cross-page navigation check**

Open each page in browser and verify:
- [ ] All nav links work correctly from every page
- [ ] Active nav state highlights current page
- [ ] Language persists across page navigation (localStorage)
- [ ] Footer links work
- [ ] Footer language switcher works

**Step 2: Mobile check**

Resize browser to mobile width (< 880px) and verify:
- [ ] Hamburger menu works on all pages
- [ ] All sections are readable and properly stacked
- [ ] CTAs are tappable
- [ ] No horizontal overflow

**Step 3: Translation completeness check**

Switch to English, then Estonian, on every page. Check:
- [ ] No `[missing.key]` placeholders visible
- [ ] All text switches correctly
- [ ] Bullet lists re-render on language switch

**Step 4: Clean up unused assets**

Check if any SVG/PNG files in `assets/` are no longer referenced. If so, leave them (don't delete assets without user confirmation).

**Step 5: Update OG meta tags on all pages**

Each page should have appropriate og:title, og:description, og:url for social sharing.

**Step 6: Commit**
```bash
git add -A
git commit -m "fix: final integration polish and cross-page navigation"
```

---

## Task 11: Merge to Main

**Step 1: Review all changes**
```bash
git log --oneline redesign/multi-page-landing --not main
git diff main...redesign/multi-page-landing --stat
```

**Step 2: Merge**
```bash
git checkout main
git merge redesign/multi-page-landing
```

**Step 3: Verify on main**

Open site from main branch and do final check.

---

## Summary of Files

| File | Action | Description |
|------|--------|-------------|
| `index.html` | Rewrite | Home page with new sections |
| `features.html` | Create | Detailed features page |
| `pricing.html` | Create | New pricing (€75/location) |
| `about.html` | Create | Founder story page |
| `demo.html` | Create | Demo booking with Calendly |
| `styles.css` | Modify | New section styles, remove old |
| `script.js` | Modify | Multi-page nav, bullet renderer, remove pricing calc |
| `assets/translations.json` | Rewrite | All new bilingual content |
