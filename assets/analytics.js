// Google Analytics 4 + cookie consent banner (Google Consent Mode v2).
// The measurement ID, consent logic and banner all live only in this file.
(function () {
  var GA_ID = 'G-6LLP5V34Z7';
  var CONSENT_KEY = 'flowdesk_consent';

  // Don't track local development or direct file previews
  var host = window.location.hostname;
  if (window.location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1') return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  // Consent Mode v2: everything denied until the visitor decides.
  // gtag then sets no cookies and sends only anonymous cookieless pings.
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied'
  });

  gtag('js', new Date());
  gtag('config', GA_ID);

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  function storedChoice() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }

  if (storedChoice() === 'granted') {
    gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  if (storedChoice() === 'denied') return;

  // No stored choice yet — show the banner. Texts follow the site's saved language.
  var lang = 'et';
  try { lang = localStorage.getItem('flowdesk_lang') || 'et'; } catch (e) {}
  var T = lang === 'en'
    ? { text: 'We use cookies to see how the site is used, so we can make Flowdesk better.',
        accept: 'Accept', decline: 'Decline', more: 'Learn more' }
    : { text: 'Kasutame küpsiseid, et näha, kuidas lehte kasutatakse. Nii saame Flowdeski paremaks teha.',
        accept: 'Nõustun', decline: 'Ei nõustu', more: 'Loe lähemalt' };

  function showBanner() {
    var style = document.createElement('style');
    style.textContent =
      '.cookie-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:1000;' +
      'max-width:400px;margin-left:auto;background:#fff;color:#33394C;' +
      'font-family:"Inter",system-ui,sans-serif;font-size:14px;line-height:1.5;' +
      'padding:16px;border-radius:14px;border:1px solid rgba(51,57,76,0.08);' +
      'box-shadow:0 12px 32px rgba(15,22,41,0.18)}' +
      '.cookie-banner p{margin:0 0 12px}' +
      '.cookie-banner a{color:#4E6AFF;text-decoration:underline}' +
      '.cookie-banner-buttons{display:flex;gap:8px}' +
      '.cookie-banner button{font:inherit;font-weight:600;cursor:pointer;' +
      'padding:8px 16px;border-radius:999px;border:1px solid transparent}' +
      '.cookie-banner .cookie-accept{background:#4E6AFF;color:#fff}' +
      '.cookie-banner .cookie-accept:hover{background:#3B54E0}' +
      '.cookie-banner .cookie-decline{background:transparent;color:#6B7280;border-color:rgba(51,57,76,0.2)}' +
      '.cookie-banner .cookie-decline:hover{color:#33394C}';
    document.head.appendChild(style);

    var box = document.createElement('div');
    box.className = 'cookie-banner';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-live', 'polite');

    var p = document.createElement('p');
    p.textContent = T.text + ' ';
    var more = document.createElement('a');
    more.href = './privaatsus.html';
    more.textContent = T.more;
    p.appendChild(more);

    var buttons = document.createElement('div');
    buttons.className = 'cookie-banner-buttons';

    function choose(value) {
      try { localStorage.setItem(CONSENT_KEY, value); } catch (e) {}
      if (value === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' });
      box.remove();
    }

    var accept = document.createElement('button');
    accept.className = 'cookie-accept';
    accept.textContent = T.accept;
    accept.addEventListener('click', function () { choose('granted'); });

    var decline = document.createElement('button');
    decline.className = 'cookie-decline';
    decline.textContent = T.decline;
    decline.addEventListener('click', function () { choose('denied'); });

    buttons.appendChild(accept);
    buttons.appendChild(decline);
    box.appendChild(p);
    box.appendChild(buttons);
    document.body.appendChild(box);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', showBanner);
  } else {
    showBanner();
  }
})();
