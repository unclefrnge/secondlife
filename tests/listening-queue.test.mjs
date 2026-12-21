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
  const first = appendTrack(emptyQueue, tracks[0]);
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
