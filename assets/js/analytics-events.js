// GA4 conversion events (contact clicks, email, WhatsApp, form submit).
// Loaded with `defer`; uses delegation so it works no matter when elements render.
(function () {
  function track(name, params) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', name, params);
  }

  function isWhatsApp(href) {
    return /whatsapp\.com|wa\.me/i.test(href || '');
  }

  function isLeadForm(form) {
    if (!(form instanceof HTMLFormElement)) return false;
    if (form.id === 'newsletter-form') return false;
    var action = form.getAttribute('action') || '';
    if (action.indexOf('formspree.io') !== -1) return true;
    return form.id === 'contactForm' || form.id === 'ln-contactForm';
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest('a[href*="#formulario"], a[href*="#contacto"]')) {
      var contactLink = target.closest('a');
      if (contactLink && /#formulario|#contacto/.test(contactLink.getAttribute('href') || '')) {
        track('contact_request', {
          method: 'presupuesto_click',
          page_path: window.location.pathname
        });
      }
    }

    if (target.closest('a[href^="mailto"]')) {
      track('email_click', {
        method: 'email_directo',
        page_path: window.location.pathname
      });
    }

    var wa = target.closest('a[href], #waTrigger, .wa-panel__cta');
    if (wa) {
      var href = wa.getAttribute ? (wa.getAttribute('href') || '') : '';
      if (wa.id === 'waTrigger' || wa.classList.contains('wa-panel__cta') || isWhatsApp(href)) {
        var path = window.location.pathname;
        var method = /auditoria|free-web-audit/.test(path) ? 'auditoria_resultado' : 'whatsapp';
        track('whatsapp_click', { method: method, page_path: path });
      }
    }
  });

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!isLeadForm(form)) return;
    var landing = form.querySelector('[name="landing"]');
    track('form_submission', {
      method: form.id || 'formspree',
      page_path: window.location.pathname,
      form_id: form.id || '',
      landing: landing ? landing.value : ''
    });
  });
})();
