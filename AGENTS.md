# Untitled Sheep — project instructions

## Start here

- Work from the Git root `untitledsheep-astro/`. Check `git rev-parse --show-toplevel` and `git status --short --branch` first. Sibling review reports are local evidence. Keep them out of the site and repository.
- Read [project learnings](LEARNINGS.md) and consult the [project overview](docs/PROJECT-OVERVIEW.md) for context. Verify versions, commands and behavior against the current checkout.
- When available, consult `~/.agents/AGENTS.md` and the topic index `~/.agents/LEARNINGS.md`. Read only relevant machine notes. This checkout must remain usable without those files.
- Inspect existing changes before editing. Preserve unrelated work, including edits within the same file. Continue around parallel edits unless they conflict with the task.

## Collaboration and scope

- Confirm facts locally. State material assumptions and ask only about consequential unresolved choices. Carry approved decisions across handoffs.
- Give each next-step option a unique code of 2–3 uppercase letters and a number, such as `AR1`. Recommend at most one.
- Define observable success criteria before editing. For bugs, reproduce the failure and verify the fix. For refactors, compare behavior before and after.
- Keep changes focused. Follow local style, reuse established components and keep each business rule in one place. Avoid speculative abstractions and unrelated cleanup.
- For complex features, maintain `docs/PLAN-<feature>.md` and `docs/TASK-LIST-<feature>.md`. Track checks and open decisions. Use the `DONE-LIST-` convention when an authorized rename closes the task.
- Save durable, verified project lessons in [LEARNINGS.md](LEARNINGS.md). Update an existing entry when possible. Include context, evidence and a way to recheck. Keep machine-specific observations in shared memory.

## Project map

Untitled Sheep is a mostly Russian-language Astro blog. Preserve the author's wording, typography and embedded HTML when changing presentation.

- Use Node and npm with [package.json](package.json) and [package-lock.json](package-lock.json). Check the active Node version, [.nvmrc](.nvmrc) and the locked Astro engine range when diagnosing environment problems.
- [Astro configuration](astro.config.mjs) selects static output and Vercel. Check individual routes for on-demand rendering. Review server-side writes separately from static pages.
- Posts live in `src/content/blog/`. Follow the [collection schema](src/content/config.ts) and [publication filter](src/utils/getPublishedPosts.ts) for drafts and future dates. Reuse helpers in `src/utils/` for sorting, tags, slugs and dates.
- Follow routes in `src/pages/`, layouts in `src/layouts/` and reusable UI in `src/components/`. Keep custom CSS, self-hosted fonts, semantic HTML and minimal client JavaScript.
- Before changing editorial selection, trace the actual reader and writer. See [local curation data](LEARNINGS.md#local-curation-data).

## Archive changes

1. Separate presentation changes from edits to source posts. Identify candidates by search, then confirm the exact frontmatter ID and file path. Record the intended changes and baseline before a batch.
2. Inspect the script's filters and all writes, including reports. Preview a small representative sample in an isolated copy. Follow the [tweet checks](LEARNINGS.md#tweet-transformation-checks) before running tweet scripts.
3. Compare affected IDs, slugs, dates, titles, forms, tags, source links and media against the baseline. Preserve every field outside the approved transformation. Investigate unexpected losses before expanding the batch.
4. Repeat the transformation on the sample. Expect no further content changes. For route or metadata changes, compare affected post and tag URLs, pagination, RSS and sitemap against the baseline.

## Verification

- Check existing server sessions and port 4321 before starting `npm run dev`. Verify the checkout and use the URL Astro actually prints. Keep the server local unless network access was requested.
- For checks without lint autofixes, use the applicable commands below. Astro may generate local metadata.

```sh
npm run lint:editorconfig
./node_modules/.bin/stylelint "src/**/*.{astro,css}"
./node_modules/.bin/eslint .
npm run check
```

- Run `npm run build` for changes affecting rendered output. Inspect generated pages and links, including a real affected post. A successful build alone cannot detect lost content.
- For UI changes, exercise the affected page at mobile and desktop widths. Check keyboard navigation, visible focus and, for dismissible controls, Escape and focus return. Show a screenshot or working preview and describe what happened.
- Before committing, run `npm run test`. **It runs Stylelint and ESLint with `--fix`.** Use an isolated copy of the intended changes if autofixes could touch unrelated work. Inspect resulting changes and report any checks skipped or blocked.

## Files, security and publication

- Quote paths. Prefer `fd`, `rg` and `jq` for inspection. Passing a filename to `sd` edits it in place. Do not delete, move or overwrite user data without an explicit request. Leave user archives unopened unless requested.
- Keep secrets and private reports out of code, logs and public assets. Validate untrusted input and enforce authentication and authorization for exposed write operations. Test mutations against disposable local data.
- Log every change in [CHANGELOG.md](CHANGELOG.md), newest date first. Group by Added, Changed, Fixed or Removed. Prefix AI entries with `[AI]` and name affected files and the reason for the change.
- Keep `main` deployable. Use `feature/<description>` or `fix/<description>` for feature or fix branches. Commit only when requested or agreed. Follow [.gitmessage](.gitmessage), prefix AI commits with `[AI]` and summarize the task in the body.
- Stage only intended paths or hunks, updating the changelog last. Inspect `git diff --cached` before committing. Use `gh` for GitHub operations.
- Treat a push to `main` as a potential production deployment. Review the full outgoing commit range and content changes against the verified remote base, including earlier local commits. Obtain explicit permission before every push.
