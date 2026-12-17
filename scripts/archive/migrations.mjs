import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { toText } from "hast-util-to-text";

const copies = JSON.parse(readFileSync(new URL("./media.json", import.meta.url), "utf8"));
const byPost = Map.groupBy(copies, copy => copy.id);

export function hasLocalCopies(id) {
    return byPost.has(id);
}

function checkCopies(post, before, after, log) {
    for (const copy of byPost.get(post.id) ?? []) {
        const { kind, from, to } = copy;
        if (!/^\/media\/\d+-[a-f0-9]{12}\.(?:png|jpg|webp|gif|pdf)$/.test(to)) {
            throw Error("Invalid archive path: " + to);
        }
        const field = kind === "link" ? "links" : "media";
        if (!after[field].has(to)) continue;
        const file = new URL("../../public" + to, import.meta.url);
        if (!matchesImage(copy, readFileSync(file))) throw Error("Archive checksum mismatch: " + to);
        if (before[field].delete(from)) log.push(copy);
    }
}

const ask = { id: 366939639, from: "http://formspring.me/urbansheep", to: "/ask" };
const timed = { id: 11341382, url: "https://twitter.com/urbansheep/statuses/259749962" };
const photo = "Bette_Franke-Inez_van_Lamsweerde-Vinoodh_Matadin.jpg";
const images = [
    {
        id: 450191,
        from: "http://2.bp.blogspot.com/-I2gyQr4f02E/T2F_ZxVk1NI/AAAAAAAASYE/gWSn_oc8k1Y/s1600/" + photo,
        to: "@/assets/media/450191-" + photo,
        sha256: "aa1af2a28e9b9dd48be86124ffbdefe98d8232e353df5468c9f7717152e28788",
    },
    {
        id: 59025737961,
        from: "https://66.media.tumblr.com/9e2e46c817afb02ab511d43fa6ec00dd/tumblr_inline_mvr3yzPuM21qz4wzi.gif",
        to: "@/assets/media/59025737961.gif",
        sha256: "e557f77689682822f96724f7fda97a7c75d1441e22c3f8d048eede291938d952",
    },
];

export function matchesImage(image, bytes) {
    return createHash("sha256").update(bytes).digest("hex") === image.sha256;
}

export function archivedImage(id) {
    return images.find(item => item.id === id);
}

function timeOf(post) {
    return post.date.match(/[ T](\d\d:\d\d)/)?.[1];
}

export function hasTimedSource(post, result) {
    return post.id === timed.id && !!timeOf(post) && result.anchors.some(a =>
        a.properties.href === timed.url && toText(a) === "☭" &&
        a.properties.ariaLabel === "Исходный твит, " + timeOf(post));
}

// Adapt only the baseline used for this comparison. Keep the actual post untouched.
export function applyMigrations(post, before, after, log) {
    checkCopies(post, before, after, log);
    const record = (kind, from, to) => log.push({ id: post.id, kind, from, to });
    for (const a of before.anchors) {
        const href = a.properties.href;
        if (!/^https?:\/\//.test(href) || toText(a) !== href) continue;
        const short = href.replace(/^https?:\/\//, "");
        const match = after.anchors.find(b => b.properties.href === href &&
            [short, short.replace(/\/$/, "")].includes(toText(b)));
        if (match) {
            a.children = [{ type: "text", value: toText(match) }];
            record("caption", href, toText(match));
        }
    }
    before.text = toText(before.tree);
    const time = timeOf(post);
    if (hasTimedSource(post, after) && before.anchors.some(a =>
        a.properties.href.replace(/^http:/, "https:") === timed.url && toText(a) === time)) {
        const suffix = "(via " + time + ")";
        if (before.text.trimEnd().endsWith(suffix)) {
            before.text = before.text.trimEnd().slice(0, -suffix.length);
            record("tweet-time", time, timed.url);
        }
    }
    if (post.id === ask.id && before.links.has(ask.from) && after.links.has(ask.to)) {
        before.links.delete(ask.from);
        record("link", ask.from, ask.to);
    }
    const image = archivedImage(post.id);
    if (!image || !after.media.has(image.to)) return;
    const file = new URL("../../src/" + image.to.slice(2), import.meta.url);
    if (!matchesImage(image, readFileSync(file))) throw Error("Archive checksum mismatch: " + image.to);
    if (image.id === 59025737961) {
        for (const prefix of ["(", "(("]) {
            before.text = before.text.replace("![Like tears in rain]" + prefix + image.to + ")", "");
        }
    }
    before.media.delete(image.from);
    if (!before.media.has(image.to)) log.push({ kind: "media", ...image });
}
