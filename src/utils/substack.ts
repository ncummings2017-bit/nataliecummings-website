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

async function fetchPosts(): Promise<BlogPost[]> {
  const feedUrl = `${site.substack.replace(/\/$/, '')}/feed`;
  try {
    const res = await fetch(feedUrl);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '' }).parse(await res.text());
    const items = [xml?.rss?.channel?.item ?? []].flat();
    return items
      .map((item) => ({
        title: text(item.title),
        description: text(item.description),
        url: text(item.link),
        pubDate: new Date(text(item.pubDate)),
        image: item.enclosure?.url as string | undefined,
      }))
      .sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());
  } catch (error) {
    // Never fail the build because of Substack; just show the empty state.
    console.warn(`[substack] Could not load ${feedUrl}: ${(error as Error).message}`);
    return [];
  }
}

// Fetched once per build, at build time.
export const getBlogPosts = () => (cache ??= fetchPosts());
