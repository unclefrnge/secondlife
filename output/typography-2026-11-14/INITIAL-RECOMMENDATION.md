# FRNGE typography direction

Recorded **14 November 2026**. Francois wants to preserve typography as part of the experience, while reducing the feeling that unrelated typefaces are competing. He requested a recommendation, concrete examples and a few outside candidates. This is a design study; the application's typography has not been changed in this pass.

## Recommended first pass: refined original

Keep **two working families and one occasional story accent**. Begin with the existing fonts and clearer assignments:

| Role | Face | Starting treatment |
| --- | --- | --- |
| Window titles, short identity headings | Sysfont Chicago recreation | 16px window titles; 32px short display headings in the specimen. Keep it out of long paragraphs. |
| Buttons, navigation, file names, settings and reading | R95 Sans Serif | Native 16px face for reading and primary actions; native 13px face for compact secondary metadata; native 20px face where appropriate. |
| Occasional Chamber chapter/place heading | GothicByte | Around 32px with room to wrap. One expressive heading at a time. |

Retire **Old English Gothic Pixel from routine interface roles**. It is an interesting face, but currently competes with GothicByte without a distinct narrative function. Keep the asset available for a deliberately authored document or advertisement if that material calls for it later.

Chicago is the strongest existing system signature in the comparison. GothicByte gives Chamber a different register while ordinary navigation remains predictable. The initial objective is consistency of roles and hierarchy, not making every application look identical. Winamp can keep its own skin typography.

This does not establish an album logotype or visual identity. Second Life's fuller artwork and concept are still to come from Francois.

## What currently causes inconsistency

The shell has four main families: R95 Sans Serif, Sysfont Chicago, GothicByte and Old English Gothic Pixel. The three imported R95 optical sizes are versions of one family, not three competing aesthetic choices. Pixelspace is retained in `public/fonts` but is inactive.

- Generic size classes also select a font. `.text-xs` / `.text-sm`, `.text-base`, and the larger classes switch between R95 optical faces. This can be appropriate for bitmap fonts, but the optical choice should be confined to R95 text, rather than accidentally overriding a semantic title or reading role.
- `.text-lg` through `.text-4xl` all resolve to 20px. That flattens hierarchy even when a component asks for a larger heading.
- `.font-machine` and `.font-mono` both select proportional R95. Their names imply a distinction the visitor does not see. The descendant rule also forces spans back to 13px.
- Both gothic classes force lowercase. Casing should be an explicit editorial choice for a particular title, not a global transformation of names, navigation or instructions.
- Small gothic instructions, compact 13px reading and truncated story titles make a font problem look larger than it is. Fix wrapping, spacing and text size along with family assignments.

Implementation should introduce semantic roles for system title, UI, reading, metadata and story heading. Preserve R95's optical-size mapping inside its own roles. Avoid fake bold, stretched lettering and arbitrary tracking on the pixel faces. Essential controls and long titles must reflow at increased text sizes.

## Three specimens

The same content, palette and layout are used to isolate the typography change. These are type specimens, not an approved welcome-screen layout.

1. **Refined original:** Chicago + R95 + a restrained GothicByte accent. Recommended first step; closest to the existing website.
2. **Readable hybrid:** Chicago + IBM Plex Sans + GothicByte. Strongest alternative for document-heavy use and enlarged text. If selected, Plex replaces the regular reading/UI role in this treatment; do not scatter a fifth face across individual paragraphs.
3. **New pixel:** Geist Pixel Square + IBM Plex Sans + GothicByte. A lighter, newer pixel treatment. It works, but loses some of Chicago's particular personality. Departure Mono is included as an alternate title face in the design controls.

The design controls also compare the two existing gothic faces, remove the gothic accent in favour of the system heading, and enlarge sample text to 200%. The file-name sample uses current prototype content; it does not validate final album sequencing or release status.

## Outside candidates

- [IBM Plex Sans](https://github.com/IBM/plex): a useful reading face with a technical character and less bitmap texture. My preferred outside candidate if longer documents need a smoother reading experience. The official family is designed for UI and other media and is available under OFL 1.1.
- [Departure Mono](https://departuremono.com/): a monospaced pixel face by Helena Zhang. Good candidate for a deliberately machine-like title, boot readout or timecode. Broad use would make labels longer and the whole desktop more terminal-like. The font asset has an [OFL 1.1 license](https://github.com/rektdeckard/departure-mono/blob/main/public/assets/LICENSE); the website repository's MIT license is separate.
- [Geist Pixel](https://vercel.com/font): a family of pixel treatments; Square is shown in the specimen. A possible replacement direction for system titles, rather than another accent to add alongside Chicago. [Official font files and license](https://github.com/vercel/geist-font).

The current Chicago recreation is by [NOW IN TIME](https://nowintime.itch.io/macintosh-sysfont-chicago-pixel-art-gameboy-font). Retain the existing attributions in `public/fonts/README.md`. Outside candidates are stored only with the study, not installed on the computer or added to the running application. Their exact source commits and retained licenses are in `output/typography-2026-11-14/`.

## Evidence and limits

The inline comparison uses actual embedded font files. The study includes desktop captures of all three directions, mobile captures, a long file-name sample, and a separate 200% text fixture. Browser checks found no horizontal overflow in the inspected 320px layouts, including the enlarged alternatives. Font roles were checked through computed styles and rendered glyphs; the local preview reported no console errors in the inspected enlarged state.

The optional host design-control panel was not available in the standalone preview, so its alternate state was checked through the enlarged fixture. The existing site itself has not received these changes or a new accessibility audit in this typography pass.
