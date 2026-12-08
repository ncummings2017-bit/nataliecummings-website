import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.string().url() });

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    year: z.number(),
    // e.g. Novel, Short Story, Essay, Poetry
    type: z.string().optional(),
    description: z.string(),
    // Path to an image in public/ (e.g. 'covers/book.jpg'). Omit for a typographic placeholder cover.
    cover: z.string().optional(),
    // Placeholder cover color when no image is provided.
    color: z.string().default('#7a2e2e'),
    links: z.array(link).default([]),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    year: z.number().optional(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    links: z.array(link).default([]),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, projects };
