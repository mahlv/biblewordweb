# Bible Word website

Static marketing site plus public Privacy Policy, Terms of Use and Support / data-deletion pages for **Bible Word: AI Study & Notes**. Built with Astro (static output), TypeScript and plain CSS. No cookies, trackers or analytics.

## Commands (pnpm)

```
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static site in dist/
pnpm preview    # serve dist/ locally
pnpm assets     # regenerate favicons, app icons and og.png (scripts/make-assets.mjs)
node scripts/check-links.mjs   # after a build: checks internal links and #anchors
```

Needs Node 20.3+ / 22 (Astro 5).

## Where to edit things

| What | File |
| --- | --- |
| Company, email, governing law, effective date, store links, site URL | `src/config.ts` |
| English copy | `src/i18n/en.ts` |
| Portuguese copy | `src/i18n/pt.ts` |
| Legal texts (verbatim appendices) | `src/legal/{en,pt}/{privacy,terms}.md` |
| Colors, fonts, layout | `src/styles/global.css` |

## Placeholders to fill (all in `src/config.ts`)

- `COMPANY_NAME` (`[COMPANY NAME]`)
- `CONTACT_EMAIL` (`[CONTACT EMAIL]`)
- `GOVERNING_LAW` (`[COUNTRY / GOVERNING LAW]`)
- `EFFECTIVE_DATE` (`[EFFECTIVE DATE]`)
- `SITE_URL`: public domain (default `https://bibleword.example`). Also update the `Sitemap:` line in `public/robots.txt`.
- `APP_STORE_URL`: leave empty until the iOS app is live (the App Store button is hidden while empty).
- `GOOGLE_PLAY_URL` is already set.
- Logo: replace `public/assets/bw-logo.png` (square, 1024px) and run `pnpm assets`. It regenerates the circular header logo, favicons, app icons and `og.png`.
- Phone screenshots: see `public/screenshots/README.md` (the hero phone is currently drawn in HTML/CSS).

The legal Markdown keeps the bracketed tokens; a build-time plugin (`src/plugins/legal-placeholders.ts`) swaps in the config values. Other bracketed notes inside the legal texts (`[CONFIRM ...]`, `[24]`, `[USD 50]`) are part of the supplied text and must be resolved by the owner by editing those Markdown files before publishing.

## Adding a language

1. Copy `src/i18n/en.ts` to `src/i18n/xx.ts` and translate it.
2. Register it in `src/i18n/index.ts` (`dictionaries`) and add the locale to `sitemap()` in `astro.config.ts`.
3. Add the translated legal Markdown in `src/legal/xx/` and register it in `src/i18n/legal.ts`.

Routes, hreflang tags, the language switcher and the sitemap pick it up automatically.

## Deployment

The output is plain static files, so it works on Cloudflare Pages, Vercel, Netlify or GitHub Pages.

- **Cloudflare Pages / Vercel:** build command `pnpm build`, output directory `dist`, set `SITE_URL` to your domain.
- **GitHub Pages:** `.github/workflows/deploy.yml` builds and deploys on push to `main`. In the repo settings, set Pages source to "GitHub Actions". For a project site (`user.github.io/repo`) set the repository variable `BASE_PATH` to `/repo` and `SITE_URL` to `https://user.github.io`; for a custom domain leave `BASE_PATH` as `/`.

URLs: `/`, `/privacy/`, `/terms/`, `/support/` and the same under `/pt/`. Keep them stable: they are referenced from the store listings.

## Privacy of the site

No cookies, no analytics, no third-party requests (fonts are self-hosted). A small inline script only reveals a dismissible "also available in your language" hint; nothing is stored. If analytics are added later, use a cookieless tool and update the Privacy Policy.
