# Changelog

All notable changes to the Untitled Sheep project will be documented in this file. New on top.

## 2026-12-17

### Fixed
- [AI] Restored the 2007 Tumblr and 2010 CCP screenshots in src/content/blog/{105494,1434411432}.md from local archives. Recorded their checksums in scripts/archive/media.json and added a text fallback for failed external images in src/layouts/LayoutBase.astro.
- [AI] Recovered three Tumblr photos in src/assets/media and archived 39 other external files in public/media. Added checks for missing photo files and archived links in scripts/archive.
- [AI] Applied the selected navigation labels in src/utils/postTitles.js and preserved the original article wording in src/content/blog.

### Changed
- [AI] Promoted the side-by-side issue to the homepage. Shared its markup with the local prototype, kept controls in the prototype, and limited footer underlines to tag names beside light gray counts (src/pages/index.astro, src/components/issue/{Issue,Lead}.astro, src/layouts/LayoutBase.astro, src/pages/prototype/issue/[view].astro, src/styles/issue.css, docs/PROJECT-OVERVIEW.md, docs/{PLAN,TASK-LIST}-home-prototype.md).
- [AI] Reused the site header, fonts and theme in the issue prototype and removed diagonal arrows on internal links (src/pages/prototype/issue/[view].astro, src/styles/issue.css). Documented Russian publication dates without the year suffix and applied the rule in the shared date formatter (DESIGN.md, src/utils/dateFormating.js).

### Added
- [AI] Added a dev-only editorial homepage with three switchable central layouts, linked archive selections and a grouped tag footer (src/pages/prototype/issue/[view].astro, src/components/issue, src/styles/issue.css, docs/PLAN-home-prototype.md, docs/TASK-LIST-home-prototype.md).

## 2026-12-16

### Added
- [AI] Filled wireframes F–J with linked archive posts and added a wireframe toggle (src/components/LiveSheet.astro, src/pages/prototype/wire/[layout].astro).
- [AI] Added five mixed-content wireframes F–J with individual photos, article links, excerpts and quotations (src/pages/prototype/wire/[layout].astro).
- [AI] Added a side-by-side comparison of five homepage wireframes with individual mobile reading orders (src/pages/prototype/wire/[layout].astro).
- [AI] Compared five dev-only homepage layouts using an archive selection (src/pages/prototype/[edition].astro, src/components/EditionSwitch.astro, src/styles/edition.css, docs/PLAN-home-prototype.md, docs/TASK-LIST-home-prototype.md).
- [AI] Added Git and built-site archive checks with regression tests and usage instructions (scripts/archive, package.json, package-lock.json, README.md).

### Changed
- [AI] Updated Astro to 7.5.2, the Vercel adapter to 12.0.2 and the Node.js target to 24. Updated dependencies and security overrides, migrated content collections and ESLint, and aligned PostCSS and browser configuration (package.json, package-lock.json, astro.config.mjs, src/content.config.ts, eslint.config.mjs, postcss.config.js, .browserslistrc, .nvmrc).
- [AI] Kept local curation data out of Vercel functions and disabled production curation writes until authentication and persistent storage are available (astro.config.mjs, src/pages/api/hot-or-not).
- [AI] Separate authored headings from navigation labels in cards, post pages, favorites, API and RSS. Share Markdown parsing with archive checks and test the title rules (src/utils, src/components, src/pages, src/styles/global.css, scripts/archive, package.json, package-lock.json, README.md).
- [AI] Updated agent guidance for archive edits, verification and publication. Recorded tweet script side effects and local curation paths (AGENTS.md, LEARNINGS.md).

### Fixed
- [AI] Replace the whole random card on the homepage and use post slugs for pagination and RSS. Render feed content with absolute image URLs (src/pages/index.astro, src/pages/post/[slug].astro, src/pages/rss.xml.ts).
- [AI] Recovered 19 posts after tweet normalization. Restored 15 titles verbatim, kept two titles without numeric IDs, and moved two lost passages into the body with new headings (src/content/blog). Check leading tweet IDs against source links when validating titles (scripts/archive).
- [AI] Restored 120 original tag assignments across 72 posts, including the last entries in «музыка», «микроменеджмент» and «неверные прогнозы». Kept all existing tweet tags (src/content/blog).
- [AI] Preserve YAML tag lists and validate the entire tweet transformation plan before writing. Reject empty ID selectors and keep dry runs read-only (scripts/transform-tweets.mjs, LEARNINGS.md).
- [AI] Restored the original multi-tweet posts 5636433, 8833493 and 8833495, including two missing source links. Skip posts with multiple tweet IDs during normalization (src/content/blog, scripts/transform-tweets.mjs).

## 2026-05-21

### Added
- New rubricator page at `/tags/` with tags grouped by first letter, split into Cyrillic and Latin blocks, multi-column CSS layout, and post counts per tag (`src/pages/tags.astro`) [AI]

### Changed
- Header and footer: renamed "Рубрики" → "Теги", updated `/tagcloud/` → `/tags/` (`src/components/Header.astro`, `src/components/Footer.astro`) [AI]
- Redirect from `/tagged/` now points to `/tags/` instead of `/tagcloud/` (`src/pages/tagged/index.astro`) [AI]

### Fixed
- Hot-or-Not POST classify endpoint returns 500 in static mode — added `export const prerender = false` (`src/pages/api/hot-or-not/classify.ts`) [AI]

### Added
- Comprehensive tweet post transformation script with rule-based engine (`scripts/transform-tweets.mjs`) [AI]
- Complete corpus analysis report for all tweet transformations (`docs/REPORT-git-changed-posts-analysis.md`) [AI]
- Detailed transformation report with per-file changes (`docs/REPORT-tweet-transformation.md`) [AI]

### Changed
- Complete tweet post standardization across the entire blog corpus: 675 posts transformed (306 Link→Regular with 🐠, 335 Regular+Via with ☭, 9 Regular+Title+Via with ¶, 25 prefix-only cleanups) (`src/content/blog/*.md`) [AI]
- Added `твиты` tag to 650 previously untagged tweet posts for consistent categorization (`src/content/blog/*.md`) [AI]
- Fixed via-only post detection: added handling for posts with `(via Twitter / urbansheep)` text but no `urbansheep:` prefix (35 additional posts caught) (`scripts/transform-tweets.mjs`) [AI]

### Fixed
- Fixed `VIA_TWITTER_REGEX` to match `/ urbansheep` inside `<a>` tag text, catching 1 edge-case post (4849976.md) that was missed (`scripts/transform-tweets.mjs`) [AI]
- Manually fixed 5636433.md: removed remaining `urbansheep:` prefix from multi-paragraph post and replaced `&para` entity with proper `¶` character (`src/content/blog/5636433.md`) [AI]

## 2026-05-19

### Changed
- Rewrote AGENTS.md: fixed Table of Contents numbering, corrected Astro version (v3→v5), added missing directories (`src/data/`, `src/remark/`, `scripts/`), removed duplicate "Important Notes" section, removed redundant "Quick Reference Links" section, removed fluff and wordiness throughout (`AGENTS.md`) [AI]

## 2026-04-07

### Changed
- Reduced link hover transition duration from 400ms to 100ms for snappier interactions (`src/styles/global.css`) [AI]

## 2026-04-05

- Added micro-animations.

## 2026-01-29

### Added
- Tweet cleanup planning and reports (`docs/PLAN-tweet-cleanup.md`, `docs/TASK-LIST-tweet-cleanup.md`, `docs/REPORT-tweet-format-analysis.md`, `docs/REPORT-tweet-transformation.md`) [AI]
- Tweet format analysis + transformation scripts (`scripts/analyze-tweet-formats.mjs`, `scripts/transform-tweets.mjs`) [AI]
- Tweet format comparison page (`src/pages/tweet-format-playground.astro`) [AI]
- Tweet tagging/reporting scripts and report (`scripts/add-tweet-tags.mjs`, `scripts/report-posts-without-tags.mjs`, `docs/REPORT-posts-without-tags.md`) [AI]

### Changed
- Applied tweet cleanup transformations across tweet-like posts and refreshed the transformation report (`src/content/blog/*.md`, `docs/REPORT-tweet-transformation.md`, `docs/TASK-LIST-tweet-cleanup.md`) [AI]
- Updated tagless posts report to correctly parse tag blocks (`scripts/report-posts-without-tags.mjs`, `docs/REPORT-posts-without-tags.md`) [AI]


## 2025-09-26

### Changed
- Disabled HTML minification by updating `astro-compress` settings (`astro.config.mjs`) [AI]

## 2025-09-16

### Added
- `getFeaturedPosts.ts` utility to fetch featured posts for the front page (`src/utils/getFeaturedPosts.ts`) [AI]
- New documentation files for AI agents and repository analysis (`AGENTS.md`, `CLAUDE.md`, `REPO_ANALYSIS_PROGRESS.md`) [AI]

### Changed
- Updated global styles for better readability and consistency (`src/styles/global.css`) [AI]
- Updated front page to use the new `getFeaturedPosts` utility (`src/pages/index.astro`) [AI]
- Updated blog posts with new content (`src/content/blog/7570979329.md`, `src/content/blog/7647936845.md`) [AI]

### Fixed
- Corrected `.gitignore` to properly ignore AI-specific files and logs (`.gitignore`) [AI]

## 2025-09-16

### Changed
- Moved PROJECT-OVERVIEW.md from .clinerules/ to docs/ folder to consolidate documentation (docs/PROJECT-OVERVIEW.md, .clinerules/CLINE-RULES.md) [AI]

## 2025-09-16

### Added
- Major enhancements to the Hot-or-Not tool with comprehensive UI improvements:
    - Sticky control panel with background styling and fixed height layout
    - Real-time statistics tracking (remaining/frontpage/buried/deleted counts)
    - Inline feedback messages for all user actions
    - Post type indicator showing content format (PHOTO, LINK, QUOTE, etc.)
    - 10-post preloading system with visual queue dot indicators
    - Keyboard shortcuts: F (Front page), B (Bury), D (Delete), S (Skip)
    - Enhanced content rendering based on post type (photos, links, quotes)
    - "Delete" classification option for marking posts for removal
    (`src/pages/hot-or-not.astro`, `src/pages/api/hot-or-not/next-post.json.ts`, `src/pages/api/hot-or-not/classify.ts`, `src/data/delete-posts.json`) [AI]

### Changed
- Renamed "Processed" button to "Bury" for better semantic meaning
- Improved post content display with type-specific formatting and fallback handling
- Enhanced API endpoints to include statistics and support delete classification

## 2025-07-26

### Changed
- Improved the Hot-or-Not tool based on feedback:
    - Now displays the full post content instead of just metadata.
    - Moved the classification toolbar above the post content.
    - Added a "Skip" button to advance to the next post without classifying.
    (`src/pages/hot-or-not.astro`, `src/pages/api/hot-or-not/next-post.json.ts`) [AI]

## 2025-07-25

### Added
- Hot-or-Not post curation tool (`src/pages/hot-or-not.astro`, `src/pages/api/hot-or-not/next-post.json.ts`, `src/pages/api/hot-or-not/classify.ts`, `src/data/front-page-posts.json`, `src/data/processed-posts.json`) [AI]

## 2025-07-25

### Changed
- Updated the project rules to replace the "Feature & Task Workflow" section with a more comprehensive "Task Management" section. This new section clarifies the use of `TASK-LIST-*.md` files as a work-in-progress indicator for all ongoing tasks, enhancing task tracking and resilience. (`.clinerules/CLINE-RULES.md`) [AI]
- Refined the "Feature & Task Workflow" to move task-lists into the git-ignored `.clinerules` directory and PRD/plan files into a new `docs/` directory. This prevents local-only task lists from being committed. (`.clinerules/CLINE-RULES.md`, `.gitignore`, `TASK-LIST-hot-or-not-tool.md`, `PLAN-frontpage-redesign.md`, `PLAN-hot-or-not-tool.md`) [AI]
- Added "Feature & Task Workflow" section to the project rules to standardize how new features and tasks are planned and executed. (`.clinerules/CLINE-RULES.md`) [AI]
- Updated `CLINE-RULES.md` to require quoting file paths in shell commands to prevent errors with special characters. (`.clinerules/CLINE-RULES.md`) [AI]

## 2025-07-15

### Fixed
- Page titles now correctly use the `title` field from frontmatter instead of a generic post ID (`src/pages/post/[slug].astro`) [AI]

### Changed
- Updated project rules to require checking for running dev server instances before launching a new one (`.clinerules/CLINE-RULES.md`, `.clinerules/PROJECT-OVERVIEW.md`) [AI]
- Corrected the development server port in project documentation (`.clinerules/PROJECT-OVERVIEW.md`) [AI]

### Added
- New frontpage layout with intro text, favorite posts, and a random post section (`src/pages/index.astro`) [AI]
- API endpoint to get all published posts (`src/pages/api/posts.json.ts`) [AI]
- Client-side script to fetch and display a random post on the frontpage (`src/pages/index.astro`) [AI]
- Styles for the new frontpage sections (`src/styles/global.css`) [AI]
- Plan file for the frontpage redesign (`PLAN-frontpage-redesign.md`) [AI]

### Changed
- Updated `src/pages/index.astro` to use the new frontpage layout [AI]

## 2023-09-02

### Changed
- Updated post fetching logic for Astro v3 (`src/utils/getPublishedPosts.ts`, `src/utils/getSortedPosts.ts`, `src/utils/getPostsByTag.ts`) [AI]

## 2025-06-12

### Added
- Created comprehensive .clinerules/PROJECT-OVERVIEW.md with detailed documentation of the project structure, architecture, and workflows [AI]
- Added CHANGELOG.md to track project changes with clear distinction between AI-generated and human changes [AI]
- Updated .clinerules/CLINE-RULES.md with guidelines for project documentation, change logging, and git repository management [AI]
- Added .gitmessage template file to standardize commit messages and distinguish between AI and human changes [AI]
- Created commit-project-docs.sh script to help with the initial commit of documentation files [AI]

### Changed
- Added "Efficient File Operations" section to .clinerules/CLINE-RULES.md with guidelines for batching file operations [AI]
- Updated "Efficient File Operations" section to include a rule about cleaning up temporary files after tasks [AI]
