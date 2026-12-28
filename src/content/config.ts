import { defineCollection, z } from "astro:content";

const resources = defineCollection({
  type: "content",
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
