// Writes one page per city, named like the live site URLs (e.g. amritsar-hotels.html).
// Usage: node tools/generate-city-pages.js   (re-run after changing data.js or hotels-live.js)
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
global.window = {};
require(path.join(ROOT, 'assets/js/hotels-live.js'));
require(path.join(ROOT, 'assets/js/data.js'));
const RCH = window.RCH;

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function page(city) {
  const hotels = RCH.hotels.filter((h) => h.citySlug === city.slug);
  const open = hotels.filter((h) => h.status !== 'upcoming');
  const story = RCH.destinations.find((d) => d.id === city.slug);
  const title = `Hotels in ${city.name} | Royal Orchid & Regenta Hotels`;
  const description = open.length
    ? `Book ${open.length} Royal Orchid & Regenta ${open.length === 1 ? 'hotel' : 'hotels and resorts'} in ${city.name}${city.state && city.state !== city.name ? `, ${city.state}` : ''}. ${story ? story.tagline : 'Best rates when you book direct.'}`
    : `New Royal Orchid & Regenta hotels opening soon in ${city.name}. ${story ? story.tagline : ''}`.trim();
  const canonical = `https://www.royalorchidhotels.com/${city.slug}-hotels`;

  const list = hotels.map((h) => `
        <li>
          <h2><a href="hotel.html?id=${esc(h.id)}">${esc(h.name)}</a>${h.status === 'upcoming' ? ' (opening soon)' : ''}</h2>
          ${h.address ? `<p>${esc(h.address)}</p>` : ''}
          ${h.summary ? `<p>${esc(h.summary)}</p>` : ''}
        </li>`).join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonical)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <script>document.documentElement.classList.add('js');</script>
  <link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="assets/css/styles.css" rel="stylesheet">
</head>
<body data-page="city" data-city="${esc(city.slug)}">
  <div id="site-header"></div>

  <main id="main-content">
    <div id="cityRoot">
      <section class="seo-fallback container-xxl">
        <h1>Hotels &amp; Resorts in ${esc(city.name)}</h1>
        <ul>${list}
        </ul>
      </section>
    </div>
  </main>

  <div id="site-footer"></div>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="assets/js/hotels-live.js"></script>
  <script src="assets/js/data.js"></script>
  <script src="assets/js/layout.js"></script>
  <script src="assets/js/main.js"></script>
</body>
</html>
`;
}

const keep = new Set();
RCH.cities.forEach((city) => {
  const file = `${city.slug}-hotels.html`;
  keep.add(file);
  fs.writeFileSync(path.join(ROOT, file), page(city));
});

const stale = fs.readdirSync(ROOT).filter((f) => f.endsWith('-hotels.html') && !keep.has(f));
stale.forEach((f) => fs.unlinkSync(path.join(ROOT, f)));

console.log(`Wrote ${keep.size} city pages${stale.length ? `, removed ${stale.length} stale` : ''}.`);
