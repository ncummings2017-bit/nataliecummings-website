import rss from '@astrojs/rss';
import { site } from '@data/site';
import { getWriting } from '@utils/content';
import { absoluteUrl } from '@utils/url';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const entries = await getWriting();
  return rss({
    title: `${site.name} — Writing`,
    description: site.description,
    site: absoluteUrl('', context.site),
    items: entries.map((entry) => ({
      title: entry.data.title,
      pubDate: entry.data.pubDate,
      description: entry.data.description,
      link: absoluteUrl(`writing/${entry.id}/`, context.site).href,
    })),
    customData: '<language>en-us</language>',
  });
}
