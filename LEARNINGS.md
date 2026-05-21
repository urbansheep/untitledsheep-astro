# Learnings

## Tweet Transformation Task (May 2026)

### 1. Regex for HTML content is fragile — match all structural variants
When writing regexes to match HTML patterns (like `(via <a>Twitter</a> / urbansheep)`), don't assume a fixed structure. The `/ urbansheep` can appear either:
- After the closing `</a>` tag: `(via <a...>Twitter</a> / urbansheep)`
- Inside the `<a>` tag text: `(via <a...>Twitter / urbansheep</a>)`

Always test both variants and write alternation patterns that cover all observed structures.

### 2. HTML entities can slip through icon anchor detection
The `hasIconAnchor` function checks if the last link's text is a single character from the icon set. But `&para` (HTML-encoded ampersand + `para`) is 6 characters, so it doesn't match `¶`. Always consider that icon anchors might be encoded as HTML entities. Either decode entities before checking, or add entity variants to the detection logic.

### 3. Avoid inline `node -e` for code with special characters
Using `node -e "code with &, <, >, $, etc."` leads to shell escaping problems and can spill output to the terminal. Prefer writing a temporary script file or using `node` with a heredoc pipe. Better yet, use the project's existing script pattern and run it via `node scripts/...`.

### 4. Multi-paragraph posts need per-paragraph analysis
Some posts have mixed content where only some paragraphs are tweets (with `urbansheep:` prefix) while others are regular content. The `URBANSHEEP_PREFIX_IN_P` regex correctly scopes to `<p>` tags, but the body may also have `urbansheep:` in non-`<p>` contexts (e.g., `form: quote` posts where `urbansheep:` is used as attribution outside any `<p>` tag). Always scope pattern matching to the specific HTML context.

### 5. Broad regex searches produce false positives
The pattern `via.*twitter.*urbansheep` using `rg` found 2 remaining posts, but both were already-transformed posts where the match was coincidental — the words `via`, `twitter`, and `urbansheep` appeared in different parts of the body, not as a single "via Twitter / urbansheep" construct. Verify regex matches by reading the actual matched lines, not just the file list.

### 6. Verify edge cases with targeted `--id=` runs
The `--id=` flag on the transformation script is valuable for targeted verification. Always run `--dry-run` first with specific IDs to confirm the expected transformation before applying changes.
