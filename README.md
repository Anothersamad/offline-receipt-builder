# Receipt & Invoice Builder

A free, **self-hosted, privacy-first** invoice and receipt builder. Everything runs
in your browser — no signup, no accounts, no server, and **your data never leaves your
device**. Create professional invoices and receipts, save drafts locally, and export to
PDF with one click.

> Built with React + TypeScript + Vite. Ships as a static site you can host anywhere
> (or run fully offline).

## Features

- **Invoices and receipts** — toggle between document types with one click.
- **Your branding** — logo upload and a customizable accent color.
- **Line items** — add/remove items with quantity and unit price; live totals.
- **Tax & discount** — percentage-based, applied automatically.
- **Multi-currency** — NGN ₦, USD, EUR, GBP, GHS, KES, ZAR and more, with locale-aware
  formatting.
- **Amount paid / balance due** — track partial payments and payment method.
- **Live preview** — an A4 document preview updates as you type.
- **Save & reopen drafts** — stored in your browser's `localStorage`.
- **PDF export** — uses the browser's native print-to-PDF for crisp, vector-quality
  output.
- **100% client-side** — no backend, no tracking, works offline once loaded.

## Getting started

Requires Node.js 18+.

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build into dist/
npm run preview  # preview the production build locally
npm run lint     # run eslint
```

## Exporting a PDF

Click **Download / Print PDF**. In the print dialog choose **Save as PDF** as the
destination. The toolbar and editor are hidden automatically; only the document is
printed. For best results set margins to *None* and enable *Background graphics*.

## Self-hosting / deployment

This is a static site — after `npm run build`, deploy the contents of `dist/` to any
static host:

- **Netlify / Vercel / Cloudflare Pages** — point them at this repo; build command
  `npm run build`, publish directory `dist`.
- **GitHub Pages** — push `dist/` to a `gh-pages` branch (set `base` in
  `vite.config.ts` to your repo path if hosting under a subpath).
- **Any web server / NAS / intranet** — copy `dist/` and serve it as static files.
- **Fully offline** — open the built `dist/index.html` through any static file server.

## Privacy

There is no analytics, no network calls, and no backend. Saved documents and the current
draft live only in your browser's `localStorage`. Clearing site data removes them.

## License

MIT
