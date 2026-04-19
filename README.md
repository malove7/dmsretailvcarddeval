# DMS Retail — Virtual Business Card (VBC)

A modern, mobile-first virtual business card for **DMS Retail** — India's leading wholesale supplier of organza, potli & jute bags (Ahmedabad, Gujarat).

Built as a single-page static site. Zero build step. Deploys to Vercel or Netlify in seconds.

## Features

- **Hero section** with animated logo, brand name, tagline & live status badge
- **Sticky Quick Actions** — one-tap Call, WhatsApp, Email & Google Maps
- **About + USPs** — 500+ varieties, ₹4/piece pricing, pan-India shipping
- **Product grid** — organza, potli, jute, velvet pouches, packaging, festive, corporate gifting
- **CTAs** to the main website & product collections
- **Testimonials carousel** (horizontal scroll, snap-to-card)
- **Social links** — Instagram, YouTube, Facebook, X, Pinterest, Google Business
- **Save Contact** button downloads a full .vcf vCard
- **Share** button uses the native Web Share API (falls back to WhatsApp)
- **QR Code** modal for in-person sharing
- **PWA-ready meta** — theme color, Open Graph, favicon
- **Responsive** down to 320px, with a dark-mode variant

## Quick start (local)

```bash
# from the project root
npx serve .
# or any static server
python3 -m http.server 8080
```

Open http://localhost:3000 (or :8080).

## Deploy

### Vercel

```bash
npm i -g vercel
vercel            # first deploy (preview)
vercel --prod     # production
```

Vercel picks up `vercel.json` automatically. No framework detection needed — it's served as a static site.

### Netlify

```bash
npm i -g netlify-cli
netlify deploy                # preview
netlify deploy --prod         # production
```

Or drag-and-drop this folder into the Netlify dashboard. `netlify.toml` configures headers and caching.

### GitHub Pages / Cloudflare Pages / any static host

Just upload the folder. There is no build step.

## File structure

```
dms-retail-vbc/
├── index.html        # markup (8 sections as in the brief)
├── styles.css        # modern styles, glassmorphism, dark mode, responsive
├── script.js         # vCard, share, QR, toast
├── contact.vcf       # pre-built vCard fallback
├── vercel.json       # Vercel headers & caching
├── netlify.toml      # Netlify headers & caching
├── package.json
└── README.md
```

## Customisation

All content is inline in `index.html`. Update:

- **Phone / WhatsApp**: search for `+918000853420` (or `918000853420` in links).
- **Email**: search for `dmsretailltd@outlook.com`.
- **Address**: in both `index.html` (footer) and the Google Maps link (quick actions), plus `contact.vcf` and `script.js` (vCard builder).
- **Social links**: search for the URLs in the `.social-grid`.
- **Products**: edit the `.product-grid` cards.
- **Testimonials**: edit the `.testi-scroll` figures.
- **Brand colors**: tweak the CSS variables at the top of `styles.css` (`--navy`, `--gold`, `--bg`).

## Browser support

Latest two versions of Chrome, Safari, Firefox & Edge. Web Share falls back to a WhatsApp share URL.

## License

MIT © DMS Retail
