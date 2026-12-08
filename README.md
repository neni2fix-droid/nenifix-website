# NENIFIX GROUP — Website

Corporate website for **NENIFIX GROUP**, a brand engineering and business
development studio. Dark, editorial, typography-led.

**Live:** https://nenifix.com

Built as plain static HTML with Tailwind CSS. No frontend framework, no bundler,
no runtime dependencies — the browser downloads HTML, one CSS file, one small
JavaScript file, and webfonts.

---

## Stack

| Layer | What's used |
|---|---|
| Markup | Hand-written static HTML |
| Styling | Tailwind CSS 3.4 + `@tailwindcss/forms`, compiled to a single minified file |
| Custom CSS | `build/input.css` — base styles, ambient grid/orbit, section glows, reduced-motion |
| Behaviour | Vanilla JS in `public/site.js` — mobile menu, work filter, enquiry form |
| Graphics | Inline SVG only; no bitmap artwork |
| Fonts | Instrument Serif (display), Geist (body/UI), Geist Mono (labels) — via Google Fonts |
| Hosting | Cloudflare Pages |

Total shipped payload: ~129 KB of HTML, 24 KB of CSS, one JS file.

---

## Pages

| Route | File |
|---|---|
| `/` | `public/index.html` |
| `/agent9/` | `public/agent9/index.html` |
| `/globify/` | `public/globify/index.html` |
| `/privacy/` | `public/privacy/index.html` |
| `/terms/` | `public/terms/index.html` |
| 404 | `public/404.html` |

---

## Getting started

```sh
npm install
npm run build     # compile public/styles.css
npm run watch     # rebuild on change while editing
```

`public/styles.css` is **generated** — never edit it by hand. Edit classes in the
HTML and run `npm run build`.

Run `npm install` and `npm run build` after any change to `tailwind.config.js` or
`build/input.css`.

### Local preview

```sh
python -m http.server 4174 --directory public
```

Then open http://localhost:4174. Any static file server works; none is required
by the site itself.

---

## Design system

The visual language is a dark editorial system: true black canvas, off-white ink,
serif display type, and a single warm gold accent.

| Token | Value |
|---|---|
| Canvas | `#000000` |
| Ink | `#fcfdff` |
| Muted text | `#a1a4a5` |
| Accent (gold) | `#C5A46D` |
| Link / focus | `#3b9eff` |
| Hairline border | `rgba(255, 255, 255, 0.14)` |

- **Type scale** — display `88px / 1.0 / -0.01em / 400`, section `56px / 1.05`,
  body `18px`, micro-label `12px / 0.08em`.
- **Radii** — cards `12px`, buttons and inputs `8px`, pills fully round.
- **Depth** — low-opacity radial glows only. No drop shadows.
- **Primary CTA** — white rectangle with black text; it is the brightest element
  on any page by design.

All tokens live in `tailwind.config.js`. Changing a value there re-themes the
whole site on the next build.

---

## Project structure

```
build/input.css      Tailwind entry + base styles and utilities
tailwind.config.js   Design tokens — colours, type scale, radii
public/              Everything that gets deployed
  index.html         Homepage
  agent9/            Agent9 product page
  globify/           Globify product page
  privacy/           Privacy policy
  terms/             Terms of service
  404.html           Not-found page
  styles.css         GENERATED — do not edit
  site.js            Mobile menu, work filter, enquiry form
  _headers           Security headers, CSP, cache rules
  _redirects         Legacy 301 redirects
  robots.txt
  sitemap.xml
scripts/             One-off migration scripts (kept for reference)
```

---

## Deployment

Hosted on **Cloudflare Pages**. The site is deployed as pre-built static assets —
Cloudflare does not run a build step.

```sh
npm run build
npx wrangler pages deploy public --project-name=nenifix-resend --branch=main
```

Requires a Cloudflare API token with **Cloudflare Pages: Edit** for the account,
set as `CLOUDFLARE_API_TOKEN`, plus `CLOUDFLARE_ACCOUNT_ID`.

### Edge configuration

- `public/_headers` — strict Content-Security-Policy, `X-Frame-Options: DENY`,
  `nosniff`, and long-lived caching for static assets.
- `public/_redirects` — 301s from legacy paths to `/`.
- Custom domains `nenifix.com` and `www.nenifix.com` are CNAMEed to the project;
  `www` redirects to the apex.

If you add a third-party script, font, or image host, you must also add it to the
CSP in `public/_headers` or the browser will block it.

---

## Notes for contributors

- **The enquiry form has no backend.** It validates input, then opens a prefilled
  `mailto:` draft. To receive submissions directly, point it at a Worker endpoint.
- **All artwork is inline SVG.** Colours in the SVG are deliberate print-collateral
  colours, not UI tokens — do not "fix" them to match the palette.
- **SEO lives in three places** per page: `<link rel="canonical">`, `og:url`, and
  `public/sitemap.xml`. Update all three together.
- **New pages** need: an `index.html` in their own folder, an entry in
  `sitemap.xml`, and — if they share the shell — the same header/footer markup.
- **Respect `prefers-reduced-motion`.** Animations are already gated in
  `build/input.css`; keep new motion inside that guard.

---

## Contact

NENIFIX GROUP — [info@nenifix.com](mailto:info@nenifix.com)
