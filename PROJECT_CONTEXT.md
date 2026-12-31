# FRNGE / ChamberOS development handoff

## Start here

This is Francois Maritz’s personal artist website, with Second Life (his debut album) as its central project. The visitor arrives at a useful music/contact link hub inside ChamberOS and can optionally explore a desktop containing his actual work, music and Chamber stories. Keep that immediate purpose clear as the fictional world deepens. Francois will supply fuller album material and meaning.

The shared development branch was established on 21 December 2026 from the working desktop, including the 5 December till research. This document is maintained as the current handoff for both Macs. The base is `0333f447866378b85f6fae2a10c27c3b1fa7f84a` on `main`, verified on frn.ge on 28 November with the framework and security patches. The branch is for continued development and review. Production release decisions are separate. The earlier Knight resident experience is preserved in `codex/chamberos-resident-alpha`. Historical `codex/r2-library-winamp` research predates the current player.

## Open it on another Mac

Use Node 24 (24.13.0 was used on this Mac), npm, and Git. For a fresh checkout:

```sh
git clone --branch codex/frnge-development-2026-12-21 https://github.com/unclefrnge/secondlife.git frnge-development
cd frnge-development
npm ci
npm run dev
```

Open `http://localhost:3000`. Open that folder in ChatGPT/Codex on the other Mac. If you already have a clone with local changes, create a separate checkout or worktree to keep those changes safe. Both Macs use `codex/frnge-development-2026-12-21`. Follow the session sync routine in [AGENTS.md](AGENTS.md).

The application uses Next.js 16.4.6 App Router, React 18.3.1, TypeScript, Tailwind, Radix, Media Chrome and local data. Read `AGENTS.md` and the relevant installed Next.js documentation before implementation. The lockfile pins dependencies. No secrets are needed for the ordinary desktop and games.

## Switching between Macs

GitHub is the shared workspace for the source and this living context. At the start of development, ChatGPT/Codex fetches and integrates the latest branch commits and reads the updated context. At the end, it records decisions, implementation, verification and unfinished work, commits the changes and pushes the development branch. This applies to research/decision sessions as well as code changes. Before switching Macs, let the current session finish its push. If either checkout contains overlapping local edits, preserve and reconcile them before pushing. Local-only files and browser saves require their own transfer when needed.

### Records Welcome refinement · 31 December 2026

- The yearly collection title is left-aligned at all viewport sizes. The star sigil is replaced by the existing monochrome disc glyph. Typecheck and generated reader consistency checks passed.
- All 32 listing release dates were checked against Apple Music catalogue records (31) and the Genesis Owusu official artist store (one). The 42-record edition is staged in the private Records Desk for live submission.

### Latest session · 31 December 2026 · iChoonz toolbar correction

- Francois reported the live Bandcamp transport sitting below the control bar and the missing volume slider. The live native Bandcamp iframe now occupies the existing Play/Pause slot on desktop, narrow windows and mini mode. Its actual key stays in the same place and the frame keeps playback through browsing and minimise. The redundant Bandcamp strip is removed.
- Volume remains visible in the toolbar and mini player. Hosted audio, SoundCloud and YouTube support adjustable in-player volume. Bandcamp and Mixcloud use device volume and Apple Music uses its provider controls, so these sources show an explicitly disabled slider with a short explanation. Mixcloud no longer calls an undocumented volume method.
- Verified the live Bandcamp Brown Tint key in the production build and its playback continuity into mini mode. The YouTube alternate accepted volume `0.34` on desktop and mobile. Chrome and WebKit passed the existing exact-width, playback, queue and navigation suite, with additional hosted volume, native dock, SoundCloud volume and Mixcloud capability checks. Type generation, typecheck and the local production build passed. The production base passed 31 Node tests and the development branch passed 32.
- The corrective release on [frn.ge](https://frn.ge) is `ff0b8ff9e3fab766615c00d4cdeedada3000d1bc` on `main`. Vercel deployment `dpl_HGFSt1iP8HcnEEy6SucdrCWfpxHd` reached Ready with the production domain assigned. It contains only the iChoonz correction on the preceding live release. The Top 10 Records renderer and publication work stays on the development branch for its own release.

### Chamber Top 10 · 30–31 December 2026

- Added opt-in Top 10 editions to the public Records adapter: mixed v1/v2 manifests, ten exact reviewed entries followed by strictly allowlisted compact listings, ordinal labels, section-aware filters and Chapters, and deduplicated inline Listen / Buy links. The existing routes, archive index and window remain compatible.
- The matching private Desk and local integration reader now support explicit sequence editing, draft readiness, confirmation, local stage and simulated live submission. The current public archive remains empty. The user must explicitly authorise a separate reader release to main before any Top 10 live content submission, since Desk checks byte-for-byte renderer parity and generated-page consistency.
- Verified synthetic local staging and simulated live submission with exact HTML comparison. The private Desk passed 127 tests and the website passed all 32 Node tests, generated reader consistency, route type generation, typecheck and production build. Chrome verified the standalone and embedded ChamberOS readers at desktop, narrow and phone widths, including fixed filtered ranks, Chapters, archive navigation, artwork stacking and print styling. Repository lint still reports the pre-existing state-in-effect error in `lib/hooks/use-window-size.ts:39` plus 33 warnings. Physical phone testing and production release remain separate. See [Records publication](docs/RECORDS-PUBLICATION.md).

### iChoonz playback refinement · 30 December 2026

- Implemented the staged [UX plan](docs/ICHOONZ-UX-PLAN.md) on the shared development branch. The desktop transport has permanently reserved key positions, the narrow-window transport keeps its 46px action at the bottom-right, and the mini transport keeps its centre key and independent provider credit. The graphite shell, recessed LCD, silver controls, catalogue and ChamberOS window language remain in use.
- Library owns the current playback phase, source generation, collection origin and queue occurrence. Ready events no longer imply sound. Starting can be cancelled, buffering can be paused, gesture recovery stays visible, and retry/replay retain the queue. The waiting queue has no current index, includes the first addition in Up next, and permits duplicate removal before playback. Back unwinds Now Playing and Queue and restores the release/shelf scroll and opener. YouTube stays visibly mounted in browse, Queue and mini mode.
- SoundCloud and Mixcloud retain actual provider controls and gesture recovery. Hosted audio, SoundCloud, Mixcloud and YouTube use the fixed app key. Bandcamp and Apple Music expose their native controls through an honest Open player action. Bandcamp's active iframe docks without reloading on view or size changes. Apple Music is explicitly available from Playback options for the three feature tracks that otherwise prefer YouTube.
- Verified the six exact container widths (320, 390, 640, 641, 768, 1024 CSS px), a separately resized window, 320/390px phone viewports, landscape and mini mode. Chrome and WebKit advanced, paused and resumed real HTML audio using generated test tones. The same key node stayed in place through scroll, Songs, search, Queue and restore. Deterministic SoundCloud events exercised cancellation, stale callbacks, gesture recovery and retry. Idle duplicate removal, seek and Back scroll restoration passed. In live Chrome, SoundCloud and YouTube played and paused/resumed, Mixcloud recovered through its native widget then responded to the app key, and Bandcamp native audio and Apple Music previews advanced in mini mode and paused using the same frame. WebKit confirmed SoundCloud and YouTube after a recovery press, and Mixcloud after a native start. Files and calendar opened the correct recordings in the existing player and close removed the window.
- Route type generation, typecheck, 31 Node tests and the local optimized build passed in an isolated snapshot. Lint still exits with the existing Records state-in-effect error in `app/work/PublicDesktop.tsx:80` and 33 warnings. Physical iPhone Safari, virtual keyboard/safe-area behaviour and exhaustive high-zoom/network scenarios remain unverified. The refinement session did not deploy to production. Temporary test audio and environment overrides are excluded and removed from the working checkout.
- Production release authorised on 30 December 2026. `main` was fast-forwarded to `5b57c3e50e3885ead4c54209413ace3e3ac25571`. Vercel deployment `dpl_9NYKe3jaZysWgYjWJterj2UYBSqh` reached Ready with [frn.ge](https://frn.ge) assigned. This release includes the committed monochrome desktop glyph update. The concurrent Top 10 Records development changes were outside this release.

### iChoonz UX audit · 30 December 2026

- The [execution plan](docs/ICHOONZ-UX-PLAN.md) was established from source and archived screenshots. Its latest implementation and acceptance notes record the subsequent runtime changes and verified behaviour.

### Player naming · 30 December 2026

- Francois approved `iChoonz` (lowercase i, uppercase C) as the replacement for CH4MB3R Player. The shared player name and `/music` page title use the new spelling. The Music shortcut, routes, playback, queue, and window behaviour are unchanged. Source labels and consumers were checked; rendered and build checks remain outstanding because this session has GitHub connector access but no reachable local clone. No production deployment.

### Records integration · 27 December 2026

- Prepared the Records archive and paper-style reader integration against the development branch at `7e18da1fdeff49598abb05f5e65698a21a14517e`. The Records Desk remains a private local tool; only explicitly frozen and selected public editions are imported into the website. The initial archive is empty, with two synthetic editions available as local test fixtures.
- Added the Records desktop shortcut, window, archive and collection routes, genre/experience filters and the existing reader's text controls. Reader HTML is generated from a strictly validated public manifest, with no raw reactions, drafts, databases or credentials. See [Records publication](docs/RECORDS-PUBLICATION.md).
- All five new adapter and reader-control tests pass with empty and synthetic publications, as does the import consistency check. GitHub read/write was restored and integration commit `ecfa2794ce4b4f4379943be875813d333d0f54bb` is synced to the shared development branch. Vercel built both the empty development preview and the isolated synthetic preview successfully, including Next.js TypeScript checks. Authenticated HTTP checks returned 200 for the empty archive, sample archive, sample edition and generated reader; the reader served its sandbox CSP, noindex and no-referrer headers. The sample-only commit `700a70aa8fbebf82f768d0675c60715dd5813469` is on `codex/frnge-records-integration-2026-12-27`, at [test archive](https://secondlife-14789zroc-unclefrnges-projects.vercel.app/records). Never merge its synthetic publication into the shared development branch. Rendered desktop/mobile interaction checks still require Vercel sign-in; full lint and existing regression suite have not been run in the restricted session. No production change.

### Editorial reader refinement · 27 December 2026

- Francois liked the integrated reader and requested a more editorial treatment, referencing Pitchfork's list layout for simplicity, not reproduction. The existing document window and reading toolbar stay. The paper has an olive rule and pixel FRNGE byline, a clear headline/deck hierarchy, sans-serif artist names with italic album titles, left-hand square covers occupying 40% of each story, with the artwork stacked above the text on narrow screens, plain serif prose, separated genre/listening context and text links. No rankings, ad-like panels or invented editorial claims. Missing covers omit their visual slot.
- Signed-in Chrome verified the original reader's genre filtering, clear/reset and document outline. Revised visual preview uses public Apple Music catalogue artwork and metadata for illustrative layout records, with explicitly non-review placeholder text. The actual shared archive stays empty. Six adapter tests pass after the refinement. Desktop testing verified catalogue artwork, genre filtering and clear, the zoom/reset controls, and distraction-free reading. Francois requested larger left-aligned covers and artwork-first stacking on phones. The layout now follows that direction. Chrome verified the left-cover desktop preview and the standalone responsive reader. Its narrow viewport override reported an embedded sandbox viewport twice the actual iframe width, clipping the article. The frame now sends only its visible width into the isolated reader, with source and origin checks and a regression test; the final embedded narrow preview passed in Chrome at 390 × 844, with a 388 px paper, 348 px cover, no clipped prose, cover above the artist/title and working outline navigation. Desktop rendered with a measured 40% cover ratio and loaded artwork. All six adapter tests and the consistency check pass. Both Vercel development builds reached READY. The shared code is at `3e4bf54d873bf96d2104be4a1d27497d679634e8`, and the isolated sample preview is `ccaba0ac36268d028b83b5471616383d912c4a31` ([view sample](https://secondlife-2pprgd609-unclefrnges-projects.vercel.app/records/records-2026)). The sample catalogue records are layout examples, not FRNGE selections. Physical-device testing, the full regression suite and lint remain outstanding. No production changes.

### Records countdown refinement · 31 December 2026

- Added optional v2 countdown presentation with the canonical rank sequence retained, plus collection-scoped listing artwork consent and direct tag editing in Desk. The reader accepts mixed ascending and descending editions. The current user's private collection preference is set to countdown with listing artwork included. Website renderer release to main remains separate.
- CMS and website Node regression suites passed; existing public archive remains unchanged.

### Welcome Records feature · 31 December 2026

- Added a compact cream Chamber Records panel immediately below ALSO. It links to the most recent published edition when available and the Records archive otherwise. The Welcome frame has additional room and keeps existing music links, contact and footer. Chrome verified desktop and 390px mobile appearance and archive navigation. Type generation, typecheck, all 33 Node tests, generated reader consistency and production build passed. Production release remains separately authorised.

### Records production release and shortcut styling · 31 December 2026

- Francois explicitly authorised production release of the Records reader and Welcome feature. The Welcome Records panel uses the publication title and the small ALSO star sigil, centred on desktop and left-aligned on mobile, falling back to the authorised 2026 collection title before its first publication. Desktop and Contact shortcut glyphs use the same olive plate and corner-arrow style as listening shortcuts, with compact mobile sizing. Chrome verified desktop and 390px mobile layout, title-only panel and archive navigation. Type generation, typecheck, all 33 Node tests and reader consistency passed.
- The initial production release `ca00afd5479e89b4da78ef42cf6c6ea3f261c25b` reached Ready on Vercel deployment `dpl_AwNS76EhSxa9TonmoowTWJvP7h17`. The read-only Record Crate live publication preflight succeeded against GitHub main for a synthetic v2 countdown edition. The final star/alignment refinement was released on main at `908b28d5719dd785e8eb02c19dadbf132d2bff13`, Vercel deployment `dpl_29ZkhAxujznPFLkPkPhcoWryymsP` Ready with frn.ge assigned. Chrome verified the deployed desktop and phone Welcome panels, title alignment, sigil, shortcut plates and Records archive navigation. The actual collection remains subject to its separate verification and author-controlled publication confirmation.

## Where development stands

| Area | Current implementation |
| --- | --- |
| Welcome | `/` boots briefly into a public link hub. ALSO leads into Spotify, Bandcamp, Apple Music and SoundCloud, plus Contact, community and desktop folders. Phone links get priority and use available height. `lib/home-links.ts`, `components/welcome/WelcomeContent.tsx`, `app/home.module.css`. |
| Desktop | The `(desk)` route group shares `app/work/PublicDesktop.tsx`. Files has independent folder tabs and histories for Welcome, Selected work, Releases & radio, Press, and Games. Direct links, focus, minimisation and window positions work within the public shell. `/desktop` redirects home. `app/work/folder-tabs.ts`, `FolderExplorer.tsx`, `PortfolioFrame.tsx`, `components/welcome/PublicDesktopChrome.tsx`. |
| Identity and type | Official ChamberOS rings/stacked/horizontal/wordmark artwork in `public/brand/chamberos`. About uses the wordmark. New Pixel typography uses Geist Pixel Square/IBM Plex Sans with GothicByte for occasional story headings. Local font subsets keep full fallbacks. `docs/TYPOGRAPHY.md`, `docs/CREATIVE-DIRECTION.md`, `public/fonts/README.md`. |
| Portfolio | Sourced film, fashion, radio, release and press records with album/recording credits. `lib/work-folders.ts`, `app/work/directory.ts`, `docs/FRNGE-WORK.md`. |
| Records | Archive at `/records`, edition paths `/records/<slug>`, paper reader embedded in the existing desktop, standard and Top 10 formats, public-only data compiled via `npm run records:import -- <publication.json>`. See [publication workflow](docs/RECORDS-PUBLICATION.md). |
| Music | `/music` opens the iChoonz library, with releases, credits, track versions, queue, shuffle/repeat, provider playback and minimised dock. Files and calendar share the same player. `app/work/Library.tsx`, provider components, `lib/music-catalogue.ts`, `lib/listening-queue.ts`, `content/music/` and `components/player/`. |
| Settings and clock | Persistent wallpaper, motion, sound and system preferences; fictional device signals; a release/radio calendar sourcing catalogue and published JSON entries from `content/releases`. `components/welcome/SystemSettings.tsx`, `components/calendar`, `lib/calendar-catalogue.ts`, `lib/hooks/use-desk-preferences.ts`. `scripts/release-editor.html` and `.pages.yml` author entries. |
| Games | Games contains Gogo’s Grocer (till.ch), Paku Paku and A Dark Room. The latter two use licensed bundled sources and isolated frames with scoped saves, muted/hidden handling and cleanup. Dwarfs and Backcountry were rejected. `components/games`, `lib/desktop-games.ts`, `lib/arcade-storage.ts`, `public/arcade/SOURCES.md`. |
| Till and lore | Current playable relief shift and original story, portraits, physical keys and printable earned slip. `lib/grocer-quest.ts`, `lib/grocer-shift.ts`, `components/games/Till.tsx`, `TillMachine.tsx`. The December first-shift proposal is still exploratory. |
| Other routes | `/chamber-text-quest` is the separate parser game. `/chapters` and `/appendix` redirect home. `/download` has a placeholder signup and download URLs. `/contact` and `/privacy` remain available. |

## Read these for continuity

- [Records publication](docs/RECORDS-PUBLICATION.md) describes the private authoring / public website boundary and preview workflow.
- [Creative direction](docs/CREATIVE-DIRECTION.md) records Francois’s approved visual and product decisions, plus dated proposals. Follow the most recent confirmed direction where older experiments conflict.
- [Lore and continuity](docs/LORE.md) and [Chamber Times source index](docs/CHAMBER-SOURCES.md) explain the actual world, sourced records and fictional additions. Read before adding Chamber content or desktop story consequences. Recheck primary entries for new lore.
- [Till art direction](docs/TILL-ART-DIRECTION.md) gives the approved PJ and Sister Crumb drawings, palette, grid and required in-game checks. Keep the portraits specific to Chamber.
- [Music library and sharing research](docs/MEDIA-SHARING-RESEARCH.md) covers the currently shipped-in-branch catalogue and playback design, plus historical player and hosting experiments.
- [Portfolio and credits](docs/FRNGE-WORK.md) holds published source links. Preserve track-version and collaboration distinctions.
- [Typography](docs/TYPOGRAPHY.md) and [design preferences](docs/DESIGN-PREFERENCES.md) capture the owner’s design choices. Historical comparison specimens and audit screenshots are in `output/` and `docs/images/`; date them when referring to them.

## Prior decisions to preserve

Prioritise the first-time visitor’s latest release, listening and contact links, with breathing room and purposeful type. Keep the desktop optional and its controls truthful. Use the existing system window language, restrained decoration, and official logo variants. Keep the player active during minimise and folder navigation; close stops playback. Preserve approved game choices, original save formats and earned files. Browser-local saves and preferences are per origin/browser, so they will not follow a Git checkout to another Mac. Preserve unknown save versions and existing IDs including `gogos-till-01`, `till-slip.txt`, and `chamber.adr.save`.

The 5 December till research is a proposed 5–10 minute first shift at Gogo’s after a successful interview, with understandable customer needs and grounded introductions to the Chamber world. Francois asked to gently introduce obscurity, deepen relationships and move beyond repeated bread references. The latest continuous-afternoon timeline draws on music, technology, errands and relationships; it is a candidate for discussion, with no approved script or implemented replacement. Preserve the current relief shift and original story until implementation is requested. Fake advertisements and a LimeWire-like story encounter remain earlier future ideas. See the most recent dated sections of the lore and creative-direction documents.

## Local configuration and public repository boundaries

The GitHub repository is public. Keep credentials, embargoed releases, private media, personal browser state and private audit details outside Git. The optional local preview files `public/preview-audio/brown-tint.mp3` and `entourage-of-digital-messages.mp3` are excluded from Git. If you have permission to use those recordings, copy them separately and configure the public audio URL overrides in your local `.env.local` (`NEXT_PUBLIC_BROWN_TINT_AUDIO_URL=/preview-audio/brown-tint.mp3`, `NEXT_PUBLIC_ENTOURAGE_AUDIO_URL=/preview-audio/entourage-of-digital-messages.mp3`); these are optional and are exposed to the browser. Without them the catalogue uses its provider playback. The Baauer remix uses `app/api/music/baauer/route.ts` to resolve its expiring published Bandcamp stream at playback time. Do not store expiring signed CDN URLs in Git.

Contact production uses FormSubmit with hosted CAPTCHA. Alternative Resend/Turnstile needs server-side environment configuration (see README); local contact rehearsal uses a private inbox outside this checkout. Optional Iframely import expects `IFRAMELY_URL` or a local server. No real newsletter backend, multi-user state sync or artist upload service exists yet.

## Validation and next work

On the original Mac, this snapshot passed typecheck, all 18 Node tests, lint with 0 errors and 36 warnings, and a local production build. A fresh GitHub clone independently passed `npm ci`, route type generation, typecheck, all 18 Node tests and the production build. Next.js warns about React 18 deprecation for a future major version. For a newly installed checkout run `npx next typegen`, `npm run typecheck`, `node --test tests/*.test.mjs`, `npm run lint`, and `npm run build`. Use the existing tests as regression checks. Run a rendered desktop and narrow phone review for UI changes. Check whether the real content and identity belong specifically to FRNGE, what visitors notice and tap first, text wrapping/focus, navigation and window controls, loading/empty/error states, and reduced motion. Verify controls with keyboard and touch; use the till art guide's game checks for register changes.

Earlier browser tests covered mobile Welcome, WebKit/Chromium playback, arcade isolation and compatibility, print and saves; physical-device testing is still needed. When changing playback, start another track first, select the new recording with one tap, confirm it advances, highlights and switches to Pause, then actually pause it. Recheck both phone and desktop Safari where available. Provider network access affects streaming. For future releases review the contact rate limit if enabling Resend, existing report-only CSP observations, browser compatibility, and physical older iPhone/entry-level Android use. The detailed historical security assessment stays on the original Mac.

Current development priorities should follow Francois’s next brief. Keep the direct link hub and music experience reliable, continue the sourced Chamber character/game design, replace placeholder download destinations when supplied, and verify the whole experience before considering a live release.
