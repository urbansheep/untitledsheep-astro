import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { checkBuild } from "./output.mjs";
import { parsePost } from "./content.mjs";

const script = fileURLToPath(new URL("../transform-tweets.mjs", import.meta.url));
const fixture = (id, title = "") => `---
id: ` + id + `
form: regular
date: 2007-08-02 23:37:00
title: ` + title + `
---

<p>urbansheep: Пример (via <a href="http://twitter.com/urbansheep/statuses/123">Twitter / urbansheep</a>)</p>
`;

test("unsafe batch, dry run and empty selection never modify files", () => {
    const cwd = mkdtempSync(join(tmpdir(), "archive-test-"));
    const dir = join(cwd, "src/content/blog");
    mkdirSync(dir, { recursive: true });
    mkdirSync(join(cwd, "docs"));
    const report = join(cwd, "docs/REPORT-tweet-transformation.md");
    const safe = join(dir, "1.md");
    const unsafe = join(dir, "2.md");
    writeFileSync(safe, fixture(1));
    writeFileSync(unsafe, fixture(2, "Отдельная мысль"));
    writeFileSync(report, "original");
    const run = (...args) => spawnSync(process.execPath, [script, ...args], { cwd, encoding: "utf8" });
    assert.notEqual(run("--id=").status, 0);
    assert.notEqual(run("--id=9").status, 0);
    assert.equal(run("--dry-run", "--id=1").status, 0);
    assert.match(run().stderr, /Archive check failed.*title/);
    assert.equal(readFileSync(safe, "utf8"), fixture(1));
    assert.equal(readFileSync(unsafe, "utf8"), fixture(2, "Отдельная мысль"));
    assert.equal(readFileSync(report, "utf8"), "original");
    assert.equal(run("--id=1").status, 0);
    const first = readFileSync(safe, "utf8");
    assert.notEqual(first, fixture(1));
    assert.equal(run("--id=1").status, 0);
    assert.equal(readFileSync(safe, "utf8"), first);
});

test("built output must retain prose, links, media and navigation", () => {
    const root = mkdtempSync(join(tmpdir(), "archive-html-"));
    mkdirSync(join(root, "post/1"), { recursive: true });
    writeFileSync(join(root, "index.html"), "home");
    const p = parsePost("1.md", fixture(1) + "\n![Фото](/a.jpg)");
    assert.equal(checkBuild([p], root)[0].kind, "built-post");
    writeFileSync(join(root, "post/1/index.html"),
        '<article><img src="/a.jpg"></article><a href="/post/missing/">next</a>');
    assert.deepEqual(checkBuild([p], root).map(x => x.kind).sort(),
        ["built-asset", "built-link", "built-target", "built-text"]);
});

test("preserve YAML lists and skip multi-tweet posts on repeated runs", () => {
    const cwd = mkdtempSync(join(tmpdir(), "archive-tags-"));
    mkdirSync(join(cwd, "docs"));
    const dir = join(cwd, "src/content/blog");
    mkdirSync(dir, { recursive: true });
    const one = join(dir, "1.md");
    const two = join(dir, "2.md");
    const original = fixture(2) + "\nhttps://x.com/name/status/456";
    writeFileSync(one, fixture(1).replace("title:", "tags:\n    - музыка\n    - 24\ntitle:"));
    writeFileSync(two, original);
    for (let i = 0; i < 2; i++) {
        const run = spawnSync(process.execPath, [script], { cwd, encoding: "utf8" });
        assert.equal(run.status, 0, run.stderr);
        assert.equal(readFileSync(two, "utf8"), original);
        const result = parsePost("1.md", readFileSync(one, "utf8"));
        assert.deepEqual([...result.tags], ["музыка", "24", "твиты"]);
    }
});
