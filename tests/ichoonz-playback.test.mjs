import assert from 'node:assert/strict';
import test from 'node:test';
import { playbackAction } from '../app/work/playback.ts';

test('one action represents each observed controllable playback phase', () => {
  const phases = {
    idle: 'play',
    starting: 'cancel',
    playing: 'pause',
    buffering: 'pause',
    paused: 'play',
    gesture: 'play',
    failed: 'retry',
    ended: 'replay',
  };
  for (const [phase, kind] of Object.entries(phases)) {
    const action = playbackAction(phase, true, false);
    assert.equal(action.kind, kind);
    assert.equal(action.enabled, true);
    assert.equal(action.busy, phase === 'starting' || phase === 'buffering');
  }
  assert.equal(playbackAction('idle', false, false).enabled, false);
});

test('native selection exposes the provider without claiming to be playing', () => {
  for (const phase of ['idle', 'native', 'starting', 'paused']) {
    assert.equal(playbackAction(phase, true, true).kind, 'open');
    assert.equal(playbackAction(phase, true, true).busy, false);
  }
});
