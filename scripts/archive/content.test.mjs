import test from "node:test";
import assert from "node:assert/strict";
import { checkPhotos, parsePost, comparePosts, compareArchives } from "./content.mjs";

const tweet = "https://twitter.com/urbansheep/statuses/123";
const post = (body, extra = "", file = "1.md") =>
    parsePost(file, `---\nid: 1\ndate: 2007-08-02 23:37:00\nform: regular\n${extra}\n---\n${body}`);
const codes = (a, b) => comparePosts(a, b).map(x => x.kind);

test("7502770: losing the only sentence and three tags is unsafe", () => {
    const a = post(`(via <a href="${tweet}">Twitter / urbansheep</a>)`,
        "title: Посмотрел первую серию\ntags: [letmeshowyou, твиты, 24, House MD]");
    const b = post(`<a href="${tweet}">¶</a>`, "tags: [твиты]");
    const findings = compareArchives([a], [b]);
    for (const kind of ["tag", "rubric"]) {
        assert.equal(findings.filter(x => x.kind === kind).length, 3);
    }
    assert.ok(codes(a, b).includes("title"));
});

test("transfer text out of title, retain numeric tweet ID and formatting", () => {
    const b = post(`<p>Чай &amp; кофе <a href="${tweet}">🐠</a></p>`);
    for (const title of ["urbansheep: Чай & кофе", "123", "Чай & кофе (123)"]) {
        assert.deepEqual(codes(post("", `title: "${title}"\nlinkurl: ${tweet}`), b), []);
    }
    assert.deepEqual(codes(post("**Чай** & кофе"), b), []);
    assert.ok(codes(post("", "title: 124"), b).includes("title"));
});

test("preserve both tweet URLs, media, ordered words and metadata", () => {
    const a = post(`Раз два раз [¶](${tweet}) [¶](${tweet}4) ![Фото](/a.jpg)`, "photo_caption: Подпись");
    const b = post(`Раз раз два [¶](${tweet}4)`);
    for (const kind of ["text", "link", "media", "metadata"]) assert.ok(codes(a, b).includes(kind));
});

test("detect removal, slug changes and duplicate IDs", () => {
    const a = post("Один");
    const b = post("Один", "", "new.md");
    assert.ok(compareArchives([a], []).some(x => x.kind === "post"));
    assert.ok(codes(a, b).includes("slug"));
    assert.throws(() => compareArchives([a], [a, b]), /duplicate/i);
    assert.throws(() => post("", "tags: wrong"));
});

test("do not confuse HTML entities, letter case or Twitter IDs with lost prose", () => {
    assert.deepEqual(codes(post("", 'title: "urbansheep: &quot;Слово&quot;"'), post("слово")), []);
    assert.deepEqual(codes(post("urbansheep: голос"), post("Голос")), []);
    assert.ok(codes(post("До", "title: Одно поле. Одна кнопка."), post("До")).includes("title"));
});

test("publication and date changes are separate findings", () => {
    const b = post("Пост", "isDraft: true");
    b.date = "2010-01-01";
    assert.deepEqual(codes(post("Пост"), b), ["date", "unpublished"]);
});

test("a post made of emoji is not empty", () => {
    assert.ok(codes(post("🌙"), post("")).includes("text"));
});

test("a leading tweet ID can move into its source link only if the subtitle survives", () => {
    const before = post("", 'title: "123 (непристойно рыжие)"');
    const after = post(`[🐠](${tweet})`, "title: Непристойно рыжие");
    assert.deepEqual(codes(before, after), []);
    assert.ok(codes(before, post(`[🐠](${tweet})`)).includes("title"));
    assert.ok(codes(before, post(`[🐠](${tweet}4)`, "title: Непристойно рыжие")).includes("title"));
});

test("photo posts require a local file even when the original URL survives", () => {
    const photo = { ...post("", "photo_original_url: https://example.org/x.gif"), form: "photo" };
    const assets = new Set(["@/assets/media/1.png"]);
    assert.equal(checkPhotos([photo], assets)[0].kind, "missing-photo");
    photo.metadata.photo = "@/assets/media/missing.png";
    assert.equal(checkPhotos([photo], assets)[0].detail, photo.metadata.photo);
    photo.metadata.photo = "@/assets/media/1.png";
    assert.deepEqual(checkPhotos([photo, post("text"), { ...post(""), form: "photogallery" }], assets), []);
});
