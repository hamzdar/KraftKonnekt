import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');

const pages = [
  { file: 'home', route: '', title: null },
  { file: 'contact', route: 'kontakt/', title: 'Kontaktieren Sie uns - KraftKonnekt' },
  { file: 'imprint', route: 'impressum/', title: 'Impressum - KraftKonnekt' },
  { file: 'privacy', route: 'datenschutzerklarung/', title: 'Datenschutzerklärung - KraftKonnekt' }
];

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

export async function build() {
  const config = JSON.parse(await readFile(path.join(root, 'site.json'), 'utf8'));
  const header = await readFile(path.join(root, 'src/partials/header.html'), 'utf8');
  const footer = await readFile(path.join(root, 'src/partials/footer.html'), 'utf8');
  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });
  await cp(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });

  for (const page of pages) {
    const body = await readFile(path.join(root, `src/pages/${page.file}.html`), 'utf8');
    const base = page.route ? '../' : './';
    const title = escapeHtml(page.title ?? config.title);
    const description = escapeHtml(config.description);
    const canonical = escapeHtml(`${config.url.replace(/\/$/, '')}/${page.route}`);
    const html = `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="robots" content="${config.indexable ? 'index,follow' : 'noindex,nofollow'}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="de_DE">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${escapeHtml(config.url)}/assets/images/azubis.png">
  <meta name="theme-color" content="#003b5c">
  <link rel="icon" href="${base}assets/images/favicon.ico">
  <link rel="stylesheet" href="${base}assets/style.css">
  <script src="${base}assets/main.js" defer></script>
</head>
<body>
${header}
<main id="main">${body}</main>
${footer}
</body>
</html>`;
    const rendered = html.replaceAll('{{base}}', base).replaceAll('{{email}}', escapeHtml(config.email));
    const directory = path.join(output, page.route);
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, 'index.html'), rendered);
  }

  const robots = config.indexable
    ? `User-agent: *\nAllow: /\nSitemap: ${config.url}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n';
  await writeFile(path.join(output, 'robots.txt'), robots);
  const sitemap = pages.map(page => `  <url><loc>${escapeHtml(config.url)}/${page.route}</loc></url>`).join('\n');
  await writeFile(path.join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap}\n</urlset>\n`);
  await writeFile(path.join(output, '.nojekyll'), '');
  console.log('Built four pages in dist/');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await build();
}
