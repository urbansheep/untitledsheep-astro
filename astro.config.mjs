import { defineConfig } from "astro/config";

import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

export default defineConfig({
    site: "https://untitled.urbansheep.com",
    compressHTML: true,
    integrations: [
        sitemap({
            entryLimit: 5000,
        }),
    ],
    redirects: {
        "/archive/1": "/archive/",
    },
    output: "static",
    adapter: vercel({
        excludeFiles: [
            "./var/data/front-page-posts.json",
            "./var/data/processed-posts.json",
            "./var/data/delete-posts.json",
        ],
    }),
    vite: {
        optimizeDeps: {
            exclude: ["@resvg/resvg-js"],
        },
    },
});
