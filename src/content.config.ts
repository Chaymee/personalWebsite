import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date().optional(),
    status: z.enum(['published', 'under-construction']).default('published'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum([
      'Systems & Mainframe',
      'Distributed Systems & AI',
      'Content & GTM',
      'Making & Homelab',
    ]),
    status: z.enum(['published', 'under-construction']).default('published'),
    tags: z.array(z.string()).default([]),
    year: z.string(),
    featured: z.boolean().default(false),
    link: z.string().optional(),
    repo: z.string().optional(),
  }),
});

export const collections = { blog, projects };
