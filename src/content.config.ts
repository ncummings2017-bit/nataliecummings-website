import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each project is a folder in src/content/projects/. The folder name becomes
// the project's address, e.g. src/content/projects/my-book/ -> /projects/my-book/.
const base = './src/content/projects';
const folderName = ({ entry }: { entry: string }) => entry.split('/')[0];

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base, generateId: folderName }),
  schema: z.object({
    title: z.string(),
    year: z.number().optional(),
    summary: z.string(),
    captions: z.array(z.string()).default([]),
    order: z.number().optional(),
    draft: z.boolean().default(false),
    chapterButton: z.string().default('Read First Chapter'),
  }),
});

const chapters = defineCollection({
  loader: glob({ pattern: '*/chapter.md', base, generateId: folderName }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
  }),
});

export const collections = { projects, chapters };
