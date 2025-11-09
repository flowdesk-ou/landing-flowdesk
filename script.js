// Mobile nav toggle
const nav = document.querySelector('.main-nav');
const toggle = document.querySelector('.nav-toggle');
const overlayEl = document.querySelector('.nav-overlay');

function setNavOpen(open){
  if (!nav || !toggle) return;
  nav.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-expanded', String(open));
  document.documentElement.classList.toggle('nav-open', open);
  if (overlayEl) overlayEl.setAttribute('aria-hidden', String(!open));
}

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = nav.getAttribute('aria-expanded') === 'true';
    setNavOpen(!expanded);
  });
}

if (overlayEl){
  overlayEl.addEventListener('click', ()=> setNavOpen(false));
}

document.addEventListener('keydown', (e)=>{
  if (e.key === 'Escape') setNavOpen(false);
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Header transition on scroll
const header = document.querySelector('.site-header');
const logoImg = document.querySelector('.logo-mark');
const onScrollHeader = () => {
  if (!header) return;
  const scrolled = window.scrollY > 8;
  header.classList.toggle('header--scrolled', scrolled);
  if (logoImg) {
    logoImg.src = scrolled ? './assets/flowdesk.svg' : './assets/flowdesk-white.svg';
  }
}
onScrollHeader();
window.addEventListener('scroll', onScrollHeader, { passive: true });

// Scrollspy for main navigation active state
const navLinks = Array.from(document.querySelectorAll('.main-nav a'));
const sections = navLinks
  .map((a) => {
    try { return document.querySelector(a.getAttribute('href')); } catch { return null; }
  })
  .filter(Boolean);

function updateActiveLink() {
  const scrollPos = window.scrollY + (header ? header.offsetHeight + 16 : 80);
  let currentId = sections[0] ? sections[0].id : '';
  sections.forEach((sec) => {
    if (sec && sec.offsetTop <= scrollPos) currentId = sec.id;
  });
  navLinks.forEach((a) => {
    const isActive = a.getAttribute('href') === `#${currentId}`;
    a.classList.toggle('is-active', isActive);
  });
}
updateActiveLink();
window.addEventListener('scroll', updateActiveLink, { passive: true });
navLinks.forEach((a) => a.addEventListener('click', () => {
  navLinks.forEach((b) => b.classList.remove('is-active'));
  a.classList.add('is-active');
  setNavOpen(false);
}));

// Lightweight i18n (loaded from YAML file)
let translations = {};
const defaultTranslations = {
  en: {
    'nav.features': 'Features',
    'nav.how': 'How it works',
    'nav.benefits': 'Benefits',
    'nav.faq': 'FAQ',
    'nav.pricing': 'Pricing',
    'nav.contact': 'Contact',
    'cta.start': 'Start now!',
    'hero.title': 'Your all in one shop management system',
    'hero.lead': 'Complete shop management solution with workshop tracking, inventory management, customer database, receipt generation, and business analytics',
    'hero.micro': 'No card needed. 14‑day free trial.',
    'form.email': 'your@email.com',
    'features.title': 'Everything your service business needs',
    'features.muted': 'Easy to use, serious about outcomes.',
    'features.setup.title': 'Workshop Management',
    'features.setup.text': 'Kanban board for service tickets, mechanic assignments, and progress tracking from intake to completion.',
    'features.unified.title': 'Inventory & Sales',
    'features.unified.text': 'Product catalog, stock tracking, and automated receipt generation with VAT calculation.',
    'features.clarity.title': 'Business Analytics',
    'features.clarity.text': 'Revenue tracking, customer management, and staff scheduling with performance insights.',
    'steps.title': 'How our process works',
    'steps.muted': 'From zero to fully working in under 10 minutes.',
    'steps.1.title': 'Create your workspace',
    'steps.1.text': 'Name your company, pick your locale, and you’re in. Flowdesk comes with sensible defaults.',
    'steps.2.title': 'Invite your team',
    'steps.2.text': 'Set roles for admin, mechanics and sales. Everyone sees just what they need.',
    'steps.3.title': 'Track work & inventory',
    'steps.3.text': 'Create tickets, book jobs, manage parts and send clean receipts — all in Flowdesk.',
    'benefits.title': 'Analytics across jobs, sales and staff',
    'benefits.muted': 'Dashboards for work status, accurate sales and team performance in one place.',
    'benefits.1.title': 'Jobs',
    'benefits.1.text': 'Incoming and completed work in one view. Analyze stage duration and volume to find bottlenecks.',
    'benefits.2.title': 'Sales',
    'benefits.2.text': 'Accurate numbers for products and services. See daily, weekly and monthly sales and exactly what was sold.',
    'benefits.3.title': 'Staff',
    'benefits.3.text': 'Plan schedules and measure performance: hours worked, work completed and earnings per employee.',
    'pricing.standard': 'Standard',
    'pricing.popular': 'Popular',
    'pricing.pro': 'Pro',
    'pricing.std.i1': 'Unlimited tickets',
    'pricing.std.i2': 'Inventory tracking',
    'pricing.std.i3': 'Receipts & exports',
    'pricing.std.i4': 'Email support',
    'pricing.pro.i1': 'Everything in Standard',
    'pricing.pro.i2': 'Advanced reporting',
    'pricing.pro.i3': 'Priority support',
    'pricing.pro.i4': 'Multi‑location',
    'faq.title': 'Quick answers',
    'faq.q1': 'Do I need a credit card to try Flowdesk?',
    'faq.a1': 'No. Start a 14‑day trial without a card. Upgrade only if it clicks.',
    'faq.q2': 'Can we import our existing data?',
    'faq.a2': 'Yes. Import customers and products from CSV in a couple of minutes.',
    'faq.q3': 'Is Flowdesk mobile friendly?',
    'faq.a3': 'Absolutely. It’s designed for phones, tablets and desktops.',
    'ctaBottom.title': 'Ready to feel in control?',
    'ctaBottom.lead': 'Start, invite your team, and feel the difference today.',
    'ctaBottom.button': 'Create my workspace',
    'footer.tagline': 'Bookings, jobs, inventory and analytics — all in one place.',
    'features.contact': 'Contact us',
    // Journeys (How it works)
    'journeys.client.title': 'Client journey',
    'journeys.client.1.title': 'Inquiry',
    'journeys.client.1.b1': 'Client calls, walks in or emails',
    'journeys.client.1.b2': 'Describes the issue or need',
    'journeys.client.1.b3': 'Contact details saved',
    'journeys.client.2.title': 'Intake & job sheet',
    'journeys.client.2.b1': 'Book a slot or add to live queue',
    'journeys.client.2.b2': 'Open/print the job sheet',
    'journeys.client.2.b3': 'Attach to the specific item',
    'journeys.client.3.title': 'Ready, handover and payment',
    'journeys.client.3.b1': 'Job marked “Ready”',
    'journeys.client.3.b2': 'Client notified',
    'journeys.client.3.b3': 'Pickup, check and pay',
    'journeys.workshop.title': 'Workshop journey',
    'journeys.workshop.1.title': 'Item is taken in',
    'journeys.workshop.1.b1': 'Receive item',
    'journeys.workshop.1.b2': 'Scan job sheet QR',
    'journeys.workshop.1.b3': 'Mark work start',
    'journeys.workshop.2.title': 'Item in progress',
    'journeys.workshop.2.b1': 'Track with clear statuses',
    'journeys.workshop.2.b2': 'Waiting parts/approval/testing',
    'journeys.workshop.2.b3': 'Optional notes & photos',
    'journeys.workshop.3.title': 'Item is ready',
    'journeys.workshop.3.b1': 'Add work done and parts used',
    'journeys.workshop.3.b2': 'Create invoice',
    'journeys.workshop.3.b3': 'Notify client; pickup and payment'
  },
  et: {
    'nav.features': 'Funktsioonid',
    'nav.how': 'Kuidas töötab',
    'nav.benefits': 'Eelised',
    'nav.faq': 'KKK',
    'nav.pricing': 'Hinnakiri',
    'nav.contact': 'Kontakt',
    'cta.start': 'Alusta!',
    'hero.title': 'Kõik ühes töökoja halduse süsteem',
    'hero.lead': 'Täielik töökoja haldus: tööde jälgimine, laohaldus, kliendibaas, kviitungid ja ärianalüütika',
    'hero.micro': 'Kaarti pole vaja. 14‑päevane prooviperiood.',
    'form.email': 'sinu@email.com',
    'features.title': 'Miks tiimid liituvad Flowdeskiga?',
    'features.muted': 'Lihtne kasutada, tõsine tulemus.',
    'features.setup.title': 'Töökoja haldus',
    'features.setup.text': 'Töökäsu kanban, mehaanikute jaotus ja edenemise jälgimine alates vastuvõtust kuni lõpetamiseni.',
    'features.unified.title': 'Ladu ja müük',
    'features.unified.text': 'Tootekataloog, laoseisu jälgimine ja automaatsed kviitungid koos KM arvutusega.',
    'features.clarity.title': 'Ärianalüütika',
    'features.clarity.text': 'Käibe jälgimine, kliendibaas ja tööjaotus koos tulemusnäitajatega.',
    'steps.title': 'Kuidas meie protsess töötab',
    'steps.muted': 'Nullist töövalmis alla 10 minuti.',
    'steps.1.title': 'Loo töölaud',
    'steps.1.text': 'Nimeta ettevõte, vali keel ja asukoht — vaikeseaded on valmis. Oled sees.',
    'steps.2.title': 'Kutsu tiim',
    'steps.2.text': 'Määra rollid (admin, mehaanik, müük). Igaühel on oma vaade.',
    'steps.3.title': 'Halda töid ja ladu',
    'steps.3.text': 'Loo töökäske, broneeri aegu, halda osi ja saada selged arved — kõik Flowdeskis.',
    'benefits.title': 'Analüütika tööde, müügi ja töötajate kohta',
    'benefits.muted': 'Töölauad tööde seisu, täpsete müüginumbrite ja tiimi tulemuslikkuse kohta ühes kohas.',
    'benefits.1.title': 'Tööd',
    'benefits.1.text': 'Sissetulevad ja lõpetatud tööd ühes vaates. Analüüsi etappide kestust ja mahtu, et leida pudelikaelad.',
    'benefits.2.title': 'Müük',
    'benefits.2.text': 'Täpsed numbrid toodete ja teenuste kohta. Vaata päeva-, nädala- ja kuumüüki ning näe täpselt, mida müüdi.',
    'benefits.3.title': 'Töötajad',
    'benefits.3.text': 'Planeeri graafikuid ja mõõda tulemuslikkust: töötunnid, tehtud tööd ja teenistus töötaja kaupa.',
    'pricing.standard': 'Standard',
    'pricing.popular': 'Populaarne',
    'pricing.pro': 'Pro',
    'pricing.std.i1': 'Piiramatult töökäske',
    'pricing.std.i2': 'Laohaldus',
    'pricing.std.i3': 'Kviitungid ja ekspordid',
    'pricing.std.i4': 'E‑posti tugi',
    'pricing.pro.i1': 'Kõik Standard paketist',
    'pricing.pro.i2': 'Täiustatud aruandlus',
    'pricing.pro.i3': 'Prioriteetne tugi',
    'pricing.pro.i4': 'Mitme asukoha tugi',
    'faq.title': 'Kiired vastused',
    'faq.q1': 'Kas proovimiseks on vaja krediitkaarti?',
    'faq.a1': 'Ei ole. Alusta 14‑päevase prooviga ilma kaardita. Uuenda vaid siis, kui sobib.',
    'faq.q2': 'Kas saame olemasolevad andmed importida?',
    'faq.a2': 'Jah. Impordi kliendid ja tooted CSV‑st paari minutiga.',
    'faq.q3': 'Kas Flowdesk töötab ka telefonis?',
    'faq.a3': 'Jah. Kogu keskkond on mõeldud telefonile, tahvlile ja lauaarvutile.',
    'ctaBottom.title': 'Valmis ohjad haarama?',
    'ctaBottom.lead': 'Alusta, kutsu tiim ja organiseeri.',
    'ctaBottom.button': 'Loon oma töölaua',
    'footer.tagline': 'Broneeringud, töölehed, laoseis ja analüütika — kõik ühes kohas.',
    'features.contact': 'Võta ühendust',
    // Journeys (How it works)
    'journeys.client.title': 'Kliendi teekond',
    'journeys.client.1.title': 'Päring',
    'journeys.client.1.b1': 'Klient helistab/tuleb/kirjutab',
    'journeys.client.1.b2': 'Kirjeldab muret või vajadust',
    'journeys.client.1.b3': 'Kontakt salvestatakse',
    'journeys.client.2.title': 'Vastuvõtt ja tööleht',
    'journeys.client.2.b1': 'Aeg broneeritakse või lisatakse järjekorda',
    'journeys.client.2.b2': 'Avatakse/printitakse tööleht',
    'journeys.client.2.b3': 'Seotakse konkreetse sõiduki/varustusega',
    'journeys.client.3.title': 'Valmis, üleandmine ja tasumine',
    'journeys.client.3.b1': 'Töö liigub „Valmis”',
    'journeys.client.3.b2': 'Klienti teavitatakse',
    'journeys.client.3.b3': 'Võtab üle, kontrollib ja tasub',
    'journeys.workshop.title': 'Töökoja teekond',
    'journeys.workshop.1.title': 'Sõiduk/varustus võetakse töössse',
    'journeys.workshop.1.b1': 'Sõiduk/varustus võetakse vastu',
    'journeys.workshop.1.b2': 'Skannitakse töölehe QR',
    'journeys.workshop.1.b3': 'Märgitakse töö algus',
    'journeys.workshop.2.title': 'Sõiduk/varustus on töös',
    'journeys.workshop.2.b1': 'Edenemine staatustega',
    'journeys.workshop.2.b2': 'Ootab varuosa/kinnitust/testimisel',
    'journeys.workshop.2.b3': 'Märkmed ja pildid soovi korral',
    'journeys.workshop.3.title': 'Sõiduk/varustus on valmis',
    'journeys.workshop.3.b1': 'Lisatakse tehtud tööd ja varuosad',
    'journeys.workshop.3.b2': 'Koostatakse arve',
    'journeys.workshop.3.b3': 'Kliendile teavitus; võtab üle ja tasub'
  }
};

// Fetch content from YAML file (JSON inside YAML for easy parsing)
async function loadContent(){
  try{
    const res = await fetch('./assets/content.yaml', { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    try{
      translations = JSON.parse(text);
    }catch(parseErr){
      console.warn('content.yaml parse failed, using defaults', parseErr);
      translations = defaultTranslations;
    }
  }catch(err){
    console.error('Failed to load content.yaml', err);
    translations = defaultTranslations;
  }
}

function applyTranslations(lang){
  const dict = translations[lang] || translations.en;
  document.querySelectorAll('[data-i18n]').forEach((el)=>{
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el)=>{
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) el.setAttribute('placeholder', dict[key]);
  });
  document.documentElement.setAttribute('lang', lang);
  document.querySelectorAll('.lang-item').forEach((b)=>{
    const active = b.dataset.lang === lang;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', String(active));
  });
}

// Dropdown language control
const langDropdown = document.querySelector('.lang-dropdown');
const langButton = document.querySelector('.lang-button');
const langFlag = document.querySelector('.lang-button .flag');
const langMenuItems = () => Array.from(document.querySelectorAll('.lang-item'));

function refreshLanguageMenuVisibility(currentLang){
  langMenuItems().forEach((item)=>{
    const isSelected = item.dataset.lang === currentLang;
    item.style.display = isSelected ? 'none' : 'block';
  });
}
if (langDropdown && langButton) {
  langButton.addEventListener('click', () => {
    const open = langDropdown.classList.toggle('open');
    langButton.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.lang-item').forEach((item)=>{
    item.addEventListener('click',()=>{
      const lang = item.dataset.lang;
      applyTranslations(lang);
      localStorage.setItem('flowdesk_lang', lang);
      if (langFlag) langFlag.setAttribute('src', lang === 'et' ? './assets/est.svg' : './assets/eng.svg');
      refreshLanguageMenuVisibility(lang);
      langDropdown.classList.remove('open');
      langButton.setAttribute('aria-expanded','false');
    });
  });
  document.addEventListener('click', (e)=>{
    if (!langDropdown.contains(e.target)) {
      langDropdown.classList.remove('open');
      langButton.setAttribute('aria-expanded','false');
    }
  });
}

// Initialize language (default ET)
const initialLang = localStorage.getItem('flowdesk_lang') || 'et';
(async () => {
  await loadContent();
  applyTranslations(initialLang);
  if (langFlag) langFlag.setAttribute('src', initialLang === 'et' ? './assets/est.svg' : './assets/eng.svg');
  refreshLanguageMenuVisibility(initialLang);
})();

// PHP mail endpoint integration
async function sendContactEmail(toEmail){
  const res = await fetch('./contact.php',{
    method:'POST',
    headers:{ 'Content-Type':'application/json' },
    body: JSON.stringify({ email: toEmail })
  });
  if (!res.ok) {
    const text = await res.text().catch(()=> '');
    throw new Error(text || `Contact error ${res.status}`);
  }
  return res.json();
}

async function handleSubmit(e){
  e.preventDefault();
  const email = e.currentTarget.querySelector('input[type="email"]').value.trim();
  if(!email){ alert('Please enter a valid email.'); return; }
  try{
    await sendContactEmail(email);
    e.currentTarget.reset();
    alert('Thanks! Please check your inbox for a confirmation.');
  }catch(err){
    console.error('Resend error', err);
    alert('Thanks! We\'ll reach out shortly.');
  }
}

document.querySelectorAll('form').forEach((f)=>{
  f.addEventListener('submit', handleSubmit);
});

// Blob animation handled via CSS only for performance; no JS positioning or timing needed.



// Removed hero image scroll-reveal: static positioning only

