import { archivedImage, matchesImage } from "./migrations.mjs";
import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { comparePosts, parsePost } from "./content.mjs";

function post(body, id = 1) {
    return parsePost(id + ".md", `---\nid: ${id}\ndate: 2007-09-11 00:47:43\nform: regular\n---\n${body}`);
}
const link = (href, text) => `<a href="${href}">${text}</a>`;

test("only exact URL captions can shrink, preserving destination and surrounding words", () => {
    const url = "http://example.org/quote/123/";
    const a = post("До " + link(url, url) + " менеджеры проектов");
    const b = "До " + link(url, "example.org/quote/123") + " менеджеры проектов";
    assert.deepEqual(comparePosts(a, post(b)), []);
    for (const bad of [b.replace(" проектов", ""), b.replace(url, url.slice(0,-1)), b.replace("123</", "124</")]) {
        assert.ok(comparePosts(a, post(bad)).length);
    }
    assert.ok(comparePosts(post(link(url, "Важная подпись")), post(b)).length);
});

test("time must survive on the same tweet with the correct accessible label", () => {
    const url = "https://twitter.com/urbansheep/statuses/259749962";
    const a = post("Текст (via " + link(url, "00:47") + ")", 11341382);
    const b = `Текст <a href="${url}" aria-label="Исходный твит, 00:47">☭</a>`;
    assert.deepEqual(comparePosts(a, post(b, a.id)), []);
    for (const bad of [b.replace("00:47", "00:48"), b.replace("9962", "9963"), b.replace("Текст", "")]) {
        assert.ok(comparePosts(a, post(bad, a.id)).length);
    }
});

test("Formspring migration is limited to one post and destination", () => {
    const old = link("http://formspring.me/urbansheep", "Сюда");
    const next = link("/ask", "Сюда");
    const id = 366939639;
    assert.deepEqual(comparePosts(post(old,id),post(next,id)), []);
    assert.ok(comparePosts(post(old),post(next)).length);
    assert.ok(comparePosts(post(old,id),post(next.replace("/ask","/else"),id)).length);
});

test("a later edit cannot silently strip the tweet's accessible time", () => {
    const a = '<a href="https://twitter.com/urbansheep/statuses/259749962" aria-label="Исходный твит, 00:47">☭</a>';
    assert.ok(comparePosts(post(a, 11341382), post(a.replace("00:47", "01:00"), 11341382)).length);
});

test("local media must match the approved source and checksum", () => {
    const image = archivedImage(450191);
    const bytes = readFileSync(new URL("../../src/" + image.to.slice(2), import.meta.url));
    assert.ok(matchesImage(image, bytes));
    assert.ok(!matchesImage(image, bytes.subarray(1)));
    const old = post("![Фото](" + image.from + ")", image.id);
    const log = [];
    assert.deepEqual(comparePosts(old, post("![Фото](" + image.to + ")", image.id), log), []);
    assert.equal(log[0].sha256, image.sha256);
    assert.ok(comparePosts(old, post("![Фото](@/assets/media/other.jpg)", image.id)).length);
});

test("GIF repair still detects lost text and missing media", () => {
    const image = archivedImage(59025737961);
    const old = post("До\n\n![Like tears in rain]((" + image.to + ")\n\nПосле", image.id);
    const repaired = old.body.replace("]((", "](");
    assert.deepEqual(comparePosts(old, post(repaired, image.id)), []);
    assert.ok(comparePosts(old, post(repaired.replace("После", ""), image.id)).length);
    assert.ok(comparePosts(old, post("До После", image.id)).length);
});

test("each local copy preserves its post, URL, element type and exact file", () => {
    const copies = JSON.parse(readFileSync(new URL("./media.json", import.meta.url), "utf8"));
    for (const copy of copies) {
        const element = url => copy.kind === "link" ? link(url, "Источник") : '<img src="' + url + '">';
        const before = post(element(copy.from), copy.id);
        const after = post(element(copy.to), copy.id);
        const log = [];
        assert.deepEqual(comparePosts(before, after, log), []);
        assert.deepEqual(log, [copy]);
        assert.ok(comparePosts(before, post(element(copy.to + "x"), copy.id)).length);
        assert.ok(comparePosts(post(before.body), post(after.body)).length);
        assert.ok(comparePosts(after, post("", copy.id)).length);
    }
});
