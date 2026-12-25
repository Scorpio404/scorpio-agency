# Scorpio Agency — site

Static site for Scorpio agency (Alexandria, Egypt). Arabic at `/`, English at `/en/`.

- `index.html` — Arabic, full RTL
- `en/index.html` — English
- `assets/style.css` — one stylesheet, no frameworks, no web fonts
- `assets/app.js` — the WhatsApp message builder (chips → prefilled message)
- `sitemap.xml`, `robots.txt` — with `hreflang` between the two languages
- JSON-LD on both pages: `ProfessionalService` + `FAQPage`

Hosted on GitHub Pages from the `main` branch root. No build step: push and it is live.

Contact details on the site are the only ones that should ever appear: WhatsApp +20 121 203 0491,
scorpio0agency@gmail.com, Alexandria. No prices, no client names, no testimonials.
- `assets/work/` — the twelve-piece wall, 640×640 WebP, lazy-loaded
