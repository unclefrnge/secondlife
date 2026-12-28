import type { ReactNode } from 'react';
import { glyphName, PixelGlyph } from './PixelGlyph';
import styles from './folder-icon.module.css';

export function FolderMark({ kind }: { kind: string }) {
  return <PixelGlyph name={glyphName(kind)} size={24} />;
}

export function FolderIcon({ children, kind }: { children?: ReactNode; kind?: string }) {
  // A supplied cover/logo is content, not a generic icon. Keep it visible.
  if (children) return <i className={styles.artwork} aria-hidden="true">{children}</i>;
  return <PixelGlyph name={glyphName(kind)} />;
}
