import type { ArcadeGame } from './desktop-games';

const keys = {
  'a-dark-room': ['chamber.adr.save', 'chamber.adr.language'],
  // crisp-game-lib derives this key from the original title, controls and sound seed.
  'paku-paku': ['crisp-game-PAKU%20PAKU-1037218299']
};
const session = new Map<string, string>();
const volatile = new Set<string>();

export function arcadeSnapshot(game: ArcadeGame['id']) {
  const values: Record<string, string> = {};
  let persistent = true;
  for (const key of keys[game]) {
    if (!volatile.has(key)) {
      try {
        const stored = localStorage.getItem(key);
        if (stored === null) session.delete(key);
        else session.set(key, stored);
      } catch { volatile.add(key); }
    }
    if (volatile.has(key)) persistent = false;
    const value = session.get(key);
    if (value !== undefined) values[key] = value;
  }
  return { values, persistent };
}

export function storeArcadeValue(game: ArcadeGame['id'], key: string, value: unknown) {
  if (!keys[game].includes(key)) return false;
  if (value !== null && (typeof value !== 'string' || value.length > (key === 'chamber.adr.save' ? 2_500_000 : 120))) return false;
  if (value === null) session.delete(key);
  else session.set(key, value);
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
    volatile.delete(key);
    return true;
  } catch {
    volatile.add(key);
    return false;
  }
}
