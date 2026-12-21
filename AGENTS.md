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
