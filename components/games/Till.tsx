'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { grocerScenes, tillSlip } from '@/lib/grocer-quest';
import type { useChamberWorld } from '@/lib/hooks/use-chamber-world';
import { ReliefShift } from './ReliefShift';
import { TillMachine, SlipLine } from './TillMachine';
import styles from './till-machine.module.css';

export type TillProgress = Pick<ReturnType<typeof useChamberWorld>, 'ready' | 'durable' | 'grocer' | 'visitGrocer' | 'shift' | 'takeTillAction'>;

const introKey = 'chamber-till-studio-intro-v1';
let seenThisVisit = false;

export function Till({ ready, durable, grocer, visitGrocer, shift, takeTillAction, children }: TillProgress & { children?: ReactNode }) {
  const [view, setView] = useState<'story' | 'shift'>();
  const [advisory, setAdvisory] = useState(() => {
    try { return !seenThisVisit && sessionStorage.getItem(introKey) !== 'seen'; }
    catch { return !seenThisVisit; }
  });
  const shell = useRef<HTMLElement>(null);
  const original = (view ?? (!shift?.turn && (grocer.scene !== 'counter' || grocer.hasSlip) ? 'story' : 'shift')) === 'story';
  const scene = grocerScenes[grocer.scene];
  const mode = advisory ? 'studio' : original ? 'story' : 'shift';
  const previous = useRef(mode);
  useEffect(() => {
    if (previous.current !== mode) shell.current?.querySelector('h2')?.focus({ preventScroll: true });
    previous.current = mode;
  }, [mode]);

  function openTill() {
    seenThisVisit = true;
    try { sessionStorage.setItem(introKey, 'seen'); } catch { /* The in-memory flag covers this visit. */ }
    setAdvisory(false);
  }

  if (!ready) return <p>Opening till…</p>;
  return <section ref={shell} className={styles.shell} aria-label="Gogo’s Grocer">
    {!durable && <p className={styles.notice}>Progress is available for this visit.</p>}
    {advisory ? <TillMachine advisory title="Droom Studios" display={<p>An AI-generated game experiment by Chamber Collective.</p>}
      slip={<><h3>Studio advisory</h3><p>we hate AI so much but we use its too! oopsie woopsie!</p></>}
      feed="advisory" keys={[{ label: 'Open till', press: openTill, commit: true }]} />
      : original ? <TillMachine title={scene.title}
        display={<><p>{scene.text}</p>{!scene.choices && grocer.hasSlip && children}</>}
        slip={<><h3>Customer copy</h3><SlipLine name={tillSlip.item} value={tillSlip.quantity} /><p>{tillSlip.note}</p></>}
        feed="customer-copy"
        keys={scene.choices ? scene.choices.map(([label, next]) => ({ label, press: () => visitGrocer(next) }))
          : [{ label: 'Play again', press: () => visitGrocer('counter') }]} />
      : shift ? <ReliefShift shift={shift} act={action => takeTillAction(shift.turn, action)} />
      : <p className={styles.notice}>This saved shift can’t be opened by this version of the till.</p>}
    {!advisory && <div className={styles.service}>
      <button type="button" onClick={() => setView(original ? 'shift' : 'story')}>
        {original ? 'Work the relief shift' : 'Two Brown Loaves'}
      </button>
      <button type="button" onClick={() => setAdvisory(true)}>Studio slip</button>
    </div>}
  </section>;
}
