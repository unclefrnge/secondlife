import type { CSSProperties } from 'react';
import glyphs from '@/lib/desktop-glyphs.json';
import styles from './folder-icon.module.css';

export type GlyphName = keyof typeof glyphs;

export function glyphName(kind?: string): GlyphName {
  return kind && Object.prototype.hasOwnProperty.call(glyphs, kind) ? kind as GlyphName : 'folder';
}

// Each shape is a single-ink 12×12 bitmap. Draw horizontal pixel runs
// instead of scaling a smooth vector illustration or using an icon font.
function pixelPath(rows: string[]) {
  return rows.map((row, y) => [...row].map((cell, x) =>
    cell === '#' && (x === 0 || row[x - 1] !== '#')
      ? `M${x} ${y}h${row.slice(x).match(/^#+/)![0].length}v1H${x}z` : ''
  ).join('')).join('');
}

const paths = Object.fromEntries(Object.entries(glyphs).map(([name, rows]) => [name, pixelPath(rows)])) as Record<GlyphName, string>;

export function PixelGlyph({ name, size }: { name: GlyphName; size?: number }) {
  const style = size ? { '--glyph-size': `${size}px` } as CSSProperties : undefined;
  return <i className={styles.glyph} style={style} data-pixel-glyph={name} aria-hidden="true">
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" focusable="false">
      <path fill="currentColor" d={paths[name]} />
    </svg>
  </i>;
}
