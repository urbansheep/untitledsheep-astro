import { execFileSync } from "node:child_process";
import { lstatSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { parseArgs } from "node:util";
import { checkPhotos, compareArchives, parsePost } from "./content.mjs";
import { checkBuild } from "./output.mjs";

const dir = "src/content/blog/";
const git = (args, input) => execFileSync("git", args, { input, maxBuffer: 64 * 1024 * 1024 });

function parse(file, source) {
    try {
        return parsePost(file, new TextDecoder("utf-8", { fatal: true }).decode(source));
    } catch (error) {
        throw Error(file + ": " + error.message, { cause: error });
    }
}

function baseline(sha) {
    const files = git(["ls-tree", "-rz", sha, "--", dir]).toString().split("\0")
        .filter(line => line.endsWith(".md")).map(line => {
            const match = /^100(?:644|755) blob ([a-f0-9]+)\tsrc\/content\/blog\/(.+\.md)$/.exec(line);
            if (!match) throw Error("Unexpected Git entry " + line);
            return { hash: match[1], file: match[2] };
        });
    if (!files.length) throw Error("Baseline has no Markdown posts");
    const posts = [];
    for (let i = 0; i < files.length; i += 128) {
        const batch = files.slice(i, i + 128);
        const bytes = git(["cat-file", "--batch"], batch.map(f => f.hash + "\n").join(""));
        let offset = 0;
        for (const { hash, file } of batch) {
            const end = bytes.indexOf(10, offset);
            const [oid, type, size] = bytes.toString("ascii", offset, end).split(" ");
            if (oid !== hash || type !== "blob" || !/^\d+$/.test(size)) throw Error("Invalid blob " + file);
            offset = end + 1;
            posts.push(parse(file, bytes.subarray(offset, offset + Number(size))));
            offset += Number(size) + 1;
        }
    }
    return posts;
}

function workingTree() {
    const posts = [];
    for (const file of readdirSync(dir, { recursive: true }).sort()) {
        const stat = lstatSync(dir + file);
        if (stat.isSymbolicLink()) throw Error("Unexpected symlink " + file);
        if (!file.endsWith(".md")) continue;
        if (!stat.isFile()) throw Error("Unexpected entry " + file);
        posts.push(parse(file, readFileSync(dir + file)));
    }
    if (!posts.length) throw Error("Working tree has no posts");
    return posts;
}

try {
    const { values } = parseArgs({ options: {
        base: { type: "string", default: "origin/main" },
        built: { type: "boolean" }, json: { type: "boolean" },
    } });
    if (!values.base.trim()) throw Error("Missing baseline");
    const base = git(["rev-parse", "--verify", "--end-of-options", values.base + "^{commit}"]).toString().trim();
    const before = baseline(base);
    const after = workingTree();
    const migrations = [];
    const findings = compareArchives(before, after, migrations);
    const assets = new Set(readdirSync("src/assets", { recursive: true, withFileTypes: true })
        .filter(entry => entry.isFile())
        .map(entry => "@/assets/" + relative("src/assets", join(entry.parentPath, entry.name)).split(sep).join("/")));
    findings.push(...checkPhotos(after, assets));
    if (values.built) findings.push(...checkBuild(after));
    const counts = {};
    for (const { kind } of findings) counts[kind] = (counts[kind] ?? 0) + 1;
    const report = { base, before: before.length, after: after.length, built: !!values.built, counts };
    if (values.json) console.log(JSON.stringify({ ...report, migrations, findings }, null, 2));
    else {
        console.log(report);
        console.log("Verified migrations:", migrations.length);
        for (const kind of Object.keys(counts)) {
            for (const item of findings.filter(x => x.kind === kind).slice(0, 3)) console.log(JSON.stringify(item));
        }
        if (findings.length) console.log("Full report: npm run --silent archive:check -- --json" + (values.built ? " --built" : ""));
    }
    if (findings.length) process.exitCode = 1;
} catch (error) {
    console.error(error.message);
    process.exitCode = 2;
}
