import { render } from "astro:content";
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { fromHtml } from "hast-util-from-html";
import { toHtml } from "hast-util-to-html";
import { toText } from "hast-util-to-text";
import { SITE, THEME } from "@/config";
import getSortedPosts from "@/utils/getSortedPosts";
import { getPostTitles, getPostUrl } from "@/utils/postTitles";

export async function GET(context: APIContext) {
    const site = context.site ?? new URL(SITE.url);
    const posts = (await getSortedPosts()).slice(0, THEME.postsPerFeed);
    const container = await AstroContainer.create();
    const items = await Promise.all(posts.map(async post => {
        const { Content } = await render(post);
        const title = getPostTitles(post).label;
        const link = getPostUrl(post);
        const article = fromHtml(await container.renderToString(Content), { fragment: true });
        const photo = post.data.photo;
        if (photo) {
            article.children.unshift({
                type: "element", tagName: "img", children: [],
                properties: { src: photo.src, alt: post.data.photo_caption || "" },
            });
        }

        // Feed readers cannot resolve links relative to a local page.
        const pending = [...article.children];
        for (const node of pending) {
            if (node.type !== "element") continue;
            pending.push(...node.children);
            for (const attr of ["src", "href"]) {
                const value = node.properties[attr];
                if (typeof value === "string" && value.startsWith("/")) {
                    node.properties[attr] = new URL(value, site).href;
                }
            }
            if (node.tagName === "img") delete node.properties.srcSet;
        }

        return {
            title,
            link,
            pubDate: post.data.date,
            description: toText(article).trim() || title,
            content: toHtml(article),
        };
    }));
    return rss({
        stylesheet: "/rss/styles.xsl",
        title: SITE.title,
        description: SITE.description,
        site,
        customData: "<language>ru</language>",
        items,
    });
}
