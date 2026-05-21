import fs from "node:fs/promises";
import path from "node:path";

const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");
const REPORT_PATH = path.join(process.cwd(), "docs", "REPORT-tweet-transformation.md");

const DRY_RUN = process.argv.includes("--dry-run");
const ONLY_IDS = new Set(
    process.argv
        .filter((arg) => arg.startsWith("--id="))
        .flatMap((arg) => arg.replace("--id=", "").split(","))
        .filter(Boolean)
        .map((id) => id.trim())
);

// Regexes
const TWITTER_LINK_REGEX = /<a\s+[^>]*href=["'](https?:\/\/(?:www\.)?(?:twitter|x)\.com\/[^"']*)["'][^>]*>(.*?)<\/a>/gi;

const VIA_TWITTER_REGEX =
    /\(\s*via\s+(?:\s*<a[^>]*twitter[^>]*>[^<]*?\/\s*urbansheep[^<]*<\/a>\s*|<a[^>]*twitter[^>]*>[^<]*<\/a>\s*\/\s*urbansheep|Twitter\s*\/\s*urbansheep)\s*\)/gi;
const VIA_PARENS_REGEX = /\(\s*via[^)]*\)/gi;
const VIA_PLAIN_REGEX = /\bvia\s+twitter\/\S+/gi;

const URBANSHEEP_PREFIX_IN_P = /<p>\s*urbansheep:\s*/i;

// Icons used to mark transformed posts
const ICON_SYMBOLS = "¶☭🐠★∞#✶✷✸✹✺✽✿☮❼⌘";
const ICON_SET = new Set(ICON_SYMBOLS.split(""));

// Helpers
const extractFrontmatter = (raw) => {
    const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
    if (!match) return { frontmatter: "", body: raw };
    return { frontmatter: match[1], body: raw.slice(match[0].length) };
};

const parseFrontmatter = (frontmatter) => {
    const lines = frontmatter.split("\n");
    const data = {};
    for (const line of lines) {
        const match = line.match(/^(\w+):\s*(.*)$/);
        if (match) {
            data[match[1]] = match[2];
        }
    }
    return data;
};

const parseTags = (frontmatter) => {
    const match = frontmatter.match(/^tags:\s*(.*)$/m);
    if (!match) return null;
    const inlineValue = match[1].trim();
    if (inlineValue && !inlineValue.startsWith("-")) {
        if (inlineValue.startsWith("[")) {
            return inlineValue
                .replace(/[\[\]]/g, "")
                .split(",")
                .map((t) => t.trim().replace(/^["']|["']$/g, ""))
                .filter(Boolean);
        }
        return [inlineValue.replace(/^["']|["']$/g, "")];
    }
    const startIndex = match.index + match[0].length;
    const lines = frontmatter.slice(startIndex).split("\n");
    const tags = [];
    for (const line of lines) {
        if (!/^\s+-\s+/.test(line)) break;
        tags.push(line.replace(/^\s+-\s+/, "").trim().replace(/^"|"$/g, ""));
    }
    return tags;
};

const removeTagsBlock = (frontmatter) => {
    const lines = frontmatter.split("\n");
    const output = [];
    let skipping = false;
    for (const line of lines) {
        if (!skipping && line.startsWith("tags:")) {
            skipping = true;
            continue;
        }
        if (skipping) {
            if (/^\s+-/.test(line)) continue;
            skipping = false;
        }
        output.push(line);
    }
    return output.join("\n").trim();
};

const buildTagsBlock = (tags) => ["tags:", ...tags.map((t) => `    - ${t}`)].join("\n");

const updateTags = (frontmatter, tags) => {
    const cleaned = removeTagsBlock(frontmatter);
    return `${cleaned}\n${buildTagsBlock(tags)}`.trim();
};

const hasIconAnchor = (body) => {
    // Check if the last <a> tag contains only an icon character
    const links = [...body.matchAll(/<a\s+[^>]*>([^<]*)<\/a>/g)];
    if (links.length === 0) return false;
    const lastLinkText = links[links.length - 1][1].trim();
    return lastLinkText.length === 1 && ICON_SET.has(lastLinkText);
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

const run = async () => {
    const files = await fs.readdir(BLOG_DIR);
    const report = [];
    const stats = {
        total: 0,
        skippedAlreadyTransformed: 0,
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

    for (const file of files) {
        if (!file.endsWith(".md")) continue;
        const fullPath = path.join(BLOG_DIR, file);
        const raw = await fs.readFile(fullPath, "utf-8");

        if (!shouldProcess(raw)) continue;

        const { frontmatter, body } = extractFrontmatter(raw);
        const frontmatterData = parseFrontmatter(frontmatter);

        if (ONLY_IDS.size && !ONLY_IDS.has(String(frontmatterData.id))) continue;

        stats.total++;
        const id = frontmatterData.id || "";
        const fileName = `${file} (id: ${id})`;

        // Skip if already has an icon anchor (already transformed)
        if (hasIconAnchor(body)) {
            stats.skippedAlreadyTransformed++;
            continue;
        }

        const form = (frontmatterData.form || "regular").toLowerCase();
        const title = frontmatterData.title || "";
        const hasTitle = title.trim().length > 0;
        const isTwitterLinkUrl =
            frontmatterData.linkurl && /twitter\.com/i.test(frontmatterData.linkurl);
        const hasUrbansheepPrefix = URBANSHEEP_PREFIX_IN_P.test(body);
        const hasViaTwitter = VIA_TWITTER_REGEX.test(body) || VIA_PARENS_REGEX.test(body) || VIA_PLAIN_REGEX.test(body);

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
        let modifiedFm = frontmatter;
        let transformType = null;
        let twitterUrl = getFirstTwitterUrl(body, frontmatterData);

        if (isLinkToRegular) {
            // Transform link → regular
            transformType = "link-to-regular";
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
                const text = stripUrbansheepPrefix(title.replace(/^["']|["']$/g, ""));
                modifiedBody = `<p>${text}</p>`;
            }

            // Update frontmatter: set form=regular, remove linkurl, clear title
            modifiedFm = modifiedFm
                .replace(/^(form:\s*).+/m, "$1regular")
                .replace(/^linkurl:.*\n?/m, "")
                .replace(/^(title:\s*).+/m, "$1");

            // Add 🐠 anchor
            if (twitterUrl) {
                modifiedBody = appendAnchor(modifiedBody, twitterUrl, "🐠");
            }

            report.push(`- [LINK→REG] ${fileName} — converted link post to regular, added 🐠 icon`);
        } else if (isRegularVia || isRegularViaOnly || isRegularTitleVia || isRegularTitleViaOnly) {
            // Transform regular post with via text
            const hasPrefix = isRegularVia || isRegularTitleVia;
            const icon = (isRegularTitleVia || isRegularTitleViaOnly) ? "¶" : "☭";
            transformType = (isRegularTitleVia || isRegularTitleViaOnly) ? "regular-title-via" : "regular-via";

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
                modifiedFm = modifiedFm.replace(/^(title:\s*).+/m, "$1");
            }

            const suffix = (isRegularTitleVia || isRegularTitleViaOnly) ? "+TITLE" : (isRegularViaOnly || isRegularTitleViaOnly) ? "+VIAONLY" : "";
            report.push(`- [REG${suffix}] ${fileName} — cleaned via text, added ${icon} icon`);
        } else if (hasUrbansheepPrefix) {
            // Simple prefix removal (no via)
            transformType = "simple-prefix";
            stats.transformedOther++;
            modifiedBody = stripUrbansheepPrefixInBody(modifiedBody);
            modifiedBody = normalizeSpacing(modifiedBody);

            report.push(`- [PREFIX] ${fileName} — removed urbansheep: prefix`);
        } else {
            stats.skippedNoMatch++;
            continue;
        }

        // Add "твиты" tag if not already present
        const existingTags = parseTags(modifiedFm) || [];
        const TWEET_TAG = "твиты";
        let tagsChanged = false;
        let finalTags = existingTags;

        if (!existingTags.includes(TWEET_TAG)) {
            // Only add "твиты" tag to tweet-type transformations (not prefix-only)
            if (isLinkToRegular || isRegularVia || isRegularViaOnly || isRegularTitleVia || isRegularTitleViaOnly) {
                finalTags = [...existingTags, TWEET_TAG];
                tagsChanged = true;
                stats.tagsAdded++;
                report.push(`  → Added tag: ${TWEET_TAG}`);
            }
        }

        // Rebuild file
        let updatedFm = modifiedFm;
        if (tagsChanged) {
            updatedFm = updateTags(modifiedFm, finalTags);
        }

        // Normalize final body
        const finalBody = normalizeSpacing(modifiedBody);
        const rebuilt = `---\n${updatedFm}\n---\n\n${finalBody}\n`;

        if (!DRY_RUN) {
            await fs.writeFile(fullPath, rebuilt);
        }
    }

    // Summary
    report.push("");
    report.push("---");
    report.push("## Summary");
    report.push("");
    report.push(`Total posts with Twitter content: ${stats.total}`);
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

    await fs.writeFile(REPORT_PATH, report.join("\n"));
    console.log(`Report written to ${REPORT_PATH}`);
};

run().catch((error) => {
    console.error(error);
    process.exit(1);
});
