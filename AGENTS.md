<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Chamber lore

For lore, fictional files, desktop content or Chamber Collective changes, read `docs/LORE.md` first. It records the user-supplied Chamber Times source, continuity boundaries and which desk fragments are newly invented fiction.

Follow its continuing ecosystem direction and update it when the user changes that direction. When extending widgets or story content, preserve visitor progress and connect consequences to the shared desktop/file model. Do not treat earlier rejected visual or widget experiments as current requirements.

For every change to Gogo’s Grocer artwork or register UI, follow [the till pixel art guide](docs/TILL-ART-DIRECTION.md). Use its shipped sprites and shop interior as the visual reference and run its in-game checks before handoff.

## Cross-device development

Start with [PROJECT_CONTEXT.md](PROJECT_CONTEXT.md) for the working branch, product direction, architecture, local setup and remaining decisions. For frontend or UX tasks, read [Francois’s design preferences](docs/DESIGN-PREFERENCES.md). Apply the interface-design-review skill to the rendered result when installed, or follow the same checks described in the handoff. Keep production release decisions separate from development.

### Shared branch and session closeout

Francois explicitly requested ongoing cross-Mac continuity on 21 December 2026. GitHub branch `codex/frnge-development-2026-12-21` is the shared working branch for this website. Apply this routine on either Mac and in new Codex/ChatGPT development sessions with repository access. The same routine applies to sessions that change only project decisions or research notes.

**When starting development**

1. Check the current repository, branch, working tree, and upstream. Fetch `origin` and inspect both local and remote changes. On a clean checkout of the shared development branch, fast-forward to `origin/codex/frnge-development-2026-12-21` before editing (for example, `git pull --ff-only`). If local work exists or the histories diverge, inspect and preserve it before integrating the remote work. Resolve straightforward conflicts without losing either Mac's changes. Ask Francois when intent is genuinely ambiguous. Never reset, force-push or discard changes to make the checkout match.
2. Read the refreshed `PROJECT_CONTEXT.md`, then the relevant linked documents and recent branch commits. Treat the actual code and latest verified evidence as authoritative, and distinguish proposals from approved or implemented work.

**Before completing a development or research session**

1. Update `PROJECT_CONTEXT.md` to reflect material changes, approved decisions, current implementation, actual verification and actionable unfinished work. Keep a concise current-state section and dated latest-session entry. Update the relevant lore/design/architecture source documents when their decisions change. Use Git history for older entries and retain important durable context in the main sections.
2. Inspect the diff and validate the affected changes. Include the updated handoff in the same push as the work. If asked to pause, save a coherent in-progress checkpoint and describe the exact remaining work and verification status. A development branch can hold work in progress; record it honestly.
3. Commit the intentional, in-scope project changes and context, fetch again, integrate any newer work, then push to the shared branch. Verify the remote points to the published commit and report the sync result. Francois has authorized this routine for development on the shared branch. No additional publishing confirmation is needed for routine in-scope development commits.
4. Keep credentials, private recordings, private diagnostics and embargoed material out of this public repository. Stage deliberately. Only merge to `main` or deploy to production when Francois asks for that separately. Preserve unrelated local edits if their intent is unclear. If GitHub access fails, retain the local commit and report that the remote is behind; retry at the next opportunity.

For a read-only session with no new durable decisions, no empty commit is needed. This workflow is performed at development-session boundaries, including when Francois explicitly says to sync or switch Macs.
