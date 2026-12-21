'use client';

import type { ReactNode } from 'react';
import { breadBalance, breadNotes, ledgerNote, type Handover, type Shift, type ShiftAction } from '@/lib/grocer-shift';
import { pj, sisterCrumb, type Resident } from './CounterResident';
import { TillMachine, SlipLine } from './TillMachine';

function BookEntry({ entry }: { entry: Handover }) {
  return <><p>{breadNotes[entry.allocation]}</p><p>{ledgerNote(entry)}</p></>;
}

const collections = {
  held: ['The drummer lifts the loaf by its peg. Sister Crumb has written SAM on the back. “I’ll leave this here,” he says. “Knowing our bass player, he’d eat the peg as well.”', 'Hand over the reserved loaf'],
  sold: ['The drummer finds a ring of stew on the empty shelf. “Sam got it? Fair enough. Give me something I can show the bass player. He saw me leave with the bread money.”', 'Sign a replacement order'],
  split: ['Sister Crumb has taken the heel end for Sam. The drummer opens a kick-pedal box. “Bread in sideways. Knife down the side. Mind the pedal.” He promises the knife back tomorrow.', 'Wrap the drummer’s half']
} as const;
const mornings = {
  held: ['Sister Crumb is back before the first tray is out. She puts a pat of butter wrapped in foil beside the peg. “Sam sent that. He says the walk back is a long time to spend with dry bread.”', 'Bag the first loaf', 'You tuck the butter in beside the loaf. At the door Sister Crumb breaks off a bit of crust. Her grillz catch the strip light. “Delivery fee.”'],
  sold: ['The drummer comes in with yesterday’s signed order. In the margin the bass player has drawn a loaf at actual size. It took the backs of three more slips.', 'Fill the replacement order', 'The drummer lays the loaf on the drawing. Close enough. He folds the paperwork round the bread and heads for rehearsal.'],
  split: ['Sister Crumb brings back the bread knife from practice. There’s masking tape on the handle. SISTER CRUMB, it says. Underneath, in smaller writing, ONLY FOR BREAD.', 'Return the knife to the baker', 'The baker peels off the tape. Underneath it says KICK PEDAL in the same handwriting. Sister Crumb presses the tape back down with her ring. “Bread.”']
} as const;

export function ReliefShift({ shift: s, act }: { shift: Shift; act: (action: ShiftAction) => void }) {
  const stock = breadBalance(s);
  let title: string, display: ReactNode, ticket: ReactNode;
  let choices: [string, ShiftAction][];
  let announcement: string | undefined;
  let resident: Resident | undefined;
  switch (s.stage) {
    case 'keys':
      title = 'Relief shift';
      display = <p>The shutter is open the width of a loaf. Gogo puts your key on Maria’s old report about PJ. In the margin someone has pencilled, “If you hear Moby, count the bread.”</p>;
      ticket = <><h3>Opening count</h3><SlipLine name="Brown loaves" value={stock.shelf} />
        {s.last && <details><summary>Last handover</summary><BookEntry entry={s.last} /></details>}</>;
      choices = [['Take the keys', 'start']]; break;
    case 'sale':
      resident = pj;
      title = 'Two brown loaves?';
      display = <p>{s.corrected
        ? 'One loaf. One SD card. PJ holds the corrected slip under the strip light. His speaker comes back on halfway through the same piano phrase.'
        : 'PJ slides a loaf and an SD card under the grille. Two bread beeps. His JBL starts playing “Porcelain”. He turns the volume down and waits for his slip.'}</p>;
      ticket = <><h3>Slip 01</h3><SlipLine name="01　Brown loaf" value="1" />
        <SlipLine name={s.corrected ? '02　SD card' : '02　Brown loaf'} value="1" /></>;
      announcement = s.corrected ? 'Slip 01, line 02 now reads SD card.' : 'Slip 01, line 02 reads Brown loaf.';
      choices = [s.corrected ? ['Undo line correction', 'undo'] : ['Change line 02 to SD card', 'correct'], ['Issue slip', 'issue']]; break;
    case 'regular':
      resident = sisterCrumb;
      title = 'The last loaf';
      display = <p>Sister Crumb taps her ring against the grille. Steam from the stew fogs her round Cartier glasses. “Sam’s still at work. Have you got his heel?” The last loaf is pegged for rehearsal.</p>;
      ticket = <><h3>Hold ticket</h3><SlipLine name="Bread on shelf" value={stock.shelf} />
        <details><summary>Read the peg</summary><p>“Hold for the drummer. Collecting after rehearsal.” A phone number fits down one side. On the back, in pencil, “Sam likes the heel.”</p></details></>;
      choices = [['Promise tomorrow’s loaf', 'hold'], ['Sell it to Sister Crumb', 'sell'], ['Ring the practice room', 'ring']]; break;
    case 'phone':
      resident = sisterCrumb;
      title = 'One loaf between them';
      display = <p>“We can manage half.” For a few seconds all you hear is a loose snare wire. The voice comes back, quieter. “You did keep some for Sam?” Sister Crumb tilts the lid to show you where the heel will fit.</p>;
      ticket = <><h3>Proposed split</h3><SlipLine name="Sam’s supper" value="½" /><SlipLine name="Practice room" value="½" /></>;
      choices = [['Cut it in half', 'split'], ['Hold the whole loaf', 'hold']]; break;
    case 'drummer': {
      const [line, action] = collections[s.allocation!];
      title = 'The practice order'; display = <p>{line}</p>;
      ticket = <><h3>Collection slip</h3><SlipLine name="Bread on shelf" value={stock.shelf === .5 ? '½' : stock.shelf} /></>;
      choices = [[action, 'serve']]; break;
    }
    case 'cash-up':
      title = 'Cash up';
      display = <p>{s.corrected ? 'Parker has counted the empty shelf. Zero, a neat dash, his initials. Slip 01 accounts for the card. Through the grille you hear him test the padlock twice.'
        : s.amended ? 'You initial the change from bread to SD card. The cashier slides Maria’s report back under the short foot of the till. It stops rocking.'
        : 'One loaf short on paper. Parker lays Maria’s old report beside the till. “Look at line two,” he says. “I’d rather let PJ sleep.”'}</p>;
      ticket = <><h3>Bread count</h3><SlipLine name="On the shelf" value={stock.shelf} /><SlipLine name="On the till" value={stock.ledger} /></>;
      announcement = s.amended ? 'Correction initialled. The bread count balances.' : undefined;
      choices = [];
      if (!s.corrected && !s.amended) choices.push(['Initial the correction', 'amend']);
      choices.push(['File the handover', 'file']); break;
    case 'handover':
      title = 'Handover filed';
      display = <p>{s.corrected || s.amended ? 'You wedge the morning copy under the kettle switch. Whoever comes in first will have to read it to get the water on.' : 'Parker puts your figures in the morning tray. Under “Witnesses” he writes “one card reader”. He leaves the space for a signature empty.'}</p>;
      ticket = <><h3>Shift handover</h3><BookEntry entry={s.last!} /></>;
      choices = [['Open the shop next morning', 'return']]; break;
    case 'morning': {
      if (s.allocation !== 'sold') resident = sisterCrumb;
      const [line, action] = mornings[s.allocation!];
      title = 'Next morning'; display = <p>{line}</p>;
      ticket = <><h3>Yesterday’s handover</h3><BookEntry entry={s.last!} /></>;
      choices = [[action, 'honour']]; break;
    }
    case 'done':
      if (s.allocation !== 'sold') resident = sisterCrumb;
      title = 'Till handed over';
      display = <p>{mornings[s.allocation!][2]}</p>;
      ticket = <><h3>Order closed</h3><details><summary>Read yesterday’s handover</summary><BookEntry entry={s.last!} /></details></>;
      choices = [['Try the shift again', 'replay']]; break;
  }
  const keys = choices.map(([label, action]) => ({ label, press: () => act(action), commit: choices.length === 1 || action === 'issue' || action === 'file' }));
  if (s.stage === 'handover') keys.push({ label: 'Print handover', press: () => window.print(), commit: false });
  return <TillMachine title={title} display={display} slip={ticket} resident={resident}
    feed={String(s.turn)} keys={keys} announcement={announcement} printable={s.stage === 'handover'} />;
}
