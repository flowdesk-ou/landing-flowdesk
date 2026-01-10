# Translation System Code Review

**Project:** Flowdesk Landing Page  
**Date:** January 9, 2026  
**Reviewer:** Code Review Assistant  
**Status:** ✅ ALL FIXES IMPLEMENTED

---

## Executive Summary

> **UPDATE:** All issues documented in this review have been fixed. The translation system is now fully functional with:
> - HTML content support (`data-i18n-html`)
> - Fallback language support (Estonian → English)
> - Missing key warnings in console
> - FOUC prevention CSS
> - Browser language detection
> - URL parameter support (`?lang=en`)
> - Clean, deduplicated translation file

The current translation system has several **critical bugs**, **design flaws**, and **inconsistencies** that prevent proper multilingual functionality. This document provides a detailed analysis and recommends the best approach for fixing the issues.

---

## Table of Contents

1. [Critical Bugs](#1-critical-bugs)
2. [Design Flaws](#2-design-flaws)
3. [Code Inconsistencies](#3-code-inconsistencies)
4. [Unused Code / Dead Translations](#4-unused-code--dead-translations)
5. [Flash of Untranslated Content (FOUC)](#5-flash-of-untranslated-content-fouc)
6. [Research: Best Practices for Vanilla JS i18n](#6-research-best-practices-for-vanilla-js-i18n)
7. [Recommended Solution Architecture](#7-recommended-solution-architecture)
8. [Action Items (Prioritized)](#8-action-items-prioritized)

---

## 1. Critical Bugs

### 1.1 BUG: HTML Content Stripped from Translations

**Severity:** 🔴 CRITICAL  
**Location:** `script.js` lines 100-105

**Problem:**  
The `applyTranslations()` function uses `textContent` which **strips all HTML tags**. The `hero.lead` translation contains `<strong>` tags that get converted to plain text.

```javascript
// Current code (BROKEN):
document.querySelectorAll('[data-i18n]').forEach((el) => {
  const key = el.getAttribute('data-i18n');
  if (dict[key]) {
    el.textContent = dict[key];  // ❌ Strips <strong> tags!
  }
});
```

**Translation in content.yaml:**
```json
"hero.lead": "Flowdesk is a <strong>quickly configurable</strong>, <strong>lightweight</strong>..."
```

**Result:** When applied, user sees:  
`Flowdesk is a quickly configurable, lightweight...` (no bold text)

**Fix Required:** Use `innerHTML` for keys that contain HTML, or implement a `data-i18n-html` attribute for HTML content.

---

### 1.2 BUG: File Named `.yaml` But Contains JSON

**Severity:** 🟡 MEDIUM  
**Location:** `assets/content.yaml`

**Problem:**  
The file is named `content.yaml` but contains valid JSON, not YAML. This is confusing and misleading for developers.

```javascript
// script.js line 80
translations = JSON.parse(text);  // Parsing as JSON, not YAML
```

The file should be renamed to `content.json` for clarity, or use an actual YAML parser library.

---

### 1.3 BUG: Hero Description Not Connected to Translation System

**Severity:** 🔴 CRITICAL  
**Location:** `index.html` line 81-83

**Problem:**  
The hero description paragraph is **hardcoded in Estonian** and missing the `data-i18n` attribute:

```html
<!-- CURRENT (hardcoded - never translates): -->
<p class="hero-description">
  Flowdesk on <strong>kiiresti seadistatav</strong>, <strong>kerge</strong> ja <strong>praktiline teenusehalduse töölaud</strong>, mis aitab töid vastu võtta, hallata ja jälgida ühes vaates
</p>
```

**Expected:**
```html
<p class="hero-description" data-i18n-html="hero.lead"></p>
```

---

### 1.4 BUG: Rotating Words Not Translatable

**Severity:** 🔴 CRITICAL  
**Location:** `index.html` lines 74-79

**Problem:**  
The rotating hero words are hardcoded Estonian with no `data-i18n` attributes:

```html
<span class="rotating-text">
  <span class="word">teenusehaldus</span>      <!-- ❌ No data-i18n -->
  <span class="word">ladu ja müük</span>       <!-- ❌ No data-i18n -->
  <span class="word">ärianalüütika ja CRM</span> <!-- ❌ No data-i18n -->
</span>
```

**Missing Translation Keys:**
| Key | Estonian | English |
|-----|----------|---------|
| `hero.word1` | teenusehaldus | service management |
| `hero.word2` | ladu ja müük | inventory & sales |
| `hero.word3` | ärianalüütika ja CRM | analytics & CRM |

---

### 1.5 BUG: Typo in HTML Default Text

**Severity:** 🟡 MEDIUM  
**Location:** `index.html` line 168

**Problem:**  
There's a typo with three 's' characters:

```html
<h4 data-i18n="journeys.workshop.1.title">Varustus võetakse töössse</h4>
                                                            ^^^^
                                                            Should be: töösse
```

This shows briefly on page load before translations are applied.

---

### 1.6 BUG: No Translation Fallback Mechanism

**Severity:** 🟡 MEDIUM  
**Location:** `script.js` lines 100-105

**Problem:**  
If a translation key is missing, the element just keeps its HTML default. There's no warning, logging, or fallback:

```javascript
if (dict[key]) {
  el.textContent = dict[key];
}
// ❌ No else clause - silently fails if key missing
```

**Fix:** Add fallback to English (or base language) and console warnings for missing keys.

---

## 2. Design Flaws

### 2.1 FLAW: Mixed Language Defaults in HTML

**Problem:**  
Some HTML elements default to Estonian, others to English. This creates an inconsistent experience on initial load:

| Element | Default Language |
|---------|-----------------|
| `<title>` | English |
| `<meta description>` | English |
| Navigation links | Estonian |
| Hero title | Estonian |
| Hero description | Estonian (hardcoded, no data-i18n) |
| Features section titles | English |
| Features section text | English |
| Benefits section | English |
| How it works section | Estonian |
| CTA bottom section | English |
| Footer | English |

**Recommendation:** All HTML defaults should be in ONE language (preferably Estonian since that's the primary market, or English as a universal fallback).

---

### 2.2 FLAW: Inconsistent Text Between HTML and Translation File

**Problem:**  
The hardcoded HTML text doesn't match what's in `content.yaml`:

| Location | HTML Default | Translation File (ET) |
|----------|-------------|----------------------|
| `journeys.workshop.1.title` | Varustus võetakse **töössse** | Sõiduk/varustus võetakse **töösse** |
| `journeys.workshop.2.title` | Varustus on töös | **Sõiduk**/varustus on töös |
| `journeys.client.2.b3` | Seotakse konkreetse varustusega | Seotakse konkreetse **sõiduki/**varustusega |

The translations include "Sõiduk/" prefix but HTML doesn't. Users see brief inconsistency on load.

---

### 2.3 FLAW: Language State Management Scattered

**Problem:**  
Language state is managed in multiple places:

1. `localStorage.getItem('flowdesk_lang')` - stored preference
2. `currentLang` variable in script.js
3. `document.documentElement.lang` attribute
4. `.is-active` class on language buttons
5. `aria-pressed` attribute on language buttons
6. Flag `src` attribute update

This scattered state can get out of sync. Should use a single source of truth.

---

### 2.4 FLAW: Duplicate Language Switcher Logic

**Location:** `script.js` lines 133-143

**Problem:**  
The flag icon update selector is overly complex and potentially duplicated:

```javascript
// This selector targets both inline AND dropdown buttons
document.querySelectorAll('.lang-button .flag, .lang-dropdown .lang-button .flag').forEach((flag) => {
  flag.setAttribute('src', lang === 'et' ? './assets/est.svg' : './assets/eng.svg');
});
```

But `.lang-dropdown .lang-button .flag` is already included in `.lang-button .flag` since the dropdown contains a `.lang-button`. The second part of the selector is redundant.

---

### 2.5 FLAW: Cache Busting With Timestamp

**Location:** `script.js` line 77

**Problem:**  
```javascript
const res = await fetch(`./assets/content.yaml?t=${Date.now()}`, { cache: 'no-store' });
```

Using `Date.now()` as cache buster prevents browser caching, causing the translation file to be re-downloaded on every page load. This:
- Wastes bandwidth
- Slows down translation application
- Is only useful during development

**For Production:** Remove cache busting or use a proper versioning strategy (e.g., file hash).

---

## 3. Code Inconsistencies

### 3.1 HTML `lang` Attribute Mismatch

**Location:** `index.html` line 2

**Problem:**  
HTML declares English, but content is mixed:

```html
<html lang="en">  <!-- ❌ Says English but page has Estonian content -->
```

Script.js does update this attribute on language switch, but initial HTML should match the default language.

---

### 3.2 Inconsistent Translation Key Naming

**Problem:**  
Translation keys follow inconsistent naming conventions:

| Pattern | Examples |
|---------|----------|
| `section.property` | `nav.product`, `hero.title` |
| `section.item.property` | `features.setup.title`, `benefits.1.title` |
| `section.item.bulletNumber` | `journeys.client.1.b1` |
| `camelCase` | `ctaBottom.title` |

**Recommendation:** Standardize to one pattern. Suggested: `section.subsection.property`

---

### 3.3 Duplicated data-i18n Usage

**Location:** `index.html` lines 116 and 226

**Problem:**  
The same key `features.contact` is used in two different places:

```html
<!-- Line 116 -->
<a href="#get-started" class="section-cta" data-i18n="features.contact">Contact us for more info</a>

<!-- Line 226 -->
<a href="#get-started" class="section-cta" data-i18n="features.contact">Contact us</a>
```

The HTML defaults differ ("Contact us for more info" vs "Contact us") but they use the same translation key, so after translation they'll be identical. If different text is intended, they need different keys.

---

## 4. Unused Code / Dead Translations

### 4.1 Unused Translation Keys in content.yaml

These keys exist in `content.yaml` but are **NOT referenced anywhere** in HTML:

#### Navigation Keys (3 unused):
- `nav.features`
- `nav.faq`  
- `nav.pricing`

#### Hero Section (2 unused):
- `hero.subtitle`
- `hero.micro`

#### Features Section (1 unused):
- `features.muted`

#### Steps Section (7 unused - appears to be old design):
- `steps.muted`
- `steps.1.title`, `steps.1.text`
- `steps.2.title`, `steps.2.text`
- `steps.3.title`, `steps.3.text`

#### Pricing Section (8 unused - section doesn't exist in HTML):
- `pricing.standard`, `pricing.popular`, `pricing.pro`
- `pricing.std.i1` through `pricing.std.i4`
- `pricing.pro.i1` through `pricing.pro.i4`

#### FAQ Section (7 unused - section doesn't exist in HTML):
- `faq.title`
- `faq.q1`, `faq.a1`
- `faq.q2`, `faq.a2`
- `faq.q3`, `faq.a3`

**Total: 28 unused translation keys**

**Recommendation:** Either:
1. Remove these keys to keep translation file clean, OR
2. Add the missing sections (FAQ, Pricing) to the HTML if planned

---

## 5. Flash of Untranslated Content (FOUC)

### 5.1 Problem Description

When the page loads:
1. HTML renders with hardcoded default text
2. JavaScript loads and fetches `content.yaml`
3. Translations are applied, changing visible text

Users briefly see the hardcoded defaults (mixed Estonian/English) before translations apply. This is especially noticeable on slow connections.

### 5.2 Current Mitigation: None

The page has no mechanism to prevent FOUC.

### 5.3 Recommended Solutions

**Option A: Hide content until translated**
```css
[data-i18n]:not(.translated) {
  visibility: hidden;
}
```
Then add `.translated` class after applying translations.

**Option B: Server-side language detection**
Serve different HTML based on detected language (more complex, requires backend).

**Option C: Inline critical translations**
Embed translation JSON in HTML for instant access (increases HTML size).

---

## 6. Research: Best Practices for Vanilla JS i18n

### 6.1 Industry Standard Approaches

For your use case (vanilla HTML/CSS/JS landing page), here are the recommended approaches:

#### Approach A: Simple JSON-based System (RECOMMENDED for your use case)

**Pros:**
- No dependencies
- Easy to understand and maintain
- Fast for small sites
- Works offline

**Cons:**
- Manual key management
- No pluralization built-in
- No ICU message format support

**This is what you have now, but with bugs.**

---

#### Approach B: Use a Lightweight i18n Library

**Recommended Libraries:**

1. **i18next** (industry standard, 7KB gzipped)
   - Pluralization, interpolation, nesting
   - Fallback languages
   - Async loading
   - Browser language detection
   
2. **Polyglot.js** by Airbnb (2KB gzipped)
   - Simple and lightweight
   - Pluralization support
   - Variable interpolation

3. **FormatJS** (comprehensive, larger)
   - ICU Message Format
   - Date/number formatting
   - Used by Yahoo, React

**For a landing page, Polyglot.js or staying with a custom solution is best.**

---

### 6.2 Key Features Your System Should Have

| Feature | Current Status | Priority |
|---------|---------------|----------|
| Text translation | ✅ Works (with bugs) | - |
| HTML content translation | ❌ Broken (uses textContent) | 🔴 High |
| Placeholder translation | ✅ Works | - |
| Attribute translation (aria-label, title) | ❌ Not implemented | 🟡 Medium |
| Fallback language | ❌ Not implemented | 🟡 Medium |
| Missing key warnings | ❌ Not implemented | 🟢 Low |
| FOUC prevention | ❌ Not implemented | 🟡 Medium |
| Language detection (browser) | ❌ Not implemented | 🟢 Low |
| Pluralization | ❌ Not implemented | 🟢 Low (not needed yet) |

---

### 6.3 Translation File Format Recommendations

**Current:** JSON in a `.yaml` file (confusing)

**Recommended Options:**

1. **JSON (Keep current format, rename file)**
   ```json
   {
     "en": { "key": "value" },
     "et": { "key": "value" }
   }
   ```
   - Native browser support via `JSON.parse()`
   - No additional libraries needed

2. **Separate files per language**
   ```
   /assets/i18n/en.json
   /assets/i18n/et.json
   ```
   - Only load needed language
   - Better for many languages

**Recommendation:** Rename to `translations.json` or split into separate files.

---

## 7. Recommended Solution Architecture

### 7.1 Enhanced Translation System

Here's the recommended refactored system:

```javascript
// ============================================
// i18n - Enhanced Translation System
// ============================================
const i18n = {
  translations: {},
  currentLang: 'et',
  defaultLang: 'et',
  fallbackLang: 'en',
  
  async init() {
    // Load translations
    const loaded = await this.loadTranslations();
    if (!loaded) {
      console.error('Translation system failed to initialize');
      return;
    }
    
    // Detect language: URL param > localStorage > browser > default
    const lang = this.detectLanguage();
    
    // Apply translations
    this.setLanguage(lang);
    
    // Initialize UI
    this.initLanguageButtons();
    
    // Mark as ready (for FOUC prevention)
    document.body.classList.add('i18n-ready');
  },
  
  async loadTranslations() {
    try {
      const res = await fetch('./assets/translations.json');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.translations = await res.json();
      return true;
    } catch (err) {
      console.error('Failed to load translations:', err);
      return false;
    }
  },
  
  detectLanguage() {
    // 1. Check URL parameter (?lang=en)
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');
    if (urlLang && this.translations[urlLang]) return urlLang;
    
    // 2. Check localStorage
    const savedLang = localStorage.getItem('flowdesk_lang');
    if (savedLang && this.translations[savedLang]) return savedLang;
    
    // 3. Check browser language
    const browserLang = navigator.language.split('-')[0];
    if (this.translations[browserLang]) return browserLang;
    
    // 4. Default
    return this.defaultLang;
  },
  
  t(key, lang = this.currentLang) {
    // Try current language
    let value = this.translations[lang]?.[key];
    
    // Fallback to fallback language
    if (!value && lang !== this.fallbackLang) {
      value = this.translations[this.fallbackLang]?.[key];
      console.warn(`Missing translation for "${key}" in "${lang}", using fallback`);
    }
    
    // Still nothing? Return key as placeholder
    if (!value) {
      console.error(`Missing translation: "${key}"`);
      return `[${key}]`;
    }
    
    return value;
  },
  
  setLanguage(lang) {
    if (!this.translations[lang]) {
      console.error(`Language "${lang}" not available`);
      return;
    }
    
    this.currentLang = lang;
    
    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      el.textContent = this.t(key);
    });
    
    // Update HTML content (for elements with HTML tags)
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      el.innerHTML = this.t(key);
    });
    
    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = this.t(key);
    });
    
    // Update aria-labels
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', this.t(key));
    });
    
    // Update document
    document.documentElement.lang = lang;
    localStorage.setItem('flowdesk_lang', lang);
    
    // Update UI
    this.updateLanguageUI(lang);
  },
  
  updateLanguageUI(lang) {
    // Update button states
    document.querySelectorAll('.lang-item').forEach(btn => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
    
    // Update flag icons
    const flagSrc = `./assets/${lang === 'et' ? 'est' : 'eng'}.svg`;
    document.querySelectorAll('.lang-button .flag').forEach(flag => {
      flag.src = flagSrc;
    });
    
    // Close dropdowns
    document.querySelectorAll('.lang-dropdown').forEach(dd => {
      dd.classList.remove('open');
    });
  },
  
  initLanguageButtons() {
    // Language item clicks
    document.querySelectorAll('.lang-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const lang = btn.dataset.lang;
        if (lang) this.setLanguage(lang);
      });
    });
    
    // Dropdown toggle
    const dropdowns = document.querySelectorAll('.lang-dropdown');
    dropdowns.forEach(dropdown => {
      const button = dropdown.querySelector('.lang-button');
      if (!button) return;
      
      button.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdown.classList.toggle('open');
        button.setAttribute('aria-expanded', dropdown.classList.contains('open'));
      });
    });
    
    // Close on outside click
    document.addEventListener('click', () => {
      dropdowns.forEach(dd => {
        dd.classList.remove('open');
        dd.querySelector('.lang-button')?.setAttribute('aria-expanded', 'false');
      });
    });
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => i18n.init());
```

### 7.2 Required HTML Changes

```html
<!-- Change from: -->
<p class="hero-description">
  Flowdesk on <strong>kiiresti seadistatav</strong>...
</p>

<!-- To: -->
<p class="hero-description" data-i18n-html="hero.lead"></p>
```

```html
<!-- Add data-i18n to rotating words: -->
<span class="rotating-text">
  <span class="word" data-i18n="hero.word1">teenusehaldus</span>
  <span class="word" data-i18n="hero.word2">ladu ja müük</span>
  <span class="word" data-i18n="hero.word3">ärianalüütika ja CRM</span>
</span>
```

### 7.3 FOUC Prevention CSS

```css
/* Hide translatable content until ready */
body:not(.i18n-ready) [data-i18n],
body:not(.i18n-ready) [data-i18n-html],
body:not(.i18n-ready) [data-i18n-placeholder] {
  opacity: 0;
}

body.i18n-ready [data-i18n],
body.i18n-ready [data-i18n-html] {
  opacity: 1;
  transition: opacity 0.15s ease-in;
}
```

---

## 8. Action Items (Prioritized)

### 🔴 Priority 1: Critical Fixes (Must Do)

| # | Task | File | Description |
|---|------|------|-------------|
| 1.1 | Add HTML support | `script.js` | Add `data-i18n-html` handler using `innerHTML` |
| 1.2 | Connect hero description | `index.html` | Add `data-i18n-html="hero.lead"` to `.hero-description` |
| 1.3 | Add rotating word translations | `content.yaml` | Add `hero.word1`, `hero.word2`, `hero.word3` keys |
| 1.4 | Connect rotating words | `index.html` | Add `data-i18n` to each `.word` span |
| 1.5 | Fix typo | `index.html` | Change "töössse" to "töösse" on line 168 |
| 1.6 | Rename translation file | `assets/` | Rename `content.yaml` to `translations.json` |

### 🟡 Priority 2: Important Improvements (Should Do)

| # | Task | File | Description |
|---|------|------|-------------|
| 2.1 | Add fallback language | `script.js` | Fall back to English if ET key missing |
| 2.2 | Fix HTML defaults | `index.html` | Standardize all defaults to Estonian |
| 2.3 | Add missing key warnings | `script.js` | Log warnings for missing translation keys |
| 2.4 | Fix lang attribute | `index.html` | Change `<html lang="en">` to `<html lang="et">` |
| 2.5 | Remove cache busting | `script.js` | Remove `?t=${Date.now()}` for production |
| 2.6 | Sync HTML with translations | `index.html` | Update workshop journey titles to match YAML |

### 🟢 Priority 3: Nice to Have (Could Do)

| # | Task | File | Description |
|---|------|------|-------------|
| 3.1 | Add FOUC prevention | `styles.css`, `script.js` | Hide content until translations applied |
| 3.2 | Add browser language detection | `script.js` | Auto-detect language from browser |
| 3.3 | Remove unused translations | `translations.json` | Clean up 28 unused keys |
| 3.4 | Add URL parameter support | `script.js` | Allow `?lang=en` parameter |
| 3.5 | Standardize key naming | `translations.json` | Make all keys follow same pattern |

---

## Appendix A: Translation Key Inventory

### Keys Currently Used in HTML (26 keys):

```
nav.product, nav.how, nav.benefits, nav.contact
hero.title, cta.start
form.email
features.title, features.setup.title, features.setup.text
features.unified.title, features.unified.text
features.clarity.title, features.clarity.text, features.contact
steps.title
journeys.client.title, journeys.client.1.*, journeys.client.2.*, journeys.client.3.*
journeys.workshop.title, journeys.workshop.1.*, journeys.workshop.2.*, journeys.workshop.3.*
benefits.title, benefits.muted, benefits.1.*, benefits.2.*, benefits.3.*
ctaBottom.title, ctaBottom.lead, ctaBottom.button
footer.tagline
```

### Keys NOT Used (28 keys):

```
nav.features, nav.faq, nav.pricing
hero.subtitle, hero.micro
features.muted
steps.muted, steps.1.title, steps.1.text, steps.2.title, steps.2.text, steps.3.title, steps.3.text
pricing.* (8 keys)
faq.* (7 keys)
```

---

## Appendix B: File Changes Summary

| File | Changes Required |
|------|-----------------|
| `script.js` | Add HTML support, fallback, warnings, fix selectors |
| `index.html` | Add missing data-i18n, fix lang, fix typo, sync defaults |
| `assets/content.yaml` | Rename to `translations.json`, add missing keys, remove unused |
| `styles.css` | Add FOUC prevention styles |

---

*This code review document should be deleted once all issues are resolved.*

