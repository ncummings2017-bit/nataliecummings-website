# Site guide

Everyday how-tos for updating the site. Everything here can be done in the browser on GitHub, with no tools to install. Every commit to `main` rebuilds and publishes the site automatically, which takes about a minute (watch it under the **Actions** tab).

Want to preview changes on your own computer first, or update the project's packages? See [DEVELOPING.md](DEVELOPING.md).

- [Adding images](#adding-images)
- [Editing text](#editing-text)
- [Editing the first chapter](#editing-the-first-chapter)
- [Using your own domain name](#using-your-own-domain-name)

---

## Adding images

Images live in the repo itself. That's the recommended approach rather than hosting them on another site:

- **Fast:** every build resizes photos and converts them to WebP, so a 5 MB phone photo loads quickly on mobile.
- **Reliable:** there are no outside links to break and no extra account to manage.
- **Secure:** the site's Content-Security-Policy only allows images from the site itself and Substack, so images hosted elsewhere wouldn't load without changing `astro.config.ts`.

A third-party host is only worth it for very large collections (thousands of photos) or video.

### Where they go

| Slideshow | Folder | Captions |
|---|---|---|
| Projects page | `src/assets/projects/` | `captions` in `src/data/project.ts` |
| About page | `src/assets/about/` | `aboutCaptions` in `src/data/site.ts` |

### Steps (in the browser)

1. On GitHub, open the repo and go to the folder (e.g. `src/assets/projects/`).
2. Click **Add file → Upload files**, drag your photos in, and click **Commit changes**.
3. Delete the placeholders: open each `01-placeholder.svg`, `02-…`, `03-…` file, click **⋯ → Delete file**, and commit.
4. Update the captions (see the table above). Captions match the images in order: the first caption goes with the first image, and so on.

### Tips

- **Order:** images appear in file-name order, so name them `01-garden.jpg`, `02-table.jpg`, and so on.
- **Formats:** use JPG, PNG, WebP, AVIF or GIF. iPhone **HEIC** photos aren't supported. Set **Settings → Camera → Formats → Most Compatible** on the phone, or export/share the photo as JPG first.
- **Size:** phone photos as they come are fine. Keep each file under about 20 MB. GitHub's hard limit is 100 MB per file.
- **Shape:** the slideshow frame is 3:2 (landscape). Other shapes are shown in full with black bars, never cropped.

---

## Editing text

To edit a file on GitHub, open it, click the ✏️ pencil icon, make the change, then click **Commit changes**.

| What | File |
|---|---|
| Name, headline, bio, interests, email, social links, Substack URL | `src/data/site.ts` |
| Project title, year, summary, description, captions | `src/data/project.ts` |

Blog posts come from Substack automatically: new posts appear within a day thanks to the daily rebuild. To show one right away, go to **Actions → Deploy to GitHub Pages → Run workflow**.

---

## Editing the first chapter

The **Read First Chapter** button on the Projects page opens the chapter. Its text lives in `src/data/first-chapter.md`; edit it with the ✏️ pencil like any other file.

The block between the two `---` lines at the top sets the title and subtitle. Everything below it is the chapter, written in Markdown:

| You type | You get |
|---|---|
| A blank line between paragraphs | A new paragraph |
| `*words*` | *italics* |
| `**words**` | **bold** |
| `## Heading` | A heading inside the chapter |
| `> words` at the start of a line | An indented quote or letter |
| `* * *` on its own line | A centred scene break |
| `- item` on each line | A bulleted list |
| `[page break]` on its own line | Starts a new page, with Previous/Next buttons and "Page 2 of 5" |

Page 1 is at `/projects/first-chapter/`, page 2 at `/projects/first-chapter/2/`, and so on. With no page breaks, the chapter is one scrolling page.

The pages are **unlisted**: they aren't in the menu, the sitemap, or search results. They aren't private, though; anyone with the link can read them.

---

## Using your own domain name

Once this is set up, the site lives at `https://yourdomain.com/` instead of `https://ncummings2017-bit.github.io/nataliecummings-website/`. The repo name disappears from the address, and every link on the site updates automatically.

### 1. Buy the domain

Any registrar works. Good low-cost options with free privacy protection are **Cloudflare Registrar**, **Porkbun** and **Namecheap**. A `.com` is about $10–12 a year.

### 2. Verify the domain with GitHub (recommended)

Verifying protects against someone else pointing your domain at their own GitHub Pages site.

1. Go to GitHub (logged in as the site's account) → profile picture → **Settings → Pages** (this is the *account* settings, not the repo settings).
2. Click **Add a domain**, enter `yourdomain.com`, and GitHub will show you a **TXT record**.
3. Add that TXT record at your registrar's DNS settings (see step 3), wait a few minutes, then click **Verify**.

### 3. Point the domain at GitHub (DNS records)

In your registrar's **DNS settings**, add these records. Delete any existing "parking" `A`/`CNAME` records for `@` or `www` first.

| Type | Name / Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `ncummings2017-bit.github.io` |

- `@` means the bare domain (`yourdomain.com`). Some registrars want it left blank instead.
- The AAAA (IPv6) records are optional but recommended.
- **Cloudflare users:** set each record to **DNS only** (grey cloud), not **Proxied** (orange cloud), otherwise GitHub can't issue the HTTPS certificate.

### 4. Tell GitHub Pages about the domain

1. In the **repo**, go to **Settings → Pages**.
2. Under **Custom domain**, enter `yourdomain.com` and click **Save**.
3. Wait for the green **"DNS check successful"**. This usually takes minutes but can take up to 24 hours while DNS spreads.
4. Tick **Enforce HTTPS** once it's clickable. The certificate can take up to an hour to be issued.

You don't need to add a `CNAME` file to the repo. This site deploys with GitHub Actions, where the setting in step 4 is all that's needed.

### 5. Rebuild the site

Go to **Actions → Deploy to GitHub Pages → Run workflow**. The build reads the new domain from GitHub automatically, so the sitemap and links use `https://yourdomain.com/`.

### Check it worked

- `https://yourdomain.com/` shows the site with a padlock.
- `https://www.yourdomain.com/` redirects to it.
- The old `ncummings2017-bit.github.io/nataliecummings-website/` address redirects too.

### Troubleshooting

- **"DNS check unsuccessful" / site not loading:** DNS can take a while, so wait an hour. Check that the records match the table exactly, and that no old `A` records remain on `@`.
- **"Enforce HTTPS" greyed out:** the certificate isn't ready yet. Wait, or remove and re-add the custom domain to retry. On Cloudflare, make sure the records are **DNS only**.
- **Links or styles broken after switching:** run the workflow again (step 5).
