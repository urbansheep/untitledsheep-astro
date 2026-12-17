import fs from "node:fs/promises";
import path from "node:path";
import { parseDocument } from "yaml";
import { comparePosts, parsePost } from "./archive/content.mjs";

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");
const REPORT_PATH = path.join(process.cwd(), "docs", "REPORT-tweet-transformation.md");

const DRY_RUN = process.argv.includes("--dry-run");
const ONLY_IDS = new Set();
for (const arg of process.argv.slice(2)) {
    if (arg === "--dry-run") continue;
    if (!/^--id=\d+(,\d+)*$/.test(arg)) throw Error("Expected --id=123,456 or --dry-run");
    for (const id of arg.slice(5).split(",")) ONLY_IDS.add(id);
}

// Regexes
const TWEET_ID_REGEX = /\b(?:twitter|x)\.com\/(?:\w+\/)*status(?:es)?\/(\d+)/gi;
const TWITTER_LINK_REGEX = /<a\s+[^>]*href=["'](https?:\/\/(?:www\.)?(?:twitter|x)\.com\/[^"']*)["'][^>]*>(.*?)<\/a>/gi;

const VIA_TWITTER_REGEX =
    /\(\s*via\s+(?:\s*<a[^>]*twitter[^>]*>[^<]*?\/\s*urbansheep[^<]*<\/a>\s*|<a[^>]*twitter[^>]*>[^<]*<\/a>\s*\/\s*urbansheep|Twitter\s*\/\s*urbansheep)\s*\)/gi;
const VIA_PARENS_REGEX = /\(\s*via[^)]*\)/gi;
const VIA_PLAIN_REGEX = /\bvia\s+twitter\/\S+/gi;

const URBANSHEEP_PREFIX_IN_P = /<p>\s*urbansheep:\s*/i;

// Icons used to mark transformed posts
const ICON_SYMBOLS = "¶☭🐠★∞#✶✷✸✹✺✽✿☮❼⌘";
const ICON_SET = new Set(ICON_SYMBOLS);

// Helpers
const extractFrontmatter = (raw) => {
    const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
    if (!match) return { frontmatter: "", body: raw };
    return { frontmatter: match[1], body: raw.slice(match[0].length) };
};

const hasIconAnchor = (body) => {
    // Check if the last <a> tag contains only an icon character
    const links = [...body.matchAll(/<a\s+[^>]*>([^<]*)<\/a>/g)];
    if (links.length === 0) return false;
    const lastLinkText = links[links.length - 1][1].trim();
    return ICON_SET.has(lastLinkText);
};

const getFirstTwitterUrl = (body, frontmatterData) => {
    // Try from body links first
    const links = [...body.matchAll(TWITTER_LINK_REGEX)];
    if (links.length > 0) {
        // Prefer the last link (usually the anchor)
        const lastLink = links[links.length - 1];
        return lastLink[1].replace(/^http:/, "https:");
    }
    // Fall back to linkurl
    if (frontmatterData.linkurl && /twitter\.com/i.test(frontmatterData.linkurl)) {
        return frontmatterData.linkurl.replace(/^http:/, "https:");
    }
    return null;
};

const stripTwitterLinks = (body) => body.replace(TWITTER_LINK_REGEX, "").trim();

const cleanViaText = (body) =>
    body
        .replace(VIA_TWITTER_REGEX, "")
        .replace(VIA_PARENS_REGEX, "")
        .replace(VIA_PLAIN_REGEX, "")
        .replace(/\s{2,}/g, " ")
        .trim();

const stripUrbansheepPrefixInBody = (body) =>
    body.replace(/<p>urbansheep:\s*/gi, "<p>");

const normalizeSpacing = (body) =>
    body
        .replace(/\s+<\/p>/g, "</p>")
        .replace(/<p>\s+<\/p>/g, "")
        .replace(/<p>\s*<p>/g, "<p>")
        .replace(/<\/p>\s*<\/p>/g, "</p>")
        .replace(/<p>\s*$/gm, "")
        .replace(/^\s*<p>/gm, "<p>")
        .replace(/\n{3,}/g, "\n\n")
        .trim();

const appendAnchor = (body, url, icon) => {
    const cleaned = body.trim();
    if (!cleaned.endsWith("</p>")) {
        return `${cleaned}\n<p><a href="${url}">${icon}</a></p>`;
    }
    // Append inside the last paragraph or as a new paragraph
    const lastPIndex = cleaned.lastIndexOf("<p>");
    const lastCloseP = cleaned.lastIndexOf("</p>");
    if (lastPIndex < lastCloseP) {
        // Insert before closing </p>
        const before = cleaned.slice(0, lastCloseP).trimEnd();
        const after = cleaned.slice(lastCloseP);
        return `${before} <a href="${url}">${icon}</a>${after}`;
    }
    return `${cleaned}\n<p><a href="${url}">${icon}</a></p>`;
};

const stripUrbansheepPrefix = (text) =>
    text.replace(/^urbansheep:\s*/i, "").trim();

const shouldProcess = (raw) =>
    /twitter\.com\//i.test(raw) || /urbansheep:/i.test(raw) || /via\s+(Twitter|twitter)/i.test(raw);

const plan = (inputs) => {
    const changes = new Map();
    const report = [];
    const stats = {
        total: 0,
        skippedAlreadyTransformed: 0,
        skippedMultiTweet: 0,
        skippedNoMatch: 0,
        transformedRegularVia: 0,
        transformedLinkToRegular: 0,
        transformedRegularTitleVia: 0,
        transformedOther: 0,
        tagsAdded: 0,
        errors: [],
    };

    report.push("# Tweet Transformation Report");
    report.push("");
    report.push(`Generated: ${new Date().toISOString()}`);
    report.push(`Dry Run: ${DRY_RUN ? "yes" : "no"}`);
    report.push(`Only IDs: ${ONLY_IDS.size ? [...ONLY_IDS].join(", ") : "none"}`);
    report.push("");

    for (const [file, raw] of inputs) {
        if (!shouldProcess(raw)) continue;

        const { frontmatter, body } = extractFrontmatter(raw);
        const document = parseDocument(frontmatter);
        if (document.errors.length) throw Error(file + ": invalid YAML");
        const frontmatterData = document.toJS({ maxAliasCount: 0 });

        if (ONLY_IDS.size && !ONLY_IDS.has(String(frontmatterData.id))) continue;

        stats.total++;
        const id = frontmatterData.id || "";
        const fileName = `${file} (id: ${id})`;

        // Include linkurl in frontmatter as well as links in the body.
        const tweetIds = new Set(Array.from(raw.matchAll(TWEET_ID_REGEX), match => match[1]));
        if (tweetIds.size > 1) {
            stats.skippedMultiTweet++;
            continue;
        }

        // Skip if already has an icon anchor (already transformed)
        if (hasIconAnchor(body)) {
            stats.skippedAlreadyTransformed++;
            continue;
        }

        const form = (frontmatterData.form || "regular").toLowerCase();
        const title = String(frontmatterData.title ?? "");
        const hasTitle = title.trim().length > 0;
        const isTwitterLinkUrl =
            frontmatterData.linkurl && /twitter\.com/i.test(frontmatterData.linkurl);
        const hasUrbansheepPrefix = URBANSHEEP_PREFIX_IN_P.test(body);
        const hasViaTwitter = [VIA_TWITTER_REGEX, VIA_PARENS_REGEX, VIA_PLAIN_REGEX].some(pattern => body.search(pattern) !== -1);

        // Determine if this is a link post that should become regular
        const isLinkToRegular = form === "link" && isTwitterLinkUrl;

        // Determine if this is a regular post with via text (with or without prefix)
        const isRegularVia = form === "regular" && hasUrbansheepPrefix && hasViaTwitter;

        // Determine if this is a regular post with via text but NO prefix (via-only)
        const isRegularViaOnly = form === "regular" && !hasUrbansheepPrefix && hasViaTwitter;

        // Determine if this is a regular post with title and via
        const isRegularTitleVia = form === "regular" && hasTitle && hasUrbansheepPrefix && hasViaTwitter;

        // Determine if this is a regular post with title but NO prefix (via-only)
        const isRegularTitleViaOnly = form === "regular" && hasTitle && !hasUrbansheepPrefix && hasViaTwitter;

        let modifiedBody = body;
        let twitterUrl = getFirstTwitterUrl(body, frontmatterData);

        if (isLinkToRegular) {
            // Transform link → regular
            stats.transformedLinkToRegular++;

            // Get the twitter URL from linkurl if not found in body
            if (!twitterUrl && frontmatterData.linkurl) {
                twitterUrl = frontmatterData.linkurl.replace(/^http:/, "https:");
            }

            // Remove existing twitter links from body
            modifiedBody = stripTwitterLinks(modifiedBody);

            // If body is empty, populate it from title
            const bodyContent = modifiedBody.replace(/<p>\s*<\/p>/g, "").trim();
            if (!bodyContent && hasTitle) {
                const text = stripUrbansheepPrefix(title);
                modifiedBody = `<p>${text}</p>`;
            }

            // Update frontmatter: set form=regular, remove linkurl, clear title
            document.set("form", "regular");
            document.delete("linkurl");
            document.set("title", null);

            // Add 🐠 anchor
            if (twitterUrl) {
                modifiedBody = appendAnchor(modifiedBody, twitterUrl, "🐠");
            }

            report.push(`- [LINK→REG] ${fileName} — converted link post to regular, added 🐠 icon`);
        } else if (isRegularVia || isRegularViaOnly || isRegularTitleVia || isRegularTitleViaOnly) {
            // Transform regular post with via text
            const hasPrefix = isRegularVia || isRegularTitleVia;
            const icon = (isRegularTitleVia || isRegularTitleViaOnly) ? "¶" : "☭";

            if (isRegularTitleVia || isRegularTitleViaOnly) {
                stats.transformedRegularTitleVia++;
            } else {
                stats.transformedRegularVia++;
            }

            // Get twitter URL
            if (!twitterUrl) {
                twitterUrl = getFirstTwitterUrl(body, frontmatterData);
            }

            // Strip prefix (if present) and via text
            if (hasPrefix) {
                modifiedBody = stripUrbansheepPrefixInBody(modifiedBody);
            }
            modifiedBody = cleanViaText(modifiedBody);
            modifiedBody = stripTwitterLinks(modifiedBody);
            modifiedBody = normalizeSpacing(modifiedBody);

            // Add anchor
            if (twitterUrl) {
                modifiedBody = appendAnchor(modifiedBody, twitterUrl, icon);
            }

            // Clear title if present
            if (hasTitle) {
                document.set("title", null);
            }

            const suffix = (isRegularTitleVia || isRegularTitleViaOnly) ? "+TITLE" : (isRegularViaOnly || isRegularTitleViaOnly) ? "+VIAONLY" : "";
            report.push(`- [REG${suffix}] ${fileName} — cleaned via text, added ${icon} icon`);
        } else if (hasUrbansheepPrefix) {
            // Simple prefix removal (no via)
            stats.transformedOther++;
            modifiedBody = stripUrbansheepPrefixInBody(modifiedBody);
            modifiedBody = normalizeSpacing(modifiedBody);

            report.push(`- [PREFIX] ${fileName} — removed urbansheep: prefix`);
        } else {
            stats.skippedNoMatch++;
            continue;
        }

        const tweetTag = "твиты";
        if ((isLinkToRegular || isRegularVia || isRegularViaOnly || isRegularTitleVia || isRegularTitleViaOnly)
            && !frontmatterData.tags?.includes(tweetTag)) {
            if (frontmatterData.tags) document.addIn(["tags"], tweetTag);
            else document.set("tags", [tweetTag]);
            stats.tagsAdded++;
            report.push("  → Added tag: " + tweetTag);
        }
        const updatedFm = document.toString({ indent: 4, lineWidth: 0 }).trimEnd();

        // Normalize final body
        const finalBody = normalizeSpacing(modifiedBody);
        const rebuilt = `---\n${updatedFm}\n---\n\n${finalBody}\n`;

        if (raw !== rebuilt) changes.set(file, rebuilt);
    }

    // Summary
    report.push("");
    report.push("---");
    report.push("## Summary");
    report.push("");
    report.push(`Total posts with Twitter content: ${stats.total}`);
    report.push(`Skipped (multiple tweets): ${stats.skippedMultiTweet}`);
    report.push(`Skipped (already transformed): ${stats.skippedAlreadyTransformed}`);
    report.push(`Skipped (no matching pattern): ${stats.skippedNoMatch}`);
    report.push("");
    report.push("### Transformations Applied:");
    report.push(`- Link→Regular (🐠): ${stats.transformedLinkToRegular}`);
    report.push(`- Regular+Via (☭): ${stats.transformedRegularVia}`);
    report.push(`- Regular+Title+Via (¶): ${stats.transformedRegularTitleVia}`);
    report.push(`- Prefix only: ${stats.transformedOther}`);
    report.push(`- Tags added: ${stats.tagsAdded}`);
    report.push("");
    if (stats.errors.length > 0) {
        report.push("### Errors:");
        for (const err of stats.errors) {
            report.push(`- ${err}`);
        }
    }

    return { changes, report: report.join("\n") };
};

const run = async () => {
    const inputs = new Map();
    const missing = new Set(ONLY_IDS);
    for (const entry of await fs.readdir(BLOG_DIR, { withFileTypes: true })) {
        if (!entry.name.endsWith(".md")) continue;
        if (!entry.isFile()) throw Error("Unexpected entry " + entry.name);
        const raw = await fs.readFile(path.join(BLOG_DIR, entry.name), "utf8");
        if (ONLY_IDS.size) {
            const id = String(parsePost(entry.name, raw).id);
            if (!ONLY_IDS.has(id)) continue;
            if (!missing.delete(id)) throw Error("Duplicate post ID " + id);
        }
        inputs.set(entry.name, raw);
    }
    if (missing.size) throw Error("Unknown post IDs: " + [...missing].join(", "));
    const { changes, report } = plan(inputs);
    const issues = [];
    for (const [file, rebuilt] of changes) {
        issues.push(...comparePosts(parsePost(file, inputs.get(file)), parsePost(file, rebuilt)));
    }
    for (const file of plan(changes).changes.keys()) issues.push({ file, kind: "non-idempotent" });
    if (DRY_RUN) console.log(report);
    if (issues.length) throw Error("No files written. Archive check failed: " + JSON.stringify(issues));
    if (DRY_RUN || !changes.size) return;
    for (const file of changes.keys()) {
        if (await fs.readFile(path.join(BLOG_DIR, file), "utf8") !== inputs.get(file)) {
            throw Error("Post changed during validation: " + file);
        }
    }
    for (const [file, rebuilt] of changes) await fs.writeFile(path.join(BLOG_DIR, file), rebuilt);
    await fs.writeFile(REPORT_PATH, report);
    console.log(`Report written to ${REPORT_PATH}`);
};

run().catch((error) => {
    console.error(error);
    process.exit(1);
});
