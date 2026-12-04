# Paws & Pickup website

Marketing site for **Paws & Pickup**, a residential pet waste removal business in Clinton Township, MI
(TanStack Start + React 19 + Tailwind 4, built with Vite).

```bash
npm install
npm run dev          # preview at http://localhost:3000 (port may differ)
npm run build        # production build (regenerates robots.txt / sitemap first)
npm run typecheck && npm run lint
npm run check        # pre-launch checklist + leftover-content scan
```

## Where things live

| What                                                                      | Where                                                                    |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Business details, service areas, hours, social, form endpoint, SEO domain | `src/config/site.config.json`                                            |
| Default copy (hero, about, FAQs, CTA, SEO title/description)              | `src/config/defaults.ts`                                                 |
| The five service pages' content                                           | `src/lib/services-data.ts`                                               |
| Homepage sections / shared components                                     | `src/components/site/`                                                   |
| Routes                                                                    | `src/routes/` (`/`, `/service-areas`, `/services/*`)                     |
| Colors & fonts                                                            | `src/styles.css` (tokens)                                                |
| Logo, favicons, OG image                                                  | `public/images/brand/`, `public/favicon*`, `public/apple-touch-icon.png` |
| Photo sources / licensing                                                 | `docs/IMAGE-CREDITS.md`                                                  |

## Quote form

The quote form POSTs (JSON, no redirect) to Formspree using `form.formspreeId` in
`src/config/site.config.json`. Success is shown only when Formspree answers 2xx; on failure the visitor's
entries are kept and a call-us message is shown. Submissions include the subject
"New Website Inquiry — Paws & Pickup" and `page_url` (the page that produced the lead). A hidden honeypot
field (`_gotcha`) blocks simple bots.

## Launch checklist

1. `seo.siteUrl` is set to the production domain (`https://www.pawsandpickupmi.com`, no trailing slash) in
   `site.config.json`. This **enables indexing**: `npm run build` writes an open `robots.txt`, a
   `sitemap.xml`, canonical tags, `og:url` and absolute URLs in structured data. If `siteUrl` is ever
   emptied, the site goes back to `noindex` and `robots.txt` says `Disallow: /`.
   **Vercel preview deployments** (`VERCEL_ENV=preview`) are always kept out of search: the build writes a
   `Disallow: /` robots.txt with no sitemap, and the server adds `X-Robots-Tag: noindex, nofollow`.
2. Confirm the quote form delivers (above).
3. Confirm the phone number is the public business number.
4. Add real social URLs to `business.social` (blank entries are hidden). Only full `https://` URLs.
5. Decide whether to show the street address publicly (`business.showAddress`). Default: hidden.
6. Replace stock photos with real Paws & Pickup photos when available (`public/images/`).
7. Run `npm run check`, `npm run typecheck`, `npm run lint`, `npm run build`.
