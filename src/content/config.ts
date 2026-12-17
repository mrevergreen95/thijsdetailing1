import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    heroImage: z.string().optional(),
    heroImageWidth: z.number().optional(),
    heroImageHeight: z.number().optional(),
    heroImageAlt: z.string().optional(),
  }),
});

export const collections = { blog };
