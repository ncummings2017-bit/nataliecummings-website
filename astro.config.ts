import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';

// brutal-ui sets card/button colours via `style="--color: X;"` attributes. The
// CSP only allows those exact attributes: brutal-ui's palette plus any
// color='...' props used in src/.
const palette: string[] = JSON.parse(
  readFileSync(new URL('./node_modules/@eliancodes/brutal-ui/src/config/colors.json', import.meta.url), 'utf8'),
);
const usedColors = readdirSync(new URL('./src', import.meta.url), { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile() && f.name.endsWith('.astro'))
  .flatMap((f) => [...readFileSync(`${f.parentPath}/${f.name}`, 'utf8').matchAll(/\bcolor=['"]([^'"]+)['"]/g)].map((m) => m[1]));
const styleHashes = [...new Set([...palette, ...usedColors])].map(
  (color) => `sha256-${createHash('sha256').update(`--color: ${color};`).digest('base64')}` as const,
);

// SITE and BASE are set automatically by the GitHub Pages workflow
// (.github/workflows/deploy.yml), so this works in any repo/owner and with
// a custom domain. Locally they default to the root.
export default defineConfig({
  site: process.env.SITE || 'http://localhost:4321',
  base: process.env.BASE || '/',
  trailingSlash: 'ignore',
  // Unlisted pages are kept out of the sitemap.
  integrations: [sitemap({ filter: (page) => !/\/projects\/[^/]+\/chapter\//.test(page) })],
  // Content-Security-Policy <meta> tag (GitHub Pages can't send headers).
  // Astro hashes its own scripts/styles; images may only come from this site
  // and Substack's CDN.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://substackcdn.com https://*.substack.com https://substack-post-media.s3.amazonaws.com",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
      styleDirective: { resources: ["'self'", "'unsafe-hashes'"], hashes: styleHashes },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
