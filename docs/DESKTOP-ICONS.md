# Desktop icons

Use one small monochrome glyph family for ChamberOS desktop launchers, file navigation and utility symbols.

- Source: `lib/desktop-glyphs.json`, a 12 × 12 bitmap per glyph, with a blank one-pixel outer margin. `#` is ink and `.` is transparent.
- Use `PixelGlyph` and the existing `FolderIcon` / `FolderMark` adapters. Prefer integer multiples of the native grid (24, 36, 48 CSS px).
- The desktop rail uses neutral grey ink, with white on hover/focus. A small contrast shadow and the existing optional solid backing support different wallpapers. No decorative tile, bevel, gradient, perspective, or coloured sticker.
- The Records symbol consists of three sleeves and the front of a crate, expressed as a low-resolution sign. Use the same bitmap for the CMS desktop shortcut.
- Keep official platform marks, actual cover art, publisher logos and the ChamberOS brand artwork intact. Use semantic labels rather than relying on the glyph alone.
- Game visibility remains controlled by the existing public feature flag. The new icon family changes appearance, not navigation or content.

Design direction confirmed 28 December 2026. Preview the desktop at desktop and phone widths before a production release.
