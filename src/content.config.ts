import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const resources = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/resources" }),
  schema: z.object({
    kind: z.enum(["publications", "reports", "newsletters", "stories"]),
    title: z.string(),
    href: z.string(),
    linkLabel: z.string(),
    tag: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { resources };
