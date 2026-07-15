/* ============================================================
   Flowdesk Business-Fit Quiz — engine
   ------------------------------------------------------------
   Self-contained funnel controller for sobivustest.html and businessfit.html.
   Renders every screen from window.QUIZ_COPY (see quiz-copy.js),
   scores the answers, gates the result behind a lead form and
   posts the lead to quiz.php.

   This page deliberately does NOT load the shared script.js /
   translations.json i18n system: the funnel is JS-rendered and
   bilingual on its own, so language handling lives here.
   ============================================================ */
(function () {
  'use strict';

  const COPY = window.QUIZ_COPY;
  const LEAD_ENDPOINT = './quiz.php';
  const Q4_CAP = 25; // multi-select bottleneck question is capped at 25%

  // Each localized URL owns its default language. Fall back to the site-wide
  // preference only if this script is embedded on a page without a default.
  const pageLang = document.body.dataset.defaultLang;
  let lang = (pageLang === 'et' || pageLang === 'en')
    ? pageLang
    : (localStorage.getItem('flowdesk_lang') === 'en' ? 'en' : 'et');
  localStorage.setItem('flowdesk_lang', lang);

  // Funnel state
  let stepIndex = 0;                 // 0 = intro, 1..N = questions, then gate, then result
  const answers = {};                // questionId -> optionId (single) | [optionId] (multi)
  let resultTier = null;             // 'perfect' | 'strong' | 'weak'
  let resultScore = 0;

  const root = document.getElementById('quiz-root');

  // ---- helpers ---------------------------------------------------
  const t = () => COPY[lang];
  const questions = () => t().questions;

  function el(tag, attrs, html) {
    const node = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === 'class') node.className = attrs[k];
      else if (k === 'dataset') Object.assign(node.dataset, attrs[k]);
      else node.setAttribute(k, attrs[k]);
    }
    if (html != null) node.innerHTML = html;
    return node;
  }

  // ---- scoring ---------------------------------------------------
  function computeScore() {
    let score = 0;
    questions().forEach(q => {
      const a = answers[q.id];
      if (a == null) return;
      if (q.type === 'multi') {
        let sub = 0;
        a.forEach(optId => {
          const opt = q.options.find(o => o.id === optId);
          if (opt) sub += opt.points;
        });
        score += Math.min(sub, Q4_CAP);
      } else {
        const opt = q.options.find(o => o.id === a);
        if (opt) score += opt.points;
      }
    });
    return Math.min(score, 100);
  }

  function tierFor(score) {
    if (score >= 80) return 'perfect';
    if (score >= 50) return 'strong';
    return 'weak';
  }

  // ---- static chrome (header/footer bilingual text) --------------
  function applyChrome() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-qi18n]').forEach(node => {
      const path = node.dataset.qi18n.split('.');
      let val = COPY[lang];
      path.forEach(p => { val = val && val[p]; });
      if (typeof val === 'string') node.textContent = val;
    });
    // Header CTA points to the language-specific onboarding landing page
    const headerCta = document.querySelector('.header-cta');
    if (headerCta && t().chrome.ctaHref) headerCta.setAttribute('href', t().chrome.ctaHref);
    // Language dropdown label shows the *other* language
    document.querySelectorAll('.lang-button .lang-label').forEach(l => {
      l.textContent = t().langLabelOther;
    });
    document.querySelectorAll('.lang-item').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });
  }

  // ============================================================
  //  Screen renderers
  // ============================================================
  function render() {
    root.innerHTML = '';
    if (stepIndex === 0) return renderIntro();
    if (stepIndex >= 1 && stepIndex <= questions().length) return renderQuestion(stepIndex - 1);
    if (stepIndex === questions().length + 1) return renderGate();
    return renderResult();
  }

  // Step 1 — hook / intro
  function renderIntro() {
    const c = t().intro;
    const wrap = el('div', { class: 'quiz-card quiz-intro' });
    wrap.appendChild(el('span', { class: 'quiz-eyebrow' }, c.eyebrow));
    wrap.appendChild(el('h1', { class: 'quiz-intro-title' }, c.title));
    wrap.appendChild(el('p', { class: 'quiz-intro-sub' }, c.subtitle));

    const list = el('ul', { class: 'quiz-intro-list' });
    c.bullets.forEach(b => list.appendChild(el('li', null, `<span class="quiz-tick">✓</span>${b}`)));
    wrap.appendChild(list);

    const startRow = el('div', { class: 'quiz-start-row' });
    const start = el('button', { class: 'btn btn--accent btn--lg quiz-start', type: 'button' }, c.start);
    start.addEventListener('click', () => { stepIndex = 1; render(); });
    startRow.appendChild(start);
    if (c.startMeta) startRow.appendChild(el('span', { class: 'quiz-start-meta' }, c.startMeta));
    wrap.appendChild(startRow);

    if (c.trust) wrap.appendChild(el('p', { class: 'quiz-intro-trust' }, c.trust));

    root.appendChild(wrap);
  }

  // Step 2 — one question per screen.
  // Clears the root itself so it can be called directly on re-selection
  // (selectOption) without stacking duplicate cards.
  function renderQuestion(qi) {
    root.innerHTML = '';
    const q = questions()[qi];
    const total = questions().length;
    const wrap = el('div', { class: 'quiz-card' });

    // Progress — shows position only. We deliberately do NOT expose the
    // internal question weights: mid-quiz should feel like progress, not a
    // graded test (research: identity/value framing beats scoring mechanics).
    const prog = el('div', { class: 'quiz-progress' });
    prog.appendChild(el('div', { class: 'quiz-progress-bar' },
      `<span style="width:${Math.round((qi + 1) / total * 100)}%"></span>`));
    prog.appendChild(el('div', { class: 'quiz-progress-label' },
      `${t().of} ${qi + 1}/${total}`));
    wrap.appendChild(prog);

    wrap.appendChild(el('h2', { class: 'quiz-q-title' }, q.title));
    if (q.hint) wrap.appendChild(el('p', { class: 'quiz-q-hint' }, q.hint));
    if (q.type === 'multi') wrap.appendChild(el('p', { class: 'quiz-q-multi' }, t().nav.multiHint));

    const opts = el('div', { class: 'quiz-options' });
    let locked = false; // guards single-select against a double-advance

    q.options.forEach(opt => {
      const selected = q.type === 'multi'
        ? (answers[q.id] || []).includes(opt.id)
        : answers[q.id] === opt.id;

      const btn = el('button', {
        class: 'quiz-option' + (selected ? ' is-selected' : ''),
        type: 'button'
      });
      const mark = el('span', { class: 'quiz-option-mark' + (q.type === 'multi' ? ' is-box' : '') });
      const body = el('span', { class: 'quiz-option-body' });
      body.appendChild(el('span', { class: 'quiz-option-label' }, opt.label));
      if (opt.note) body.appendChild(el('span', { class: 'quiz-option-note' }, opt.note));
      btn.appendChild(mark);
      btn.appendChild(body);

      // Update selection IN PLACE (toggle classes) rather than re-rendering
      // the card — a re-render would replay the card's fade-in and flash.
      btn.addEventListener('click', () => {
        if (q.type === 'multi') {
          const list = answers[q.id] || [];
          const idx = list.indexOf(opt.id);
          if (idx >= 0) { list.splice(idx, 1); btn.classList.remove('is-selected'); }
          else { list.push(opt.id); btn.classList.add('is-selected'); }
          answers[q.id] = list;
          setNextEnabled(list.length > 0);
        } else {
          if (locked) return;
          locked = true;
          answers[q.id] = opt.id;
          opts.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('is-selected'));
          btn.classList.add('is-selected');
          setTimeout(() => advance(qi), 260);
        }
      });
      opts.appendChild(btn);
    });
    wrap.appendChild(opts);

    // navigation
    const navRow = el('div', { class: 'quiz-nav' });
    const back = el('button', { class: 'quiz-back', type: 'button' }, t().nav.back);
    back.addEventListener('click', () => { stepIndex--; render(); });
    navRow.appendChild(back);

    const answered = q.type === 'multi'
      ? (answers[q.id] || []).length > 0
      : answers[q.id] != null;
    const next = el('button', {
      class: 'btn btn--accent quiz-next' + (answered ? '' : ' is-disabled'),
      type: 'button'
    }, t().nav.next);
    next.addEventListener('click', () => {
      if (!next.classList.contains('is-disabled')) advance(qi);
    });
    navRow.appendChild(next);
    wrap.appendChild(navRow);

    // Toggles the Next button without re-rendering (used by multi-select).
    function setNextEnabled(enabled) {
      next.classList.toggle('is-disabled', !enabled);
    }

    root.appendChild(wrap);
  }

  function advance(qi) {
    stepIndex = qi + 2; // next question, or gate after the last one
    render();
  }

  // Step 3 — analysing animation → lead-capture gate
  function renderGate() {
    resultScore = computeScore();
    resultTier = tierFor(resultScore);
    const c = t().gate;

    const wrap = el('div', { class: 'quiz-card quiz-gate' });

    // Brief "analysing" state, then reveal the form
    const analysing = el('div', { class: 'quiz-analysing' });
    analysing.appendChild(el('div', { class: 'quiz-spinner' }));
    analysing.appendChild(el('p', { class: 'quiz-analysing-text' }, c.analyzing));
    wrap.appendChild(analysing);
    root.appendChild(wrap);

    setTimeout(() => {
      analysing.remove();
      wrap.appendChild(el('h2', { class: 'quiz-q-title quiz-gate-title' }, c.ready));
      wrap.appendChild(el('p', { class: 'quiz-q-hint' }, c.lead));

      const form = el('form', { class: 'quiz-form', novalidate: 'novalidate' });
      form.appendChild(field('name', c.name, 'text', true, { autocomplete: 'name' }));
      const emailField = field('email', c.email, 'email', true, { autocomplete: 'email', inputmode: 'email' }, c.emailError);
      form.appendChild(emailField);
      form.appendChild(field('company', c.company, 'text', true, { autocomplete: 'organization' }));
      form.appendChild(field('phone', `${c.phone} <span class="quiz-optional">(${c.optional})</span>`, 'tel', false, { autocomplete: 'tel', inputmode: 'tel' }));

      const submit = el('button', { class: 'btn btn--accent btn--lg quiz-submit', type: 'submit' }, c.submit);
      form.appendChild(submit);
      form.appendChild(el('p', { class: 'quiz-privacy' }, c.privacy));

      wireEmailValidation(emailField);
      form.addEventListener('submit', onLeadSubmit);
      wrap.appendChild(form);
      form.querySelector('input')?.focus();
    }, 1400);
  }

  function field(name, labelHtml, type, required, attrs, errorMsg) {
    const f = el('div', { class: 'quiz-field' });
    const label = el('label', { for: `q-${name}` });
    label.innerHTML = labelHtml;
    const input = el('input', Object.assign({ id: `q-${name}`, name: name, type: type }, attrs || {}));
    if (required) input.required = true;
    f.appendChild(label);
    f.appendChild(input);
    if (errorMsg) {
      const err = el('span', { class: 'quiz-field-error' }, errorMsg);
      err.hidden = true;
      f.appendChild(err);
    }
    return f;
  }

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Inline validation micro-interaction: flag a bad email only after the
  // user leaves the field, and clear the flag as soon as it becomes valid.
  function wireEmailValidation(fieldEl) {
    const input = fieldEl.querySelector('input');
    const err = fieldEl.querySelector('.quiz-field-error');
    const setState = () => {
      const val = input.value.trim();
      const ok = val === '' || EMAIL_RE.test(val);
      fieldEl.classList.toggle('is-invalid', !ok);
      if (err) err.hidden = ok;
    };
    input.addEventListener('blur', setState);
    input.addEventListener('input', () => {
      if (fieldEl.classList.contains('is-invalid')) setState();
    });
  }

  function onLeadSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;

    // Surface our inline email error first (friendlier than the native bubble),
    // then fall back to native validation for the other required fields.
    const emailField = form.querySelector('#q-email').closest('.quiz-field');
    const emailVal = form.querySelector('#q-email').value.trim();
    if (!EMAIL_RE.test(emailVal)) {
      emailField.classList.add('is-invalid');
      const err = emailField.querySelector('.quiz-field-error');
      if (err) err.hidden = false;
      form.querySelector('#q-email').focus();
      return;
    }
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const btn = form.querySelector('.quiz-submit');
    btn.classList.add('is-loading');
    btn.disabled = true;

    // Read by name attribute — form.name would collide with the form's own
    // native `name` property and return undefined.
    const val = n => form.querySelector(`[name="${n}"]`).value.trim();
    const lead = {
      name: val('name'),
      email: val('email'),
      company: val('company'),
      phone: val('phone'),
      score: resultScore,
      tier: resultTier,
      tierLabel: t().results[resultTier].badge,
      lang: lang,
      answers: buildAnswerSummary()
    };

    // Fire the lead to the PHP handler. The result is client-side, so we
    // still show it even if the email delivery hiccups — never trap the
    // user behind a failed network request.
    fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead)
    }).catch(err => console.error('Lead submit failed:', err))
      .finally(() => { stepIndex++; render(); });
  }

  // Human-readable answer list for the notification email
  function buildAnswerSummary() {
    return questions().map(q => {
      const a = answers[q.id];
      let chosen;
      if (q.type === 'multi') {
        chosen = (a || []).map(id => q.options.find(o => o.id === id)?.label).filter(Boolean).join('; ');
      } else {
        chosen = q.options.find(o => o.id === a)?.label || '—';
      }
      return { question: q.title, answer: chosen || '—' };
    });
  }

  // Step 4 — result screen (tier-branched)
  function renderResult() {
    const r = t().results;
    const res = r[resultTier];
    const wrap = el('div', { class: `quiz-card quiz-result tier-${resultTier}` });

    wrap.appendChild(buildGauge(resultScore));
    wrap.appendChild(el('span', { class: 'quiz-result-badge' }, res.badge));
    wrap.appendChild(el('h2', { class: 'quiz-result-heading' }, res.heading));
    wrap.appendChild(el('p', { class: 'quiz-result-body' }, res.body));

    // Personalised proof — echo the user's own bottlenecks back as the
    // Flowdesk features that solve them (identity over numbers). Only for
    // fits worth pursuing; a weak fit isn't sent to the product.
    if (resultTier !== 'weak') {
      const solved = (answers.pudelikaelad || [])
        .map(id => questions().find(q => q.id === 'pudelikaelad')
          .options.find(o => o.id === id))
        .filter(o => o && o.solves);
      if (solved.length) {
        const box = el('div', { class: 'quiz-solves' });
        box.appendChild(el('p', { class: 'quiz-solves-intro' }, r.solvesIntro));
        const ul = el('ul', { class: 'quiz-solves-list' });
        solved.forEach(o => ul.appendChild(el('li', null, `<span class="quiz-tick">✓</span>${o.solves}`)));
        box.appendChild(ul);
        wrap.appendChild(box);
      }
    }

    const cta = el('div', { class: 'quiz-result-cta' });
    const primary = el('a', { class: 'btn btn--accent btn--lg', href: res.primaryHref }, res.primary);
    cta.appendChild(primary);
    if (res.secondary) {
      cta.appendChild(el('a', { class: 'btn btn--ghost', href: res.secondaryHref }, res.secondary));
    }
    wrap.appendChild(cta);

    const restart = el('button', { class: 'quiz-restart', type: 'button' }, r.restart);
    restart.addEventListener('click', () => {
      stepIndex = 0;
      Object.keys(answers).forEach(k => delete answers[k]);
      render();
    });
    wrap.appendChild(restart);

    root.appendChild(wrap);
    // Animate the gauge fill after paint
    requestAnimationFrame(() => setGauge(resultScore));
  }

  // SVG circular score gauge
  const GAUGE_R = 52;
  const GAUGE_C = 2 * Math.PI * GAUGE_R;
  function buildGauge(score) {
    const box = el('div', { class: 'quiz-gauge' });
    box.innerHTML =
      `<svg viewBox="0 0 120 120" width="140" height="140">
         <circle class="quiz-gauge-track" cx="60" cy="60" r="${GAUGE_R}" fill="none" stroke-width="10"/>
         <circle class="quiz-gauge-fill" cx="60" cy="60" r="${GAUGE_R}" fill="none" stroke-width="10"
                 stroke-linecap="round" transform="rotate(-90 60 60)"
                 stroke-dasharray="${GAUGE_C}" stroke-dashoffset="${GAUGE_C}"/>
       </svg>
       <div class="quiz-gauge-num"><strong>0</strong><span>%</span><small>${t().results.fitLabel}</small></div>`;
    box.dataset.score = score;
    return box;
  }
  function setGauge(score) {
    const fill = root.querySelector('.quiz-gauge-fill');
    const num = root.querySelector('.quiz-gauge-num strong');
    if (fill) fill.style.strokeDashoffset = String(GAUGE_C * (1 - score / 100));
    if (num) animateNumber(num, score);
  }
  function animateNumber(node, target) {
    const start = performance.now();
    const dur = 900;
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      node.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ============================================================
  //  Site chrome behaviour — mobile nav (self-contained, no script.js)
  // ============================================================
  function initMobileNav() {
    const nav = document.querySelector('.main-nav');
    const toggle = document.querySelector('.nav-toggle');
    const overlay = document.querySelector('.nav-overlay');
    if (!nav || !toggle) return;

    const setOpen = open => {
      nav.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-expanded', String(open));
      document.documentElement.classList.toggle('nav-open', open);
      if (overlay) overlay.setAttribute('aria-hidden', String(!open));
    };
    toggle.addEventListener('click', () => {
      setOpen(nav.getAttribute('aria-expanded') !== 'true');
    });
    if (overlay) overlay.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    // Close the menu after tapping a nav link
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
  }

  // Subtle solid header once the user scrolls off the light top of the page.
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ============================================================
  //  Language toggle wiring (self-contained, no shared i18n)
  // ============================================================
  function setLang(next) {
    if (next !== 'et' && next !== 'en') return;
    if (next === lang) return;
    localStorage.setItem('flowdesk_lang', next);
    window.location.assign(next === 'en' ? './businessfit' : './sobivustest.html');
  }

  function initLangControls() {
    document.querySelectorAll('.lang-item').forEach(btn => {
      btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        setLang(btn.dataset.lang);
      });
    });
    document.querySelectorAll('.lang-dropdown').forEach(dd => {
      const button = dd.querySelector('.lang-button');
      if (!button) return;
      button.addEventListener('click', e => {
        e.stopPropagation();
        const open = dd.classList.toggle('open');
        button.setAttribute('aria-expanded', String(open));
      });
    });
    document.addEventListener('click', () => {
      document.querySelectorAll('.lang-dropdown').forEach(dd => dd.classList.remove('open'));
    });
  }

  // ---- boot ------------------------------------------------------
  initLangControls();
  initMobileNav();
  initHeaderScroll();
  applyChrome();
  render();
})();
