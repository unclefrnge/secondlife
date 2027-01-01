# FRNGE Records publication

Records Desk v0.6 is the private capture, editorial and collection workspace. ChamberOS is the reader. There is no shared private database, login or AI API connection in the public website.

## Publish an edition

1. Add records, listening links, genres and experiences in Records Desk. Dictate and edit reactions there; keep the original notes private.
2. Review the assisted text yourself, approve only the words you intend to publish, set the collection title, subtitle, introduction and issue date, and freeze an edition. Include the desired frozen editions in the Desk's publication export. Earlier editions remain available if selected in the export.
3. On a clean checkout of the shared development branch:

   ```sh
   npm run records:import -- "/path/to/FRNGE-records-publication.json"
   npm run records:check
   git diff --stat
   git status --short
   ```

   This import replaces the public archive with the selected frozen editions. Review the generated manifest and HTML. Do not commit any private backup or raw notes. The import rejects unknown fields, unsafe URLs, duplicate slugs and malformed content rather than leaking them. Direct links and labelled platform search links are distinct. Artwork is optional and currently limited to Apple Music, Spotify and Cover Art Archive HTTPS hosts.

4. Run `npx next typegen`, `npm run typecheck`, `node --test tests/*.test.mjs`, `npm run lint`, and `npm run build`. Open the local website and verify the desktop Records shortcut, /records, edition navigation, window close/minimise/restore/resize, genre and experience filters, listening links, text controls, print and narrow-screen layout.
5. Sync the reviewed changes to the shared development branch as specified in AGENTS.md. Production deployment remains a separate decision. The public GitHub repository itself is visible to everyone, so never sync a draft or an embargoed edition there. The noindex directive is not authentication.

## Synthetic preview

The default archive has no editions. To see the reader with two clearly fictional test collections and three entries, run this locally in a disposable checkout:

```sh
npm run records:import -- tests/fixtures/records-publication.synthetic.json
npm run dev
```

Open /records, /records/records-2026 or /records/2027-eps-reader-test. The legacy /records/2026 alias works for the standard 2026 collection, unless an edition actually has the slug 2026. Filters operate on the editorial tags included in the manifest. The paper-style document preserves approved prose, listening links and formatting controls. Its editorial layout pairs a plain collection heading with clearly separated artist/album headings, optional square cover artwork (40% of the story width floated left with prose wrapping below it; full-width above the text on narrow screens), genre and listening-experience text, and underlined platform links. The white paper is surrounded by black and dark-grey toolbars with blue interactive accents. Collection and genre/listening-experience filters share the archive navigation bar. Standalone documents retain their own filters; the embedded reader receives only public filter values and frame width from its verified parent. Alignment and link colour are fixed; zoom, font, spacing, outline, print and distraction-free view remain available. Standard editions remain unranked. Top 10 editions opt into an explicit editorial order, with ranking derived only from the first ten positions. Do not commit the locally generated synthetic manifest and pages.

The document runs in an isolated frame and never calls the private Desk. The website rebuilds from an approved export; it is not a live sync. Submitting a new publication export is an explicit step.

## Earlier layout validation (27 December 2026)

The six adapter tests and generation consistency check pass. Both preview builds reached READY. Rendered Chrome checks verified the 40% cover column and independent right-hand text column with a long note, top-bar genre and listening-experience filters, combined no-match state, Clear, outline, and 390 × 844 responsive layout. At that width the artwork measured 348 px and the note began below it, aligned to the artwork’s left edge. The reading-tools strip scrolls horizontally on narrow screens. [Sample layout preview](https://secondlife-a0ra9a92g-unclefrnges-projects.vercel.app/records/records-2026) contains illustrative catalogue entries only. Physical-device and full regression/lint checks remain outstanding.

## Reader revision

The title leads directly into the date and count. Long notes wrap beneath the cover. Genre pills sit alongside plain italic listening experiences where space allows. The toolbar uses accessible names and compact dropdowns. The archive orders collections by descending year, giving the first entry a larger italic title. The mobile reader hides the editing strip at 767 px and below while retaining archive navigation and filters.

The window bar contains archive navigation, the plain edition title, Chapters and Print. Very narrow windows retain Chapters and use browser printing. Typography is fixed. Main genres and Fit for use the existing genres and tags arrays. Only the filters remain below. The sandbox receives width and named reading commands from the parent and handles preferences locally.

Release subtext displays LP / EP / Single / Compilation, date, then optional label. MusicBrainz label lookup is performed in the local Desk on a matching original-date release. Public manifests may include a plain recordLabel field; legacy manifests remain valid. The test preview uses Warp Records and Smalltown Supersound from artist/label metadata.


## Top 10 and other great records

The archive envelope remains `frnge.records.publication.v1`. A standard edition keeps its original `frnge.records.edition.v1` schema. A Top 10 edition uses `frnge.records.edition.v2` with `layout: "top10"` and at least ten entries. The first ten entries have the same full approved fields as standard editions. Later entries permit only ID, artist, title, genres, listening-experience tags and optional public artwork. The validator enforces the positional allowlist, valid URLs and artwork hosts, unique IDs, the size limit and at least one public tag or genre for each listing. Mixed archive versions share the same index and routes.

The reader presents a small olive full stop beside the rank, existing artwork-led reviews, and a compact unnumbered listing section. The original rank remains visible when genre or Fit for filters hide other records. The section heading disappears when no listings match. Chapters and print use the actual visible releases. Listening and purchasing destinations share the inline text treatment and explicitly labelled search links.

The private Desk stages through a separate local reader copy. Before Top 10 can be published live, release both reader source files to main with any existing generated documents regenerated from the current main manifest. The Desk verifies byte equality of both sources and generated files before submission. Keep synthetic publications in disposable local checkouts. Actual publication remains an explicitly confirmed Desk action after the renderer release.

### Countdown option

A v2 edition may include `rankOrder: "descending"` to render the first ten entries starting at rank ten and ending at rank one. Array order still defines ranks and the extra listings remain in their existing order after the ranked section. The absence of this optional field retains the legacy ascending presentation. Compact listings use their explicitly selected artwork, artist, title, genres and listening-experience tags.

### Edition illustration · 1 January 2027

An optional `illustration` field on either edition schema is a bounded square JPEG data URL supplied through Record Crate. This is the playful editorial opening image, chosen for character and clean social screenshots. It is independent of individual album covers. Desktop and medium-width readers place the illustration on the right of the title, date and subtitle. Narrow readers centre it above the title and give the paper generous horizontal and vertical spacing; the reference border indicates the screen extent. The 2026 edition uses François’s supplied monochrome barrel character on white. Future editions can replace or omit their image. Existing image-free editions retain their layout.

### Screenshot mode

The camera button in the edition window opens the same generated reader as a standalone white page using `#screenshot`. It hides the ChamberOS interface, reader toolbar and filters and retains the complete unfiltered edition, illustration and generous mobile margins for story screenshots. The page scrolls normally. Browser Back returns to the edition window. The clean view is generated from the same frozen edition and can be linked directly.
