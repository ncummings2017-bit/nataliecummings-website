# Personal Website

A fast, static personal site built with [Astro](https://astro.build) + Tailwind CSS and deployed to GitHub Pages.
The design is based on the [Brutal](https://github.com/eliancodes/brutal) theme by Elian Van Cutsem (MIT, see `LICENSE`).

> **Updating the site?** See [GUIDE.md](GUIDE.md) for adding images, editing text, and setting up a custom domain, all from the browser. Working on your own computer? See [DEVELOPING.md](DEVELOPING.md).

## Customize

| What | Where |
|---|---|
| Name, roles, headline, bio, interests, email, social links, Substack URL | `src/data/site.ts` |
| Blogs | Pulled automatically from the Substack RSS feed (`substack` in `site.ts`) at build time. The site rebuilds daily (and on every push) so new posts appear. |
| Project text (title, summary, description, captions) | `src/data/project.ts` |
| First chapter text (behind the Projects page button; `[page break]` lines split it into pages) | `src/data/first-chapter.md` (Markdown) |
| Project slideshow images | Drop `.jpg`/`.png`/`.webp` files in `src/assets/projects/` (shown in file-name order) and delete the `0X-placeholder.svg` files |
| About page slideshow images | Same, but in `src/assets/about/`; captions are `aboutCaptions` in `src/data/site.ts` |
| Page background colors, fonts, scrollbar | `src/styles/global.css` (`bg-*-theme` classes) and the `<main class=...>` of each page in `src/pages/` |
| Favicon | `public/favicon.svg` |

To add a new page (e.g. `/main-page`), create `src/pages/main-page.astro` using `@layouts/Default.astro`.
Always build internal links with the `url()` helper from `@utils/url` so they work both on `github.io/<repo>/` and on a custom domain.

## Run locally

Requires Node 22.12+. See [DEVELOPING.md](DEVELOPING.md) for live preview, checks, and updating dependencies.

```sh
npm install
npm run dev      # http://localhost:4321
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

See [GUIDE.md → Using your own domain name](GUIDE.md#using-your-own-domain-name).

## Security

- A Content-Security-Policy is set in `astro.config.ts` (`security.csp`). If you embed outside content later (e.g. a YouTube video or images from another site), add its domain to the matching directive there.
- Blog posts from Substack are filtered at build time: only `https` links to the Substack and images from Substack's CDN are kept (`src/utils/substack.ts`).
