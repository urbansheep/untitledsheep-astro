import test from "node:test";
import assert from "node:assert/strict";
import { getPostTitles, getPostUrl } from "../../src/utils/postTitles.js";

const post = (body, data = {}) => ({
    body, id: "gibson-interview",
    data: { date: new Date("2017-05-22T00:00:00Z"), id: 123, form: "regular", ...data },
});
const source = id => `<a href="https://twitter.com/name/statuses/` + id + `">¶</a>`;

test("author title wins and the permalink uses the collection ID", () => {
    const p = post("Другой текст", { title: "Авторское название" });
    assert.equal(getPostTitles(p).heading, p.data.title);
    assert.equal(getPostTitles(p).label, p.data.title);
    assert.equal(getPostUrl(p), "/post/gibson-interview/");
});

test("a tweet gets a navigation excerpt, no visible heading and its source ID", () => {
    const p = post("<p>Чай &amp; кофе. Ещё текст. " + source(456) + "</p>");
    assert.equal(getPostTitles(p).heading, "");
    assert.equal(getPostTitles(p).compact, "Чай & кофе. ⋅ 456");
    assert.equal(getPostTitles(post(p.body, { title: "456" })).heading, "");
    assert.equal(getPostTitles(post(p.body, { title: "1984" })).heading, "1984");
});

test("series retain the blog ID and single sources are deduplicated", () => {
    const a = "Текст " + source(1234);
    assert.match(getPostTitles(post(a + source(1234))).compact, /⋅ 1234$/);
    assert.match(getPostTitles(post(a + source(5678))).compact, /⋅ 123$/);
});

test("captionless images use the date and quotes omit attribution markup", () => {
    assert.match(getPostTitles(post("", { form: "photo" })).label, /^Фото · 22 мая 2017/);
    const p = post("<blockquote>Главная мысль</blockquote><p>Источник</p>", { form: "quote" });
    assert.equal(getPostTitles(p).label, "Главная мысль");
    assert.equal(getPostTitles(post("[https://example.org/page](https://example.org/page)")).label, "example.org");
});


test("short initials do not swallow the rest of a caption", () => {
    assert.equal(getPostTitles(post("<a href='/'>T. Hanuka.com</a>")).label, "T. Hanuka.com");
    assert.equal(getPostTitles(post("Да. И вот почему. А дальше…")).label, "Да. И вот почему.");
});

test("the link for a quote and the blog permalink use different IDs", () => {
    const p = post(source(5941564), { id: 110276, form: "quote" });
    assert.equal(getPostTitles(p).compact, "С другой стороны — бекон ⋅ 5941564");
    assert.equal(getPostTitles(p).heading, "");
});

test("source links do not obscure captions", () => {
    assert.equal(getPostTitles(post("https://a.example/ via Alice")).label, "a.example");
    assert.equal(getPostTitles(post("https://a.example/ — Диаграмма")).label, "Диаграмма");
});
