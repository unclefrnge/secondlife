import type { WorldSave } from './intercom';

const encounter = 'gogos-relief-shift-01';
const stages = ['keys', 'sale', 'regular', 'phone', 'drummer', 'cash-up', 'handover', 'morning', 'done'] as const;
type Stage = typeof stages[number];
type Allocation = 'held' | 'sold' | 'split';
export type ShiftAction = 'start' | 'correct' | 'undo' | 'issue' | 'hold' | 'sell' | 'ring' | 'split' | 'serve'
  | 'amend' | 'file' | 'return' | 'honour' | 'replay';
export type Handover = { corrected: boolean; amended: boolean; allocation: Allocation };
export type Shift = {
  stage: Stage; turn: number; corrected: boolean; amended: boolean;
  allocation: Allocation | null; last: Handover | null;
};
const initial: Shift = { stage: 'keys', turn: 0, corrected: false, amended: false, allocation: null, last: null };

function isAllocation(value: unknown): value is Allocation {
  return value === 'held' || value === 'sold' || value === 'split';
}
function isHandover(value: unknown): value is Handover {
  return !!value && typeof value === 'object' && 'allocation' in value && isAllocation(value.allocation)
    && 'corrected' in value && typeof value.corrected === 'boolean' && 'amended' in value && typeof value.amended === 'boolean';
}

export function readShift(save: WorldSave): Shift | null {
  const value = save.encounters[encounter];
  if (value === undefined) return initial;
  if (!value || typeof value !== 'object') return null;
  const shift = value as Partial<Shift>;
  if (!stages.includes(shift.stage as Stage) || !Number.isSafeInteger(shift.turn) || shift.turn! < 0
    || typeof shift.corrected !== 'boolean' || typeof shift.amended !== 'boolean'
    || (shift.last !== null && !isHandover(shift.last))) return null;
  const allocated = stages.indexOf(shift.stage!) >= stages.indexOf('drummer');
  if (allocated ? !isAllocation(shift.allocation) : shift.allocation !== null) return null;
  if (['handover', 'morning', 'done'].includes(shift.stage!) && !shift.last) return null;
  return shift as Shift;
}

function advance(s: Shift, action: ShiftAction): Shift | undefined {
  switch (s.stage) {
    case 'keys':
      if (action === 'start') return { ...s, stage: 'sale' };
      break;
    case 'sale':
      if (action === 'correct' && !s.corrected) return { ...s, corrected: true };
      if (action === 'undo' && s.corrected) return { ...s, corrected: false };
      if (action === 'issue') return { ...s, stage: 'regular' };
      break;
    case 'regular':
    case 'phone':
      if (action === 'hold' || (s.stage === 'regular' && action === 'sell')) return { ...s, stage: 'drummer', allocation: action === 'hold' ? 'held' : 'sold' };
      if (action === 'ring' && s.stage === 'regular') return { ...s, stage: 'phone' };
      if (action === 'split' && s.stage === 'phone') return { ...s, stage: 'drummer', allocation: 'split' };
      break;
    case 'drummer':
      if (action === 'serve') return { ...s, stage: 'cash-up' };
      break;
    case 'cash-up':
      if (action === 'amend' && !s.corrected && !s.amended) return { ...s, amended: true };
      if (action === 'file' && s.allocation) return { ...s, stage: 'handover',
        last: { allocation: s.allocation, corrected: s.corrected, amended: s.amended } };
      break;
    case 'handover':
      if (action === 'return') return { ...s, stage: 'morning' };
      break;
    case 'morning':
      if (action === 'honour') return { ...s, stage: 'done' };
      break;
    case 'done':
      if (action === 'replay') return { ...initial, last: s.last };
  }
}

export function workShift(save: WorldSave, turn: number, action: ShiftAction): WorldSave {
  const current = readShift(save);
  if (!current || current.turn !== turn) return save;
  const next = advance(current, action);
  if (!next) return save;
  return { ...save, encounters: { ...save.encounters, [encounter]: { ...next, turn: turn + 1 } } };
}

export const breadNotes = {
  held: 'Full loaf collected for rehearsal. First loaf tomorrow to Sister Crumb for Sam. Her peg says SAM.',
  sold: 'Full loaf sold to go with Sister Crumb’s stew for Sam. The drummer gets the first loaf tomorrow against the signed order.',
  split: 'Half to Sister Crumb and half to rehearsal, agreed by phone. Heel end with Sam’s stew. Other half collected in a kick-pedal box.'
} satisfies Record<Allocation, string>;

export function ledgerNote(result: Handover) {
  if (result.corrected) return 'SD card entered before sale. Bread count balances.';
  if (result.amended) return 'Correction initialled at close. One bread line transferred to SD cards.';
  return 'Till short by one loaf on paper. Parker asks the opener to check line 02 before anyone emails Maria.';
}

export function breadBalance(s: Shift) {
  const firstSale = s.stage !== 'keys' && s.stage !== 'sale';
  let halves = firstSale ? 2 : 4;
  if (s.stage === 'drummer') halves = s.allocation === 'sold' ? 0 : s.allocation === 'split' ? 1 : 2;
  else if (s.allocation) halves = 0;
  return { shelf: halves / 2, ledger: halves / 2 - (firstSale && !s.corrected && !s.amended ? 1 : 0) };
}
