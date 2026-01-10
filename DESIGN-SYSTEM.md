# Flowdesk Landing Page — Design System Documentation

> **Version:** 2.0 (New Design)  
> **Last Updated:** January 2026  
> **Status:** In Progress

---

## Table of Contents

1. [Foundation](#1-foundation)
   - [Colors](#colors)
   - [Typography](#typography)
   - [Shadows](#shadows)
   - [Spacing](#spacing)
2. [Components](#2-components)
   - [Buttons](#buttons)
   - [Form Inputs](#form-inputs)
   - [Navigation](#navigation)
   - [Cards](#cards)
3. [Sections](#3-sections)
   - [Hero Section](#hero-section)
4. [Animations](#4-animations)
5. [Responsive Design](#5-responsive-design)

---

## 1. Foundation

### Colors

#### Primary Palette

| Name | Hex | RGB | Usage |
|------|-----|-----|-------|
| **Dark Navy** | `#101833` | rgb(16, 24, 51) | Primary dark, buttons, text |
| **Navy Alt** | `#111831` | rgb(17, 24, 49) | Headlines, body text |
| **Primary Blue** | `#4E7CFF` | rgb(78, 124, 255) | Accents, links |
| **Light Blue** | `#ACBDFB` | rgb(172, 189, 251) | Gradient mid-point |
| **Button Blue** | `#597BF7` | rgb(89, 123, 247) | Button gradients, shadows |

#### Supporting Colors

| Name | Hex | Usage |
|------|-----|-------|
| **White** | `#FFFFFF` | Backgrounds, light text |
| **Success Green** | `#22C55E` | Positive indicators, charts |
| **Danger Red/Pink** | `#F65164` | Alerts, negative indicators |

#### Gradient Definitions

```css
/* Hero Background - Radial Gradient */
--gradient-hero: radial-gradient(
  102.71% 126.37% at 15.53% 3.68%,
  #FFFFFF 0%,
  #ACBDFB 29.57%,
  #101833 97.12%
);

/* CTA Button Gradient */
--gradient-btn-cta: linear-gradient(
  360deg,
  rgba(89, 123, 247, 0.52) 14.58%,
  #FFFFFF 67.71%
);
```

---

### Typography

#### Font Family

```css
font-family: 'Poppins', system-ui, -apple-system, sans-serif;
```

**Weights Used:**
- 300 (Light) — Body text, descriptions, nav links
- 700 (Bold) — Active nav, input placeholders, emphasis
- 900 (Black) — Headlines, subheadlines

#### Type Scale

| Element | Size | Weight | Line Height | Color | Text Shadow |
|---------|------|--------|-------------|-------|-------------|
| **H1 Main** (Lihtne ja mugav) | 60px | 900 | 50px (83%) | #111831 | 5px 5px 20px rgba(50, 70, 255, 0.31) |
| **H1 Accent** (teenusehaldus) | 60px | 900 | 50px (83%) | #FFFFFF | 5px 5px 10px rgba(50, 70, 255, 0.4) |
| **H2 Subheadline** (Alusta minutitega) | 45px | 900 | 50px (111%) | #111831 | 5px 5px 20px rgba(50, 70, 255, 0.31) |
| **Body/Description** | 18px | 300 | 27px (150%) | #111831 | none |
| **Nav Link** | 14px | 300 | 21px | #111831 | none |
| **Nav Link Active** | 14px | 700 | 21px | #111831 | none |
| **Input Placeholder** | 14px | 700 | 21px | #FFFFFF | none |
| **Button Text** | 14px | 700 | 21px | #111831 | none |

---

### Shadows

```css
/* Headline text shadow - dark text */
--shadow-headline: 5px 5px 20px rgba(50, 70, 255, 0.31);

/* Headline text shadow - white text (accent words) */
--shadow-headline-accent: 5px 5px 10px rgba(50, 70, 255, 0.4);

/* Button box shadow */
--shadow-btn: 6px 6px 0px #101833;

/* Card shadow (from previous design, verify if still used) */
--shadow-card: 0 4px 40px 4px rgba(0, 0, 0, 0.1);
```

---

### Spacing

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 8px | Tight gaps |
| `--space-sm` | 12px | Small gaps |
| `--space-md` | 20px | Standard gaps (form elements) |
| `--space-lg` | 32px | Section internal spacing |
| `--space-xl` | 48px | Between major elements |
| `--space-2xl` | 64px | Section padding |

---

### Border Radius

```css
--radius-sm: 10px;      /* Small elements */
--radius-md: 16px;      /* Cards */
--radius-lg: 20px;      /* Large cards */
--radius-full: 40px;    /* Pills, buttons, inputs */
```

---

## 2. Components

### Buttons

#### Primary CTA Button

```css
.btn-cta {
  /* Dimensions */
  width: 173px;
  height: 48px;
  padding: 0 24px;
  
  /* Visual */
  background: linear-gradient(360deg, rgba(89, 123, 247, 0.52) 14.58%, #FFFFFF 67.71%);
  border: 1px solid #101833;
  border-radius: 40px;
  box-shadow: 6px 6px 0px #101833;
  
  /* Typography */
  font-family: 'Poppins', sans-serif;
  font-weight: 700;
  font-size: 14px;
  line-height: 21px;
  color: #101833;
  
  /* Interaction */
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-cta:hover {
  transform: translate(-2px, -2px);
  box-shadow: 8px 8px 0px #101833;
}

.btn-cta:active {
  transform: translate(2px, 2px);
  box-shadow: 4px 4px 0px #101833;
}
```

---

### Form Inputs

#### Email Input (Hero)

```css
.input-hero {
  /* Dimensions */
  width: 283px;
  height: 48px;
  padding: 0 20px 0 48px; /* Space for icon */
  
  /* Visual */
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid #FFFFFF;
  border-radius: 40px;
  
  /* Typography */
  font-family: 'Poppins', sans-serif;
  font-weight: 700;
  font-size: 14px;
  line-height: 21px;
  color: #FFFFFF;
}

.input-hero::placeholder {
  color: #FFFFFF;
  font-weight: 700;
}

.input-hero:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.15);
  border-color: #FFFFFF;
}
```

#### Form Layout

```css
.hero-form {
  display: flex;
  align-items: center;
  gap: 20px; /* Gap between input and button */
}
```

---

### Navigation

#### Header

```css
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;
  background: transparent;
  z-index: 50;
  transition: background 0.3s ease, backdrop-filter 0.3s ease;
}

/* Scrolled state - blurred background */
.site-header.header--scrolled {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: saturate(180%) blur(12px);
  -webkit-backdrop-filter: saturate(180%) blur(12px);
  border-bottom: 1px solid rgba(17, 24, 49, 0.08);
}
```

#### Nav Links

```css
.nav-link {
  font-family: 'Poppins', sans-serif;
  font-weight: 300;
  font-size: 14px;
  line-height: 21px;
  color: #111831;
  text-decoration: none;
  transition: font-weight 0.2s ease;
  position: relative;
}

.nav-link:hover {
  font-weight: 500;
}

.nav-link.active {
  font-weight: 700;
}

/* Active state underline */
.nav-link.active::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -10px; /* 10px offset from text */
  height: 1px;
  background: #111831;
}
```

---

## 3. Sections

### Hero Section

#### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│  HEADER (fixed, transparent)                            │
├─────────────────────────────────────────────────────────┤
│                                                         │
│              Lihtne ja mugav [teenusehaldus]            │  ← H1 (rotating word)
│                   Alusta minutitega                     │  ← H2 Subheadline
│                                                         │
│     Flowdesk on kiiresti seadistatav, kerge ja...      │  ← Description
│                                                         │
│         [📧 Sinu email    ] [Proovi Flowdeski]         │  ← CTA Form
│                                                         │
│              ┌─────────────────────────┐                │
│              │    DASHBOARD PREVIEW    │                │  ← dashb-hero.png
│              │         IMAGE           │                │
│              └─────────────────────────┘                │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

#### Background

```css
.hero {
  min-height: 100vh;
  background: radial-gradient(
    102.71% 126.37% at 15.53% 3.68%,
    #FFFFFF 0%,
    #ACBDFB 29.57%,
    #101833 97.12%
  );
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 64px 20px 0; /* Account for fixed header */
  position: relative;
  overflow: hidden;
}
```

#### Hero Content

```css
.hero-content {
  text-align: center;
  max-width: 853px;
  margin: 0 auto;
}

.hero-title {
  font-size: 60px;
  font-weight: 900;
  line-height: 50px;
  color: #111831;
  text-shadow: 5px 5px 20px rgba(50, 70, 255, 0.31);
  margin-bottom: 16px;
}

.hero-title .rotating-text {
  color: #FFFFFF;
  text-shadow: 5px 5px 10px rgba(50, 70, 255, 0.4);
}

.hero-subtitle {
  font-size: 45px;
  font-weight: 900;
  line-height: 50px;
  color: #111831;
  text-shadow: 5px 5px 20px rgba(50, 70, 255, 0.31);
  margin-bottom: 24px;
}

.hero-description {
  font-size: 18px;
  font-weight: 300;
  line-height: 27px;
  color: #111831;
  max-width: 654px;
  margin: 0 auto 32px;
}

/* Bold keywords in description */
.hero-description strong {
  font-weight: 700;
}
```

#### Dashboard Preview

```css
.hero-dashboard {
  margin-top: 48px;
  width: 100%;
  max-width: 1200px;
}

.hero-dashboard img {
  width: 100%;
  height: auto;
  display: block;
}
```

---

## 4. Animations

### Rotating Text Animation — Glitch Effect

The accent word in the headline rotates through:
1. **teenusehaldus** (service management)
2. **ladu ja müük** (inventory & sales)
3. **ärianalüütika ja CRM** (business analytics & CRM)

**Timing:** ~3.5 seconds per word (comfortable reading pace)

**Animation Style:** Glitch/Distortion effect — brief digital glitch during transition, modern and "lowkey badass"

```css
/* Rotating text container */
.rotating-text-wrapper {
  display: inline-block;
  position: relative;
}

.rotating-text {
  display: inline-block;
  position: relative;
  color: #FFFFFF;
  text-shadow: 5px 5px 10px rgba(50, 70, 255, 0.4);
}

/* Glitch animation classes */
.rotating-text.glitch {
  animation: glitch 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}

@keyframes glitch {
  0% {
    transform: translate(0);
    opacity: 1;
  }
  10% {
    transform: translate(-2px, 2px);
    text-shadow: 
      5px 5px 10px rgba(50, 70, 255, 0.4),
      -2px 0 #F65164,
      2px 0 #4E7CFF;
    clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
  }
  20% {
    transform: translate(2px, -2px);
    clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
  }
  30% {
    transform: translate(-1px, 1px);
    text-shadow: 
      5px 5px 10px rgba(50, 70, 255, 0.4),
      2px 0 #F65164,
      -2px 0 #4E7CFF;
    clip-path: polygon(0 20%, 100% 20%, 100% 80%, 0 80%);
  }
  40% {
    transform: translate(1px, -1px);
    opacity: 0.8;
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
  }
  50% {
    transform: translate(0);
    opacity: 0;
  }
  100% {
    transform: translate(0);
    opacity: 0;
  }
}

@keyframes glitchIn {
  0% {
    transform: translate(0);
    opacity: 0;
  }
  50% {
    transform: translate(0);
    opacity: 0;
  }
  60% {
    transform: translate(1px, -1px);
    opacity: 0.8;
    text-shadow: 
      5px 5px 10px rgba(50, 70, 255, 0.4),
      -2px 0 #F65164,
      2px 0 #4E7CFF;
    clip-path: polygon(0 30%, 100% 30%, 100% 70%, 0 70%);
  }
  70% {
    transform: translate(-2px, 2px);
    clip-path: polygon(0 0, 100% 0, 100% 50%, 0 50%);
  }
  80% {
    transform: translate(2px, 0);
    text-shadow: 
      5px 5px 10px rgba(50, 70, 255, 0.4),
      2px 0 #F65164,
      -2px 0 #4E7CFF;
    clip-path: polygon(0 50%, 100% 50%, 100% 100%, 0 100%);
  }
  90% {
    transform: translate(-1px, 1px);
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
  }
  100% {
    transform: translate(0);
    opacity: 1;
    text-shadow: 5px 5px 10px rgba(50, 70, 255, 0.4);
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
  }
}

.rotating-text.glitch-in {
  animation: glitchIn 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
}
```

**JavaScript for text rotation with glitch:**

```javascript
const rotatingWords = ['teenusehaldus', 'ladu ja müük', 'ärianalüütika ja CRM'];
let currentWordIndex = 0;

function rotateTextWithGlitch() {
  const element = document.querySelector('.rotating-text');
  if (!element) return;
  
  // Start glitch out animation
  element.classList.remove('glitch-in');
  element.classList.add('glitch');
  
  // After glitch out, change text and glitch in
  setTimeout(() => {
    currentWordIndex = (currentWordIndex + 1) % rotatingWords.length;
    element.textContent = rotatingWords[currentWordIndex];
    element.classList.remove('glitch');
    element.classList.add('glitch-in');
  }, 400);
}

// Start rotation after page load
document.addEventListener('DOMContentLoaded', () => {
  setInterval(rotateTextWithGlitch, 3500); // 3.5 seconds per word
});
```

---

## 5. Responsive Design

### Breakpoints

```css
/* Mobile first approach */
--breakpoint-sm: 480px;   /* Small phones */
--breakpoint-md: 768px;   /* Tablets */
--breakpoint-lg: 1024px;  /* Small laptops */
--breakpoint-xl: 1280px;  /* Desktops */
--breakpoint-2xl: 1440px; /* Large screens */
```

### Mobile Hero (< 768px)

```css
@media (max-width: 768px) {
  .hero {
    padding: 100px 20px 40px;
    min-height: 100vh;
  }
  
  .hero-title {
    font-size: 32px;
    line-height: 38px;
  }
  
  /* Rotating text on separate line on mobile */
  .hero-title .rotating-text {
    display: block;
    margin-top: 8px;
  }
  
  .hero-subtitle {
    font-size: 26px;
    line-height: 32px;
    margin-top: 16px;
  }
  
  .hero-description {
    font-size: 16px;
    line-height: 24px;
    padding: 0 16px;
    margin-bottom: 24px;
  }
  
  /* Stack form vertically on mobile */
  .hero-form {
    flex-direction: column;
    align-items: center;
    gap: 16px;
    width: 100%;
    padding: 0 20px;
  }
  
  .input-hero {
    width: 100%;
    max-width: 320px;
  }
  
  .btn-cta {
    width: 100%;
    max-width: 320px;
  }
  
  /* Dashboard image adjustments */
  .hero-dashboard {
    margin-top: 32px;
    padding: 0 10px;
  }
  
  .hero-dashboard img {
    border-radius: 12px;
  }
}

/* Small phones */
@media (max-width: 480px) {
  .hero-title {
    font-size: 28px;
    line-height: 34px;
  }
  
  .hero-subtitle {
    font-size: 22px;
    line-height: 28px;
  }
  
  .hero-description {
    font-size: 15px;
    line-height: 22px;
  }
}
```

---

## Assets Checklist

- [x] `dashb-hero.png` — New dashboard preview image ✅ Added
- [x] `flowdesk-white.svg` — Logo (existing) ✅
- [ ] `flowdesk-dark.svg` — Logo for light backgrounds (may need)
- [x] `email-icon.svg` — Email input icon (existing, may need white version)
- [x] Flag icons for language switcher ✅

---

## Implementation Notes

### CSS Variables (to add to styles.css)

```css
:root {
  /* Colors */
  --color-dark: #101833;
  --color-dark-alt: #111831;
  --color-primary: #4E7CFF;
  --color-light-blue: #ACBDFB;
  --color-btn-blue: #597BF7;
  --color-white: #FFFFFF;
  --color-success: #22C55E;
  --color-danger: #F65164;
  
  /* Gradients */
  --gradient-hero: radial-gradient(102.71% 126.37% at 15.53% 3.68%, #FFFFFF 0%, #ACBDFB 29.57%, #101833 97.12%);
  --gradient-btn: linear-gradient(360deg, rgba(89, 123, 247, 0.52) 14.58%, #FFFFFF 67.71%);
  
  /* Shadows */
  --shadow-text: 5px 5px 20px rgba(50, 70, 255, 0.31);
  --shadow-text-accent: 5px 5px 10px rgba(50, 70, 255, 0.4);
  --shadow-btn: 6px 6px 0px #101833;
  
  /* Typography */
  --font-family: 'Poppins', system-ui, sans-serif;
  
  /* Spacing */
  --header-height: 64px;
  
  /* Border Radius */
  --radius-full: 40px;
  --radius-lg: 20px;
  --radius-md: 16px;
  --radius-sm: 10px;
}
```

---

## Questions Resolved ✅

| Question | Answer |
|----------|--------|
| Dashboard image | ✅ `dashb-hero.png` added |
| Bold keywords in description | ✅ Yes, font-weight: 700 |
| Header on scroll | ✅ Blurred background |
| Active nav underline | ✅ Solid 1px, 10px offset, same color as font (#111831) |
| Rotating text animation | ✅ Glitch effect chosen |
| Mobile rotating text | ✅ On separate line |
| Mobile form | ✅ Stacked vertically |

---

## Remaining Questions for Next Sections

1. **Logo**: Do we need a dark version (`flowdesk-dark.svg`) for the light gradient background, or is the current white logo visible enough?
2. **Container max-width**: Should we keep 1360px or adjust?
3. **Dashboard hover/interaction**: Any hover effects on the dashboard image?

---

*This document will be updated as more sections are designed.*

---

## Next Steps

1. ✅ Hero section documented
2. ⏳ Send next section image (Features, How it Works, Benefits, etc.)
3. ⏳ Implement hero section with all specs

