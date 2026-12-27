# FRNGE / Second Life — creative direction

Recorded from Francois’s brief on **14 November 2026**. This document distinguishes the requested direction from recommendations and existing functionality. The welcome hub was implemented locally on 20 November. Visitors arrive on the public desktop with the listening links already open. The ChamberOS menu includes resident login at `/desktop`. The welcome window opens with four listening links and monochrome pixel platform icons. Keep album copy and the reed illustration off this screen. The footer connects visitors to Chamber Collective, its Discord community, Instagram and contact. Fake advertisements remain a future idea.

## User-confirmed direction

- This is **FRNGE’s personal website**, with **Second Life as its central project**. Second Life is Francois’s **debut album**. Its fuller concept, artwork and supporting material will be supplied later; do not invent them from the title or from older placeholder copy.
- The site must work as a useful home for someone who only wants the essential links, and as a deeper place for someone who wants to explore.
- Evolve the post-boot welcome screen toward an editable link hub using the existing UI language. Links/boxes should be easy to add, remove, reorder and change. The fictional users can remain, with a quieter role.
- Put desktop discoveries within reach of the welcome window. Visitors can open games from the public desk and settings from the ChamberOS menu.
- Fake advertisements and a LimeWire-like fictional malware encounter are ideas to develop. Francois expects to design advertisement artwork. This is a creative proposal, not an instruction to switch on random interruptions now.
- Chamber Collective is part of FRNGE’s context. Use Chamber Times as a lightweight linked reference for lore, without copying the whole archive into a new database.
- Typography is part of the experience, but Francois felt the variety lacked a uniform system. After comparing actual-font examples, he selected **New Pixel** and asked for a refined implementation with more lowercase interface language. The local shell now uses Geist Pixel Square for titles, IBM Plex Sans for UI/reading and GothicByte for occasional story headings. See [the selected typography direction](TYPOGRAPHY.md).

## Welcome journey

An optional featured list sits above the four listening services. Francois selects each title and destination, beginning with ALSO. Give the whole release a raised button with breathing room around the official artwork, a small “latest release” caption and the project title. The button carries the title without a separate “featured” label. When the list is empty, “listen” leads the page. Keep the OS title bar and use lowercase “listen” as the only visible heading. The four footer links follow the listening services. The music links use recognisable pixel logos, full-row targets and quiet hover and keyboard focus feedback. Visitors who choose “resident login” from the ChamberOS menu see a green boot sequence ending at Knight’s closed login. The public wallpaper desktop offers two game shortcuts, with the shortcuts below the welcome window on smaller screens. The resident workspace keeps the same executables in GAMES/. The login remains a short stop after boot.

Close returns the welcome folder to the upper-left of the landing desktop. Minimize tucks it into the middle. The ChamberOS menu opens system settings. Desktop preferences cover five nature wallpapers, motion and icon backing. The clock, Chamber Wi-Fi and Bluetooth have settings of their own. Welcome, game and settings windows move by their title bars. The moon menu uses ordinary phase names and a cratered pixel portrait of the current phase.

The four footer destinations share a quiet secondary button style, in a single row on desktop and a two-column grid on phones.

Edit or reorder destinations in `lib/home-links.ts`. The artist URLs are shared with the desktop.

## Design language to preserve and refine

### Shortcut icons

On desktop and tablet, start shortcut grids at the left content edge. Use compact, equal-width cells and let additional items wrap onto the next row. Centre each label beneath its square icon. Leave spare width after the last shortcut.

Reserve the small lower-left arrow for square shortcut tiles. Footer links, release artwork, text links and full-width phone buttons use their ordinary appearance. Size the desktop and tablet Welcome window to the four streaming shortcuts. The release occupies the full first row. Contact sits below the streaming row, aligned with its first shortcut. Size the three footer links to their icon and label, with equal space around each group. On phones it uses the full-width Contact button.

### ChamberOS logo

Francois supplied four white SVG masters on 28 November 2026. The original outlines, proportions and trademark lettering are preserved in `public/brand/chamberos/`. Use `ChamberOSLogo` for interface placements. Set its width and let the height follow the artwork.

| Artwork | Current use | Use on future OS screens |
| --- | --- | --- |
| Mark | The system menu shows just the rings inside a labelled 44px-or-larger control. The browser icon uses the same outline with a heavier stroke and light/dark ink for tiny tabs. | Compact system controls with an accessible name. |
| Stacked | The centred logo fades in over the first second against dark green. The rounded bar pauses briefly past halfway, catches up and fills before the desktop fades in. The sequence runs for 4.4 seconds on the first visit in a tab. | System introductions with room for the full signature. |
| Horizontal | The contact window header, opposite the page title. | Wide headers that identify the host OS. |
| Wordmark | Centred in the About window, in the desktop’s off-white paper colour. The build name sits below in smaller type. | A narrow-height credit line where the system name needs to be legible. |

The boot logo, menu rings, About wordmark and contact header share the desktop’s paper colour (`#e5e8dc`) through `ChamberOSLogo`. The browser icon uses the same off-white in dark mode and dark ink in light mode. Files, recordings and games keep their own icons. FRNGE, Chamber Collective and Droom Studios retain their own identities inside the OS.

Keep the restrained dark shell, breathing room, selected New Pixel typography, Breeze icons, meaningful dock movement and quiet intercom. Build identity through Francois’s actual music, images, files, writing and relationships.

Let the system chrome have one consistent set of window controls, focus states, borders, spacing and motion rules. Applications can retain their own character: music player, green quest interface and text documents need not look identical. Use expressive lore type selectively. Give long reading and essential actions comfortable text sizes and reflow; do not shrink or truncate them to preserve a retro silhouette.

The desktop metaphor should help visitors predict actions. Core controls should do what their names promise. Put fictional unreliability into authored events and content, while preserving dependable playback, navigation, closing, saving and accessibility controls.

## Proposed next iteration

1. Make the welcome hub and a dependable route back to it.
2. Make Player open with a selectable album queue; distinguish previous/next track from seeking. Clarify playback when a window is minimised, closed or revisited.
3. Repair menu naming, misleading shortcuts, static Recents and missing Settings access. Give preferences real browser-local effects and persistence.
4. Check small screens, long text, keyboard focus and enlarged text. Preserve existing local saves.
5. Add one authored fake-ad encounter after the ordinary journey works well.

Useful first preferences: text size, reduced effects, screensaver timing/off, system sound, story/ad interruptions and a clear account of what is saved on this device. Keep resetting window positions separate from erasing story progress.

## Fake-ad encounter — content placeholder brief

Reserve one encounter specification, rather than populating the desktop with generic joke ads. Candidate: a suspicious file or fictional utility opens one of Francois’s adverts; dismissing or following it can leave a receipt/message in the shared file model. Any resulting copy is newly authored fiction unless directly supported by a source.

Use an in-site window with a working close button and keyboard dismissal. Keep the welcome hub and essential music controls clear. Start with one interruption at a time and remember dismissals. Provide a real interruption preference; avoid reopening the same advert on every visit. Mobile should show a contained panel instead of stacking windows. Artwork, copy, trigger and consequence remain to be designed.

The earlier Adriaan malware/pop-up proposal is documented in Chamber Times, but does not establish that a second desktop exists. See the linked source index.

## Lightweight desktop additions researched on 27 November 2026

**Available locally.** The rings in the menu bar open the system menu. Its first item, About, opens the window with the official wordmark, the build label shared with Patch Notes, the resident’s name and the artwork credits. [Knight in Chamber Times](https://chamber-times.vercel.app/#entry=113)

The clock calendar and release editor were implemented locally on 27 November. [Publishing instructions](../README.md#publish-a-release-on-the-clock-calendar)

**Desktop additions and reuse options**

| Addition | Visitor interaction | What to reuse |
| --- | --- | --- |
| Calendar | Click the existing clock. Show the current month, the next announced release or broadcast, and a link to listen. A marked day opens its entries. Offer a plain list underneath for keyboard and phone users. | Load the MIT-licensed Cally month component on first open. It handles moving between months, date selection and keyboard navigation. Chamber supplies the event marks, list and colours. [Cally](https://github.com/WickyNilliams/cally) · [Component guides](https://wicky.nillia.ms/cally/) |
| Recent items | Reopen one of the last five releases, broadcasts or folders from the system menu. Selecting a recording opens the existing player. Include a way to clear the list. | The desktop already has stable folder routes and recording links. Remember their IDs on the visitor’s device. daedalOS has a working recent-files menu and file properties worth trying in its demo. [daedalOS](https://github.com/DustinBrett/daedalOS) |
| Get Info | Select a release and read its artist, label, year and source. On a touch screen, the same action is available in the folder toolbar. | Render the catalogue record already used by Files and the player. A small inspector gives each credit a home and keeps the file rows short. [daedalOS file properties](https://github.com/DustinBrett/daedalOS#features) |
| Desktop preferences | Add a text-size preview to the existing wallpaper, clock and printer settings. A visitor could also choose whether to remember recent items. | Reuse the current preference store. Start with controls that change something visitors can see immediately. The existing animation switch already fills the role of a quiet wallpaper mode. |
| Calculator | Open `calculator.ch` from the system menu. Four operations, a decimal point, clear, backspace and copy result are enough. An optional Gogo’s paper slip could use the visitor’s chosen printer stock. | The MIT React calculator separates keypad logic from its UI and is archived. Use its arithmetic cases as a reference. For decimal arithmetic, big.js offers a small standalone MIT implementation. The utility can load on first open. [Calculator reference](https://github.com/andrewagain/calculator) · [big.js](https://github.com/MikeMcl/big.js) |

**Dates worth showing.** FRNGE’s Bandcamp credits give 7 August 2020 for *Distorted Songs for Distorted People*. The Other Radio identifies 24 August 2021 as the first monthly *Distortion Chamber* show. Both calendar entries can lead into the existing player. The archive’s *June Draught* gives a month without a year or day. Present it as a short seasonal note alongside the June grid. Entry 83 places the Clockify reversal within an evening and leaves its calendar date open. An upcoming release can enter the calendar when the artist announces a date. [Bandcamp release](https://frnge.bandcamp.com/album/distorted-songs-for-distorted-people) · [Station upload](https://www.mixcloud.com/TheOtherRadio/distortion-chamber-w-frng-240821/) · [June Draught](https://chamber-times.vercel.app/#entry=155) · [Clockify record](https://chamber-times.vercel.app/#entry=83)

**Publishing recommendation.** Start with a hosted Pages CMS form backed by this site’s GitHub repository. Configure one Events collection with title, kind, date precision, date or month, time zone for timed shows, related recording or archive link, and publication status. The editor handles the list, form and Git writes. The website reads only published entries when built. A future event can be announced today. Timed embargoes would additionally need private storage or a private branch and a scheduled publish step. Confirm the repository’s deploy-on-merge setup before relying on the form for a live announcement. Press clippings and radio episodes could later use the same editor. [Pages CMS setup](https://pagescms.org/docs/quick-start/) · [Content collections](https://pagescms.org/docs/configuration/content/) · [Date fields](https://pagescms.org/docs/configuration/fields/date/)

Keystatic is the alternative if the editor needs to live under the site's own address. It provides a schema-driven interface and GitHub storage, with a GitHub app and server configuration to maintain. HiveCoder’s MIT NextCRM is a useful reference for a staff-facing list and detail form. Running it brings PostgreSQL, Prisma, authentication and CRM modules. Its extra setup becomes worthwhile if the editorial desk later needs actual client, project or invoicing workflows. [Keystatic GitHub mode](https://keystatic.com/docs/github-mode) · [HiveCoder NextCRM](https://github.com/HiveCoder/hivecoder-nextcrm)

## System Settings expansion — 28 November 2026

General, Desktop, Wi-Fi, Bluetooth and Clock share the settings sidebar. On phones, categories open one pane at a time. The circled information button opens a modal property sheet with short fields, a Done button, and actions appropriate to the connection. Forgetting a Bluetooth device makes it available to pair again.

Wi-Fi and Bluetooth keep their usual signals. A scan can also reveal one of five occasional entries per radio. Connected and remembered devices stay available between scans. Use place names, device names and locations for Chamber flavour. Keep longer discoveries in other parts of the OS. Settings does not deliver inventory files.

General shows the Chamber build, compares its version with the server on request, measures the two local save payloads and lists devices paired with this browser desk. Wallpaper brightness and animation speed affect both the live desktop and the preview. Respect the device’s reduced-motion preference.

On desktop, give Settings its own wider window. Keep a narrow, left-aligned category list with small pixel icons. Put the selected category on the right, with labels on the left and controls against a common right edge. Open to Desktop on the first visit and remember the last pane afterwards. On a phone, open the category list, show one pane per tap and return to the same list position with Back. Use the same drill-down on a tablet whenever two columns would squeeze the controls. The Welcome link hub stays the first stop for a new visitor.

| Pane | Proposed behaviour |
| --- | --- |
| Desktop | Keep the five wallpapers and icon backing. Add standard and large folder icons, and left-edge or right-edge placement for the desktop folder column. Preview the actual desktop folder and label. The single bottom row remains the phone layout. |
| Display & motion | Offer standard or larger reading text across Files, Settings and dialogs, with a two-line preview. Offer system motion or reduced motion. Allow wallpaper animation to be switched off independently. Honour the device’s reduced-motion preference throughout. |
| Sound & notices | Start quiet. Let visitors enable a short cue for an earned file, choose its volume and hear a preview. A notices list records which file arrived and opens it. Music and embedded players keep their own playback controls. |
| Clock & calendar | Bring forward the device and Johannesburg time zones and 12/24-hour format. Add a date-in-menu-bar switch where space permits, with the full date always available by opening the clock. |

Use a small “Chamber devices” label inside the connection panes. Connection state belongs to the visitor’s desk. No device scan, browser Bluetooth permission or real network credentials are needed. Give each network or device one inspectable object or useful action before adding another. Deliveries should use stable IDs and remain available after reload. Keep early exploration optional.


**Possible later additions.** Icon size, reading text size and an optional file-arrival cue. Consider Power when it can report something useful, such as whether the wallpaper renderer is active.

Interaction references: [Apple System Settings](https://support.apple.com/en-sa/guide/mac-help/mh15217/mac) for category navigation and [GNOME Quick Settings](https://help.gnome.org/gnome-help/quick-settings.html) for showing the active network or device before revealing details.

## Game expansion for till.ch — research and proposal, 5 December 2026

**Requested direction:** a complete 5–10 minute game about a new employee’s first shift at Gogo’s Grocer, beginning just after a successful interview. Introduce Chamber through its characters and a coherent short story. Papers, Please and Disco Elysium are references for mechanics and writing. Francois finds the current game insufficiently immersive and wants a researched gameplay loop before further development.

**Status:** researched design proposal, not implemented or playtested. The current local code still contains the original branching quest and the relief shift with a next-morning coda. This proposal supersedes the earlier multi-shift expansion recommendation; it does not remove existing content or saves.

### Recommendation: First Shift

A small counter game about learning what people need, keeping track of what you promise, and facing them again before closing. The player begins uncertain about a new job and finishes knowing a few regulars well enough to recognise their habits. The emotional destination is belonging, with room for awkwardness and mistakes.

The earlier bread-reservation storyline below is superseded as the central story. Preserve the research into meaningful transactions and returning characters, but develop a broader first shift across music, technology, favours and institutional absurdity. Adding biographies or more eccentric objects alone would not address the weak loop.

Three possible structures were considered:

| Structure | Strength | Risk for this brief |
| --- | --- | --- |
| Timed checkout challenge | Immediate dexterity and accuracy goals | Encourages skipping dialogue; customers become obstacles to throughput. |
| Branching conversation tour | Easy to introduce many residents | Repeats the current problem if actions only select the next paragraph. |
| Authored counter transactions with returning customers | Concrete work, character discovery and remembered consequences share one activity | Needs precise scripting and a genuinely usable till. **Recommended.** |

### Scope correction — beyond bread

Francois explicitly rejected the proposal’s repeated reliance on bread. The first shift should expose the breadth of Chamber through varied encounters. Bread can remain an incidental shop item or background reference; it is no longer the main dilemma, recurring object or narrative backbone. The detailed bread timeline and allocation table retained below document an earlier proposal, not the current build brief.

Retain the grounding principle: an understandable need gives the unusual detail context. Develop a small set of different interactions whose consequences connect within the shift, rather than substituting other products into the same stock-allocation puzzle.

New scene possibilities, **not approved scripts or archived events**:

- PJ needs help with an SD card holding a recording. Comparing its label, contents and his account introduces listening, provenance and his priorities. Ghost can recognise something in it later. Do not invent an actual released recording or require a real audio asset before the writing works.
- A BABA handset return presents a normal customer-service question: what was promised, what works, and what the shop owes the customer. The specific fault and policy need authoring; the lore does not establish them.
- Sister Crumb collects supplies for the Festive Board, but the practical errand exposes who has spending authority and whose help is taken for granted. She needs her own position and a choice that affects the arrangement, rather than another scarcity dilemma.

These examples broaden the material; they are not three unrelated minigames or a settled sequence. Choose a connecting situation after reviewing character motives. The next writing task is to establish each person’s need, the player’s concrete action and an in-shift consequence, then arrange those into a short chronology. The earlier runtime estimate cannot validate this revised story.

### Psychology and what the research actually supports

Ryan, Rigby and Przybylski’s four studies associate perceived competence and autonomy with game enjoyment; the multiplayer study also finds relatedness predicts enjoyment and intended future play. This supports designing for understandable controls, an attainable challenge and decisions the player owns. It does **not** establish that an NPC attachment or this particular seven-minute loop will work. Character recognition is our design hypothesis, requiring playtesting. [Original 2006 paper](https://selfdeterminationtheory.org/SDT/documents/2006_RyanRigbyPrzybylski_MandE.pdf)

Loewenstein’s information-gap account suggests curiosity needs an intelligible missing piece. A loaf and a card producing two bread lines creates a specific question the player can investigate. Unexplained mystical statements and a stack of unfamiliar names do not necessarily create the same curiosity. This is a theoretical account applied to our design, not a measured effect in Till. [1994 review](https://www.cmu.edu/dietrich/sds/docs/loewenstein/PsychofCuriosity.pdf)

The resulting design principles are:

- **Competence:** teach one normal transaction before the discrepancy. Let the player compare objects and paper, make a correction, and see both change. The later cash-up reuses the skill with less guidance.
- **Autonomy:** let a player keep an agreement, renegotiate it, or break it and explain. Different wording alone is not sufficient: the bag, reservation and later response must change.
- **Connection:** show a resident’s preference through a request, then let the player remember it on a return visit. Give four main characters room to develop; the grounding pass below proposes two brief supporting appearances.
- **Curiosity:** establish one concrete uncertainty at a time, answer it through an action, and leave a small optional lead into the wider desktop.
- **Feedback:** give an immediate physical result and a later interpersonal result. A receipt verifies the transaction; PJ’s return verifies that the game remembers.

Do not describe dopamine, random rewards or a universal “flow formula” as evidence for this game. Runtime, difficulty and attachment remain unverified until people play it.

### What to take from the references

**Papers, Please:** take comparison, commitment and consequences. Pope’s own postmortem describes the difficulty of arranging encounters so each new mechanic has a story reason and events do not compete for the player’s attention. Till needs that deliberate sequence. Its first shift does not need his long-game economy, escalating document rules or family survival pressure. [Pope’s postmortem](https://dukope.com/devlogs/papers-please/tig-10/)

**Disco Elysium:** take dialogue with motives, observation, hesitation and subtext. Its developers describe thoughts and sensations as part of a conversation, sometimes opening a later response. For Till, a brief observation can help the player notice a discrepancy or interpret a gesture. Avoid a copied skill chorus, character sheet and random checks: there is too little time to establish those systems. Our application is an interpretation of their writing approach. [Developer essay, On skill checks](https://discoelysium.com/devblog/2016/09/19/on-skill-checks)

**VA-11 HALL-A:** the closest structural reference. Its official description makes service decisions the means of branching the story; the developers explain that the single bar helped control scope and retain focus. Till can reveal Chamber through what happens at one counter. [Official game description](https://sukeban.moe/press/sheet.php?p=Cyberpunk_Bartender_Action+VA-11+HALL-A) · [Developer Q&A](https://sukeban.moe/index.php/2025/06/18/sukeban-visions-qanda-revisited/)

**Mars After Midnight:** useful for the tactile part of the loop. Pope’s development account adds a short cleanup activity to the door interaction and connects both to a larger purpose. In Till, placing a bag, amending a line and feeding a receipt can provide that physical rhythm. Do not add cleaning or planning systems merely because the reference has them. The linked account describes a development version. [Developer gameplay-loop account](https://dukope.itch.io/mars-after-midnight/devlog/495856/gameplay-loop)

### Grounding pass — character depth before additional mechanics

**Francois’s follow-up, 5 December:** he likes the proposed loop but finds the lore too abstract. Make the inside jokes digestible for a newcomer while retaining Chamber’s particular strangeness. Extract the human depth and ease of understanding before expanding or building the game. He also suggested one or two side characters.

The first proposal identifies character roles but still risks using residents to demonstrate an inventory puzzle. Revise each encounter around a person’s immediate need, an observable habit and an existing relationship. The player should understand what is happening before being expected to enjoy its historical reference.

**Writing sequence: practical situation → recognisable behaviour → unusual detail → later recognition.** This is an editorial rule for this game, not a scientific formula. A first-time player must understand the action and stakes; they do not need an explanation for every institution or name.

The sources support several deeper tensions:

| Resident | Human depth to retain | How a newcomer encounters it | What to hold back |
| --- | --- | --- | --- |
| Gogo | A knowledgeable employer and community anchor who must still run a shop | She shows where to put a bag, explains the till and makes time for a customer while working | A speech announcing her wisdom, supernatural knowledge or community importance |
| PJ | A musician with his own priorities, capable of assuming other people will accommodate him | His speaker occupies the room; Gogo knows how to get his attention; his reservation requires someone else to remember him | The boxer/junglist biography, title dispute, sheep, cables and retirement history all arriving together |
| Sister Crumb | She continues caring for others while her own needs and difficulties can be overlooked | She brings supper for Sam, makes a practical request about packing and expects to be listened to | The full savings scandal, HR cover and constitutional responsibilities |
| Parker | Quiet and careful, with a life beyond his usefulness; capable of both care and complicity | He helps clarify one entry, checks whether he is still needed, and has a reason to leave | Treating paperwork as his whole personality or making him the morally perfect counterweight to everyone else |

Sources for the deeper reading: [Sister Crumb, 9](https://chamber-times.vercel.app/#entry=9), [PJ, 5](https://chamber-times.vercel.app/#entry=5), [Parker, 2](https://chamber-times.vercel.app/#entry=2), [Tupperware visit, 88](https://chamber-times.vercel.app/#entry=88), [unread contract, 93](https://chamber-times.vercel.app/#entry=93). These character interpretations guide new scenes; they do not establish additional historical events.

The single-roll incident is a useful model of accessible Chamber writing. An extravagant coffee allowance is rounded up while someone who cannot leave work receives one roll. The reader understands the unequal treatment immediately; familiarity adds another layer. Do not transplant that whole incident into this shift. Take its relationship between a specific ordinary need and disproportionate institutional attention. [Entry 65](https://chamber-times.vercel.app/#entry=65)

#### Reveal the institution through what it does

Introduce Sister Crumb carrying food before introducing the Festive Board. Let the phrase appear on her container label or receipt once the player understands that she feeds people. An optional question can establish that it is the table she runs. Its unusual formal authority can emerge later through one small document detail. The label and dialogue are proposed new props, not archived artefacts.

This gives the name a physical and social meaning. The player can recognise it again without remembering a definition. Keep *food safety and mold astronomy*, if used, as an optional later discovery after ordinary food handling has been established. Do not immediately follow it with three more unexplained terms or a joke explaining the joke.

Use the same approach to music. First the player sees PJ lowering his speaker when Gogo addresses him, or Ghost stopping to listen. Artist names, curation and the wider music scene can follow that behaviour. Avoid first introducing someone as an officeholder, an alias and an artist all in the same sentence.

#### Give new players context without erasing what remains unfamiliar

Every required choice must make sense without a lore card. Names can be unfamiliar; the reason someone wants bread cannot be. If the player asks who Sam is, the answer should identify the immediate relationship and delivery, without unfolding his medical and employment history.

A working introduction budget is one principal unfamiliar concept per encounter, with other details available through optional inspection. This is a writing constraint to test, not an evidence-based numerical limit. Recognisable South African shop details, rand prices, speech rhythms and ordinary objects should do more grounding work than explanatory paragraphs. Avoid manufactured accents, relentless slang and a joke in every line.

Brief proposed scene fragments, **new fiction and not approved final dialogue**:

> Gogo moves a carton from under the counter. “Your bag can go here. Let me show you the till.”
>
> PJ puts the loaf down without stopping the speaker. Gogo says his name. He lowers it before looking up.
>
> Sister Crumb sets down the food container. “Separate bag for the bread, please. The lid leaks.”
>
> Later the player reads FESTIVE BOARD on the container. They already know whose food it is and where it is going.

The first three beats need no insider explanation. The fourth offers a distinctive name with something concrete attached to it. A later unusual responsibility can deepen that understanding without interrupting service.

Do not make every detail a punchline. A character can be tired, distracted, unreasonable or simply buying something. Gogo can set limits. Sister Crumb can decline an arrangement. PJ need not become either a charming rogue or a villain. The uneasy parts of the relationships should survive a welcoming introduction.

#### Side characters: Ghost in person, Maria on the phone

**Recommendation:** retain the four main roles and add two brief supporting appearances. These are proposed additions following Francois’s suggestion, not a new approved cast or script. Neither supporting role gets an extra dilemma, biography or progression requirement.

**Ghost:** a 20–30 second visit during the gap before PJ’s return. Gogo can serve him while the player is inspecting or updating the record. He stops to ask what is playing and writes down the title on the back of his receipt. The visitor meets someone who pays attention to music before learning that he curates it. Use only approved music metadata if a real title is shown. This does not imply a track was added to an actual playlist. Show only Ghost as his first name label; reserve Ruhan/trxstxssx and the Dyadic Seat for optional later discovery. His wider character includes institutional contradictions; this small visit need not claim to represent all of him. [Ghost, 112](https://chamber-times.vercel.app/#entry=112), [listening playlist, 156](https://chamber-times.vercel.app/#entry=156)

**Maria:** a 10–20 second phone exchange during Parker’s closing-sheet visit. She asks whether the new employee’s starting time has been written down so she can record the hours. The immediate meaning is clear: somebody must ensure the person who started work gets recorded. Her precision can provide a gentle contrast with everyone else assuming the paperwork will take care of itself. Her role is grounded in payroll, hiring and work administration, without making her Gogo’s established payroll provider; this particular arrangement remains proposed fiction. No new portrait is needed. Avoid introducing her through an accent joke, an enormous full name or a disciplinary incident. [Maria, 4](https://chamber-times.vercel.app/#entry=4)

Both appearances should happen visibly or audibly with a readable transcript, never as easily missed mandatory information. Budget up to 50 extra displayed words and approximately 30–50 seconds total. The revised planning target is roughly eight minutes, still untested. Avoid adding another customer-control sequence for these appearances until the main cast’s encounters work.

#### Gate before the playable draft

Read the scenes with all archive links and lore cards hidden. Can a newcomer say what each person wants, why the player’s action matters and what the odd detail means in the immediate situation? Can an existing Chamber reader recognise a particular relationship or tension beneath that scene? Both readings need to work.

The first-time reading should stand on its own. Prior knowledge adds recognition, history and ambiguity. If a line only works when someone already knows the joke, stage its missing context or save it for a later optional discovery. If removing the names makes every character sound alike, revise their behaviour and priorities before adding lore.

### The repeatable action

**Listen → inspect → prepare the order → commit → see the response.** Repeat this through three linked service encounters, with a short interruption and a closing reconciliation.

1. A resident places an object or order on the counter and asks for something concrete.
2. The player can inspect the basket, current slip or reservation, and ask a relevant question. Inspection never consumes a hidden turn.
3. The player scans items by selecting them, corrects a line through the item categories, or prepares a reservation. The game does not provide a button that names the solution before the player has compared the evidence.
4. Issue commits the transaction. Before issuing, changes can be undone. Afterwards, a correction is recorded as an amendment.
5. The item leaves the counter, stock changes, the receipt feeds and the character responds to the actual action. A promise remains visible until fulfilled or honestly recorded at close.

The challenge is reconciling two or three understandable sources of information, then deciding what to do. It should require attention rather than reflexes. A phone player must be able to select objects and actions without precision dragging. Full change-making, product catalogues and arithmetic drills would consume time needed for the characters.

A missed discrepancy is recoverable at cash-up. An unfulfilled order leads to an explanation and an agreed next step. Every route reaches an ending; there is no restart for a first-day mistake. Recovery must still change the record and the person’s response, so errors are not decorative.

### Revised timeline exploration — the closing counter

**Status:** preferred candidate for discussion, not an approved script, implemented game or measured eight-minute experience. This replaces the bread plot as the current timeline exploration. It keeps the requested successful-interview opening, grounded character introductions, varied service actions and two brief supporting characters.

The story follows the last 45 minutes of the new employee’s first shift. Gogo remains nearby. Start with a simple sale, move through a music handover and a faulty-device return, then bring the customers’ needs together before closing. The player first learns how to complete a transaction, then learns what it means to take responsibility for one.

#### Actual Chamber stories worth adapting

| Source material, revisited 5 December | Useful dramatic structure | Place in this version |
| --- | --- | --- |
| [Three-week BABA battery, 183](https://chamber-times.vercel.app/#entry=183): a dead prototype receives an implausible supplier explanation; the person needing it still lacks a working phone | A comprehensible practical problem becomes absurd through the response to it | Main complication and late reveal |
| [PJ, 5](https://chamber-times.vercel.app/#entry=5): deliberate sheep sampling and independent music priorities | An unfamiliar sound becomes intelligible when its maker explains what he is doing | Music encounter, with optional listening |
| [Gogo’s, 202](https://chamber-times.vercel.app/#entry=202), and [playlist, 156](https://chamber-times.vercel.app/#entry=156): technology retail, SD-card vigilance and listening coexist | A shop counter can connect practical service with music discovery | Common setting and a handover for Ghost |
| [Sister Crumb, 9](https://chamber-times.vercel.app/#entry=9), and [Maria, 4](https://chamber-times.vercel.app/#entry=4): practical care continues amid difficult institutional arrangements | Show people doing useful work before exposing their titles or administrative burdens | Emotional grounding and support |
| [Case royalties, 73](https://chamber-times.vercel.app/#entry=73) | A creative contribution meets procedural refusal while other expenses pass easily | Strong future story; optional background at most |
| [BABAjan launch tax, 69](https://chamber-times.vercel.app/#entry=69) | An ordinary displayed price becomes an extraordinary checkout total | Alternative launch-day game, excluded from this later shift |

The royalties and launch-price stories are substantial enough to deserve their own encounters. Combining them with the later battery incident as though all happened that afternoon would overload the player and blur chronology. The battery story does not identify its prototype as the same BABAjan model involved in the case-royalty dispute. Do not make that identification.

#### Beat-by-beat candidate

All dialogue, purchases, copying arrangements, loan-stock rules and visits below are **new fictional staging** inspired by those records. The sequence is a later undated follow-up, not a claim that the archived episodes occurred together. Clock labels show order; nothing advances while the player reads or inspects.

| Story time | Target active play | Encounter | Player action and consequence |
| --- | --- | --- | --- |
| 16:45 | 0:00–0:40 | **Gogo: you have the job.** She clears space under the counter for the player’s bag, shows the till, return tray and loan book. Loaning the demonstrator requires her permission. | Take over the counter. A useful resource is introduced before a later problem needs it. |
| 16:50 | 0:40–1:30 | **Sister Crumb: an ordinary sale.** Tea and groceries; she is taking supper to Sam and asks to collect her packed bag before closing. | Scan, check, issue, attach her name to the paid collection. Learn the till through real work. The Festive Board can appear on her container after the practical errand is understood. |
| 17:00 | 1:30–2:50 | **PJ: a recording for Ghost.** He buys a blank SD card and wants a copy of his own recording left for Ghost. He invites a short listen. An odd low sound is explained as part of his sheep recordings, rather than a mysterious corrupt file. | Distinguish PJ’s source card from the new blank card, make the agreed copy, and label the pickup with its maker and recipient. Return his original. Listening is optional; written information supplies the same clues. |
| 17:10 | 2:50–4:30 | **Parker: a dead BABA.** He brings in Sam’s handset. Sam needs a working way to be contacted; Parker has a practical errand to finish rather than a lecture about BABA. | Check the return note, try the known-working shop charger, observe no power, and record the actual symptom. Keep a return ticket pending rather than pronounce an unsupported diagnosis. |
| 17:15 | 4:30–5:15 | **Maria: supplier response.** Parker contacted her when the return was opened. She calls back with the supplier’s explanation that the battery needs three weeks. | Decide what the customer record says. The supplier’s claim and the observed non-working phone remain distinguishable. Ask Gogo about a demonstrator loan, or leave a documented pending return. Maria is relaying and recording the problem, not endorsing the explanation. |
| 17:20 | 5:15–6:00 | **Ghost: collect the recording.** His arrival pays off the pickup label. If the player listened, they can ask about the sound; otherwise he can ask PJ’s name and take the labelled copy. | Complete the handover to the agreed recipient. If the label was missed, the player can clarify it from the transaction rather than lose the recording. Any public shop playback requires PJ’s separately established permission. |
| 17:25 | 6:00–7:10 | **Sister Crumb returns.** She collects her groceries and can take the agreed phone arrangement to Sam. The name from her first visit is now someone whose situation the player understands. | With Gogo’s permission, test the working demonstrator and record the loan and recipient; otherwise hand over an accurate claim/collection note while the handset remains in the return tray. The carrier arrangement is agreed explicitly. She responds to what was actually arranged. |
| 17:30 | 7:10–8:00 | **Gogo: close the counter.** Paid groceries collected, recording delivered, faulty phone still awaiting supplier action. | Reconcile transactions and unfinished obligations. Gogo comments on a specific action. The final slip records a first day’s actual work and makes remaining responsibilities clear. |

**Eight minutes is a planning target.** Optional questions and listening can bring it toward ten. Required text should stay around 650–800 words; the timeline cannot be validated by adding up target durations alone. People must play it. No forced waiting, real three-week timer or requirement to visit external lore pages.

#### What changes because the player acted

- A correctly labelled recording reaches Ghost with PJ’s name attached. A missed label creates a short clarification, not an invented release or stolen-credit scandal. PJ keeps his original source card in every completed route; unsafe or ambiguous copying prompts a check before proceeding.
- A symptom-based return records a phone that does not turn on. Repeating the supplier’s instruction alone leaves a less useful report; it does not magically restore the handset. Maria or Gogo can help amend it before close.
- A tested loan gives Sam a usable temporary handset, explicitly as a new game outcome. A claim without a loan remains a pending case, not a solved one. Lending is a bounded shop decision with Gogo’s permission; the player cannot approve a refund, royalties or a new council policy.
- Sister Crumb’s return makes the outcome interpersonal. Her groceries were already paid for, and completing her errand never depends on accepting a phone arrangement. There is no penalty that withholds food to force the preferred route.

The choices need not all be equally effective. Noticing the loan book and asking can legitimately produce a better practical result. The game should reward attention without turning each resident into a hidden morality test. The fully scripted transactions and observations do not require technical diagnosis, real file access or actual device integration.

#### Why this order is worth trying

Pope’s Papers, Please postmortem describes planning interdependent encounters and tying mechanic introductions to narrative context. Apply that here by showing the loan book before the broken phone, opening a return before the callback, and placing the recording before Ghost arrives. Do not introduce a new procedure during the supplier punchline. [Developer postmortem](https://dukope.com/devlogs/papers-please/tig-10/)

A Short Hike’s creator describes writing in the natural style of his own messages and giving the protagonist replies because two-way conversation flows more naturally. Use brief exchanges and let the employee ask a sensible question. This is a writing reference; its approximately two-hour game does not validate Till’s eight-minute duration. [Creator interview](https://gamepilgrim.com/2020/02/26/developer-interview-adam-robinson-yu/)

Disco Elysium’s developer essay describes observations and thoughts opening later conversational possibilities. Apply that modestly: listening to PJ’s recording creates a later question for Ghost; remembering Sister Crumb’s destination changes the significance of Parker’s return. Avoid importing a skill system. [Developer essay](https://discoelysium.com/devblog/2016/09/19/on-skill-checks)

The dramatic progression is **familiar work → individual eccentricity → failed product → institutional absurdity → a practical response → recognition at closing**. The optional music handover offers relief between the supplier claim and the customer’s return. Neither humour nor warmth needs every thread to be resolved.

Before implementation, walk through this sequence as dialogue and paper actions. The unsettled writing questions are whether the BABA problem becomes too dominant, whether PJ’s handover involves enough agency to feel like work, and whether the late loan feels earned rather than a conveniently supplied solution. The displayed loan resource, independent music outcome and distinct return stages are intended answers; they remain to be tested.

### Earlier bread-centred timeline — superseded

The proposed clock times establish order, not real-time deadlines. Reading, inspecting, switching windows and pausing do not advance the clock. The game portrays the last 45 minutes of a short first shift; Gogo remains in the shop doing closing work and is available for help. She has not inexplicably entrusted an entire business to an unsupervised stranger.

| Story time | Target play time | Scene and action | Setup or payoff |
| --- | --- | --- | --- |
| 16:45 | 0:00–0:35 | Interview ends. Gogo offers the job and asks whether the player can start with closing cover. Take the apron and keys. | Establish employer, role and a modest objective: finish the orders and leave a truthful closing record. |
| 16:50 | 0:35–1:15 | Gogo supervises a clearly marked training slip. Select an item, scan, check and issue. Training does not consume real stock. | Establish the ordinary operation before introducing an exception. Two real loaves remain for sale. |
| 17:00 | 1:15–2:25 | PJ buys one loaf and an SD card. Both scan as bread. Compare and correct, or issue as printed. He asks to reserve the remaining loaf for collection before closing. | Introduce music and PJ through his immediate business. One loaf physically remains, regardless of the register error. Record his return time and reservation. |
| 17:10 | 2:25–4:10 | Sister Crumb arrives with stew for Sam and asks for bread. Inspect PJ’s reservation; ask her about the order. Keep the hold, sell the loaf to her, or contact PJ to propose sharing. | Character knowledge and a prior promise now affect a real service decision. She is actively arranging food, not presenting a biography. |
| 17:18 | 4:10–4:55 | Parker brings the closing sheet. Enter who received bread and who is still expecting it. He notices an absent recipient or inconsistent entry and asks a practical question. | A brief quieter beat introduces his working manner and keeps commitments legible before PJ returns. He helps with the handover; he is not newly established as shop management. |
| 17:25 | 4:55–6:25 | PJ returns. Hand over his loaf or agreed half, or explain why it is gone and agree a replacement collection. His response also recalls how the first sale was handled. | Pay off the earlier decision in person. No anonymous substitute arrives to absorb the consequence. |
| 17:30 | 6:25–7:30 | Reconcile shelf and till, amend the SD-card line if necessary, and finalise the closing slip with Gogo. | Demonstrate learning, preserve unfinished promises and close the employment story with an invitation to return. |

**Target: 7½ minutes; expected range to test: 5–10 minutes.** Budget roughly 650–850 mandatory displayed words per route, plus 150–300 optional words. At an assumed 180–240 words per minute, mandatory reading takes about 3–5 minutes; roughly 20–28 meaningful selections and inspection/reaction time make the target plausible. These are planning estimates, not measured completion times. Do not slow the game with forced typewriter text to meet a duration target.

### Earlier bread decision — superseded

PJ’s first purchase uses one of two real loaves. His request reserves the second without paying for it yet. Sister Crumb’s purchase or agreed share is charged when issued; PJ pays only for what he actually collects. This avoids inventing a refund or giving the same loaf to two customers.

| Decision | Immediate change | PJ’s return | Closing record |
| --- | --- | --- | --- |
| Keep PJ’s reservation | Sister Crumb leaves with an agreed next-batch request, or simply declines. The whole loaf stays pegged. | He collects and pays for the full loaf. | Any new bread request records the named recipient and collection plan. |
| Release it to Sister Crumb | She pays and takes the loaf for Sam. The peg remains as evidence of the broken hold. | PJ receives an honest explanation and can agree a next-batch reservation. He need not be delighted. | Records the sale and any replacement agreement. Never labels the old order fulfilled. |
| Negotiate sharing | Both agree before the loaf is cut. Sister Crumb buys half; the other half remains reserved. | PJ collects and pays for his half, with a line acknowledging the arrangement. | Records two halves and no outstanding whole-loaf promise. |

Negotiation can be a satisfying solution. It does not need an arbitrary punishment to make the other routes “equally moral.” Establish what each person wanted and let the compromise actually be smaller than a full loaf. The game must not secretly turn Sam’s dinner into a life-or-death test or declare one ending morally perfect.

Suggested dialogue sketch, entirely new fiction:

> Gogo: “You’ve got the job. Can you start with the till? I’ll be in the back.”
>
> PJ, on the reservation: “Keep that one for me. I’m coming back before you close.”
>
> Sister Crumb: “I’ve got Sam’s stew. He’ll ask where the bread is before he takes the lid off.”
>
> PJ, if the reservation was sold: “That was mine. You could have phoned.”

The player can acknowledge the broken agreement and arrange the next collection. Avoid a clever comeback that erases the practical consequence. These lines illustrate intent, not approved final character voices.

### Character and lore boundaries

The live [Chamber Times](https://chamber-times.vercel.app/) was read on 5 December 2026, including entries 2, 5, 9, 65, 68, 99, 156 and the Gogo’s section of 202. Its public editorial entries are the backbone, not a complete dated primary transcript.

- **Gogo:** the Grocer’s retail, till work, SD-card vigilance and listening culture come from [202](https://chamber-times.vercel.app/#entry=202). Her identity as a Black sangoma, community cornerstone and resourceful shopkeeper comes from Francois’s direct description recorded in [LORE.md](LORE.md). Write her as a knowledgeable employer with work to do. Do not reduce her to cryptic advice or let a magical extra loaf erase the player’s decision.
- **PJ:** music, boxing and stubborn independence come from [5](https://chamber-times.vercel.app/#entry=5); the reported bread theft with JBL and Moby comes from [99](https://chamber-times.vercel.app/#entry=99). The new purchase is not a reenactment or origin of that report. His presence is more than a bread joke: he has an order, a plan and an opinion about how it was handled.
- **Sister Crumb:** the Festive Board, hospitality and food for Sam come from [9](https://chamber-times.vercel.app/#entry=9). [65](https://chamber-times.vercel.app/#entry=65) concerns a separate single-roll incident; do not combine it with the stew as one recorded event. Her relationship with PJ also has difficult history in the archive. Do not imply that they are uncomplicated friends or invent a reconciliation in this shift.
- **Parker:** meticulous work, an assignment at Gogo’s and practical care are supported by [2](https://chamber-times.vercel.app/#entry=2). That record also shows him participating in unfair workplace judgement. Give him a specific useful action without rewriting him as a flawless benevolent administrator.
- **Ghost and Knight:** the original proposal held both as optional music leads through [156](https://chamber-times.vercel.app/#entry=156) and existing desktop content. The grounding pass now proposes a brief Ghost visit; Knight remains outside the speaking cast. Do not invent a released recording, playlist track or album fact for a reward.

Set the vignette on an **undated later afternoon**, with the cited background incidents already part of local history. Entry numbers are references, not calendar dates. Do not place it on the day of Sam’s injury, declare a current employment status for him, or resolve Clockify’s contradictory history. The local scene clock supplies internal chronology without claiming a date the sources do not establish.

The interview, first shift, PJ’s purchase and reservation, Sister Crumb’s collection, Parker’s closing-sheet visit, every line of dialogue and every ending are **proposed new game fiction**. Existing portrait approvals remain in force. Gogo and Parker need approved likenesses before new portraits are commissioned; the first text prototype can use names without invented faces.

### Finish, scope and validation

End on the completed closing slip and a brief exchange with Gogo that recognises a concrete action. The player got the job at the start; this is not a hidden interview grade. A mistake can leave a real obligation without cancelling employment. The final paper names what was sold, amended and promised. Preserve it in the desktop’s existing file/reward model, keeping previously earned `till-slip.txt` and older story progress intact.

One counter, four main characters, up to two brief supporting appearances, two main items, one reservation, one repeat visit, and one closing reconciliation define the proposed first version. Keep the approved monochrome interior and supplied portraits. Object movement, receipt changes and a quiet shop soundscape can support attention; essential clues must also be readable with sound off. No new screens or artwork are implemented by this research.

For a later build, use a distinct versioned first-shift save alongside the existing encounters. Keep stock, receipt entries and promises separate; derive the closing slip from recorded actions. Issue must be safe against duplicate taps, and reload must restore the current transaction. Preserve existing shared saves, paper settings and earned files. This is a migration requirement, not permission to overwrite old relief-shift state.

First make an inexpensive playable version with existing register components and authored text. Test with five people unfamiliar with Chamber; treat results as formative observations, not a statistically reliable study. Ask after play, without showing a lore quiz in the game:

1. Could they complete the first transaction without help within about 60–90 seconds?
2. Did at least four of five finish in 5–10 minutes, excluding deliberate pauses? Record active play and elapsed time separately.
3. Can they explain why PJ returned and what their earlier decision changed?
4. Can they describe two residents by a desire, habit or relationship rather than just a name?
5. Did they understand what they could inspect and what Issue committed? Where did they stall or skim?
6. Did correcting a mistake feel like doing the job? Did any choice feel forced or falsely consequential?

If players remember facts but cannot identify a consequence, revise the interactions. If they understand the till but cannot distinguish the people, revise requests and dialogue. If they exceed ten minutes, cut obligatory exposition before removing meaningful decisions. If the loop is dull, do not solve that with more portraits, beeps or lore cards.

**Next useful step:** walk through the revised closing-counter timeline as dialogue and paper actions, checking character voice and causal order before implementing a playable draft. The proposed duration and emotional effect remain unverified. Any later interface work must receive the required rendered interface-design-review pass on phone and desktop before handoff.

## References and evidence

- [Creative/UX audit and current screenshots](../output/creative-audit-2026-11-14/REVIEW.md)
- [Typography recommendation and font candidates](TYPOGRAPHY.md)
- [Chamber source index](CHAMBER-SOURCES.md)
- [Lore and persistence boundaries](LORE.md)

The six configured audio files describe the current prototype. They do not establish final album sequencing, release status, artwork or approved production notes. The older “recovered and released” language and appendix production claims require Francois’s validation before being used as album storytelling.
