# Personal Website

A fast, static personal site built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Customize

| What | Where |
|---|---|
| Name, roles, tagline, bio, email, social links | `src/data/site.ts` |
| Written works (one Markdown file each) | `src/content/writing/*.md` |
| Projects (one Markdown file each) | `src/content/projects/*.md` |
| Photo / résumé | Drop `photo.jpg` / `resume.pdf` in `public/` and set them in `site.ts` |
| Covers for written works | Drop images in `public/covers/` and set `cover: covers/<file>.jpg` (otherwise a styled placeholder cover is drawn using `color`) |
| Colors & fonts | `src/styles/global.css` (CSS variables at the top) |

**Writing** front matter: `title`, `year`, `description`, optional `subtitle`, `type` (Novel, Essay…), `cover`, `color`, `links` (list of `{ label, url }`), `order`, `draft: true` (hide).

**Projects** front matter: `title`, `description`, optional `year`, `tags`, `links`, `order`, `draft: true`.

A section is hidden automatically if it has no entries.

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
