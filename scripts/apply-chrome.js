#!/usr/bin/env node
/**
 * Escribe el header y el footer compartidos en las páginas HTML.
 *
 * Uso: node scripts/apply-chrome.js
 *
 * Los posts del blog no se tocan acá: los regenera scripts/build-blog.js
 * a partir de las mismas funciones. Este script sí actualiza las plantillas
 * para que el próximo build no vuelva a pegar un header viejo.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const chrome = require('./lib/chrome');

const ROOT = path.resolve(__dirname, '..');
const SKIP_DIRS = new Set(['node_modules', '.git', 'internal', 'propuesta', 'scripts', 'api-worker', '.github', '.claude', '.vscode']);
const HEADER_START = '<!-- chrome:header -->';
const HEADER_END = '<!-- /chrome:header -->';
const FOOTER_START = '<!-- chrome:footer -->';
const FOOTER_END = '<!-- /chrome:footer -->';

function walk(dir, out) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name.startsWith('.')) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (SKIP_DIRS.has(ent.name)) continue;
      walk(full, out);
    } else if (ent.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out;
}

function rel(file) {
  return path.relative(ROOT, file).replace(/\\/g, '/');
}

function isGeneratedPost(r) {
  if (r === 'blog/index.html' || r === 'blog/post.html') return false;
  if (r === 'en/blog/index.html' || r === 'en/blog/post.html') return false;
  return r.startsWith('blog/') || r.startsWith('en/blog/');
}

function isHome(r) {
  return r === 'index.html' || r === 'en/index.html';
}

function detectActive(r) {
  if (isHome(r)) return '';
  if (/(^|\/)blog(\/|$)/.test(r)) return 'blog';
  if (r.includes('contacto') || r.endsWith('contact.html')) return 'contacto';
  if (r.includes('clientes') || r.endsWith('clients.html')) return 'clientes';
  if (r.includes('sobre-raven3') || r.endsWith('about.html')) return 'nosotros';
  if (r.includes('servicios/') || r.includes('services/')) return 'servicios';
  return '';
}

function detectLang(html, r) {
  const m = html.match(/<html[^>]*\blang="([^"]+)"/i);
  if (m) return m[1].toLowerCase().startsWith('en') ? 'en' : 'es';
  return r === 'en' || r.startsWith('en/') ? 'en' : 'es';
}

function attrHref(tag, name) {
  const a = tag.match(new RegExp('\\b' + name + '="([^"]*)"'));
  return a ? a[1] : '';
}

function extractPair(html, hreflang) {
  const re = /<a\b[^>]*class="[^"]*\br3-lang-option\b[^>]*>/g;
  let m;
  while ((m = re.exec(html))) {
    if (attrHref(m[0], 'hreflang') === hreflang) return attrHref(m[0], 'href');
  }
  return '';
}

function extractCta(html) {
  const m = html.match(/<a\b[^>]*\bcta-desktop\b[^>]*>[\s\S]*?<\/a>/);
  if (!m) return null;
  const text = m[0].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const href = attrHref(m[0], 'href');
  if (!href || !text) return null;
  return { href, text };
}

function replaceMarked(html, start, end, block) {
  const i = html.indexOf(start);
  if (i === -1) return null;
  const j = html.indexOf(end, i + start.length);
  if (j === -1) return null;
  return html.slice(0, i) + block + html.slice(j + end.length);
}

function replaceHeader(html, block) {
  const marked = replaceMarked(html, HEADER_START, HEADER_END, block);
  if (marked != null) return marked;
  if (!/<header\s+class="topbar\b/.test(html)) return null;
  return html.replace(/<header\s+class="topbar\b[\s\S]*?<\/header>/, block);
}

function replaceFooter(html, block) {
  const marked = replaceMarked(html, FOOTER_START, FOOTER_END, block);
  if (marked != null) return marked;
  if (/<footer\b[^>]*\bid="footer"/.test(html)) {
    return html.replace(/<footer\b[^>]*\bid="footer"[\s\S]*?<\/footer>/, block);
  }
  if (/<footer\b[^>]*\bclass="footer"/.test(html)) {
    return html.replace(/<footer\b[^>]*\bclass="footer"[\s\S]*?<\/footer>/, block);
  }
  return null;
}

function ensureNewsletter(html) {
  if (/newsletter\.js/.test(html)) return html;
  if (!html.includes('id="newsletter-form"')) return html;
  return html.replace(/<\/body>/i, '  <script type="module" src="/assets/js/newsletter.js"></script>\n</body>');
}

function patchTemplates() {
  for (const name of ['blog-post.es.html', 'blog-post.en.html']) {
    const file = path.join(ROOT, 'scripts', 'templates', name);
    let html = fs.readFileSync(file, 'utf8');
    if (html.includes('{{CHROME_HEADER}}') && html.includes('{{CHROME_FOOTER}}')) {
      console.log('plantilla ok  ' + name);
      continue;
    }
    const next = html
      .replace(/<header\s+class="topbar\b[\s\S]*?<\/header>/, '{{CHROME_HEADER}}')
      .replace(/<footer\b[^>]*\bid="footer"[\s\S]*?<\/footer>/, '{{CHROME_FOOTER}}');
    if (next === html || !next.includes('{{CHROME_HEADER}}') || !next.includes('{{CHROME_FOOTER}}')) {
      throw new Error('No se pudo actualizar la plantilla ' + name);
    }
    fs.writeFileSync(file, next);
    console.log('plantilla     ' + name);
  }
}

function main() {
  patchTemplates();
  const files = walk(ROOT, []);
  let updated = 0;
  let skipped = 0;
  for (const file of files) {
    const r = rel(file);
    if (isGeneratedPost(r)) continue;
    let html = fs.readFileSync(file, 'utf8');
    if (!/<header\s+class="topbar\b/.test(html) && !html.includes(HEADER_START)) {
      skipped++;
      continue;
    }
    const lang = detectLang(html, r);
    const cta = extractCta(html);
    const header = chrome.renderHeader({
      lang,
      home: isHome(r),
      active: detectActive(r),
      scrolled: /(^|\/)blog(\/|$)/.test(r),
      esHref: extractPair(html, 'es') || (lang === 'en' ? '/' : '/'),
      enHref: extractPair(html, 'en') || '/en/',
      ctaHref: cta && cta.href,
      ctaLabel: cta && cta.text
    });
    const footer = chrome.renderFooter({ lang });
    let next = replaceHeader(html, header);
    if (next == null) {
      console.warn('sin header   ' + r);
      skipped++;
      continue;
    }
    const withFooter = replaceFooter(next, footer);
    if (withFooter == null) console.warn('sin footer   ' + r);
    else next = withFooter;
    next = ensureNewsletter(next);
    if (next !== html) {
      fs.writeFileSync(file, next);
      updated++;
      console.log('actualizado   ' + r);
    } else {
      console.log('igual         ' + r);
    }
  }
  console.log(`\n${updated} páginas actualizadas, ${skipped} sin chrome (guidelines, redirects, etc.).`);
  console.log('Regenerá el blog con: node scripts/build-blog.js');
}

main();
