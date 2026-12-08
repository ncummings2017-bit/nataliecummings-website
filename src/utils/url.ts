// Prefixes a site-relative path with the configured base path, so links work
// both on <user>.github.io/<repo>/ and on a custom domain.
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

export const url = (path = '') => `${base}${path.replace(/^\//, '')}`;

export const absoluteUrl = (path: string, site: URL | undefined) =>
  new URL(url(path), site ?? 'http://localhost:4321');
