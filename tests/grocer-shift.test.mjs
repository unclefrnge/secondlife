import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyWorld, readWorld } from '../lib/intercom.ts';
import { breadBalance, readShift, workShift } from '../lib/grocer-shift.ts';

test('bread, ledger and next-morning handover follow each sale and survive reopening', () => {
  for (const correct of [false, true]) for (const allocation of ['held', 'sold', 'split']) {
    let save = emptyWorld();
    save.encounters['gogos-till-01'] = { scene: 'repair', hasSlip: true };
    const act = name => {
      const turn = readShift(save).turn;
      const next = workShift(save, turn, name);
      assert.notEqual(next, save);
      assert.equal(workShift(next, turn, name), next);
      save = readWorld(JSON.stringify(next)).save;
    };
    act('start');
    if (correct) act('correct');
    act('issue');
    assert.deepEqual(breadBalance(readShift(save)), { shelf: 1, ledger: correct ? 1 : 0 });
    if (allocation === 'split') act('ring');
    act({ held: 'hold', sold: 'sell', split: 'split' }[allocation]);
    assert.equal(breadBalance(readShift(save)).shelf, { held: 1, sold: 0, split: .5 }[allocation]);
    act('serve');
    if (!correct && allocation !== 'held') act('amend');
    const amended = readShift(save).amended;
    assert.equal(breadBalance(readShift(save)).ledger, correct || amended ? 0 : -1);
    act('file'); act('return'); act('honour'); act('replay');
    assert.deepEqual(readShift(save).last, { corrected: correct, allocation, amended });
    assert.deepEqual(save.encounters['gogos-till-01'], { scene: 'repair', hasSlip: true });
  }
});

test('protects unknown saves and requires the call before sharing the loaf', () => {
  let save = emptyWorld();
  save = workShift(save, 0, 'start');
  save = workShift(save, 1, 'issue');
  assert.equal(workShift(save, 2, 'split'), save);
  save.encounters['gogos-relief-shift-01'] = { stage: 'future' };
  assert.equal(readShift(save), null);
  assert.equal(workShift(save, 0, 'start'), save);
});
