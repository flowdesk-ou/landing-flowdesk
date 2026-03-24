// ============================================
// Randomize colorflow background position on each load
// ============================================
document.querySelectorAll('.cta-band, .page-hero').forEach(el => {
  const x = Math.floor(Math.random() * 100);
  const y = Math.floor(Math.random() * 100);
  el.style.backgroundPosition = `${x}% ${y}%`;
});

// ============================================
// Configuration
// ============================================
const BASE_PRICE = 15;

// ============================================
// Mobile Navigation Toggle
// ============================================
const nav = document.querySelector('.main-nav');
const toggle = document.querySelector('.nav-toggle');
const overlayEl = document.querySelector('.nav-overlay');

function setNavOpen(open) {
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

if (overlayEl) {
  overlayEl.addEventListener('click', () => setNavOpen(false));
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setNavOpen(false);
});

// ============================================
// Reveal on Scroll Animation
// ============================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('is-visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ============================================
// Scrollspy for Navigation Active State
// ============================================
const navLinks = Array.from(document.querySelectorAll('.main-nav a'));
const currentPage = document.body.dataset.page;

if (currentPage) {
  // Sub-pages: highlight nav link matching the current page
  navLinks.forEach((a) => {
    const isActive = a.getAttribute('href') === `./${currentPage}.html`;
    a.classList.toggle('is-active', isActive);
  });
} else {
  // Homepage: hash-anchor scrollspy
  const sections = navLinks
    .map((a) => {
      try { return document.querySelector(a.getAttribute('href')); } catch { return null; }
    })
    .filter(Boolean);

  function updateActiveLink() {
    const header = document.querySelector('.site-header');
    const offset = header ? header.offsetHeight + 20 : 84;
    const scrollPos = window.scrollY + offset;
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
}

// Hero screenshot parallax on scroll
const heroScreenshot = document.querySelector('.hero-screenshot');
if (heroScreenshot) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const speed = 0.15;
    const translateY = scrollY * speed;
    heroScreenshot.style.transform = `translateX(-50%) translateY(${translateY}px)`;
  }, { passive: true });
}

// ============================================
// Header Theme Switching (section-aware)
// ============================================
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const themedSections = document.querySelectorAll('[data-header-theme]');

  // Observer triggers when sections cross the header zone (top 72px)
  const headerObserver = new IntersectionObserver((entries) => {
    // Find the topmost visible themed section (closest to header)
    let topSection = null;
    let topDistance = Infinity;

    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const rect = entry.target.getBoundingClientRect();
        // Distance from top of viewport — smaller = closer to header
        const distance = Math.abs(rect.top);
        if (distance < topDistance) {
          topDistance = distance;
          topSection = entry.target;
        }
      }
    });

    if (topSection) {
      const theme = topSection.dataset.headerTheme;
      siteHeader.classList.remove('header-on-light', 'header-on-dark');
      siteHeader.classList.add(`header-on-${theme}`);
    }
  }, {
    // Only observe intersections within the header zone at the top
    rootMargin: '0px 0px -95% 0px',
    threshold: 0
  });

  themedSections.forEach((section) => headerObserver.observe(section));
}

// Nav link click handler — works on all pages
navLinks.forEach((a) => a.addEventListener('click', () => {
  navLinks.forEach((b) => b.classList.remove('is-active'));
  a.classList.add('is-active');
  setNavOpen(false);
}));

// ============================================
// i18n - Enhanced Translation System
// ============================================
const i18n = {
  translations: {},
  currentLang: 'et',
  defaultLang: 'et',
  fallbackLang: 'en',

  // Initialize the translation system
  async init() {
    const loaded = await this.loadTranslations();
    if (!loaded) {
      console.error('Translation system failed to initialize');
      // Still mark as ready to show content
      document.body.classList.add('i18n-ready');
      return;
    }

    // Detect language: URL param > localStorage > browser > default
    const lang = this.detectLanguage();

    // Apply translations
    this.setLanguage(lang);

    // Initialize language switcher UI
    this.initLanguageButtons();

    // Mark as ready (removes FOUC hiding)
    document.body.classList.add('i18n-ready');
  },

  // Load translations from JSON file
  async loadTranslations() {
    try {
      const res = await fetch('./assets/translations.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.translations = await res.json();
      console.log('Translations loaded:', Object.keys(this.translations));
      return true;
    } catch (err) {
      console.error('Failed to load translations:', err);
      return false;
    }
  },

  // Detect preferred language from multiple sources
  detectLanguage() {
    // 1. Check URL parameter (?lang=en)
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    if (urlLang && this.translations[urlLang]) return urlLang;

    // 2. Check localStorage for saved preference
    const savedLang = localStorage.getItem('flowdesk_lang');
    if (savedLang && this.translations[savedLang]) return savedLang;

    // 3. Check browser language
    const browserLang = navigator.language.split('-')[0];
    if (this.translations[browserLang]) return browserLang;

    // 4. Return default
    return this.defaultLang;
  },

  // Get translation with fallback support
  t(key, lang = this.currentLang) {
    // Try current language
    let value = this.translations[lang]?.[key];

    // Fallback to fallback language if key missing
    if (!value && lang !== this.fallbackLang) {
      value = this.translations[this.fallbackLang]?.[key];
      if (value) {
        console.warn(`Missing translation for "${key}" in "${lang}", using fallback`);
      }
    }

    // Return key as placeholder if still nothing found
    if (!value) {
      console.error(`Missing translation key: "${key}"`);
      return `[${key}]`;
    }

    return value;
  },

  // Set language and apply all translations
  setLanguage(lang) {
    if (!this.translations[lang]) {
      console.error(`Language "${lang}" not available`);
      return;
    }

    this.currentLang = lang;

    // Update plain text content (no HTML)
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });

    // Update HTML content (allows <strong>, <em>, etc.)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      el.innerHTML = this.t(key);
    });

    // Update input placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = this.t(key);
    });

    // Update document lang attribute
    document.documentElement.lang = lang;

    // Save preference
    localStorage.setItem('flowdesk_lang', lang);

    // Update language switcher UI
    this.updateLanguageUI(lang);

    console.log(`Language set to: ${lang}`);
  },

  // Update language switcher buttons and flags
  updateLanguageUI(lang) {
    // Update button active states
    document.querySelectorAll('.lang-item').forEach(btn => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    // Update language label in dropdown button (show opposite language)
    const label = lang === 'et' ? 'Eng' : 'Est';
    document.querySelectorAll('.lang-button .lang-label').forEach(el => {
      el.textContent = label;
    });

    // Close any open dropdowns
    document.querySelectorAll('.lang-dropdown').forEach(dd => {
      dd.classList.remove('open');
      const btn = dd.querySelector('.lang-button');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  },

  // Initialize language button click handlers
  initLanguageButtons() {
    // Language item clicks (both inline and dropdown)
    document.querySelectorAll('.lang-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const lang = btn.dataset.lang;
        if (lang) this.setLanguage(lang);
      });
    });

    // Dropdown toggle behavior
    document.querySelectorAll('.lang-dropdown').forEach(dropdown => {
      const button = dropdown.querySelector('.lang-button');
      if (!button) return;

      button.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dropdown.classList.toggle('open');
        button.setAttribute('aria-expanded', String(isOpen));
      });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', () => {
      document.querySelectorAll('.lang-dropdown').forEach(dd => {
        dd.classList.remove('open');
        const btn = dd.querySelector('.lang-button');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    });
  }
};

// Initialize i18n system when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => i18n.init());
} else {
  i18n.init();
}

// ============================================
// Contact Form Handler
// ============================================
async function sendContactEmail(toEmail) {
  const res = await fetch('./contact.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: toEmail })
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `Contact error ${res.status}`);
  }
  return res.json();
}

async function handleSubmit(e) {
  e.preventDefault();
  const email = e.currentTarget.querySelector('input[type="email"]').value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email || !emailRegex.test(email)) {
    alert('Please enter a valid email.');
    return;
  }
  try {
    await sendContactEmail(email);
    e.currentTarget.reset();
    alert('Thanks! Please check your inbox for a confirmation.');
  } catch (err) {
    console.error('Contact form error:', err);
    alert('Thanks! We\'ll reach out shortly.');
  }
}

document.querySelectorAll('form').forEach((f) => {
  f.addEventListener('submit', handleSubmit);
});

// ============================================
// Dynamic Pricing Calculator
// ============================================
function updateBaasPrice() {
  const basePrice = BASE_PRICE;
  const checkboxes = document.querySelectorAll('.pricing-checkbox');
  let totalPrice = basePrice;

  checkboxes.forEach(checkbox => {
    if (checkbox.checked) {
      const additionalPrice = parseInt(checkbox.dataset.price) || 0;
      totalPrice += additionalPrice;
    }
  });

  const priceElement = document.getElementById('baas-price');
  if (priceElement) {
    priceElement.textContent = `€${totalPrice}`;
  }
}

// Initialize pricing listeners when DOM is ready
function initPricing() {
  const checkboxes = document.querySelectorAll('.pricing-checkbox');
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', updateBaasPrice);
  });

  // Set initial price
  updateBaasPrice();
}

// Run after DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPricing);
} else {
  initPricing();
}

// ============================================
// FAQ Accordion
// ============================================
function initFAQAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    
    if (!question || !answer) return;
    
    // Handle click
    question.addEventListener('click', () => {
      const isExpanded = question.getAttribute('aria-expanded') === 'true';
      
      // Toggle current item
      toggleFAQItem(item, question, answer, !isExpanded);
    });
    
    // Handle keyboard navigation
    question.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        question.click();
      }
    });
  });
}

function toggleFAQItem(item, question, answer, shouldExpand) {
  if (shouldExpand) {
    // Expand
    question.setAttribute('aria-expanded', 'true');
    item.classList.add('active');
    
    // Calculate and set max-height for smooth animation
    const content = answer.querySelector('.faq-answer-content');
    if (content) {
      answer.style.maxHeight = content.scrollHeight + 40 + 'px';
    }
  } else {
    // Collapse
    question.setAttribute('aria-expanded', 'false');
    item.classList.remove('active');
    answer.style.maxHeight = '0';
  }
}

// Initialize FAQ accordion when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initFAQAccordion);
} else {
  initFAQAccordion();
}

// ============================================
// Video Lightbox
// ============================================
(function initVideoLightbox() {
  const lightbox = document.getElementById('videoLightbox');
  if (!lightbox) return;

  const player = lightbox.querySelector('.video-lightbox-player');
  const closeBtn = lightbox.querySelector('.video-lightbox-close');

  function openLightbox(src) {
    player.src = src;
    player.muted = false;
    player.loop = true;
    lightbox.classList.add('is-active');
    lightbox.setAttribute('aria-hidden', 'false');
    player.play();
    player.playbackRate = 1;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-active');
    lightbox.setAttribute('aria-hidden', 'true');
    player.pause();
    player.removeAttribute('src');
    document.body.style.overflow = '';
  }

  // Set 1x playback speed on all feature videos
  document.querySelectorAll('.feature-video').forEach(function (video) {
    video.playbackRate = 1;
    video.addEventListener('ratechange', function () {
      if (video.playbackRate !== 1) video.playbackRate = 1;
    });
  });

  // Click on any .feature-video to open lightbox
  document.querySelectorAll('.feature-video').forEach(function (video) {
    video.addEventListener('click', function () {
      openLightbox(video.src);
    });
    video.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(video.src);
      }
    });
  });

  closeBtn.addEventListener('click', closeLightbox);

  // Close on backdrop click
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  // Close on Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('is-active')) {
      closeLightbox();
    }
  });
})();
