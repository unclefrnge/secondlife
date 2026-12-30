import type { LibraryTrack } from './music-catalogue';

type Entry = { track: LibraryTrack };
export type ListeningQueue = { sequence: Entry[]; order: Entry[]; index: number };
export type RepeatMode = 'off' | 'all' | 'one';
export const emptyQueue: ListeningQueue = { sequence: [], order: [], index: -1 };

function shuffled(entries: Entry[]) {
  const result = [...entries];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  if (result.length > 1 && result.every((entry, i) => entry === entries[i])) {
    [result[0], result[1]] = [result[1], result[0]];
  }
  return result;
}

export function makeQueue(tracks: LibraryTrack[], selected: LibraryTrack, shuffle: boolean, randomStart = false): ListeningQueue {
  const sequence = tracks.map(track => ({ track }));
  const index = sequence.findIndex(item => item.track.href === selected.href);
  if (index < 0) return emptyQueue;
  if (!shuffle) return { sequence, order: sequence, index };
  const order = randomStart ? shuffled(sequence) : [sequence[index], ...shuffled(sequence.filter((_, i) => i !== index))];
  return { sequence, order, index: 0 };
}

export function changeShuffle(queue: ListeningQueue, enabled: boolean): ListeningQueue {
  const history = queue.order.slice(0, queue.index + 1);
  const seen = new Set(history);
  const pending = queue.sequence.filter(entry => !seen.has(entry));
  return { ...queue, order: [...history, ...(enabled ? shuffled(pending) : pending)] };
}

export function appendTrack(queue: ListeningQueue, track: LibraryTrack): ListeningQueue {
  const entry = { track };
  return { sequence: [...queue.sequence, entry], order: [...queue.order, entry], index: queue.index };
}

export function removeUpcoming(queue: ListeningQueue, index: number): ListeningQueue {
  const entry = queue.order[index];
  if (!entry || index <= queue.index) return queue;
  return { ...queue, sequence: queue.sequence.filter(item => item !== entry), order: queue.order.filter(item => item !== entry) };
}

export function nextIndex(queue: ListeningQueue, offset: 1 | -1, mode: RepeatMode, ended = false): number | undefined {
  if (!queue.order.length) return;
  if (queue.index < 0) return offset === 1 ? 0 : undefined;
  if (ended && mode === 'one') return queue.index;
  const target = queue.index + offset;
  if (target >= 0 && target < queue.order.length) return target;
  if (mode === 'all') return offset === 1 ? 0 : queue.order.length - 1;
}
