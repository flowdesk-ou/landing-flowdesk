# Pricing Page Redesign — Design Document

**Date:** 2026-03-30
**Goal:** Transform the pricing page from plain bullet lists into a scannable, trust-building page following proven SaaS patterns (Linear, Basecamp, Fathom).

---

## Section 1: Hero

**Headline:** "Üks hind. Kõik kaasas."
**Subtitle:** "Pole kasutajapõhiseid tasusid ega peidetud lisakulusid. €75/kuu asukoha kohta."

Frames simplicity as deliberate strength. Price visible immediately without scrolling.

---

## Section 2: Pricing Cards

### Baas Card (Standard — prominent, light background)

- Title: "Baas" with icon
- Subtitle: "Kõik-ühes töökoja ja müügi haldus – valmis skaleerimiseks."
- Price: **€75** /kuu asukoha kohta
- Badge: "14 päeva tasuta"
- Feature list (bold name + parenthetical description):
  - **Töökoja haldus** (kanban, töölehed, staatused, vastutaja/töölised)
  - **Kliendid ja ajalugu** (varasemad tööd, märkmed)
  - **Pakkumised, kviitungid/arved**
  - **Lao- ja tootearvestus** (laoseis, liikumised, müük)
  - **Planeerimine ja koormuse ülevaade** (tööde maht, tiimi võimekus)
  - **Rollid ja õigused + tegevuslogi**
  - **Teavitused ja automaatsed olekumuutused** (nt "valmis", "ootab varuosa")
  - **Ärianalüütika** (jälgi tulemuslikkust igal hetkel)
  - **Kliendibaas** (loo/seadista erinevaid kliendiprogramme)
  - **Lojaalsusprogramm** (loo/seadista lojaalsusprogramme)
- Note: "Hinnale lisandub käibemaks"
- CTA: "Broneeri demo"

### Enterprise Card (dark ink background)

- Title: "Enterprise" with icon
- Description: "Säilita kasumlikkus ka kasvades, tänu detailsele protsessikontrollile ja paindlikele, edasijõudnud kohandamisvõimalustele."
- Subtitle: "Suurematele tiimidele ja keerukamatele protsessidele."
- "Kõik Performance'is, lisaks:" with features:
  - Mitme filiaali / mitme üksuse haldus
  - SSO (Single Sign-On), kasutajate provisioning
  - Kohandatud integratsioonid ja erilahendused (raamatupidamine, POS, e-pood jne)
  - SLA, prioriteetne tugi, eraldi onboarding ja koolitus
  - Täiendavad turva- ja vastavusnõuded (auditid, poliitikad)
- Highlight: "Selle valikuga saab töötukassa toetust"
- Two icon blocks:
  - Eraldatud pilvepõhine andmebaas — Jälgi tulemuslikkust igal hetkel
  - Turvaline andmehaldus — Loo/seadista erinevaid kliendiprogramme
- Price: "Custom" + "Võta ühendust" CTA

---

## Section 3: Stats Bar

3-column horizontal bar with social proof numbers:

| **1000+** | **100 000€+** | **1000+** |
|-----------|---------------|-----------|
| töötellimust täidetud | käive läbi Flowdeski | klienti hallatud |

- Surface background color
- Numbers in large Poppins bold
- Labels in smaller Inter, muted
- Reveal animation on scroll

---

## Section 4: Categorized Features ("Kõik kaasas")

Features grouped into 3-4 categories. Each item is a **dark card** (navy/ink background, white text) with icon + bold title + description. Consistent with card style used on features and about pages.

### Töökorraldus
- **Töölehed ja kanban** — Loo ja halda töid visuaalsel tahvlil
- **Tiimihaldus** — Määra vastutajad ja jälgi koormust
- **Vahetuste graafik** — Planeeri meeskonna tööaegu
- **Broneeringud ja kalender** — Kliendid broneerivad ise sobiva aja

### Kliendid ja suhtlus
- **Kliendibaas** — Täielik ajalugu ja kontaktid ühes kohas
- **Kliendiportaal** — Klient näeb oma töid ja staatuseid
- **SMS-teavitused** — Automaatsed uuendused klientidele

### Raha ja laoseis
- **Arved ja arveldamine** — Koosta arved kataloogist paari klikiga
- **Laohaldus** — Jälgi laoseisu, liikumisi ja müüki
- **Analüütika ja aruandlus** — Käive, tulemuslikkus ja prognoosid

### Muu
- **QR-koodi skaneerimine** — Kiire tuvastus ja otsing
- **Mitmekeelne (ET/EN)** — Liides ja arved eraldi keeles

---

## Section 5: Value Reframe

Expanded from single sentence to 3 concrete comparisons:

> **Mõtle nii:**
> - Üks unustatud remont = rohkem kahju kui kuu Flowdeski
> - Excel + paber + WhatsApp + eraldi arved = rohkem aega kui €75 väärt
> - Kolmas, viies, kümnes kasutaja? Tasuta.

Centered on surface background. No cards — punchy text.

---

## Section 6: FAQ (Reordered)

Same content, reordered by conversion-blocking severity:

1. Kas saan igal ajal tühistada?
2. Mis juhtub pärast 14-päevast prooviperioodi?
3. Mis on "asukoht"?
4. Kuidas SMS arveldamine töötab?
5. Kas mu andmed on turvalised?
6. Kas pean midagi paigaldama?
7. Mis keeltes Flowdesk töötab?

---

## Section 7: Bottom CTA

Headline + button + reassurance:

> **Alusta 14-päevast tasuta prooviperioodi**
> [Broneeri demo]
> Krediitkaarti pole vaja. Tühista igal ajal.

---

## Technical Notes

- All text uses `data-i18n` attributes for translations
- Translations must be added to `assets/translations.json`
- Reuse existing CSS patterns (dark cards from features/about pages, reveal animations)
- Stats bar needs new CSS component
- Enterprise card needs new structure and styles
