import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blogCollection = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
    schema: ({ image }) =>
        z.object({
            isDraft: z.boolean().default(false),
            id: z.number(),
            form: z.enum([
                "regular",
                "link",
                "quote",
                "photo",
                "photogallery",
                "video",
                "audio",
                "chat",
            ]),
            title: z.union([z.string(), z.null()]).optional(),
            tags: z.array(z.union([z.string(), z.number()])).optional(),
            date: z.date().transform((str) => new Date(str)),
            tumblr: z.union([z.string(), z.null()]).optional(),
            photo_original_url: z.union([z.string(), z.null()]).optional(),
            photo: image().optional(),
            photo_caption: z.union([z.string(), z.null()]).optional(),
            photo_source: z.union([z.string(), z.null()]).optional(),
            photo_source_url: z.union([z.string(), z.null()]).optional(),
            photo_source_title: z.union([z.string(), z.null()]).optional(),
            linkurl: z.union([z.string(), z.null()]).optional(),
        }),
});

export const collections = {
    blog: blogCollection,
};
