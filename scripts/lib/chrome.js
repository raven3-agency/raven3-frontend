'use strict';

/**
 * Header y footer únicos del sitio.
 * scripts/apply-chrome.js los escribe en las páginas.
 * scripts/build-blog.js los inyecta al generar cada post.
 *
 * Por página se conservan: idioma, hrefs del selector ES/EN,
 * el botón de la derecha (texto y destino) y el ítem activo.
 */

const IG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2Zm0 1.8A3.96 3.96 0 0 0 3.8 7.75v8.5a3.96 3.96 0 0 0 3.95 3.95h8.5a3.96 3.96 0 0 0 3.95-3.95v-8.5a3.96 3.96 0 0 0-3.95-3.95h-8.5ZM12 7.1A4.9 4.9 0 1 1 12 16.9 4.9 4.9 0 0 1 12 7.1Zm0 1.8A3.1 3.1 0 1 0 12 15.1 3.1 3.1 0 0 0 12 8.9Zm5.15-2.45a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z"/></svg>';
const GH = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>';
const PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';

const COPY = {
  es: {
    logoHref: 'https://raven3.com.ar/',
    logoLabel: 'Raven3 — Inicio',
    navLabel: 'Navegación principal',
    langLabel: 'Cambiar idioma / Language selector',
    esLabel: 'Versión en español',
    enLabel: 'Switch to English',
    menu: 'Abrir menú',
    servicios: 'Servicios',
    proyectos: 'Proyectos',
    clientes: 'Clientes',
    nosotros: 'Nosotros',
    blog: 'Blog',
    contacto: 'Contacto',
    ctaHref: '/auditoria-web-gratuita',
    cta: 'Auditoría gratuita',
    dev: ['Desarrollo web', '/servicios/desarrollo-web-a-medida'],
    shop: ['Tiendas online', '/servicios/tiendas-online'],
    seo: ['SEO técnico', '/servicios/seo-tecnico'],
    clientesHref: '/clientes',
    nosotrosHref: '/sobre-raven3',
    blogHref: '/blog/',
    contactoHref: '/contacto',
    footerLabel: 'Pie de página',
    newsTag: 'Web Performance Insights — solo contenido técnico de alto valor.',
    newsPh: 'tu@email.com',
    newsAria: 'Tu email para el newsletter',
    newsBtn: 'Suscribirme',
    newsSending: '…',
    newsOk: 'Suscripto ✓',
    newsAlready: 'Ya suscripto ✓',
    newsRetry: 'Reintentar',
    msgSending: 'Procesando…',
    msgOk: 'Hecho: <strong>{email}</strong> suscripto.',
    msgAlready: '<strong>{email}</strong> ya estaba suscripto.',
    msgErr: 'Algo salió mal. Intentá de nuevo.',
    blurb: 'Agencia digital especializada en desarrollo web a medida, e-commerce, SEO técnico y Core Web Vitals. Sin templates. Resultados reales.',
    write: 'Escribinos',
    servicesTitle: 'Servicios',
    rubro: ['Webs por rubro', '/webs-por-rubro'],
    contactTitle: 'Contacto',
    company: 'Empresa',
    about: ['Sobre Raven3', '/sobre-raven3'],
    clients: ['Clientes', '/clientes'],
    blogLink: ['Blog', '/blog/'],
    rights: 'Todos los derechos reservados.',
    privacy: ['Política de privacidad', '/politica-de-privacidad.html'],
    terms: ['Términos', '/terminos-de-contratacion.html'],
    brand: ['Brand Guidelines', '/raven3-brand-guidelines.html']
  },
  en: {
    logoHref: 'https://raven3.com.ar/en/',
    logoLabel: 'Raven3 — Home',
    navLabel: 'Main navigation',
    langLabel: 'Cambiar idioma / Language selector',
    esLabel: 'Versión en español',
    enLabel: 'Switch to English',
    menu: 'Open menu',
    servicios: 'Services',
    proyectos: 'Projects',
    clientes: 'Clients',
    nosotros: 'About',
    blog: 'Blog',
    contacto: 'Contact',
    ctaHref: '/en/free-web-audit.html',
    cta: 'Free web audit',
    dev: ['Custom web development', '/en/services/custom-web-development.html'],
    shop: ['Online stores', '/en/services/online-stores.html'],
    seo: ['Technical SEO', '/en/services/technical-seo.html'],
    clientesHref: '/en/clients.html',
    nosotrosHref: '/en/about.html',
    blogHref: '/en/blog/',
    contactoHref: '/en/contact.html',
    footerLabel: 'Footer',
    newsTag: 'Web Performance Insights — technical content only, no fluff.',
    newsPh: 'you@email.com',
    newsAria: 'Your email for the newsletter',
    newsBtn: 'Subscribe',
    newsSending: '…',
    newsOk: 'Subscribed ✓',
    newsAlready: 'Already subscribed ✓',
    newsRetry: 'Retry',
    msgSending: 'Processing…',
    msgOk: 'Done: <strong>{email}</strong> is subscribed.',
    msgAlready: '<strong>{email}</strong> was already subscribed.',
    msgErr: 'Something went wrong. Try again.',
    blurb: 'Digital agency specializing in custom web development, e-commerce and technical SEO. No templates. Real results.',
    write: 'Email us',
    servicesTitle: 'Services',
    rubro: ['Websites by industry', '/en/websites-by-industry.html'],
    contactTitle: 'Contact',
    company: 'Company',
    about: ['About Raven3', '/en/about.html'],
    clients: ['Clients', '/en/clients.html'],
    blogLink: ['Blog', '/en/blog/'],
    rights: 'All rights reserved.',
    privacy: ['Privacy Policy', '/en/privacy-policy.html'],
    terms: ['Terms', '/en/terms.html'],
    brand: ['Brand Guidelines', '/raven3-brand-guidelines.html']
  }
};

function attr(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;');
}

function link(href, label, key, active) {
  const on = key === active;
  const cls = on ? 'topbar__link is-active active-page' : 'topbar__link';
  const current = on ? ' aria-current="page"' : '';
  return `<a class="${cls}" href="${attr(href)}"${current}>${label}</a>`;
}

function renderHeader(opts) {
  const lang = opts.lang === 'en' ? 'en' : 'es';
  const t = COPY[lang];
  const home = !!opts.home;
  const active = opts.active || '';
  const esHref = opts.esHref || '/';
  const enHref = opts.enHref || '/en/';
  const ctaHref = opts.ctaHref || t.ctaHref;
  const cta = opts.ctaLabel || t.cta;
  const serviciosHref = home ? '#servicios' : (lang === 'en' ? '/en/#servicios' : '/#servicios');
  const proyectosHref = home ? '#proyectos' : (lang === 'en' ? '/en/#proyectos' : '/#proyectos');
  const parentOn = active === 'servicios';
  const parentCls = parentOn
    ? 'topbar__link topbar__link--parent is-active active-page'
    : 'topbar__link topbar__link--parent';
  const topbarCls = opts.scrolled ? 'topbar scrolled' : 'topbar';
  const langCls = lang === 'en' ? 'r3-lang--en' : 'r3-lang--es';

  const switcher = (extra) => `          <nav class="r3-lang-switcher ${extra} ${langCls}" aria-label="${t.langLabel}">
            <span class="r3-lang-indicator" aria-hidden="true"></span>
            <a class="r3-lang-option" href="${attr(esHref)}" hreflang="es" lang="es" aria-label="${t.esLabel}">ES</a>
            <a class="r3-lang-option" href="${attr(enHref)}" hreflang="en" lang="en" aria-label="${t.enLabel}">EN</a>
          </nav>`;

  return `<!-- chrome:header -->
      <header class="${topbarCls}">
        <div class="container topbar__inner">
          <a href="${t.logoHref}" class="logo" aria-label="${t.logoLabel}">
            <span class="topbar-wordmark">RAVEN3<span class="topbar-dot">.</span></span>
          </a>
          <nav class="topbar__nav" id="main-nav" aria-label="${t.navLabel}">
            <div class="topbar__dropdown">
              <a class="${parentCls}" href="${serviciosHref}"${parentOn ? ' aria-current="page"' : ''}>${t.servicios}</a>
              <div class="topbar__sub">
                <a class="topbar__sub-link" href="${t.dev[1]}"><span class="topbar__sub-num">01</span>${t.dev[0]}</a>
                <a class="topbar__sub-link" href="${t.shop[1]}"><span class="topbar__sub-num">02</span>${t.shop[0]}</a>
                <a class="topbar__sub-link" href="${t.seo[1]}"><span class="topbar__sub-num">03</span>${t.seo[0]}</a>
              </div>
            </div>
            ${link(proyectosHref, t.proyectos, 'proyectos', active)}
            ${link(t.clientesHref, t.clientes, 'clientes', active)}
            ${link(t.nosotrosHref, t.nosotros, 'nosotros', active)}
            ${link(t.blogHref, t.blog, 'blog', active)}
            ${link(t.contactoHref, t.contacto, 'contacto', active)}
${switcher('r3-lang-switcher--nav')}
          </nav>
          <div class="topbar-sys" aria-hidden="true">
            <span class="topbar-sys-dot"></span>
            SYS NOMINAL
          </div>
${switcher('r3-lang-switcher--bar')}
          <a class="btn primary cta-desktop" href="${attr(ctaHref)}">${cta}</a>
          <button class="nav-toggle" aria-label="${t.menu}" aria-expanded="false" aria-controls="main-nav">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>
<!-- /chrome:header -->`;
}

function renderFooter(opts) {
  const lang = opts.lang === 'en' ? 'en' : 'es';
  const t = COPY[lang];
  const li = (pair) => `<li><a href="${pair[1]}">${pair[0]}</a></li>`;

  return `<!-- chrome:footer -->
      <footer id="footer" aria-label="${t.footerLabel}">
        <div class="container">
          <div class="footer-newsletter">
            <div class="footer-newsletter__copy">
              <span class="footer-newsletter__label">
                ${PHONE}
                NEWSLETTER
              </span>
              <p class="footer-newsletter__tagline">${t.newsTag}</p>
            </div>
            <form id="newsletter-form" class="footer-newsletter__form" novalidate>
              <div class="footer-newsletter__field">
                <input id="newsletter-email" type="email" name="email" placeholder="${t.newsPh}" autocomplete="email" aria-label="${t.newsAria}" required />
                <button type="submit" id="newsletter-btn" data-idle-text="${t.newsBtn}" data-sending-text="${t.newsSending}" data-success-text="${t.newsOk}" data-already-text="${t.newsAlready}" data-retry-text="${t.newsRetry}">${t.newsBtn}</button>
              </div>
              <p class="footer-newsletter__msg" id="newsletter-msg" aria-live="polite" data-sending-text="${t.msgSending}" data-success-msg="${attr(t.msgOk)}" data-already-msg="${attr(t.msgAlready)}" data-error-text="${t.msgErr}"></p>
            </form>
          </div>
          <div class="footer-grid">
            <div class="footer-col">
              <a href="${t.logoHref}" aria-label="${t.logoLabel}" style="display:inline-block;margin-bottom:16px">
                <span class="footer-wordmark">RAVEN3<span class="footer-dot">.</span></span>
              </a>
              <p>${t.blurb}</p>
              <div class="cta-row">
                <a class="btn primary" href="mailto:hola@raven3.com.ar">${t.write}</a>
                <a class="btn" href="https://wa.me/5491150196519" target="_blank" rel="noopener nofollow">WhatsApp</a>
              </div>
            </div>
            <div class="footer-col">
              <h3>${t.servicesTitle}</h3>
              <ul class="footer-links">
                ${li(t.dev)}
                ${li(t.shop)}
                ${li(t.seo)}
                ${li(t.rubro)}
              </ul>
            </div>
            <div class="footer-col">
              <h3>${t.contactTitle}</h3>
              <ul class="footer-contact-list">
                <li><a href="mailto:hola@raven3.com.ar">hola@raven3.com.ar</a></li>
                <li><a href="https://wa.me/5491150196519" target="_blank" rel="noopener nofollow">+54 9 11 5019-6519</a></li>
                <li>Buenos Aires, Argentina</li>
              </ul>
              <h3 style="margin-top:24px">${t.company}</h3>
              <ul class="footer-links">
                ${li(t.about)}
                ${li(t.clients)}
                ${li(t.blogLink)}
              </ul>
            </div>
          </div>
          <div class="footer-bottom small">
            <span>
              <span id="year"></span> © Raven3. ${t.rights}
              <span class="footer-legal">
                · <a href="${t.privacy[1]}">${t.privacy[0]}</a>
                · <a href="${t.terms[1]}">${t.terms[0]}</a>
                · <a href="${t.brand[1]}">${t.brand[0]}</a>
              </span>
            </span>
            <div class="footer-socials">
              <a href="https://www.instagram.com/agencia.raven3/" target="_blank" rel="noopener" aria-label="Instagram">${IG}</a>
              <a href="https://github.com/raven3-agency/" target="_blank" rel="noopener" aria-label="GitHub">${GH}</a>
            </div>
          </div>
        </div>
      </footer>
<!-- /chrome:footer -->`;
}

module.exports = { renderHeader, renderFooter, COPY };
