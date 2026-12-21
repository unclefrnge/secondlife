# New Pixel implementation — 14 November 2026

Implemented Francois's selection of New Pixel with refined casing. This supersedes the initial Chicago/R95 recommendation. Current direction is in `docs/TYPOGRAPHY.md`.

## Result

- Geist Pixel Square supplies system titles and identity headings; IBM Plex Sans supplies UI and reading text. GothicByte remains an occasional story accent. Selected fonts are self-hosted with source licenses retained.
- The welcome bar says `welcome`, with FRNGE and Second Life separated inside the window. Short controls and menu labels use quieter lowercase wording. Names, canonical file labels, track metadata and prose retain their spelling.
- Size utilities no longer switch families or collapse all large headings to 20px. Reading text is 16px, normal UI 14px and secondary text 13px. Native monospace remains for actual preformatted/command content.
- Removed small gothic instructions and secondary lore markers. Quest titles wrap; a minimum passage area and scrollable containing panel keep content reachable in small windows.
- Welcome account names now wrap into additional rows on phones instead of truncating. The welcome page can scroll when taller than the viewport.

This pass preserves the existing desktop, account actions, player, visitor state and story model. It does not implement the separate editable link hub, fake ads, or unfinished settings behavior. No deployment was performed.

## Validation

- `npm run typecheck`: passed.
- Final `npm run build`: passed, including its TypeScript check and static generation of all eight pages.
- `node --experimental-strip-types --test tests/intercom.test.mjs`: all four tests passed, covering stored replies, delivery, follow-up, unknown metadata and protected invalid saves.
- `git diff --check`: passed.
- Inspected the production build in the in-app browser at 1280×900 and 320×740. Checked welcome, alternate account selection, login/logout, file navigation, profile text, text quest and font credits.
- At 320px, welcome account names and profile content showed no horizontal overflow. The final quest retained a 130px passage region and all three complete choice labels; its long title wrapped rather than truncating. Internal reading remains scrollable.
- Computed welcome heading: Geist Pixel alias at 32px. Rendered pixel, reading and gothic roles inspected in context. Browser console reported no errors during the final welcome check.
- React review: no new effects, client dependencies or state contracts; changes are font assets, CSS, markup and interface wording. IDs and saved-progress schemas are unchanged.

Non-blocking existing tool notices: Next ignored a package lock outside the repository; Node inferred ESM for the existing test import. No full cross-browser, device or enlarged-text accessibility certification is claimed. The earlier specimen's 200% text check is separate from this implementation check.

## Screenshots

- `welcome-detail.png`: final welcome window, cropped from the actual browser screenshot with its full frame retained.
- `welcome-desktop.png`: full 1280×900 welcome capture.
- `welcome-mobile.png`: final 320px welcome, including all five account names.
- `desktop-profile.png` and `profile-mobile.png`: system titles and 16px reading text.
- `quest-desktop.png` and `quest-mobile.png`: the story accent and readable controls. The mobile screenshot is the final eight-rem minimum passage layout.
- `quest-mobile-choices.png`: interim scrolling check before the final minimum-height adjustment; not the final layout.

The original Mac retains intermediate patch and pre-implementation source snapshots. `fonts.json` records the selected font-file checksums. Existing unrelated workspace changes were preserved. Direction-document changes and new font assets are additional to that focused patch.
