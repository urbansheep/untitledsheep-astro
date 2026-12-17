import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fromHtml } from "hast-util-from-html";
import { toText } from "hast-util-to-text";
import { slugify } from "../../src/utils/slugify.js";
import { hasTimedSource } from "./migrations.mjs";
import { compareContent, content, extract, rubrics } from "./content.mjs";

function find(node, tag) {
    if (node.tagName === tag) return node;
    for (const child of node.children ?? []) {
        const match = find(child, tag);
        if (match) return match;
    }
}

export function checkBuild(posts, root = resolve(".vercel/output/static")) {
    const findings = [];
    const site = "https://untitled.urbansheep.com";
    function local(url, route) {
        const target = new URL(url, site + route);
        if (target.origin !== site) return null;
        const file = resolve(root, "." + decodeURIComponent(target.pathname));
        if (file !== root && !file.startsWith(root + sep)) throw Error("Invalid local path");
        return file;
    }
    const page = route => local(route + "index.html", "/");
    if (!existsSync(page("/"))) throw Error("Missing static output. Run npm run build first.");
    for (const tag of rubrics(posts)) {
        if (!existsSync(page("/tagged/" + slugify(tag) + "/"))) {
            findings.push({ kind: "built-rubric", detail: tag });
        }
    }
    for (const post of posts) {
        if (!post.published) continue;
        const route = "/post/" + post.file.slice(0, -3) + "/";
        const add = (kind, detail) => findings.push({ id: post.id, file: post.file, kind, detail });
        if (!existsSync(page(route))) {
            add("built-post", route);
            continue;
        }
        const tree = fromHtml(readFileSync(page(route), "utf8"));
        const article = find(tree, "article");
        if (!article) {
            add("built-article", route);
            continue;
        }
        const title = find(article, "h1");
        const source = content(post);
        const rendered = extract(article);
        if (hasTimedSource(post, source) && !hasTimedSource(post, rendered)) add("built-tweet-time", post.date);
        if ((rendered.links.has("/ask") || rendered.links.has("/ask/")) && !existsSync(page("/ask/"))) {
            add("built-target", "/ask/");
        }
        // A generated heading must never count as proof that the body survived.
        if (title) {
            const children = article.children.filter(node => node !== title);
            rendered.text = toText({ ...article, children });
        }
        const optimized = [...source.media].filter(url => url.startsWith("@/assets/"));
        for (const url of optimized) source.media.delete(url);
        const needed = optimized.length + Number(!!post.metadata.photo && post.form === "photo");
        if ([...rendered.media].filter(url => url.startsWith("/_astro/")).length < needed) {
            add("built-image", "Missing optimized media");
        }
        for (const issue of compareContent(post, source, rendered, title ? toText(title).trim().replace(/^→\s*/, "") : "")) {
            findings.push({ ...issue, kind: "built-" + issue.kind });
        }
        if (/!\[[^\]]*\]\([^)]+\)/.test(rendered.text)) add("built-markdown", "Unrendered image");
        for (const url of rendered.media) {
            const file = local(url, route);
            if (file && (!existsSync(file) || !statSync(file).isFile())) add("built-asset", url);
        }
        const pageLinks = extract(tree).links;
        for (const tag of post.tags) {
            if (!pageLinks.has("/tagged/" + slugify(tag) + "/")) add("built-tag", tag);
        }
        for (const url of pageLinks) {
            const file = local(url, route);
            if (file?.startsWith(root + sep + "media" + sep) && (!existsSync(file) || !statSync(file).isFile())) {
                add("built-asset", url);
            }
            if (file?.startsWith(root + sep + "post" + sep) && !existsSync(resolve(file, "index.html"))) {
                add("built-target", url);
            }
        }
    }
    return findings;
}
