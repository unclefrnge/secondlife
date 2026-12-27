import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import test from 'node:test';
import { arcadeSnapshot, storeArcadeValue } from '../lib/arcade-storage.ts';

test('the desk restores existing game keys and retains the last update when storage fills', () => {
  const disk = new Map([['chamber.adr.save', 'previous save'], ['chamber_world_v1', 'desktop state']]);
  let full = false;
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: key => disk.get(key) ?? null,
    setItem(key, value) { if (full) throw Error('Storage full'); disk.set(key, value); },
    removeItem: key => disk.delete(key)
  } });
  try {
    assert.deepEqual(arcadeSnapshot('a-dark-room'), { values: { 'chamber.adr.save': 'previous save' }, persistent: true });
    assert.equal(storeArcadeValue('paku-paku', 'chamber.adr.save', 'wrong game'), false);
    full = true;
    assert.equal(storeArcadeValue('a-dark-room', 'chamber.adr.save', 'current visit'), false);
    assert.deepEqual(arcadeSnapshot('a-dark-room'), { values: { 'chamber.adr.save': 'current visit' }, persistent: false });
    assert.equal(disk.get('chamber_world_v1'), 'desktop state');
    full = false;
    assert.equal(storeArcadeValue('a-dark-room', 'chamber.adr.save', null), true);
    assert.deepEqual(arcadeSnapshot('a-dark-room'), { values: {}, persistent: true });
  } finally { delete globalThis.localStorage; }
});

test('game state paths retain counts, multiword items, map indices, limits and update events', () => {
  const events = [];
  const game = { State: {}, Engine: { saveGame() {}, log() {} },
    $: { Dispatch: () => ({ publish: e => events.push(e.category) }) } };
  const script = readFileSync(new URL('../public/arcade/a-dark-room/script/state_manager.js', import.meta.url), 'utf8');
  runInNewContext(script, game);
  const sm = game.StateManager;
  sm.set('stores["alien alloy"]', 2);
  sm.addM('stores', { 'alien alloy': 3, wood: -1 });
  assert.equal(sm.get('stores["alien alloy"]'), 5);
  assert.equal(sm.get('stores.wood'), 0);
  sm.set('outfit[cargo drone]', 4);
  assert.equal(sm.get('outfit["cargo drone"]'), 4);
  sm.set('game.world.map', [['T']]);
  sm.set('game.world.map[0][0]', 'V');
  assert.equal(sm.get('game.world.map')[0][0], 'V');
  assert.equal(sm.setget('stores.wood', 1e20, true), sm.MAX_STORE);
  sm.remove('outfit["cargo drone"]');
  assert.equal(sm.get('outfit["cargo drone"]', true), 0);
  assert.deepEqual(events, ['stores', 'stores', 'outfit', 'game', 'game', 'outfit']);
});
