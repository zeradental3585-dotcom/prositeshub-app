/* ProSitesHub: GA4 click events (affiliate, zeratech.io, WhatsApp, email) */
(function () {
  function send(name, a) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', name, {
      link_url: a.href,
      link_text: (a.textContent || '').trim().slice(0, 100),
      page_path: location.pathname,
      transport_type: 'beacon'
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var rel = (a.getAttribute('rel') || '').toLowerCase();
    if (rel.indexOf('sponsored') !== -1) send('affiliate_click', a);
    else if (href.indexOf('zeratech.io') !== -1) send('zeratech_click', a);
    else if (href.indexOf('wa.me/') !== -1) send('whatsapp_click', a);
    else if (href.indexOf('mailto:') === 0) send('email_click', a);
  }, true);
})();
