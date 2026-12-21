'use client';

import { useEffect, useId, useRef, useState } from 'react';
import styles from './till-machine.module.css';

export type Resident = {
  name: string;
  portrait: string;
  note: string;
};

export const pj: Resident = {
  name: 'PJ Poggenpoel',
  portrait: '/games/till/pj.webp',
  note: 'Boxer and junglist. His sheep studio runs on twelve extension leads.',
};

export const sisterCrumb: Resident = {
  name: 'Sister Crumb',
  portrait: '/games/till/sister-crumb.webp',
  note: 'She runs the Festive Board, brings Sam his stew and covers HR when Maria’s away.',
};

export function CounterResident({ resident }: { resident: Resident }) {
  const [mode, setMode] = useState<'closed' | 'preview' | 'pinned'>('closed');
  const spot = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const open = mode !== 'closed';

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !spot.current?.contains(event.target)) setMode('closed');
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || !spot.current?.closest('dialog[open][data-active="true"]')) return;
      event.preventDefault();
      event.stopPropagation();
      if (spot.current.contains(document.activeElement)) trigger.current?.focus({ preventScroll: true });
      setMode('closed');
    }
    document.addEventListener('pointerdown', outside, true);
    document.addEventListener('keydown', escape, true);
    return () => {
      document.removeEventListener('pointerdown', outside, true);
      document.removeEventListener('keydown', escape, true);
    };
  }, [open]);

  return <div className={styles.residentSpot} ref={spot}
    onPointerEnter={event => { if (event.pointerType === 'mouse') setMode(current => current === 'closed' ? 'preview' : current); }}
    onPointerLeave={event => {
      if (event.pointerType === 'mouse' && mode === 'preview' && !event.currentTarget.contains(document.activeElement)) setMode('closed');
    }}
    onFocus={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMode('preview'); }}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setMode('closed'); }}>
    <button type="button" className={styles.residentButton} ref={trigger}
      aria-label={'Resident card for ' + resident.name} aria-expanded={open} aria-controls={id}
      aria-describedby={open ? id + '-note' : undefined}
      onClick={() => setMode(current => current === 'pinned' ? 'closed' : 'pinned')}>
      <img src={resident.portrait} width={312} height={384} alt="" draggable={false} />
      <span className={styles.cardTab} aria-hidden="true">
        <span>{open ? '−' : '+'}</span>Resident card
      </span>
    </button>
    <aside id={id} hidden={!open} className={styles.residentNote} aria-label={resident.name}>
      <strong>{resident.name}</strong>
      <p id={id + '-note'}>{resident.note}</p>
    </aside>
  </div>;
}
