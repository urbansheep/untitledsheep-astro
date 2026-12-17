import { isDeepStrictEqual } from "node:util";
import { applyMigrations, archivedImage, hasLocalCopies, hasTimedSource } from "./migrations.mjs";
import { parse } from "yaml";
import { postTree } from "../../src/utils/postTree.js";
import { fromHtml } from "hast-util-from-html";
import { toText } from "hast-util-to-text";

const words = text => text.normalize("NFC").toLowerCase().match(/[\p{L}\p{M}\p{N}]+|\p{Extended_Pictographic}/gu) ?? [];
const tweet = /^https?:\/\/(?:www\.|mobile\.)?(?:twitter|x)\.com\/(?:\w+\/)*status(?:es)?\/(\d+)(?:[/?#]|$)/i;
const canonical = url => tweet.test(url) ? url.replace(/^http:/i, "https:") : url;

export function parsePost(file, source) {
    const match = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?$(.*)/ms.exec(source);
    if (!match || match.index !== 0) throw Error("missing frontmatter");
    const { id, date, tags = [], title, form, linkurl, ...metadata } = parse(match[1], {
        schema: "core", maxAliasCount: 0, logLevel: "error",
    });
    if (!Number.isSafeInteger(id) || !Number.isFinite(Date.parse(date)) || typeof form !== "string" ||
        !Array.isArray(tags) || tags.some(t => !["string", "number"].includes(typeof t)) ||
        (linkurl != null && typeof linkurl !== "string") || (metadata.isDraft != null && typeof metadata.isDraft !== "boolean")) {
        throw Error("invalid frontmatter");
    }
    return { file, id, date, form, metadata, tags: new Set(tags.map(String)), title: String(title ?? ""),
        linkurl, body: match[2], published: !metadata.isDraft && Date.parse(date) <= Date.now() };
}

export function extract(tree) {
    const links = new Set(), media = new Set(), anchors = [];
    function visit(node) {
        const p = node.properties ?? {};
        if (node.tagName === "a" && p.href) {
            links.add(p.href);
            anchors.push(node);
        }
        for (const url of [p.src, p.poster, node.tagName === "object" && p.data]) {
            if (url) media.add(url);
        }
        for (const child of node.children ?? []) visit(child);
    }
    visit(tree);
    return { links, media, anchors, tree, text: toText(tree) };
}

export function content(post) {
    const result = extract(postTree(post.body));
    if (post.linkurl) result.links.add(post.linkurl);
    return result;
}

function bodyWords(text) {
    return words(text.replace(/^\s*urbansheep:\s*/i, "")
        .replace(/\(?via\s+Twitter(?:\s*\/\s*urbansheep)?\s*[:)]?\s*$/i, ""));
}

function retainsTitle(title, target, currentTitle) {
    if (!title || title === currentTitle) return true;
    let remaining = title.replace(/^\s*urbansheep:\s*/i, "").trim();
    for (const url of target.links) {
        const id = url.match(tweet)?.[1];
        if (!id) continue;
        if (remaining === id || remaining === "urbansheep/" + id) return true;
        if (remaining.startsWith(id + " (") && remaining.endsWith(")")) {
            remaining = remaining.slice(id.length + 2, -1);
            break;
        }
        if (remaining.endsWith("("+id+")")) remaining = remaining.slice(0, -id.length - 2);
    }
    const decoded = toText(fromHtml(remaining.replaceAll("<", "&lt;"), { fragment: true }));
    const needle = words(decoded).join(" ");
    return needle !== "" && [target.text, currentTitle].some(t =>
        (" " + words(t).join(" ") + " ").includes(" " + needle + " "));
}

export function compareContent(post, before, after, currentTitle) {
    const findings = [];
    const add = (kind, detail) => findings.push({ id: post.id, file: post.file, kind, detail });
    for (const kind of ["links", "media"]) {
        const targets = new Set([...after[kind]].map(canonical));
        for (const url of before[kind]) {
            if (!targets.has(canonical(url))) add(kind === "links" ? "link" : "media", url);
        }
    }
    if (!retainsTitle(post.title, after, currentTitle)) add("title", post.title);
    const original = bodyWords(before.text);
    let i = 0;
    for (const token of bodyWords(after.text)) if (token === original[i]) i++;
    if (i < original.length) add("text", original.slice(i, i + 10).join(" "));
    return findings;
}

export function comparePosts(a, b, migrations = []) {
    const findings = [];
    const add = (kind, detail) => findings.push({ id: a.id, file: a.file, kind, detail });
    if (a.id !== b.id) add("id", b.id);
    if (a.file !== b.file) add("slug", b.file);
    if (a.date !== b.date) add("date", a.date);
    if (a.form !== b.form && !(a.form === "link" && b.form === "regular" && tweet.test(a.linkurl))) {
        add("form", a.form);
    }
    for (const [key, value] of Object.entries(a.metadata)) {
        if (!isDeepStrictEqual(value, b.metadata[key])) add("metadata", key);
    }
    if (a.published && !b.published) add("unpublished", a.file);
    for (const tag of a.tags) if (!b.tags.has(tag)) add("tag", tag);
    if (hasLocalCopies(a.id) || archivedImage(a.id) || a.title !== b.title || a.body !== b.body || a.linkurl !== b.linkurl) {
        const before = content(a), after = content(b);
        if (hasTimedSource(a, before) && !hasTimedSource(b, after)) add("tweet-time", a.date);
        applyMigrations(a, before, after, migrations);
        findings.push(...compareContent(a, before, after, b.title));
    }
    return findings;
}

export function indexPosts(posts) {
    const index = new Map();
    for (const p of posts) {
        if (index.has(p.id)) throw Error("duplicate ID " + p.id + " in " + p.file);
        index.set(p.id, p);
    }
    return index;
}

export function rubrics(posts) {
    const tags = new Set();
    for (const p of posts) if (p.published) for (const tag of p.tags) tags.add(tag);
    return tags;
}

export function compareArchives(before, after, migrations = []) {
    const current = indexPosts(after);
    const findings = [];
    for (const [id, p] of indexPosts(before)) {
        if (current.has(id)) findings.push(...comparePosts(p, current.get(id), migrations));
        else findings.push({ id, file: p.file, kind: "post", detail: "missing" });
    }
    const tags = rubrics(after);
    for (const tag of rubrics(before)) if (!tags.has(tag)) findings.push({ kind: "rubric", detail: tag });
    return findings;
}

export function checkPhotos(posts, assets) {
    return posts.filter(p => p.form === "photo" && !assets.has(p.metadata.photo))
        .map(({ id, file, metadata }) => ({
            id, file, kind: "missing-photo", detail: metadata.photo || "Missing local photo field",
        }));
}
