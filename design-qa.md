# WHERE 2 STREAM visual QA

- Source visual truth: `/var/folders/js/39873jk538xgxdw0k7sgv24w0000gn/T/codex-clipboard-c1d2e4fe-768e-44e3-948e-26c7b76edce6.png` (1194 × 1192 pixels). This is a structural reference, not a request to copy the XP wallpaper or palette.
- Implementation captures: `/tmp/chamber-where2stream-desktop.png` (1280 × 800 CSS pixels, 1×) and `/tmp/chamber-where2stream-mobile.png` (390 × 844 CSS pixels, 1×).
- State: ChamberOS desktop, WHERE 2 STREAM window open; mobile state has the same window open.
- Comparison: source and desktop capture were opened together. The title bar, window controls, open content canvas, icon-first links, and labels follow the reference's window-content hierarchy. ChamberOS retains its existing monochrome palette and global menu bar. A duplicate in-window File/Edit menu was deliberately omitted because it would be non-functional and add another row of chrome.
- Focused icon check: all six marks loaded in the browser. The five Simple Icons marks use the same 44-pixel footprint. Subvert uses its official graphic, monochrome-filtered and cropped to the central sphere; its tiny wordmark remains visible at the top of that mark.
- Typography: existing Chamber system text remains readable; each icon has a plain-language label and an accessible link name.
- Spacing: three columns fit the desktop popup with open space below; two columns fit the 390-pixel mobile popup without horizontal overflow.
- Colors: reference blue/white is intentionally adapted to ChamberOS black/off-white; hover and focus states use existing tokens.
- Copy: all six requested platform names are present. Spotify, Apple Music, SoundCloud, and Bandcamp lead to verified FRNGE destinations; TIDAL and Subvert currently lead to their homepages until artist destinations are confirmed.
- Interaction: each tile is a real external link opening in a new tab; all six destinations and icon loads were checked in the browser. No browser console errors were reported.

**Findings**

- No actionable P0/P1/P2 issues in the requested window.
- [P3] Subvert's official social graphic is a larger raster source, so its icon is less optically crisp than the five vector marks. Replace it if Subvert publishes a standalone mark.

**Open questions**

- FRNGE-specific TIDAL and Subvert artist URLs are not yet confirmed; the respective platform homepages are intentional placeholders.

**Implementation checklist**

- [x] Six monochrome platform tiles with labels and accessible links.
- [x] Shared desktop popup controls adjusted toward the reference's square window chrome.
- [x] Desktop/mobile visual and link-loading checks.

final result: passed
