import assert from 'node:assert/strict';
import test from 'node:test';
import { appendTrack, changeShuffle, emptyQueue, makeQueue, nextIndex, removeUpcoming } from '../lib/listening-queue.ts';

const tracks = ['A', 'B', 'C', 'D'].map(name => ({ href: 'https://example.test/' + name, name }));
const names = entries => entries.map(entry => entry.track.name);

test('shuffle preserves playback history and restores the unplayed release order', () => {
  const sequential = makeQueue(tracks, tracks[1], false);
  const shuffled = changeShuffle(sequential, true);
  assert.deepEqual(shuffled.order.slice(0, 2), sequential.order.slice(0, 2));
  assert.deepEqual(names(shuffled.order.slice(2)).sort(), ['C', 'D']);
  const extended = appendTrack(shuffled, tracks[0]);
  const restored = changeShuffle(extended, false);
  assert.deepEqual(names(restored.order), ['A', 'B', 'C', 'D', 'A']);
  assert.equal(restored.index, 1);
});

test('adding or removing one occurrence of the same recording keeps the playing occurrence', () => {
  const first = makeQueue([tracks[0]], tracks[0], false);
  const two = appendTrack(appendTrack(first, tracks[1]), tracks[0]);
  assert.notEqual(two.order[0], two.order[2]);
  assert.equal(removeUpcoming(two, 0), two);
  const remaining = removeUpcoming(two, 2);
  assert.deepEqual(names(remaining.order), ['A', 'B']);
  assert.deepEqual(remaining.order, remaining.sequence);
  assert.equal(remaining.order[0], first.order[0]);
});

test('repeat one replays on completion and Next still skips; repeat queue wraps at either end', () => {
  const first = makeQueue(tracks, tracks[0], true);
  assert.equal(first.order[0].track, tracks[0]);
  assert.equal(nextIndex(first, 1, 'one', true), 0);
  assert.equal(nextIndex(first, 1, 'one'), 1);
  assert.equal(nextIndex(first, -1, 'all'), 3);
  const last = { ...first, index: 3 };
  assert.equal(nextIndex(last, 1, 'all', true), 0);
  assert.equal(nextIndex(last, 1, 'off', true), undefined);
  assert.equal(nextIndex(emptyQueue, 1, 'all', true), undefined);
});


test('idle queue counts every waiting occurrence, and starts at the first remaining entry', () => {
  const first = appendTrack(emptyQueue, tracks[0]);
  const waiting = appendTrack(appendTrack(first, tracks[1]), tracks[0]);
  assert.equal(waiting.index, -1);
  assert.deepEqual(names(waiting.order.slice(waiting.index + 1)), ['A', 'B', 'A']);
  assert.equal(nextIndex(waiting, -1, 'all'), undefined);
  assert.equal(nextIndex(waiting, 1, 'off'), 0);
  const removed = removeUpcoming(waiting, 0);
  assert.deepEqual(names(removed.order), ['B', 'A']);
  assert.equal(removed.order[1], waiting.order[2]);
  const shuffled = changeShuffle(removed, true);
  assert.equal(shuffled.index, -1);
  assert.deepEqual(names(shuffled.order).sort(), ['A', 'B']);
  const empty = removeUpcoming(removeUpcoming(shuffled, 0), 0);
  assert.deepEqual(empty, emptyQueue);
});
