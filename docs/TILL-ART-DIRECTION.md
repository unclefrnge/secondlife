# Gogo’s Grocer · Pixel art guide

Use this guide for every scene, resident, prop and register change in *Two Brown Loaves* (`till.ch`). The camera stays on the cashier’s side of the grille. The fluorescent strip picks out a face, the edge of the counter and whatever has just passed under it. Most of the shop can disappear into shadow.

![PJ and Sister Crumb at the shop counter. Each drawing is shown at the desktop game size of 156 by 192 pixels.](images/till-residents.png)

**PJ is the drawing reference for every resident.** His forehead has a broad lit plane, the shadow under his brow joins the eye socket, and a few stepped edges describe the jacket sleeve. Export the approved illustration directly into the common portrait frame. The game WebP supplies the face both in the scene and on the comparison plate. [PJ drawing reference](images/pj-drawing-reference.webp) · [PJ game portrait](../public/games/till/pj.webp) · [Sister Crumb game portrait](../public/games/till/sister-crumb.webp)

## Draw on this grid

| Asset | Fixed treatment |
| --- | --- |
| Resident | **39:48 framing. Export at 312 × 384 pixels.** Trim excess transparency, preserve proportions and align the bust to the bottom. The wide register draws it at 156 × 192 CSS pixels. The narrow register uses 117 × 144. |
| Shop interior | 160 × 56 pixels. Sample greys directly from the shop master. Keep the grille, shelves and empty space readable behind a visitor. Reserve the brightest values for small areas under the strip. |
| New prop | Size it beside a resident’s hand. Block in the silhouette first, then choose the few pixels that explain its use. A peg, an SD card and a loaf must read as distinct objects across the grille. |

Use at most **ten opaque colours**. PJ’s ramp runs from `#0C0C0C`, `#161616`, `#242424`, `#343434`, `#474747`, `#606060`, `#7A7A7A`, `#959595`, `#B0B0B0` to `#CCCCCC`. Export lossless WebP. Each encoded pixel is fully transparent or fully opaque. The browser samples the drawing down to the counter size. Keep nearest-neighbour enlargement on the low-resolution shop background.

## How to draw a face like PJ’s

1. Block in the outer silhouette, the near-black shadow, the middle grey and the lit plane. At phone size, PJ reads through the pale hair and the hand at his chin. Sister Crumb reads through the dark veil, pale headband, two braids and raised hand.
2. On the forehead and cheeks, let a single value run across several adjacent pixels and rows. Turn the face with a connected brow shadow, a nose edge and a cut under the chin. Pick one crease that carries the expression. Leave out pores, eyelid hatching, soft gradients and scattered single pixels.
3. Block the clothes in as one dark mass, then cut in the major folds. Build each braid from a few stepped locks. Keep isolated one-pixel highlights for points where the strip light catches metal. Sister Crumb’s Cartier rims enclose the eyes, a short broken highlight gives her grin its grillz, and her ring catches the light on the raised finger.
4. Keep the fine cross above the thick U of the Cuban links, with dark cloth visible between them. Sister Crumb spends two of her ten colour slots on the chain, `#4D412D` and `#928058`. A few linked blocks describe its weight. Other residents take their palette from PJ.

Inspect the face at both **display sizes** beside PJ. Look for clear space between the glass rims and the eyes, the broken light on the teeth and the angle of the smile. If marks merge, compare the shipped WebP to the supplied drawing before changing the face. A 39 × 48 thumbnail discards these marks even when enlarged to the correct frame.

## At the counter

*Papers, Please* is the reference for arranging a job on screen. The visitor looks up to see who is waiting, checks the slip and presses a physical key. Our version uses Gogo’s shutter, receipt slot and till keys. On a narrow screen, keep the display above the slip and keys. Finder, Winamp and Risocast belong to the surrounding desktop and player. [Papers, Please gallery](https://papersplea.se/) · [Working register layout](../components/games/till-machine.module.css)

Use Geist Pixel Square for short machine headings and IBM Plex Sans for speech, slips and choices. Keep the paper legible. A key depresses when pressed. The roller feeds one slip when the transaction changes. Honour instant feed and reduced motion. Each portrait and its paper “Resident card” tab open the same short note at the counter. Keep source links in the authoring notes. [Typography](TYPOGRAPHY.md) · [Register](../components/games/TillMachine.tsx)

Let the strangeness come from a specific Chamber detail. PJ’s card scans as bread. Gogo can find whatever the customer needs. Sister Crumb brings Sam his stew. Ask Francois for any missing likeness and check each resident against their Chamber Times record. Mark invented encounters in the lore notes. [Resident and story sources](LORE.md)

## Before a new asset goes in

1. Add the resident’s name to the portrait test, then run `node --test tests/till-portraits.test.mjs`. It checks the frame, transparency, colour budget and allowed swatches. [Portrait test](../tests/till-portraits.test.mjs)
2. Compare the finished game WebP with the approved drawing at 156 × 192 and 117 × 144. Check the silhouette, brow, mouth, gesture and direction of light. Use that same WebP in the guide’s comparison plate.
3. Open **Games → Two Brown Loaves**. Check the scene in a desktop window and at a 320-pixel phone width. Check the face against the shelves, read the receipt and operate the keys.
4. Open the resident card with hover, keyboard and tap. Dismiss it and continue the same transaction. When changing paper motion, repeat with reduced motion enabled.
