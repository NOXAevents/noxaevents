import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

/**
 * Creates a real index.html entry point for every public SPA route.
 * GitHub Pages can then answer direct visits with HTTP 200 instead of
 * serving the custom 404.html with an HTTP 404 status.
 *
 * Every entry point also carries the correct static <html lang>, <title>,
 * meta description, canonical and hreflang links, and Open Graph tags,
 * because crawlers and link previews only see this static HTML.
 *
 * Keep the paths, languages and texts in sync with PAGES and the meta
 * sections in src/i18n.tsx.
 */
const SITE = 'https://noxaevents.github.io/noxaevents';

const routes = [
  {
    path: 'sk',
    lang: 'sk',
    pair: 'en',
    title: 'NOXA Events — Spájame firmy so zážitkami',
    description: 'NOXA Events je školská cvičná firma, ktorá firmám sprostredkúva firemné večierky a oslavy, teambuildingy a galavečery.',
  },
  {
    path: 'en',
    lang: 'en',
    pair: 'sk',
    title: 'NOXA Events — Connecting businesses with experiences',
    description: 'NOXA Events is a school practice company that connects businesses with company parties, teambuilding and gala events.',
  },
  {
    path: 'sk/ponuky',
    lang: 'sk',
    pair: 'en/offers',
    title: 'Ponuky — NOXA Events',
    description: 'Zájazdy a pobyty pre firmy: Thajsko, Vysoké Tatry, Zakopané, Slovenský raj a Praha. Ceny za osobu — sprostredkúva študentská cvičná firma NOXA Events.',
  },
  {
    path: 'en/offers',
    lang: 'en',
    pair: 'sk/ponuky',
    title: 'Offers — NOXA Events',
    description: 'Trips and stays for companies: Thailand, High Tatras, Zakopane, Slovak Paradise and Prague. Per-person prices — arranged by the student practice company NOXA Events.',
  },
  {
    path: 'sk/sluzby',
    lang: 'sk',
    pair: 'en/services',
    title: 'Služby — NOXA Events',
    description: 'Sprostredkujeme firemné večierky a oslavy, teambuildingy a galavečery. Pomôžeme vám nájsť vhodné možnosti a overených partnerov.',
  },
  {
    path: 'en/services',
    lang: 'en',
    pair: 'sk/sluzby',
    title: 'Services — NOXA Events',
    description: 'We connect you with company parties and celebrations, teambuilding and gala events. We help you find the right options and trusted partners.',
  },
  {
    path: 'sk/galeria',
    lang: 'sk',
    pair: 'en/gallery',
    title: 'Galéria — NOXA Events',
    description: 'Ilustračné fotografie — inšpirácia atmosférou firemných podujatí.',
  },
  {
    path: 'en/gallery',
    lang: 'en',
    pair: 'sk/galeria',
    title: 'Gallery — NOXA Events',
    description: 'Illustrative photographs — inspiration from the atmosphere of corporate events.',
  },
  {
    path: 'sk/o-nas',
    lang: 'sk',
    pair: 'en/about',
    title: 'O nás — NOXA Events',
    description: 'NOXA Events je školská cvičná firma zameraná na sprostredkovanie firemných podujatí.',
  },
  {
    path: 'en/about',
    lang: 'en',
    pair: 'sk/o-nas',
    title: 'About — NOXA Events',
    description: 'NOXA Events is a school practice company focused on connecting businesses with events.',
  },
  {
    path: 'sk/kontakt',
    lang: 'sk',
    pair: 'en/contact',
    title: 'Kontakt — NOXA Events',
    description: 'Napíšte nám o vašej predstave — predstavíme vám vhodné možnosti. E-mail a Instagram NOXA Events.',
  },
  {
    path: 'en/contact',
    lang: 'en',
    pair: 'sk/kontakt',
    title: 'Contact — NOXA Events',
    description: 'Tell us about your vision — we will present suitable options. E-mail and Instagram of NOXA Events.',
  },
];

const dist = 'dist';
const rootHtml = readFileSync(join(dist, 'index.html'), 'utf8');

// The source index.html carries canonical/hreflang tags for the root URL.
// Strip them from the template so each route page gets exactly its own set.
const templateHtml = rootHtml
  .replace(/\s*<link rel="canonical"[^>]*\/>/g, '')
  .replace(/\s*<link rel="alternate"[^>]*\/>/g, '');

// Vite writes the asset base into index.html: './assets/...' for the platform
// preview and '/noxaevents/assets/...' for the GitHub Pages build. Reuse it so
// nested route pages point the favicon and preview assets at the correct root.
const assetBase = rootHtml.match(/(?:src|href)="([^"]*?)\/assets\//);
const prefix = assetBase && assetBase[1].startsWith('/') ? `${assetBase[1]}/` : '/';

for (const route of routes) {
  const target = join(dist, route.path, 'index.html');
  mkdirSync(dirname(target), { recursive: true });

  const canonical = `${SITE}/${route.path}`;
  const alternate = `${SITE}/${route.pair}`;
  const defaultLang = route.lang === 'sk' ? 'en' : 'sk';

  // Relative './' references must resolve from the site root ('/...' on the
  // preview, '/noxaevents/...' on GitHub Pages), not from the route directory.
  const html = templateHtml
    .replace(/(src|href)="\.\//g, `$1="${prefix}`)
    .replace(/<html lang="[^"]*">/, `<html lang="${route.lang}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${route.description}" />\n` +
        `    <link rel="canonical" href="${canonical}" />\n` +
        `    <link rel="alternate" hreflang="${route.lang}" href="${canonical}" />\n` +
        `    <link rel="alternate" hreflang="${defaultLang}" href="${alternate}" />\n` +
        `    <link rel="alternate" hreflang="x-default" href="${SITE}/sk" />`
    )
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${route.title}" />`)
    .replace(
      /<meta property="og:description" content="[^"]*" \/>/,
      `<meta property="og:description" content="${route.description}" />`
    )
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonical}" />`)
    .replace(
      /<meta property="og:locale" content="[^"]*" \/>/,
      `<meta property="og:locale" content="${route.lang === 'sk' ? 'sk_SK' : 'en_US'}" />`
    );

  writeFileSync(target, html);
}

console.log(`Created ${routes.length} direct-route entry points in dist/.`);
