# Developer guide

How to run the site on your own computer (with live preview as you edit) and how to keep its dependencies up to date. For everyday content edits that can be done entirely in the browser, see [GUIDE.md](GUIDE.md).

- [One-time setup](#one-time-setup)
- [Run the site locally](#run-the-site-locally)
- [Publish your changes](#publish-your-changes)
- [Update dependencies](#update-dependencies)
- [Troubleshooting](#troubleshooting)

---

## One-time setup

1. **Install Node.js 22.12 or newer.** Version 24 LTS is recommended, since it's what the deploy uses.
   - Easiest: download the **LTS** installer from [nodejs.org](https://nodejs.org).
   - Or with Homebrew on a Mac: `brew install node`.
   - Check it worked: `node -v` should print `v22.12` or higher.
2. **Install Git** if you don't have it. On a Mac, running `git --version` offers to install it. Otherwise get it from [git-scm.com](https://git-scm.com).
3. **Get the code** and install the project's packages:

   ```sh
   git clone https://github.com/ncummings2017-bit/nataliecummings-website.git
   cd nataliecummings-website
   npm install
   ```

## Run the site locally

```sh
npm run dev
```

Open **http://localhost:4321** in your browser. Leave the command running and edit any file in `src/`: the page refreshes as soon as you save. Press **Ctrl + C** in the terminal to stop it.

Good to know:

- **Blog posts** are fetched from Substack once, when the dev server starts. Stop and restart it to see new posts.
- **New images** dropped into a project folder in `src/content/projects/` or into `src/assets/about/` show up on the next refresh.
- If port 4321 is busy, Astro picks the next free one (e.g. 4322). The terminal shows the exact address.

### Preview the real (production) build

`npm run dev` is optimised for editing. To see exactly what will be published:

```sh
npm run build     # builds the site into dist/
npm run preview   # serves dist/ at http://localhost:4321
```

### Check for errors

```sh
npm run check
```

This runs Astro's type checker. It should finish with `0 errors`. Run it before pushing, especially after changing `.ts` or `.astro` files.

## Publish your changes

Every push to the `main` branch rebuilds and publishes the site automatically (about a minute; watch the **Actions** tab on GitHub).

```sh
git add -A
git commit -m "Describe what you changed"
git push
```

## Update dependencies

The project's packages (Astro, Tailwind, etc.) are listed in `package.json`. The exact installed versions are locked in `package-lock.json`. **Always commit both files together.**

### Routine updates (safe, do every month or two)

```sh
npm outdated        # see what has newer versions
npm update          # update within the allowed ranges (no breaking changes)
npm run check       # make sure nothing broke
npm run build && npm run preview   # click through the site
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

`npm outdated` shows three versions for each package:
- **Current:** what's installed now.
- **Wanted:** what `npm update` will move to.
- **Latest:** the newest version, which may contain breaking changes.

### Major upgrades (only when needed)

A major upgrade is when the first number changes (e.g. Astro 6 → 7). It can need code changes, so do it one package at a time and read the package's release notes first:

```sh
npm install astro@latest
npm run check && npm run build && npm run preview
```

If something breaks and you want to back out: `git checkout package.json package-lock.json && npm install`.

**Current constraints (as of Dec 2026):**

| Package | Why it's held back |
|---|---|
| `astro` (6.x) | `@eliancodes/brutal-ui` only supports Astro 6. Upgrade both together once brutal-ui supports Astro 7. |
| `@eliancodes/brutal-ui` (0.2.x) | 1.0 is a new major version. Test the cards, buttons and pills carefully if upgrading. |
| `typescript`, `vite` | Kept at the versions Astro 6 expects. Upgrade them when upgrading Astro. |

The `"overrides": { "sharp": "$sharp" }` entry in `package.json` makes Astro use the project's newer, patched copy of the `sharp` image library. Leave it in place. It can be removed once Astro itself ships `sharp` 0.35.6 or newer.

### Security alerts

```sh
npm audit --omit=dev
```

- This lists known vulnerabilities in the packages that go into the site.
- Run `npm audit fix` to apply the safe fixes.
- **Avoid `npm audit fix --force`.** It can jump packages to new major versions and break the site. Handle those as major upgrades instead (see above).
- Many advisories only affect sites running on a server. This site is purely static, so read the advisory before worrying.

## Troubleshooting

| Problem | Fix |
|---|---|
| `Unsupported engine` / Node version error | Install Node 22.12+ (see [setup](#one-time-setup)), then `npm install` again. |
| Odd errors after pulling or updating | Reinstall cleanly: `rm -rf node_modules && npm ci`. |
| Blog section shows "Posts coming soon" locally | You're offline, or Substack is unreachable. Check the `substack` URL in `src/data/site.ts`, then restart `npm run dev`. |
| An image or colour doesn't show on the live site but does locally | The site's Content-Security-Policy (in `astro.config.ts`) only allows images from the site itself and Substack. Keep images in `src/assets/`. |
| Deploy failed | Open the **Actions** tab, click the failed run, and read the red step. Usually `npm run check` or `npm run build` locally shows the same error. |
