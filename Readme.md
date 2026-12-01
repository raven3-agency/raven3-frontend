# Raven3

Sitio de la agencia: HTML estático, español en la raíz e inglés en `/en/`.

## Cómo está armado

- Las páginas de marketing son HTML. El header y el footer salen de `scripts/lib/chrome.js`.
- Para cambiar el menú, el pie o el teléfono: editá ese archivo y corré `node scripts/apply-chrome.js`.
- El blog se genera desde `blog/data/posts.json` y `en/blog/data/posts-en.json`. No edites los HTML de cada post: se pisan en el próximo build.
- Después de editar un post o las plantillas, corré `node scripts/build-blog.js`. También actualiza el bloque del blog en `sitemap.xml` y `llms.txt`.
- Español publica sin `.html` (`/contacto`). Inglés publica con `.html` (`/en/contact.html`). Los redirects los resuelve el hosting.

## CSS

Orden de carga: `style.css` (base), `redesign.css` (sistema visual), y en el home `index-overrides.css` al final. Las reglas nuevas del home van en `index-overrides.css`.

## Qué no es el sitio público

`internal/propuesta/` es un prototipo de reservas (Three.js). No forma parte del sitio. `robots.txt` bloquea `/internal/` y la URL vieja `/propuesta/`. Si el hosting publica el repo entero, esa carpeta sigue siendo accesible por URL directa: excluí `internal/` del directorio público.
