// Google Analytics 4 — loaded from every public page's <head>.
// The measurement ID lives only in this file.
(function () {
  var GA_ID = 'G-6LLP5V34Z7';

  // Don't track local development or direct file previews
  var host = window.location.hostname;
  if (window.location.protocol === 'file:' || host === 'localhost' || host === '127.0.0.1') return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID);
})();
