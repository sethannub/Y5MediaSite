import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Blog articles, recovered from the old WordPress site (19 Oct 2026 switch) and kept at their
// original addresses: /<category>/<file name>, e.g. /wifi/wifi-marketing-for-restaurant-cafes.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    category: z.string().default('wifi'),
  }),
});

export const collections = { blog };
