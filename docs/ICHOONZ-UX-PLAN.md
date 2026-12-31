# iChoonz playback refinement | 30 December 2026

## Brief for the implementing model

Implement the following on unclefrnge/secondlife, branch `codex/frnge-development-2026-12-21`. Read AGENTS.md and PROJECT_CONTEXT.md, sync safely, check for changes since the audit, then work through the steps below. Keep production separate. The owner wants predictable Play/Pause placement and state with minimal visual change. This is a proposed implementation plan. Only the name iChoonz and the broad direction have been approved. Start with P0. Defer unrelated changes.

**Pass condition:** Start a song, leave the pointer or thumb over Pause, scroll the release header out and back, switch to Songs, search, open the queue and pause. The control should stay under the pointer throughout within a given window size and mode. Resume at the same timestamp without changing the queue. The same action on any visible representation of the current recording should agree.

## Evidence and scope

Reviewed development source and archived screenshots under docs/images (chamber-library-desktop.png, chamber-library-release-phone.png, chamber-library-dock-phone.png). They predate the rename. The desktop capture shows a clear top-left cluster, the phone shelf shows a bottom-right Pause, and the phone release shows a large inline Pause with a readout-only bottom strip. Different recordings are shown. The code independently confirms the placement switch. No live build, device test or timing measurement was performed for this plan. Reproduce before changing behaviour. Line numbers are approximate. Follow symbol names.

Reference journeys from Spotify [Now Playing](https://support.spotify.com/us/article/now-playing/), [Queue](https://support.spotify.com/us/article/play-queue/) and [desktop browsing](https://newsroom.spotify.com/2023-06-20/spotify-desktop-experience-redesign-your-library-now-playing-views-customize/). Borrow separation of browsing and playback, a predictable current-track surface, and a direct route to Up next. Retain the iChoonz top transport on desktop, graphite shell, recessed green LCD, raised silver controls, square sleeves, existing type, search, sidebar and ChamberOS window behaviour. No new visual theme, navigation system, dependency or catalogue work.

## What is going wrong

| Priority | Evidence | Impact and desired result |
| --- | --- | --- |
| P0 | app/work/Library.tsx around 146 to 150, 298 to 309 and 369 to 380. useTransportPosition measures full visibility of the release action. ownsCurrent removes the toolbar key. sourceOwnsPlay separately suppresses it for some embeds. | A small scroll changes which control exists. The previous and next buttons can close the gap. A focused button can disappear. Keep the global slot mounted independently of content. |
| P0 | app/work/library.module.css around 111 to 121, 146 to 156, 201 to 254. The empty toolbar can disappear, Now Playing centres the keys, native audio changes order and single videos can hide the bar. | Fix position per window mode. A fixed button size alone cannot correct changing grid columns. |
| P0 | Library.tsx togglePlayback, onPlaying, loadRecording and SourcePlayer bindings. Separate loaded, playing, pending and failed flags. A ready event can clear pending before playback. While starting, another press can call play again or do nothing when controls are absent. | Give one honest action for each state. Verify slow starts, rapid taps, delayed errors and switching providers. These are risks inferred from the code. |
| P0 | BandcampDeck.tsx selects by native focus and receives playerinited. Recordings.tsx uses a plain Apple Music iframe. Neither path reports reliable playing or paused state here. | A selected embed can be silent. Keep real provider controls accessible. Never infer sound from selection, focus, elapsed time or iframe readiness. |
| P1 | Library.tsx activeCollection uses membership plus shownRelease or section. A filtered list that happens to contain the playing track can inherit Pause. Shelf selection also uses membership. | Separate the queue origin from a track appearing elsewhere. A different collection's Play starts that context. A row for the current recording toggles the existing session. |
| P1 | enqueue and lib/listening-queue.ts appendTrack promote the first queued item to index zero, while upcoming slices after it. | From idle, Add to queue can report success while Up next reads End of queue. Make the waiting item visible and removable without autoplay. |
| P1 | navigate pauses and unmounts YouTube when leaving Now Playing, including Queue. A later Play can find no bound controls until the stage mounts. | Preserve visible video in mini mode. Verify return, user gesture and timestamp. Do not promise background video. |
| P1 | back, openRelease and resetBrowseScroll, plus the queue and now views. Back from either goes straight to browse. Opening a release resets the shared scroll offset. | Verify the actual return journey and restore the previous view, query, scroll and focus. |
| P2 | CSS faceKey and artKey rely partly on hover. Native sleeve buttons can say Open while an overlaid glyph suggests Play. Retry has a Play glyph. | Clarify touch, keyboard and failure states without adding labels everywhere. |

## Execution order

### 1. Capture the baseline and write failing checks

Use the actual /music desktop and narrow window. Confirm the player is Library.tsx under PublicDesktop.tsx. ChamberDeck.tsx is mainly a shared icon import here. Avoid editing the old Winamp study. Inspect PlaybackIcon.tsx, PortfolioFrame.tsx, MiniPlayerBar.tsx, playback.ts and the source adapters. Check which providers are reachable with current public recordings.

Record the main key's bounding box relative to the player window, focus, accessible name, current recording, queue index, elapsed time, provider node identity and events at each transition. Use deterministic fake adapter events for timing tests, then real permitted playback for smoke tests. Keep instrumentation local. Capture release header fully visible, clipped by one pixel, entirely hidden, and visible again. Repeat while paused and while playing. Use the same recording for both captures.

### 2. Fix the layout first, in a small independent change

- Wide window, above 40rem container width. Keep the existing top row. Reserve a fixed-width area for Previous, the round primary key and Next. Keep disabled neighbours in position. Fix the leading offset when Back appears. Let the LCD text shrink first. Keep search and volume from displacing the cluster. Put a persistent Queue action beside the readout when space permits.
- Narrow window, at or below 40rem. Keep a bottom row inside the player window. Sleeve and flexible two-line readout on the left, fixed 46px primary key on the right. Keep the same right and bottom inset in Browse, release, search, Queue and Now Playing. Put expanded seek and skip controls above this row. The row itself stays anchored. Tapping the readout opens Now Playing. Provide Queue from there and preserve direct access where it fits. Test safe-area padding and keyboard opening.
- Mini mode has its own compact anchor. Reserve the centre key and equal side slots. Separate provider credit from the centred group. Preserve drag, restore, close and focus. Minimise keeps audio running, close stops it. No additional floating bar.
- Keep the existing prominent release button as a contextual shortcut. Its visibility must never hide the global action. It may mirror Pause for the active playback context. For another release it remains Play. Keep artwork, badges and row highlights visually subordinate. A paused current row keeps its highlight and a visible Play affordance on touch. Other rows remain quiet.
- Remove ownsCurrent as a render condition. Decouple useTransportPosition from app-owned visibility. Audit data-collection-visible, data-native-audio, data-video-only, :has rules and disabled button hiding. Retain native geometry code where still required. Avoid a blanket removal of sourceOwnsPlay that creates dead buttons.
- Reserve space even before selection. If there is a playable visible context, idle Play starts its first eligible track using the existing shuffle preference. With no eligible item, disable the key. Use the same resolver for enabled state and actual action. Never pass an empty queue into selectRecording's unchecked index lookup.

### 3. Make one playback decision for every surface

Keep one owner in Library or a small local hook. Derive the action, icon, accessible name, busy status and enabled state together. Share the result across toolbar, mini player, release, artwork, track rows, radio tiles and any keyboard shortcut. Keep session identity, source capability, queue occurrence, playback origin and browsing state separate. Do not create a second player.

| Observed state | Primary action | Behaviour |
| --- | --- | --- |
| Idle or queued only | Play | Start waiting queue first, otherwise eligible context. No silent autoplay on enqueue. |
| Starting | Cancel start if supported, otherwise busy | Keep button dimensions and focus. Prevent duplicate play requests. Never show confirmed playback solely from a click. |
| Playing | Pause | Pause in place. Keep current ID, queue and time. |
| Buffering after play | Pause with subtle busy indicator | Allow cancellation. Retain position and avoid a misleading Play flash. |
| Paused | Play | Resume existing engine. No queue rebuild or seek to zero. |
| Gesture required | Play or Open provider | Persist a clear recovery action until resolved. Do not rely only on a transient notice. |
| Failed | Retry | Retry the same source and queue entry once per press. Provide original link and available alternate. Avoid duplicate error panels. |
| Ended | Replay if no next entry | Advance exactly once according to repeat mode. At the end do not leave a false Pause. |
| Provider controlled, state unknown | Native control or Open player | Keep selection visible. Never display an invented Pause or playing animation. |

Use a source generation token or equivalent to ignore stale callbacks, timers and control unbinds after skip, retry, close or a source change. Bind cancellation to the current generation. Ready means commands are available. Playing requires provider evidence. Distinguish initial loading from rebuffering and a blocked gesture from a failed recording. Retain synchronous user activation for hosted audio on Safari. Avoid remounts on scroll, resize, metadata, queue inspection or minimising. Derive collection identity at play time from release ID or section plus normalised filter, query and collaboration flag. Preserve it across browsing. Keep queue duplicates distinct by occurrence, including repeat and removal.

### 4. Handle each provider explicitly

- HostedPlayer and SoundCloudPlayer support app controls. Keep SoundCloud's progress confirmation and check its 150ms startup retry cannot restart a deliberately paused track. Verify the 18s timeout clears on pause or switch. Keep attribution and working seek and volume.
- MixcloudPlayer exposes commands and events despite nativeAudio selecting the widget layout. Test an app-owned fixed key with the widget visible. Keep its original controls usable and surface gesture recovery if needed. Verify the five-second prompt clears after true playback.
- BandcampDeck positions a single keyed iframe between measured slots. Prefer a stable active dock slot for that same frame. Keep initial native activation working. Do not reparent, clone or reload the active iframe, intercept clicks, or overlay a pretend toggle. If a reliable fixed native target cannot fit, use a fixed Open player action and show the actual widget. Check duplicate appearances of a URL, keyboard activation and switching away from the old frame. Preserve outgoing audio cleanup.
- Apple Music has no control bridge in the reviewed path. Show its native UI with a predictable route to it. Confirm whether any current catalogue item uses it.
- YouTube should remain visible during playback. Keep the stage mounted when viewing Queue if it can stay visibly usable. Otherwise preserve the intentional pause and saved position, make return explicit and require a fresh gesture when necessary. Verify browsing never leaves hidden audio. Test mini video and switching back to audio.
- Publisher-only links remain external and excluded from playback order. Keep their accessible labels explicit.

### 5. Resolve secondary journeys after the transport is stable

1. Queue from idle. Model pending entries before a current item exists, or implement a clearly labelled waiting state. Ensure Queue is reachable, its count includes the first waiting item and each entry can be removed. Test adding twice, removing either occurrence, starting, shuffle, repeat one/all, end and empty. Preserve existing history and explicit additions on pause and resume.
2. Navigation. Store the previous panel and a small browse snapshot before drilling down. Shelf → release → Now Playing → Queue → Back should unwind one level at a time and restore the original tile and scroll. Preserve filters and layout. Return focus to a connected visible opener or a sensible fallback. Do not add browser history entries for playback toggles.
3. Clarify actions. For playable sleeves make the glyph and label match the click. Keep the title as a predictable way to open details. Give provider-only releases an honest Open action. A queue-add control must never trigger row playback. Keep disabled and unavailable states distinct.
4. Accessibility and resilience. Use real buttons, visible focus, Enter and Space, and at least 44px touch targets for primary actions. Avoid global Space shortcuts while typing or seeking. Announce errors and queue changes once, never every second. Check long credits, missing artwork, high zoom, reduced motion, failed scripts and slow network. Preserve the current type and palette.

## Acceptance and handoff

- Automate at 320, 390, 640, 641, 768 and 1024 CSS px player widths and mini mode. Also test an independently resized ChamberOS window and landscape phone. Confirm the actual container breakpoint. At unchanged window geometry the primary centre should move no more than 1 CSS px relative to its anchor. No one-frame disappearance, focus loss, overlap or horizontal scrolling. Compare before and after with the same content.
- For controllable audio, start A, switch to B while A is starting, inject a late A event, pause B from a different surface, resume from mini, scrub and advance. Only B should play. Check real time advances, stops and resumes near the paused point. Assert one command per activation, one live source and one queue advance per end. Test retry, gesture denial, repeated taps and pause during buffering.
- Exercise Files and calendar entry, search with no results during playback, opening another album, closing and reopening, Back and keyboard-only operation. Verify the current item stays operable even if filtered out. Check native iframe identity before and after scrolling and minimisation. Record unsupported provider actions separately.
- Run project type generation, typecheck, Node tests, lint and build per PROJECT_CONTEXT.md. Add targeted state and queue tests plus browser geometry checks using existing tooling where possible. Smoke-test Chromium, WebKit and real iPhone Safari if available. Report missing coverage explicitly. Return a small before/after screenshot set, test results, changed files, provider exceptions and shared branch commit. Update the project handoff. Leave main and production untouched unless separately requested.

Suggested checkpoints are baseline tests, stable shell, shared playback state, native provider exceptions, then queue and navigation fixes. If time is limited, finish and verify P0 before expanding scope.

## Implementation and verification · 30 December 2026

The fixed transport and shared action state, provider exceptions, idle queue and Back restoration are implemented in the shared development branch. The baseline failed in a real Chrome session with the ALSO release open. The global key did not exist until scrolling at both 1024px and 390px viewports. The revised key remains mounted at both sizes and maintains its anchor across the release and scroll transition.

The regression runner is `tests/ichoonz-browser.mjs`. It checks exact player container widths of 320, 390, 640, 641, 768 and 1024px in Chrome, independent window resizing, phone and landscape layouts, and WebKit at 390 and 1024px. Synthetic local tones exercise advancement, pause/resume, queue/track change, mini and close without requiring any personal audio. A SoundCloud fixture injects delayed ready, play, progress, pause, error and stale callbacks. Queue and navigation checks cover waiting duplicates, removal, seek and returning from Queue through Now Playing to the release at its prior scroll offset.

To reproduce with an external Playwright install, run the development server with the local preview overrides used by the regression runner. The test intercepts these two requests and generates the tones in memory.

```sh
NEXT_PUBLIC_BROWN_TINT_AUDIO_URL=/preview-audio/transport-a.wav \
NEXT_PUBLIC_ENTOURAGE_AUDIO_URL=/preview-audio/transport-b.wav \
npm run dev -- --port 3100
```

Then, from a checkout with Chrome and Playwright WebKit available, run:

```sh
ICHOONZ_PLAYWRIGHT_MODULE=/path/to/node_modules/playwright/index.mjs \
node tests/ichoonz-browser.mjs
```

Screenshots are written to ignored `output/playwright/ichoonz/`. The current application dependency list is unchanged.

| Provider | Verified behaviour |
| --- | --- |
| Hosted audio | Real browser media advances, pauses and resumes on Chrome and WebKit using the test tones, including mini and source changes. The public Baauer stream resolver was outside these fixture checks. |
| SoundCloud | Live Chrome playback, pause/resume and mini iframe identity. WebKit recovered through a second Play gesture. The genuine widget is revealed when playback requires a direct gesture. Deterministic events verified delayed readiness, cancellation, stale events and retry. |
| Mixcloud | Native gesture was needed in the tested sessions, after which app Pause and resume worked. WebKit also confirmed mini resume. |
| YouTube | Live Chrome playback time and pause/resume, same visible stage through Queue and mini. WebKit needed a recovery Play press and then paused/resumed in mini. |
| Bandcamp | Native widget reported ready and actual media time advanced from about 2.3s to 3.9s after minimise with the same iframe. A native press paused it. Selecting a second queued occurrence opened a fresh native session at zero. App action remains Open player because the integration has no reliable state bridge. |
| Apple Music | Explicit Apple Music option from a feature track opened the native preview. Media advanced from about 1.1s to 2.7s through minimise using the same frame. Native Pause stopped it. App action remains Open player. |
| Publisher | Link remains external and is excluded from playback order and queue addition. |

Files and calendar entry selected the correct feature recording and returned to the desktop when the player closed. Provider playback was checked separately. Route type generation, typecheck, all 31 Node tests, and local build passed. Lint has one pre-existing error in the Records UI state effect in `PublicDesktop.tsx` and 33 warnings. Physical iPhone, on-device keyboard/safe-area and exhaustive high-zoom/slow-network testing remain open. No production deployment.


## Toolbar correction · 31 December 2026

The desktop primary Play/Pause position applies to the actual Bandcamp control as well as app-controlled sources. The existing fixed anchor now receives the native iframe itself, retaining its identity across browse, queue, resize and mini mode. The volume slider stays visible and works with hosted audio, SoundCloud and YouTube. The Bandcamp and Mixcloud widgets have no supported in-app volume command, and Apple Music has no app bridge, so the control explicitly indicates device or player volume. Verified the live Bandcamp Brown Tint transport and its mini continuation, the YouTube alternate volume, and the browser regression suite covering control alignment and volume capability. Production hotfix `ff0b8ff9e3fab766615c00d4cdeedada3000d1bc` reached Ready on 31 December.
