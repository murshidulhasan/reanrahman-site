# Rean Rahman Photography website

Static site for reanrahman.photography: no CMS, no plugins, fast on any host.

## Edit and build
- All copy lives in `src/content.mjs`. Styles: `src/assets/site.css`. Scripts: `src/assets/site.js`.
- Photos: optimised WebP files in `public/img` (made by `npm run images` from originals in `assets-raw/`, which is not committed).
- `npm run build` → `dist/` (production, indexable, with `.htaccess` redirects from the old WordPress URLs, sitemap, robots, `send.php` form mailer).
- `npm run build:demo` → `demo/` (same site, but noindex/nofollow everywhere and the form doesn't send).

## Deploy
- Branch `deploy-demo` holds the built demo and is pulled by Hostinger Git into `public_html/rean` (rean.innovanextdigital.com).
- For production, upload the contents of `dist/` to the site's web root on any PHP host (Hostinger etc.).
