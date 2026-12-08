import { getCollection } from 'astro:content';

// Drafts are visible in `npm run dev` but excluded from production builds.
const visible = ({ data }: { data: { draft: boolean } }) => !import.meta.env.PROD || !data.draft;

export const getWriting = async () =>
  (await getCollection('writing', visible)).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );

export const getProjects = async () =>
  (await getCollection('projects', visible)).sort((a, b) => a.data.order - b.data.order);

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export const tagSlug = (tag: string) =>
  tag
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
