import { site } from '@data/site';
import { XMLParser } from 'fast-xml-parser';

export interface BlogPost {
  title: string;
  description: string;
  url: string;
  pubDate: Date;
  image?: string;
}

let cache: Promise<BlogPost[]> | undefined;

const text = (v: unknown) =>
  String(typeof v === 'object' && v !== null && '#text' in v ? (v as { '#text': unknown })['#text'] : (v ?? '')).trim();

const HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
  Accept: 'application/rss+xml, application/xml, application/json, text/xml, */*',
};

const byDate = (posts: BlogPost[]) => posts.sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

async function get(url: string) {
  const res = await fetch(url, { headers: HEADERS });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

// Substack's RSS feed.
async function fromRss(base: string): Promise<BlogPost[]> {
  const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '' }).parse(
    await (await get(`${base}/feed`)).text(),
  );
  return [xml?.rss?.channel?.item ?? []].flat().map((item) => ({
    title: text(item.title),
    description: text(item.description),
    url: text(item.link),
    pubDate: new Date(text(item.pubDate)),
    image: item.enclosure?.url as string | undefined,
  }));
}

// Substack sometimes blocks cloud build servers (e.g. GitHub Actions), so fall
// back to a public RSS-to-JSON relay that fetches the same public feed.
async function fromRelay(base: string): Promise<BlogPost[]> {
  const data = (await (
    await get(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(`${base}/feed`)}`)
  ).json()) as { status: string; message?: string; items?: Array<Record<string, any>> };
  if (data.status !== 'ok') throw new Error(data.message ?? 'relay error');
  return (data.items ?? []).map((item) => ({
    title: item.title,
    description: item.description?.replace(/<[^>]*>/g, '').trim() ?? '',
    url: item.link,
    pubDate: new Date(`${item.pubDate.replace(' ', 'T')}Z`),
    image: item.enclosure?.link || item.thumbnail || undefined,
  }));
}

async function fetchPosts(): Promise<BlogPost[]> {
  const base = site.substack.replace(/\/$/, '');
  const errors: string[] = [];
  for (const [name, load] of [
    ['rss', fromRss],
    ['relay', fromRelay],
  ] as const) {
    try {
      const posts = (await load(base)).filter((p) => p.title && p.url);
      if (posts.length) {
        console.info(`[substack] Loaded ${posts.length} posts via ${name}`);
        return byDate(posts);
      }
      errors.push(`${name}: no posts`);
    } catch (error) {
      errors.push(`${name}: ${(error as Error).message}`);
    }
  }
  // Never fail the build because of Substack; just show the empty state.
  console.warn(`[substack] Could not load posts from ${base} (${errors.join('; ')})`);
  return [];
}

// Fetched once per build, at build time.
export const getBlogPosts = () => (cache ??= fetchPosts());
