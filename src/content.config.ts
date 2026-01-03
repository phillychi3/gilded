import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      published: z.date(),
      updatedDate: z.date().optional(),
      tags: z.array(z.string()).optional().default([]),
      category: z.string().optional().nullable().default(""),
      cover: z.string().optional().default(""),
    }),
});

export const collections = { blog };
