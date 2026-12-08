import { type CollectionEntry, getCollection } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/projects/*/*.{jpg,jpeg,png,webp,avif,gif,svg,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

/** Published projects: lowest `order` first, then newest `year`, then title. */
export const getProjects = async () =>
  (await getCollection('projects', (p) => !p.data.draft)).sort(
    (a, b) =>
      (a.data.order ?? Number.POSITIVE_INFINITY) - (b.data.order ?? Number.POSITIVE_INFINITY) ||
      (b.data.year ?? 0) - (a.data.year ?? 0) ||
      a.data.title.localeCompare(b.data.title),
  );

/** Images in a project's folder, in file-name order. */
export const projectImages = (id: string) =>
  Object.keys(imageModules)
    .filter((path) => path.split('/').at(-2) === id)
    .sort()
    .map((path) => imageModules[path].default);

/** The project's chapter.md, if it has one. */
export const getChapter = async (id: string) => (await getCollection('chapters')).find((chapter) => chapter.id === id);
