# Learnings

## Tweet transformation checks

Verified on 2026-12-16 with [transform-tweets.mjs](scripts/transform-tweets.mjs) in a temporary directory containing a writable `docs/` and copies of three posts under `src/content/blog/`. The script resolves both paths from the current working directory.

- `--dry-run` protects post files but still replaces `docs/REPORT-tweet-transformation.md`. Use a disposable copy when preserving reports.
- An empty `--id=` produced `Only IDs: none` and scanned all three posts. Validate a nonempty list before invoking the script. Confirm the report lists the exact requested IDs.
- With `--dry-run --id=5636433,8833493,8833495`, expect `Skipped (multiple tweets): 3`. With only `--id=5636433`, expect one skip. Preserve every distinct tweet ID and source link. An earlier transformation lost one link each in 8833493 and 8833495.
- For changes to the transformer, also compare a single tweet, a mixed post and an already transformed post before and after two runs in the copy. Check the Markdown itself, since the report counts do not prove preservation.

## Local curation data

As checked on 2026-12-16, [classify.ts](src/pages/api/hot-or-not/classify.ts) writes to Git-ignored `var/data/`. [next-post.json.ts](src/pages/api/hot-or-not/next-post.json.ts) reads that directory. The similarly named files in `src/data/` are separate. Check `git check-ignore var/data/front-page-posts.json` and test a clean build without local selections before assuming they ship. A prerendered response can remain stale after a successful POST.

## HTML patterns observed in May 2026

### 1. Regex for HTML content is fragile — match all structural variants
When writing regexes to match HTML patterns (like `(via <a>Twitter</a> / urbansheep)`), don't assume a fixed structure. The `/ urbansheep` can appear either:
- After the closing `</a>` tag: `(via <a...>Twitter</a> / urbansheep)`
- Inside the `<a>` tag text: `(via <a...>Twitter / urbansheep</a>)`

Always test both variants and write alternation patterns that cover all observed structures.

### 2. HTML entities can slip through icon anchor detection
A literal `¶` and its HTML entity `&para;` can render identically. The source may also contain `&para` without a semicolon. Test all three forms when checking whether the final link is already an icon. A single-character check on raw HTML misses both entity spellings.

### 3. Avoid inline `node -e` for code with special characters
Using `node -e "code with &, <, >, $, etc."` leads to shell escaping problems and can spill output to the terminal. Prefer writing a temporary script file or using `node` with a heredoc pipe. Better yet, use the project's existing script pattern and run it via `node scripts/...`.

### 4. Multi-paragraph posts need per-paragraph analysis
Some posts have mixed content where only some paragraphs are tweets (with `urbansheep:` prefix) while others are regular content. The `URBANSHEEP_PREFIX_IN_P` regex correctly scopes to `<p>` tags, but the body may also have `urbansheep:` in non-`<p>` contexts (e.g., `form: quote` posts where `urbansheep:` is used as attribution outside any `<p>` tag). Always scope pattern matching to the specific HTML context.

### 5. Broad regex searches produce false positives
The pattern `via.*twitter.*urbansheep` using `rg` found 2 remaining posts, but both were already-transformed posts where the match was coincidental — the words `via`, `twitter`, and `urbansheep` appeared in different parts of the body, not as a single "via Twitter / urbansheep" construct. Verify regex matches by reading the actual matched lines, not just the file list.
