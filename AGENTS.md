# AI Agent Guidelines

## Table of Contents

1. [Quick Start](#quick-start)
2. [Key Reminders](#key-reminders)
3. [Quick Reference](#quick-reference)
4. [Coding Guidelines](#coding-guidelines)
5. [Change Logging Requirements](#change-logging-requirements)
6. [AI-Generated Changes Protocol](#ai-generated-changes-protocol)
7. [File Operations Guidelines](#file-operations-guidelines)
8. [Development Server Management](#development-server-management)
9. [Git Repository Management](#git-repository-management)
10. [Task Management Workflow](#task-management-workflow)
11. [Architecture and Technical Guidelines](#architecture-and-technical-guidelines)
12. [Claude Code Specific Settings](#claude-code-specific-settings)
13. [Important Notes](#important-notes)

---
## Quick Start

1. **Project overview**: [PROJECT-OVERVIEW](docs/PROJECT-OVERVIEW.md) — Technical documentation, project structure, architecture, and workflows
2. **Change tracking**: [CHANGELOG](./CHANGELOG.md) — Required for all changes

## Key Reminders

- **ALL changes must be logged** in CHANGELOG.md with `[AI]` tag
- **Quote file paths** in shell commands to handle special characters
- **Check for running dev server** before starting new instance
- **Review docs/PROJECT-OVERVIEW.md** before starting work
- **Use task lists** in `docs/` for complex features
- **Always run `npm run test`** before committing

## Quick Reference

- **Framework**: Astro.js v5 (see `package.json` for exact version)
- **Node.js**: v18.14.1 or newer (no engines field in package.json — convention-based)
- **Architecture**: Static site generator with Content Collections
- **Language**: Russian with occasional English
- **Deployment**: Configured for Vercel (`@astrojs/vercel`)
- **Repository**: https://github.com/urbansheep/untitledsheep-astro.git

## Key Directories

- `src/content/blog/` — Blog posts in Markdown
- `src/components/` — Reusable UI components
- `src/layouts/` — Page layouts
- `src/pages/` — Page routes
- `src/utils/` — Utility functions
- `src/styles/` — CSS styles
- `src/data/` — JSON data files (front-page posts, processed posts, deleted posts)
- `src/remark/` — Remark plugins (alias-images)
- `scripts/` — Utility scripts (tweet analysis, transformations)
- `docs/` — AI agent rules, task lists, project documentation and plans

---

## Coding Guidelines

### Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them — don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

### Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

### Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it — don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

### Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

## Installed CLI tools (use these, not the defaults)

- `bun` is installed - prefer over `node` / `npm`
- `ripgrep` (`rg`) is installed - prefer over `grep`
- `fd` is installed - prefer over `find`
- `sd` is installed - prefer over `sed`
- `jq` is installed - use for JSON processing
- `gh` is installed - use for all GitHub operations

## Learn From Corrections

Persistent lessons should live in [LEARNINGS.md](./LEARNINGS.md) - read it at the start of every task and follow every rule there.

When the user corrects a mistake you made:

1. Apply the correction.
2. Append a rule to `LEARNINGS.md` so the same mistake doesn't recur.
3. Show the user the new rule before continuing.

AFTER THE TASK: analyze course corrections and changes you had to make yourself of by request and note them in LEARNINGS.md.

## Clarifications and Discussions

During discussion/review phases ask your spec questions in batches of 5 to 7. Use coded approach to option selection to make easier responding like 3A, 4B etc. This saves tokens and user will add extra details as prose if needed.

---

## Change Logging Requirements

**ALL changes to the project MUST be logged in the [CHANGELOG.md](./CHANGELOG.md) file.**

### Format Required:
```markdown
## [YYYY-MM-DD]

### Added/Changed/Fixed/Removed
- [AI or none for "HUMAN"] Description of change (Files affected) 
```

### Guidelines:
1. **Group changes by type** (Added, Changed, Fixed, Removed)
2. **Provide clear, concise description** of each change
3. **Include files or directories affected** in parentheses
4. **Mark ALL AI-generated changes** with `[AI]` tag
5. **Human changes do not require a tag** (assumed by default)
6. **Include brief explanation** of why the change was made if not obvious

---

## AI-Generated Changes Protocol

When changes are made by AI assistants (Cline, Claude, etc.):

### Commit Requirements:
1. **ALL changes must be clearly marked** with `[AI]` in the changelog
2. **Commit message should include "[AI]"** at the beginning
3. **Document the prompt or task** that led to the AI-generated changes
4. **Review AI-generated code thoroughly** before committing

### Example Commit Message:
```
[AI] Add: Hot-or-Not post curation tool

- Created post classification interface
- Added API endpoints for post management
- Implemented client-side interaction logic

Files: src/pages/hot-or-not.astro, src/pages/api/hot-or-not/
```

---

## File Operations Guidelines

### Efficiency Rules:
1. **Pre-plan operations**: Plan the entire sequence before executing
2. **Batch similar operations**: Group similar operations together
3. **Use wildcards and patterns**: Operate on multiple files at once
4. **Quote file paths**: Always enclose paths in quotes (`"`) to prevent shell interpretation
5. **Minimize file checks**: Perform existence checks in batches
6. **Combine operations**: Use compound commands (`&&`, `||`, `;`)
7. **Create scripts for complex operations**: Instead of executing commands one by one
8. **Clean up temporary files**: Remove any temporary files after completing tasks.

### Examples:
```bash
# Good: Batch operations
ls -la file1.txt file2.txt
rm -f file1.txt file2.txt

# Better: Pattern matching
rm -f *.txt

# Required: Quote paths with special characters
mv "file with spaces.txt" "new location/"
```

---

## Development Server Management

**Before launching a new test blog instance** with `npm run dev`:

1. **Check if one is already running** to avoid port conflicts
2. **Look for existing terminal sessions** running the dev server
3. **Check for processes on port 4321** (Astro's default port)
4. **Avoid unnecessary resource usage**

---

## Git Repository Management

### Commit Guidelines:
1. **Write descriptive commit messages** explaining the purpose
2. **Use imperative mood** (e.g., "Add feature" not "Added feature")
3. **Reference issue numbers** when applicable
4. **Keep commits focused** on single logical change
5. **For AI changes, prefix with "[AI]"**
6. **Use provided `.gitmessage` template**
7. **Commit `CHANGELOG.md` last** to ensure it includes all other changes in a batch.

### Branching Strategy:
- `main` branch should always be deployable
- `feature/description` for new features
- `fix/description` for bug fixes

### Before Committing:
1. **Run `npm run test`** to ensure all checks pass
2. **Update CHANGELOG.md** with your changes
3. **Review all changes** for project standards
4. **Ensure no sensitive information** is included

---

## Task Management Workflow

### 1. Task Definition & Planning
- **Task-List Files**: Create `TASK-LIST-<feature-name>.md` in `docs/` directory
- **PRD for Complex Features**: Create `PLAN-<feature-name>.md` in `docs/` directory
- **Branching**: Each feature gets corresponding Git branch
- **Break down work** into small, actionable steps

### 2. Execution
- **Continuous Reference**: Refer to task list throughout work
- **Dynamic Updates**: Revise task list as requirements evolve
- **Track Progress**: Update status in task lists

### 3. Review & Completion
- **Pre-Commit Review**: Ensure work aligns with plan
- **Cleanup**: Rename `TASK-LIST-*.md` to `DONE-LIST-*.md` when complete

### Example Task List Structure:
```markdown
# Development Task List: Feature Name

**Phase 1: Setup**
- [ ] 1. Create necessary directories
- [ ] 2. Set up data structures

**Phase 2: Implementation**
- [ ] 3. Create API endpoints
- [ ] 4. Build frontend interface
```

---

## Architecture and Technical Guidelines

### Content Management:
- **Blog posts**: Markdown files in `src/content/blog/`
- **Schema validation**: Defined in `src/content/config.ts`
- **Post types**: regular, link, quote, photo, photogallery, video, audio, chat
- **Drafts**: Posts with `isDraft: true` won't be published
- **Future posts**: Posts with future dates won't appear

### Component Structure:
- **Layouts**: `LayoutBase.astro`, `LayoutContent.astro`
- **Components**: Reusable UI in `src/components/`
- **Pages**: Route-based in `src/pages/`
- **Utilities**: Helper functions in `src/utils/`

### Key Utilities:
- `getPublishedPosts.ts` — Returns published posts only
- `getSortedPosts.ts` — Returns posts sorted by date
- `getPostsByTag.ts` — Returns posts filtered by tag
- `getFeaturedPosts.ts` — Returns curated posts for homepage
- `getUniqueTags.ts` — Returns all unique tags used in posts
- `slugify.js` — Converts strings to URL-friendly slugs
- `dateFormating.js` — Formats dates for display
- `showMenuActiveLink.js` — Highlights the current page in the navigation menu

### Styling:
- **Custom CSS only** (no styling libraries)
- **Self-hosted fonts** for performance
- **Image optimization** via Astro's built-in tools

---

## Claude Code Specific Settings

### Permissions Configuration:
Located in `.claude/settings.local.json`:
```json
{
  "permissions": {
    "allow": [
      "Bash(tree:*)",
      "Bash(find:*)"
    ],
    "deny": [],
    "ask": []
  }
}
```

### Claude Code Integration Notes:
- This project is configured to work with Claude Code
- File paths should always be quoted in shell commands
- Use efficient file operations to minimize command calls
- Batch operations when possible for better performance

---

## Important Notes

### Security:
- **Never commit sensitive information**
- **Review all AI-generated code** before committing
- **Follow security best practices** for web development

### Performance:
- **Images are automatically optimized** by Astro
- **CSS is minified** in production builds
- **Static generation** for fast page loads
- **Minimal JavaScript** for better performance

### Accessibility:
- **Add ARIA labels** where needed (planned improvement)
- **Use semantic HTML** structures
- **Ensure keyboard navigation** works properly

### Future Considerations:
- Dark theme implementation planned
- Search functionality (PageFind or FuseJS) planned
- Typography improvements planned
- Analytics integration with Partytown planned

---

## Quick Reference Links

- **Project overview**: [PROJECT-OVERVIEW.md](docs/PROJECT-OVERVIEW.md)
- **Change log**: [CHANGELOG.md](./CHANGELOG.md)
- **Git commit template**: [.gitmessage](./.gitmessage)
- **Git repository**: https://github.com/urbansheep/untitledsheep-astro.git
- **Astro Documentation**: https://docs.astro.build/
- **Content Collections**: https://docs.astro.build/en/guides/content-collections/
