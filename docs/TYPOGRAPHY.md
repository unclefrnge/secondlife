# FRNGE typography — selected direction

**Selected by Francois and implemented locally on 14 November 2026.** The New Pixel specimen is the chosen starting point. This supersedes the earlier recommendation to retain Chicago and R95.

Francois preferred the crispness of New Pixel, disliked the capital W and the `FRNGE / Welcome` title treatment, and asked to explore more lowercase typography before implementing it. Typography should still belong to his music project. No new genre, album concept or final album logotype has been inferred from this feedback.

## Active type system

| Role | Face | Treatment |
| --- | --- | --- |
| Window titles and short identity headings | Geist Pixel Square | 16px system titles, 24px app headings, 32px welcome album heading; regular weight and normal tracking. |
| Reading, navigation, controls and file names | IBM Plex Sans | 16px reading, 14px ordinary UI and 13px secondary text; Regular, Medium and true Italic are bundled. |
| Occasional story title | GothicByte | 24px on small quest screens, 32px when there is room; lowercase display treatment with wrapping. |

Native monospace remains available for actual ASCII/preformatted content and command input. It is not the default face for prose or ordinary interface labels. Winamp retains its own skin typography.

Chicago, R95 and Old English Gothic Pixel are no longer loaded by the shared application shell. Their retained assets and historical attributions remain available. Departure Mono and Pixelspace are comparison candidates, not active additions.

Font choice is independent of size utilities. The previous rules that changed families through `.text-*`, flattened every large heading to 20px, and forced machine-text descendants to 13px have been removed. Pixel and gothic faces are not synthetically bolded or letter-spaced.

## Casing and wording

Use lowercase for short interface language: `welcome`, `files`, `settings`, `log in`, `minimise`, `choose a path`. Avoid a blanket lowercase transformation of paragraphs, editable text, canonical file names, artist/platform names or track metadata. FRNGE and Second Life retain their identity spelling; characters such as Knight and Parker remain named normally in prose.

The welcome title bar now says only `welcome`. FRNGE sits above the Second Life heading inside the window. Fictional accounts and their existing behavior remain. This pass does not implement the separate editable welcome link hub or fake-ad proposal.

Use normal sans text for `echo`, instructions, secondary lore labels and track lists. Reserve gothic display type for a meaningful story moment. The quest's long scene titles wrap, and its passage keeps a minimum reading area when a small window needs to scroll.

## Implemented surfaces

- Shared fonts, type scale, window titles, menus, dialogs and font credits.
- Welcome branding, quieter control casing, a wrapping account grid and a page that can scroll on short screens.
- Artist profile, file reading, release/contact headings and settings heading.
- Quest title hierarchy, instruction labels and supporting panels.
- Chamber Line heading and message size.

Visitor state, account IDs, story identifiers, file IDs, stored replies and album metadata were not migrated or reset by this implementation. The existing account actions and settings behavior remain as they were; typography does not make unfinished controls functional.

## Sources and attribution

The fonts are self-hosted, unmodified official webfont files. No system-font installation or external font request is required.

- [Geist Pixel](https://vercel.com/font), [official repository](https://github.com/vercel/geist-font), commit `ef2597cfc42f4797676df105517ccc0a1cfa6569`; local `public/fonts/GeistPixel-OFL.txt`.
- [IBM Plex](https://github.com/IBM/plex), commit `bc6a7e4b37634eb79785d59781893db63ee3edcb`; local `public/fonts/IBMPlexSans-OFL.txt`.
- Existing GothicByte attribution and legacy typeface records: `public/fonts/README.md` and the in-app credits.

## Evidence

The initial three-way study and its original recommendation are retained in `output/typography-2026-11-14/INITIAL-RECOMMENDATION.md`. The selected implementation, screenshots and validation are recorded in `output/typography-implementation-2026-11-14/REVIEW.md`.

Implementation is local and has not been deployed. Further typographic adjustments should build on the chosen New Pixel direction, rather than restarting with the earlier Chicago recommendation.
