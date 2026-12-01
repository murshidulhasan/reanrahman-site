// Builds the static site.
//   node scripts/build.mjs            -> dist/     (production: clean URLs, absolute paths)
//   node scripts/build.mjs --preview  -> preview/  (flat .html files with relative links)
import fs from 'node:fs/promises';
import path from 'node:path';
import * as C from '../src/content.mjs';

const PREVIEW = process.argv.includes('--preview');
const DEMO = process.argv.includes('--demo');
const OUT = PREVIEW ? 'preview' : DEMO ? 'demo' : 'dist';
const IMG = JSON.parse(await fs.readFile('data/images.json', 'utf8'));
const VRAW = JSON.parse(await fs.readFile('data/videos-raw.json', 'utf8'));
const POSTERS = JSON.parse(await fs.readFile('data/video-posters.json', 'utf8'));
const ALT = {};
for (const f of ['data/alt-a.json', 'data/alt-b.json']) { try { for (const [k, v] of Object.entries(JSON.parse(await fs.readFile(f, 'utf8')))) ALT[k.normalize('NFC')] = v; } catch { } }
for (const k of Object.keys(IMG)) if (k !== k.normalize('NFC')) IMG[k.normalize('NFC')] = IMG[k];
const { site } = C;

/* ---------- helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PAGES = { '/': 'index', '/about/': 'about', '/films/': 'films', '/films/library/': 'film-library', '/portraits/': 'portraits', '/engagement/': 'engagement', '/gallery/': 'gallery', '/contact/': 'contact' };
const href = h => {
  if (/^(https?:|mailto:|tel:)/.test(h)) return h;
  if (!PREVIEW) return h;
  const [p, hash] = h.split('#');
  if (p === '') return '#' + hash;
  return (PAGES[p] || 'index') + '.html' + (hash ? '#' + hash : '');
};
const asset = p => PREVIEW ? p.replace(/^\//, '') : p;
const meta = k => { const m = IMG[k] || IMG[k.normalize('NFC')]; if (!m) throw new Error('Missing image ' + k); return m; };
const imgUrl = (k, w) => { const m = meta(k); const W = w ? m.widths.reduce((a, b) => Math.abs(b - w) < Math.abs(a - w) ? b : a) : Math.max(...m.widths); return asset(`/img/${m.slug}-${W}.webp`); };
const altOf = k => ALT[k.normalize('NFC')]?.alt || '';
function img(k, { sizes = '100vw', cls = '', eager = false, alt, attrs = '' } = {}) {
  const m = meta(k);
  const srcset = m.widths.map(w => `${asset(`/img/${m.slug}-${w}.webp`)} ${w}w`).join(', ');
  return `<img class="${cls}" src="${imgUrl(k, 800)}" srcset="${srcset}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt ?? altOf(k))}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" style="background:${m.color}" ${attrs}>`;
}
const list = (items, cls = 'ticks') => `<ul class="${cls}">${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`;
const paras = ps => ps.map(p => `<p>${esc(p)}</p>`).join('');
const mins = s => s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : `0:${String(s).padStart(2, '0')}`;
const isoDur = s => `PT${Math.floor(s / 60)}M${s % 60}S`;

/* ---------- videos ---------- */
const fixTitle = t => t.replace(/Weeding/g, 'Wedding').replace(/Receiption/g, 'Reception').replace(/\b([a-z])([a-z]+)/g, (m, a, b) => ['and', 'with', 'from', 'of', 'the', 'a', 'for', 'our', 'at', 'full', 'love', 'day', 'recent', 'shoot', 'made', 'fun', 'reel', 'we'].includes(m) ? m : a.toUpperCase() + b).replace(/^([a-z])/, c => c.toUpperCase());
const V = {};
for (const [id, v] of Object.entries(VRAW.videos)) {
  V[id] = { id, title: fixTitle(v.title), w: v.width, h: v.height, dur: v.duration, date: v.upload_date, vertical: v.height > v.width && !v.rotated_thumb, poster: POSTERS[id] || `vimeo/${id}.jpg` };
}
const cats = VRAW.categories;
const assigned = new Set(C.library.flatMap(g => cats[g.id]));
const extraReels = [...cats['highlight-reels-page'], ...cats['video-gallery-2']].filter(id => !assigned.has(id));
const extraFilms = cats['aftermovie-page'].filter(id => !assigned.has(id));
const libGroups = C.library.map(g => {
  let ids = [...cats[g.id]];
  if (g.id === 'wedding-reels') ids.push(...extraReels, '1082415592');
  if (g.id === 'wedding-films') ids.push(...extraFilms);
  if (g.id === 'business-films') ids.push('1079846966');
  ids = [...new Set(ids)].sort((a, b) => V[b].date.localeCompare(V[a].date));
  return { ...g, ids };
});
const allVideoIds = new Set(libGroups.flatMap(g => g.ids));
for (const k of Object.values(cats).flat()) if (!allVideoIds.has(k)) throw new Error('Video not placed: ' + k);

function video(id, { big = false, label } = {}) {
  const v = V[id];
  const p = meta(v.poster);
  return `<figure class="film ${v.vertical ? 'is-vertical' : 'is-wide'}${big ? ' is-big' : ''}">
  <button class="film-play" type="button" data-vimeo="${id}" data-title="${esc(v.title)}" aria-label="Play ${esc(v.title)} (${mins(v.dur)})">
    <img src="${asset(`/img/${p.slug}-${Math.max(...p.widths)}.webp`)}" width="${p.w}" height="${p.h}" alt="" loading="lazy" decoding="async" style="background:${p.color}">
    <span class="film-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>
    <span class="film-time">${mins(v.dur)}</span>
  </button>
  <figcaption><span class="film-title">${esc(label || v.title)}</span><a class="film-ext" href="https://vimeo.com/${id}" rel="noopener" target="_blank">Vimeo<span class="sr"> (opens ${esc(v.title)} on Vimeo)</span></a></figcaption>
</figure>`;
}

/* ---------- shared blocks ---------- */
const logoImg = (cls = 'logo') => `<img class="${cls}" src="${asset('/img/' + meta(site.logo).slug + '-553.webp')}" width="553" height="221" alt="Rean Rahman Photo + Video">`;

function header(current) {
  const links = C.nav.map(n => `<li><a href="${href(n.href)}"${n.href === current ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="top-in">
    <a class="brand" href="${href('/')}" aria-label="Rean Rahman, home">${logoImg()}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-list"><span class="sr">Menu</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg></button>
      <ul id="nav-list" class="nav-list">${links}<li class="nav-cta"><a class="btn" href="${href('/contact/')}"${current === '/contact/' ? ' aria-current="page"' : ''}>Book a date</a></li></ul>
    </nav>
  </div>
</header>`;
}

function footer() {
  const links = C.nav.map(n => `<li><a href="${href(n.href)}">${n.label}</a></li>`).join('') + `<li><a href="${href('/films/library/')}">Film library</a></li><li><a href="${href('/contact/')}">Contact</a></li>`;
  return `<footer class="foot">
  <div class="foot-cta band dark">
    <div class="wrap foot-cta-in">
      <h2 class="h1">Interested in booking?</h2>
      <p>I take on no more than three weddings a month. Tell me your date and I’ll reply personally.</p>
      <a class="btn btn-light" href="${href('/contact/')}">Check my availability</a>
    </div>
  </div>
  <div class="wrap foot-in">
    <div class="foot-brand">${logoImg('logo')}
      <p>${esc(site.tagline)}<br>Based in Toronto, shooting across the GTA and beyond.<br><span class="flags" role="img" aria-label="Bangladesh and Canada">🇧🇩 🇨🇦</span></p>
    </div>
    <div>
      <h2 class="foot-h">Get in touch</h2>
      <ul class="foot-list">
        <li><a href="mailto:${site.email}">${site.email}</a></li>
        <li><a href="${site.whatsapp}" rel="noopener">WhatsApp ${esc(site.phone)}</a></li>
        <li><a href="${site.instagram}" rel="noopener">Instagram ${esc(site.instagramHandle)}</a></li>
        <li><a href="${site.vimeo}" rel="noopener">Vimeo</a></li>
      </ul>
    </div>
    <nav aria-label="Footer"><h2 class="foot-h">Explore</h2><ul class="foot-list">${links}</ul></nav>
    <div>
      <h2 class="foot-h">Lately on Instagram</h2>
      <ul class="foot-list">${C.instagramPosts.map(([u, t]) => `<li><a href="${u}" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>
      <a class="more" href="${site.instagram}" rel="noopener">Follow on Instagram</a>
    </div>
  </div>
  <div class="wrap foot-legal"><p>© ${new Date().getFullYear()} Rean Rahman Photography. All photographs and films © Rean Rahman.</p></div>
</footer>`;
}

function testimonials(title = 'Client love') {
  return `<section class="band dark" aria-labelledby="love-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="love-h" class="h1 framed">${title}</h2><p class="muted">Words from couples and families I’ve photographed.</p></div>
    <div class="quotes" tabindex="0" role="region" aria-label="Client reviews, scroll sideways">
      ${C.testimonials.map(t => `<figure class="quote"><blockquote><p>${esc(t.quote)}</p></blockquote><figcaption><strong>${esc(t.name)}</strong><span>${esc(t.role)}</span></figcaption></figure>`).join('')}
    </div>
    <div class="scroller-nav"><button type="button" class="round" data-scroll="-1" aria-label="Previous review">←</button><button type="button" class="round" data-scroll="1" aria-label="Next review">→</button></div>
  </div>
</section>`;
}

function policies(items) {
  return `<div class="policies">${items.map(p => `<details><summary>${esc(p.title)}</summary>${list(p.items, 'plain')}</details>`).join('')}</div>`;
}

function bookingForm({ title = 'Ready to get started?', lead = 'Tell me a little about your day. I usually reply within a day.', service = '' } = {}) {
  const opts = ['Wedding photo + video', 'Wedding photography', 'Wedding film', 'Engagement session', 'Portrait session', 'Family event', 'Business or brand video', 'Concert or live event', 'Something else'];
  return `<section class="band book" id="booking" aria-labelledby="book-h">
  <div class="wrap book-in">
    <div class="book-copy">
      <h2 id="book-h" class="h1 framed">${esc(title)}</h2>
      <p class="lead">${esc(lead)}</p>
      <ul class="contact-lines">
        <li><span>Email</span><a href="mailto:${site.email}">${site.email}</a></li>
        <li><span>WhatsApp</span><a href="${site.whatsapp}" rel="noopener">${esc(site.phone)}</a></li>
        <li><span>Instagram</span><a href="${site.instagram}" rel="noopener">${esc(site.instagramHandle)}</a></li>
      </ul>
    </div>
    <form class="form" name="booking" method="POST" action="${PREVIEW ? '#booking' : '/send.php'}"${DEMO || PREVIEW ? ' data-demo="true"' : ''}>
      <p class="hp"><label>Company <input name="company" tabindex="-1" autocomplete="off"></label></p>
      <div class="field"><label for="f-name">Full name <span aria-hidden="true">*</span></label><input id="f-name" name="name" autocomplete="name" required></div>
      <div class="field"><label for="f-email">Email address <span aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      <div class="field"><label for="f-phone">Phone number</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div>
      <div class="field"><label for="f-service">What are you booking?</label><select id="f-service" name="service">${opts.map(o => `<option${o === service ? ' selected' : ''}>${o}</option>`).join('')}</select></div>
      <div class="field"><label for="f-venue">Venue(s) <span aria-hidden="true">*</span></label><input id="f-venue" name="venues" required></div>
      <div class="field"><label for="f-dates">Date(s) <span aria-hidden="true">*</span></label><input id="f-dates" name="dates" required placeholder="e.g. 14 June 2027, or 12–14 Aug"></div>
      <div class="field wide"><label for="f-about">A bit about your event or occasion <span class="opt">(optional)</span></label><textarea id="f-about" name="about" rows="4"></textarea></div>
      <p class="req-note wide"><span aria-hidden="true">*</span> Required</p>
      <div class="wide form-end"><button class="btn" type="submit">Send inquiry</button><p class="form-status" role="status" aria-live="polite"></p></div>
    </form>
  </div>
</section>`;
}

/* ---------- page shell ---------- */
function jsonLd(obj) { return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`; }
const business = {
  '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': site.url + '/#business',
  name: 'Rean Rahman Photography', alternateName: 'Rean Rahman Photo + Video', url: site.url + '/', email: site.email, telephone: '+16478642945',
  image: site.url + '/img/' + meta(C.home.heroImage).slug + '-1365.webp', logo: site.url + '/img/' + meta(site.logo).slug + '-553.webp',
  description: site.description, priceRange: '$350–$1,500+', areaServed: [{ '@type': 'City', name: 'Toronto' }, { '@type': 'AdministrativeArea', name: 'Greater Toronto Area' }],
  address: { '@type': 'PostalAddress', addressLocality: 'Toronto', addressRegion: 'ON', addressCountry: 'CA' },
  founder: { '@type': 'Person', name: 'Rean Rahman' }, sameAs: [site.instagram, site.instagramPersonal, site.vimeo],
  makesOffer: [
    { '@type': 'Offer', name: 'Full-day wedding photography', price: '1500', priceCurrency: 'CAD' },
    { '@type': 'Offer', name: 'Full-day wedding videography', price: '1500', priceCurrency: 'CAD' },
    { '@type': 'Offer', name: 'Engagement photo + video session', price: '650', priceCurrency: 'CAD' },
    { '@type': 'Offer', name: 'Portrait session (1 hour)', price: '350', priceCurrency: 'CAD' },
  ],
};

function page({ path: p, title, description, image, body, ld = [] }) {
  const canonical = site.url + p;
  const ogImg = site.url + '/img/' + meta(image).slug + '-' + Math.max(...meta(image).widths) + '.webp';
  const crumbs = p === '/' ? null : { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site.url + '/' }, { '@type': 'ListItem', position: 2, name: title.split(' | ')[0], item: canonical }] };
  const head = `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta name="robots" content="${DEMO || PREVIEW ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}">
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0d0d0c" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website"><meta property="og:locale" content="en_CA"><meta property="og:site_name" content="Rean Rahman Photo + Video">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${ogImg}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('/img/' + meta(site.favicon).slug + '-512.webp')}" type="image/webp">
<link rel="apple-touch-icon" href="${asset('/img/' + meta(site.favicon).slug + '-512.webp')}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..600&family=Montserrat:wght@600;700;800&display=swap">
<link rel="stylesheet" href="${asset('/assets/site.css')}">
<script src="${asset('/assets/site.js')}" defer></script>
${[business, crumbs, ...ld].filter(Boolean).map(jsonLd).join('\n')}`;
  const bodyHtml = `${header(p)}
<main id="main">
${body}
</main>
${footer()}`;
  if (PREVIEW && p === '/') return `${head}\n<meta name="claude:viewport-fit-sides" content="cover">\n${bodyHtml}`; // the preview host adds the document skeleton for the main page
  return `<!doctype html>
<html lang="en-CA">
<head>
${head}
</head>
<body>
${bodyHtml}
</body>
</html>`;
}

/* ---------- pages ---------- */
const H = C.home;
const pkgCard = (pk, kind) => `<article class="pkg">
  <h3 class="pkg-name">${esc(pk.name)}</h3>
  <p class="price"><span class="from">Starts at</span> <strong>${pk.price}</strong> <span class="from">${pk.unit}</span></p>
  <h4>What’s included</h4>${list(pk.included)}
  <h4>Delivery</h4>${list(pk.delivery)}
</article>`;

const pages = {};

pages['/'] = page({
  path: '/', image: H.heroImage,
  title: 'Rean Rahman | Toronto Wedding Photographer & Filmmaker',
  description: 'Candid, documentary-style wedding photography and films in Toronto and the GTA. Full-day photo or video from $1,500. Three weddings a month, RAW files always included.',
  body: `
<section class="hero" aria-labelledby="hero-h">
  <div class="wrap hero-head">
    <h1 id="hero-h" class="display">Weddings, told the way they actually felt.</h1>
    <div class="hero-side">
      <p class="lead">Rean Rahman is a Toronto wedding photographer and filmmaker. Eighty percent candid, twenty percent guided, and never more than three weddings a month.</p>
      <p class="hero-ctas"><a class="btn" href="${href('/contact/')}">Check your date</a><a class="btn btn-ghost" href="${href('/films/')}">Watch the films</a></p>
    </div>
  </div>
  <div class="sheet" tabindex="0" role="region" aria-label="Featured wedding photographs">
    ${[H.heroImage, ...H.strip].map((k, i) => `<figure class="frame">${img(k, { eager: i < 2, sizes: '(min-width: 900px) 22vw, 70vw' })}<figcaption aria-hidden="true">${String(i + 1).padStart(2, '0')}A</figcaption></figure>`).join('')}
  </div>
</section>

<section class="band" aria-labelledby="intro-h">
  <div class="wrap split">
    <div class="split-media">${img(H.intro.image, { sizes: '(min-width: 900px) 45vw, 100vw', cls: 'rounded' })}</div>
    <div class="split-copy">
      <h2 id="intro-h" class="h1 framed">${esc(H.intro.title)}</h2>
      <p class="lead">${esc(H.intro.lead)}</p>
      ${paras(H.intro.body)}
      <a class="more" href="${href('/about/')}">More about me</a>
    </div>
  </div>
</section>

${H.chapters.map((c, i) => `<section class="band ${i % 2 ? '' : 'soft'}" aria-labelledby="ch-${i}">
  <div class="wrap chapter ${i % 2 ? 'flip' : ''}">
    <div class="chapter-copy"><h2 id="ch-${i}" class="h1 framed">${esc(c.title)}</h2>${paras(c.body)}</div>
    <div class="chapter-pics">${c.images.map(k => img(k, { sizes: '(min-width: 900px) 30vw, 50vw', cls: 'rounded' })).join('')}</div>
  </div>
</section>`).join('')}

<section class="band" id="packages" aria-labelledby="pkg-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="pkg-h" class="h1 framed">Pricing & packages</h2><p class="muted">Book photo, video, or both. Most couples choose both, and I oversee the two teams personally.</p></div>
    <div class="pkgs">${pkgCard(C.packages.photo)}${pkgCard(C.packages.video)}</div>
    <p class="note">${esc(C.packages.note)} Engagement sessions are complimentary with a full wedding photography booking. <a href="${href('/engagement/')}">See engagement sessions</a>.</p>
    <h3 class="h2">Policies</h3>
    ${policies(C.weddingPolicies)}
  </div>
</section>

${testimonials()}

<section class="band" aria-labelledby="feat-h">
  <div class="wrap">
    <div class="sec-head row"><h2 id="feat-h" class="h1 framed">Recent wedding films</h2><a class="more" href="${href('/films/library/')}">All ${allVideoIds.size} films</a></div>
    <div class="films-row">${['1076222944', '1153913470', '1128090175', '1166958406'].map(id => video(id)).join('')}</div>
  </div>
</section>

${bookingForm({ service: 'Wedding photo + video' })}
`});

const A = C.about;
pages['/about/'] = page({
  path: '/about/', image: A.images[0],
  title: 'About Rean Rahman | Toronto Wedding Photographer',
  description: 'From street photography to weddings: meet Rean Rahman, a calm, quietly observant Toronto photographer and filmmaker who shoots candid stories for camera-shy couples.',
  ld: [{ '@context': 'https://schema.org', '@type': 'AboutPage', mainEntity: { '@type': 'Person', name: 'Rean Rahman', jobTitle: 'Wedding photographer and filmmaker', url: site.url + '/about/', image: site.url + '/img/' + meta(A.images[0]).slug + '-1600.webp', worksFor: { '@id': site.url + '/#business' }, sameAs: [site.instagram, site.instagramPersonal, site.vimeo] } }],
  body: `
<section class="band page-head" aria-labelledby="about-h">
  <div class="wrap split">
    <div class="split-copy">
      <p class="kicker">${esc(A.title)}</p>
      <h1 id="about-h" class="display">${esc(A.hello)}</h1>
      ${paras(A.story)}
    </div>
    <div class="split-media tall">${img(A.images[0], { eager: true, sizes: '(min-width: 900px) 45vw, 100vw', cls: 'rounded' })}</div>
  </div>
</section>
<section class="band dark" aria-labelledby="work-h">
  <div class="wrap chapter">
    <div class="chapter-copy"><h2 id="work-h" class="h1 framed">${esc(A.workTitle)}</h2>${paras(A.work)}</div>
    <div class="chapter-pics">${img(A.images[1], { sizes: '(min-width: 900px) 30vw, 50vw', cls: 'rounded' })}${img(A.images[4], { sizes: '(min-width: 900px) 30vw, 50vw', cls: 'rounded' })}</div>
  </div>
</section>
<section class="band" aria-labelledby="facts-h">
  <div class="wrap facts-wrap">
    <h2 id="facts-h" class="h1 framed">${esc(A.factsTitle)}</h2>
    <ol class="facts">${A.facts.map(f => `<li>${esc(f)}</li>`).join('')}</ol>
    <div class="facts-pics">${img(A.images[2], { sizes: '(min-width: 900px) 25vw, 50vw', cls: 'rounded' })}${img(A.images[3], { sizes: '(min-width: 900px) 25vw, 50vw', cls: 'rounded' })}</div>
  </div>
</section>
${testimonials()}
${bookingForm()}
`});

const F = C.films;
pages['/films/'] = page({
  path: '/films/', image: '2025/04/IMG_8065-scaled.jpg',
  title: 'Wedding, Event & Business Films in Toronto | Rean Rahman',
  description: 'Cinematic wedding films, concert after-movies and business videos from an in-house Toronto production team. Weddings from $1,500, business from $850, events from $650.',
  ld: [{ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Featured films', itemListElement: [F.showreel, ...F.services.flatMap(s => s.videos)].map((id, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'VideoObject', name: V[id].title, thumbnailUrl: site.url + '/img/' + meta(V[id].poster).slug + '-' + Math.max(...meta(V[id].poster).widths) + '.webp', uploadDate: V[id].date.replace(' ', 'T') + '-04:00', duration: isoDur(V[id].dur), embedUrl: `https://player.vimeo.com/video/${id}` } })) }],
  body: `
<section class="band page-head dark" aria-labelledby="films-h">
  <div class="wrap split">
    <div class="split-copy">
      <p class="kicker">${esc(F.kicker)}</p>
      <h1 id="films-h" class="display">${esc(F.title)}</h1>
      ${paras(F.intro)}
      <p class="hero-ctas"><a class="btn btn-light" href="#booking">Book a shoot</a><a class="btn btn-ghost light" href="${href('/films/library/')}">Browse all ${allVideoIds.size} films</a></p>
    </div>
    <div class="split-media showreel">${video(F.showreel, { big: true })}</div>
  </div>
</section>
<nav class="band subnav" aria-label="Film services"><div class="wrap"><ul>${F.services.map(s => `<li><a href="#${s.id}">${esc(s.title)}</a></li>`).join('')}<li><a href="#reel-focus">The reel focus</a></li></ul></div></nav>
${F.services.map((s, i) => `<section class="band ${i % 2 ? 'soft' : ''}" id="${s.id}" aria-labelledby="${s.id}-h">
  <div class="wrap service">
    <div class="service-copy">
      <h2 id="${s.id}-h" class="h1 framed">${esc(s.title)}</h2>
      <p class="lead">${esc(s.lead)}</p>${s.body ? `<p>${esc(s.body)}</p>` : ''}
      ${list(s.list)}
      <p class="price"><span class="from">${s.priceWord || 'Starting at'}</span> <strong>${s.price}</strong></p>
      <p class="hero-ctas"><a class="btn" href="#booking">Book now</a>${s.cta ? `<a class="btn btn-ghost" href="${href(s.cta.href)}">${esc(s.cta.label)}</a>` : ''}</p>
    </div>
    <div class="service-films">
      <div class="films-row n${s.videos.length}">${s.videos.map(id => video(id)).join('')}</div>
      <p class="story">${esc(s.story)}</p>
    </div>
  </div>
</section>`).join('')}
<section class="band dark" id="reel-focus" aria-labelledby="reel-h">
  <div class="wrap split">
    <div class="split-copy"><h2 id="reel-h" class="h1 framed">${esc(F.reel.title)}</h2><p class="lead">${esc(F.reel.lead)}</p><p>${esc(F.reel.body)}</p>${list(F.reel.list)}<p class="note"><strong>Note:</strong> ${esc(F.reel.note)}</p></div>
    <div class="films-row">${['1166958406', '1235508694'].map(id => video(id)).join('')}</div>
  </div>
</section>
<section class="band" aria-labelledby="vpkg-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="vpkg-h" class="h1 framed">Wedding video package</h2></div>
    <div class="pkgs one">${pkgCard(C.packages.video)}</div>
    <p class="note">${esc(C.packages.note)}</p>
    <h3 class="h2">Policies</h3>${policies(C.weddingPolicies)}
  </div>
</section>
${testimonials()}
${bookingForm({ title: 'Tell me about your project', service: 'Wedding film' })}
`});

pages['/films/library/'] = page({
  path: '/films/library/', image: '2025/07/1.1.1-1.png',
  title: 'Film Library: Wedding Reels, Movies & After-movies | Rean Rahman',
  description: `Watch ${allVideoIds.size} films by Rean Rahman: wedding highlight reels and full wedding movies, concert after-movies, business promos and private event films from Toronto.`,
  body: `
<section class="band page-head" aria-labelledby="lib-h">
  <div class="wrap">
    <p class="kicker"><a href="${href('/films/')}">Films</a></p>
    <h1 id="lib-h" class="display">Film library</h1>
    <p class="lead">Every reel, wedding movie and after-movie in one place, newest first. Tap any film to play it here.</p>
    <div class="chips" role="group" aria-label="Filter films">
      <button type="button" class="chip" aria-pressed="true" data-filter="all">All <span>${allVideoIds.size}</span></button>
      ${[...new Set(C.library.map(g => g.group))].map(gr => `<button type="button" class="chip" aria-pressed="false" data-filter="${esc(gr)}">${esc(gr)} <span>${new Set(libGroups.filter(g => g.group === gr).flatMap(g => g.ids)).size}</span></button>`).join('')}
      <button type="button" class="chip" aria-pressed="false" data-filter="reels">Reels only</button>
    </div>
  </div>
</section>
${libGroups.map(g => `<section class="band lib-group" id="${g.id}" data-group="${esc(g.group)}" data-reels="${g.id.endsWith('reels')}" aria-labelledby="${g.id}-h">
  <div class="wrap">
    <div class="sec-head row"><h2 id="${g.id}-h" class="h2">${esc(g.label)}</h2><span class="muted">${g.ids.length} films</span></div>
    <div class="films-grid">${g.ids.map(id => video(id)).join('')}</div>
  </div>
</section>`).join('')}
${bookingForm({ title: 'Want a film like these?' })}
`});

const P = C.portraits;
pages['/portraits/'] = page({
  path: '/portraits/', image: P.heroImage,
  title: 'Portrait, Couple & Family Photo Sessions in Toronto | Rean Rahman',
  description: 'Relaxed, guided portrait sessions for couples, families and professionals in Toronto parks, downtown streets, your home or a studio. From $350 for a 1-hour session.',
  body: `
<section class="band page-head" aria-labelledby="por-h">
  <div class="wrap split">
    <div class="split-copy">
      <p class="kicker">${esc(P.title)}</p>
      <h1 id="por-h" class="display">${esc(P.subtitle)}</h1>
      ${paras(P.intro)}
      <p class="price"><span class="from">Starts at</span> <strong>${P.price.from}</strong> <span class="from">${esc(P.price.for)}</span></p>
      <p class="hero-ctas"><a class="btn" href="#booking">Book a session</a></p>
    </div>
    <div class="split-media tall">${img(P.heroImage, { eager: true, sizes: '(min-width: 900px) 45vw, 100vw', cls: 'rounded' })}</div>
  </div>
</section>
${P.sections.map((s, i) => `<section class="band ${i % 2 ? '' : 'soft'}" aria-labelledby="ps-${i}">
  <div class="wrap chapter ${i % 2 ? 'flip' : ''}">
    <div class="chapter-copy"><h2 id="ps-${i}" class="h1 framed">${esc(s.title)}</h2>${s.before ? `<p>${esc(s.before)}</p>` : ''}${s.list ? list(s.list) : ''}${s.paras ? paras(s.paras) : ''}${s.after ? `<p>${esc(s.after)}</p>` : ''}</div>
    <div class="chapter-pics">${s.images.map(k => img(k, { sizes: '(min-width: 900px) 30vw, 50vw', cls: 'rounded' })).join('')}</div>
  </div>
</section>`).join('')}
<section class="band" aria-labelledby="pd-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="pd-h" class="h1 framed">Session details</h2></div>
    <div class="detail-grid">
      <div class="panel"><h3>The session</h3><dl class="dl">${P.details.map(d => `<div><dt>${esc(d.k)}</dt><dd>${esc(d.v)}</dd></div>`).join('')}</dl></div>
      <div class="panel"><h3>What you’ll get</h3><p>${esc(P.get.per)}:</p>${list(P.get.perList)}<p>${esc(P.get.example)}</p>${list(P.get.exampleList)}<p class="muted">${esc(P.get.after)}</p></div>
      <div class="panel"><h3>Delivery timeline</h3><dl class="dl">${P.delivery.map(d => `<div><dt>${esc(d.k)}</dt><dd>${esc(d.v)}</dd></div>`).join('')}</dl>
        <h3 class="mt">Pricing</h3><p class="price"><span class="from">Starts at</span> <strong>${P.price.from}</strong> <span class="from">${esc(P.price.for)}</span></p><p>${esc(P.price.note)}</p></div>
      <div class="panel"><h3>How to book</h3><p>Reach out to me directly: DM me on <a href="${site.instagramPersonal}" rel="noopener">Instagram</a> or <a href="${site.facebook}" rel="noopener">Facebook</a>, WhatsApp <a href="${site.whatsapp}" rel="noopener">${esc(site.phone)}</a>, or just fill in the form below.</p>${list(P.book.list)}</div>
    </div>
  </div>
</section>
<section class="band soft" aria-label="Portrait gallery">
  <div class="wrap"><div class="wall">${P.wall.map(k => `<a href="${imgUrl(k)}" class="wall-item" data-lightbox="portraits">${img(k, { sizes: '(min-width: 900px) 33vw, 50vw' })}</a>`).join('')}</div>
  <p class="center"><a class="more" href="${href('/gallery/')}#portraits">See more portraits</a></p></div>
</section>
<section class="band" aria-labelledby="pp-h"><div class="wrap"><h2 id="pp-h" class="h2">Policies</h2>${policies(C.portraitPolicies)}</div></section>
${testimonials()}
${bookingForm({ title: 'Book your portrait session', service: 'Portrait session' })}
`});

const E = C.engagement;
pages['/engagement/'] = page({
  path: '/engagement/', image: E.carousel[0],
  title: 'Toronto Engagement Photographer & GTA Engagement Video | Rean Rahman',
  description: 'Luxury engagement photography and cinematic films in Toronto and the GTA. 2–3 hour guided session, 300+ RAWs, 100 edited photos and a 3–4 minute film from $650. Free with a wedding booking.',
  ld: [{ '@context': 'https://schema.org', '@type': 'Service', name: 'Engagement photography & video', provider: { '@id': site.url + '/#business' }, areaServed: 'Toronto', offers: { '@type': 'Offer', price: '650', priceCurrency: 'CAD' } }],
  body: `
<section class="band page-head" aria-labelledby="eng-h">
  <div class="wrap">
    <p class="kicker">${esc(E.subtitle)}</p>
    <h1 id="eng-h" class="display narrow">${esc(E.title)}</h1>
  </div>
  <div class="carousel" tabindex="0" role="region" aria-label="Engagement photographs, scroll sideways">
    ${E.carousel.map((k, i) => `<a class="slide" href="${imgUrl(k)}" data-lightbox="engagement">${img(k, { eager: i < 2, sizes: '(min-width: 900px) 30vw, 75vw' })}</a>`).join('')}
  </div>
  <div class="wrap scroller-nav"><button type="button" class="round" data-scroll="-1" data-target=".carousel" aria-label="Previous photos">←</button><button type="button" class="round" data-scroll="1" data-target=".carousel" aria-label="Next photos">→</button></div>
</section>
<section class="band" aria-labelledby="es-h">
  <div class="wrap split">
    <div class="split-copy"><h2 id="es-h" class="h1 framed">${esc(E.storyTitle)}</h2>${paras(E.story)}</div>
    <div class="split-copy"><h2 class="h1 framed">${esc(E.sessionTitle)}</h2>${paras(E.session)}<p>This allows us to:</p>${list(E.allows)}<p>${esc(E.allowsAfter)}</p></div>
  </div>
</section>
<section class="band soft" aria-labelledby="er-h">
  <div class="wrap split">
    <div><h2 id="er-h" class="h2">For a 2–3 hour Toronto engagement photo and video session, you’ll receive:</h2>${list(E.receive)}<p>${esc(E.receiveAfter)}</p></div>
    <article class="pkg"><h3 class="pkg-name">${esc(E.invest.name)}</h3><p class="price"><span class="from">Starting from</span> <strong>${E.invest.price}</strong> <span class="from">${esc(E.invest.note)}</span></p><h4>Includes</h4>${list(E.invest.list)}<p class="muted">${esc(E.invest.after)}</p><a class="btn" href="#booking">Plan my session</a></article>
  </div>
</section>
<section class="band" aria-labelledby="el-h">
  <div class="wrap">
    <div class="sec-head"><h2 id="el-h" class="h1 framed">${esc(E.locationsTitle)}</h2><p class="lead">${esc(E.locationsLead)}</p></div>
    <div class="loc-grid">${E.locations.map(l => `<div class="panel"><h3>${esc(l.name)}</h3>${list(l.list)}</div>`).join('')}<div class="panel tint">${paras(E.locationsAfter)}</div></div>
  </div>
</section>
<section class="band dark" aria-labelledby="ef-h">
  <div class="wrap split">
    <div class="split-copy"><h2 id="ef-h" class="h1 framed">${esc(E.freeTitle)}</h2><p class="lead">${esc(E.freeLead)}</p>${paras(E.free)}<a class="btn btn-light" href="${href('/#packages')}">See wedding packages</a></div>
    <div class="split-copy"><h2 class="h1">${esc(E.planTitle)}</h2><p>${esc(E.planLead)}</p>${list(E.plan)}${paras(E.planAfter)}</div>
  </div>
</section>
${bookingForm({ title: 'Plan your engagement session', service: 'Engagement session' })}
`});

const galleryGroups = C.gallery.map(g => ({ ...g, photos: [...new Set(g.from === 'engagement' ? E.carousel : g.photos)] }));
const galleryCount = new Set(galleryGroups.flatMap(g => g.photos)).size;
pages['/gallery/'] = page({
  path: '/gallery/', image: '2025/04/4n2a6054.jpg',
  title: 'Photo Gallery: Weddings, Engagements, Portraits & Families | Rean Rahman',
  description: 'Browse wedding, engagement, portrait, family and maternity photography by Toronto photographer Rean Rahman.',
  body: `
<section class="band page-head" aria-labelledby="gal-h">
  <div class="wrap">
    <h1 id="gal-h" class="display">Gallery</h1>
    <p class="lead">${galleryCount} photographs from weddings, engagements, portrait sessions and family shoots across Toronto. Select any photo to view it larger.</p>
    <div class="chips" role="group" aria-label="Filter photos">
      <button type="button" class="chip" aria-pressed="true" data-filter="all">All <span>${galleryCount}</span></button>
      ${galleryGroups.map(g => `<button type="button" class="chip" aria-pressed="false" data-filter="${g.id}">${esc(g.label)} <span>${g.photos.length}</span></button>`).join('')}
    </div>
  </div>
</section>
${galleryGroups.map(g => `<section class="band gal-group" id="${g.id}" data-group="${g.id}" aria-labelledby="${g.id}-h">
  <div class="wrap"><h2 id="${g.id}-h" class="h2">${esc(g.label)}</h2>
  <div class="masonry">${g.photos.map(k => `<a href="${imgUrl(k)}" class="wall-item" data-lightbox="${g.id}">${img(k, { sizes: '(min-width: 1100px) 25vw, (min-width: 700px) 33vw, 50vw' })}</a>`).join('')}</div></div>
</section>`).join('')}
${bookingForm()}
`});

pages['/contact/'] = page({
  path: '/contact/', image: '2025/04/4N2A8852-scaled.jpg',
  title: 'Contact & Booking | Rean Rahman Photography, Toronto',
  description: 'Check availability and book Rean Rahman for wedding photography, films, engagement or portrait sessions in Toronto. Email reanrahman@gmail.com or WhatsApp +1 647-864-2945.',
  body: `
<section class="band page-head contact-head" aria-labelledby="ct-h">
  <div class="wrap split">
    <div class="split-copy">
      <h1 id="ct-h" class="display">Let’s talk about your day.</h1>
      <p class="lead">Fill in the form and I’ll get back to you personally. Prefer to chat? Message me on WhatsApp or Instagram, or email me directly.</p>
      <p class="sent-msg" hidden>Thank you. Your inquiry has been sent, and I’ll reply soon.</p>
    </div>
    <div class="split-media">${img('2025/04/4N2A8852-scaled.jpg', { eager: true, sizes: '(min-width: 900px) 40vw, 100vw', cls: 'rounded' })}</div>
  </div>
</section>
${bookingForm({ title: 'Booking inquiry', lead: 'Or contact me directly:' })}
`});

const notFound = page({
  path: '/404', image: H.heroImage, title: 'Page not found | Rean Rahman', description: 'This page has moved.',
  body: `<section class="band page-head"><div class="wrap"><h1 class="display">This page has moved.</h1><p class="lead">The site has a new home for everything. Try one of these:</p><ul class="ticks">${C.nav.map(n => `<li><a href="${href(n.href)}">${n.label}</a></li>`).join('')}<li><a href="${href('/contact/')}">Contact & booking</a></li></ul></div></section>`,
});

/* ---------- Apache / LiteSpeed config (Hostinger) ---------- */
const REDIRECTS = [['/wedding/', '/'], ['/home/', '/'], ['/rean-rahman/', '/about/'], ['/video/', '/films/'], ['/2347-2/', '/films/library/'], ['/aftermovie/', '/films/library/'], ['/video-gallery/', '/films/library/'], ['/video-gallery-2/', '/films/library/'], ['/concert-aftermovies/', '/films/library/'], ['/portrait-sessions/', '/portraits/'], ['/engangement/', '/engagement/'], ['/photo-gallery/', '/gallery/'], ['/business-shot/', '/films/'], ['/faq/', '/'], ['/street-photography-classes/', '/about/'], ['/booking-form/', '/contact/'], ['/booking-form-new/', '/contact/'], ['/wp-booking-calendar/', '/contact/'], ['/sample-page/', '/'], ['/hello-world/', '/']];
async function writeHtaccess() {
  const rx = p => '^' + p.slice(1).replace(/[.]/g, '\\.') + '?$';
  await fs.writeFile(path.join(OUT, '.htaccess'), `# Rean Rahman static site
Options -Indexes
DirectoryIndex index.html
ErrorDocument 404 /404.html
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteCond %{HTTP:X-Forwarded-Proto} !https
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
# Old WordPress addresses -> new pages
${REDIRECTS.map(([a, b]) => `RewriteRule ${rx(a)} ${b} [L,R=301]`).join('\n')}
RewriteRule ^wp-content/uploads/ /gallery/ [L,R=301]
</IfModule>
<IfModule mod_headers.c>
Header always set X-Content-Type-Options "nosniff"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
Header always set Strict-Transport-Security "max-age=31536000"
${DEMO ? 'Header always set X-Robots-Tag "noindex, nofollow"\n' : ''}<FilesMatch "\\.(webp|avif|jpg|png|svg|woff2)$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
<FilesMatch "\\.(css|js)$">
Header set Cache-Control "public, max-age=604800"
</FilesMatch>
<FilesMatch "\\.html$">
Header set Cache-Control "public, max-age=0, must-revalidate"
</FilesMatch>
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml text/xml
</IfModule>
`);
}

/* ---------- write ---------- */
await fs.rm(OUT, { recursive: true, force: true });
await fs.mkdir(OUT, { recursive: true });
for (const [p, html] of Object.entries(pages)) {
  const file = PREVIEW ? path.join(OUT, PAGES[p] + '.html') : path.join(OUT, p, 'index.html');
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html);
}
await fs.writeFile(path.join(OUT, '404.html'), notFound);
await fs.cp('public', OUT, { recursive: true });
await fs.cp('src/assets', path.join(OUT, 'assets'), { recursive: true });
if (!PREVIEW) {
  await writeHtaccess();
  const today = new Date().toISOString().slice(0, 10);
  await fs.writeFile(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pages).map(p => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
  await fs.writeFile(path.join(OUT, 'robots.txt'), DEMO ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
  if (!DEMO) await fs.copyFile('src/send.php', path.join(OUT, 'send.php'));
  // Old WordPress URLs -> new pages (Netlify / Cloudflare Pages format)
  await fs.writeFile(path.join(OUT, '_redirects'), [
    '/wedding/ / 301', '/home/ / 301', '/rean-rahman/ /about/ 301', '/video/ /films/ 301', '/2347-2/ /films/library/ 301', '/aftermovie/ /films/library/ 301',
    '/video-gallery/ /films/library/ 301', '/video-gallery-2/ /films/library/ 301', '/concert-aftermovies/ /films/library/#concert-films 301',
    '/portrait-sessions/ /portraits/ 301', '/engangement/ /engagement/ 301', '/photo-gallery/ /gallery/ 301', '/business-shot/ /films/#business 301',
    '/faq/ / 301', '/street-photography-classes/ /about/ 301', '/booking-form/ /contact/ 301', '/booking-form-new/ /contact/ 301', '/wp-booking-calendar/ /contact/ 301',
    '/sample-page/ / 301', '/hello-world/ / 301', '/wp-content/uploads/* /gallery/ 301',
  ].join('\n') + '\n');
  await fs.writeFile(path.join(OUT, '_headers'), `/img/*\n  Cache-Control: public, max-age=31536000, immutable\n/assets/*\n  Cache-Control: public, max-age=604800\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n`);
}
// Report any photo from the old site that no page uses.
const used = new Set(Object.values(pages).join('').match(/img\/[a-z0-9-]+-\d+\.webp/g).map(s => s.replace(/^img\/|-\d+\.webp$/g, '')));
const unused = Object.entries(IMG).filter(([, m]) => !used.has(m.slug)).map(([k]) => k);
console.log(`Built ${Object.keys(pages).length} pages into ${OUT}/. Films: ${allVideoIds.size}. Photos in gallery: ${galleryCount}. Missing alt text: ${Object.keys(IMG).filter(k => !ALT[k.normalize('NFC')] && !/Logo|Untitled-design/.test(k)).length}. Images not shown anywhere: ${unused.length}`);
if (unused.length) console.log(unused.join('\n'));
