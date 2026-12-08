# Personal Website

A fast, static personal site built with [Astro](https://astro.build) + Tailwind CSS and deployed to GitHub Pages.
The design is based on the [Brutal](https://github.com/eliancodes/brutal) theme by Elian Van Cutsem (MIT, see `LICENSE`).

## Customize

| What | Where |
|---|---|
| Name, roles, headline, bio, interests, email, social links | `src/data/site.ts` |
| Written works (one Markdown file each) | `src/data/writing/*.md` |
| Projects (one Markdown file each) | `src/data/projects/*.md` |
| Images for writing/projects | Put them in `src/assets/` and reference them relatively, e.g. `image: ../../assets/cover.jpg` |
| Page background colors, fonts, scrollbar | `src/styles/global.css` (`bg-*-theme` classes) and the `<main class=...>` of each page in `src/pages/` |
| Favicon | `public/favicon.svg` |

**Writing** front matter: `title`, `description`, `pubDate` (YYYY-MM-DD), optional `type` (Short Story, Essay, Poem…), `tags`, `image`, `draft: true` (hidden on the live site).
Each piece gets its own page at `/writing/<file-name>/`, tag pages at `/writing/tags/<tag>/`, and an RSS feed at `/feed.xml`.

**Projects** front matter: `title`, `description`, optional `year`, `tags`, `links` (list of `{ label, url }`), `image`, `order`, `draft: true`.

To add a new page (e.g. `/main-page`), create `src/pages/main-page.astro` using `@layouts/Default.astro`.
Always build internal links with the `url()` helper from `@utils/url` so they work both on `github.io/<repo>/` and on a custom domain.

## Run locally

Requires Node 22+.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy to any GitHub repo

This project is not tied to any account. To publish:

```sh
git remote add origin https://github.com/<owner>/<repo>.git
git push -u origin main
```

Then in the repo: **Settings → Pages → Source: GitHub Actions**. Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.

The workflow auto-detects the correct URL, so it works whether the repo is:
- `<owner>.github.io` → `https://<owner>.github.io/`
- any other name → `https://<owner>.github.io/<repo>/`
- using a custom domain → `https://yourdomain.com/`

## Custom domain

1. **Settings → Pages → Custom domain**: enter `yourdomain.com`.
2. At your DNS provider:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` `www` → `<owner>.github.io`
3. Re-run the deploy workflow (Actions tab → Run workflow) so links use the new domain.
4. Tick **Enforce HTTPS** once available.
