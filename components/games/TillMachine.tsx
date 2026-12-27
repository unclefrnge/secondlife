'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { CounterResident, type Resident } from './CounterResident';
import { ReceiptPaper } from './ReceiptPaper';
import styles from './till-machine.module.css';

type MachineKey = { label: string; press: () => void; commit?: boolean };

type Props = {
  title: string;
  display: ReactNode;
  slip: ReactNode;
  feed: string;
  keys: MachineKey[];
  announcement?: string;
  printable?: boolean;
  advisory?: boolean;
  resident?: Resident;
};

export function TillMachine({ title, display, slip, feed, keys, announcement, printable, advisory, resident }: Props) {
  const machine = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lastTitle = useRef(title);

  useEffect(() => {
    if (lastTitle.current !== title) heading.current?.focus({ preventScroll: true });
    lastTitle.current = title;
  }, [title]);

  useEffect(() => {
    const dialog = machine.current?.closest('dialog');
    if (!dialog) return;
    function pressKey(event: KeyboardEvent) {
      if (dialog?.dataset.active !== 'true' || event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey
        || !/^[1-3]$/.test(event.key)) return;
      const key = machine.current?.querySelector<HTMLButtonElement>(`button[data-key="${event.key}"]`);
      if (!key) return;
      event.preventDefault();
      key.click();
    }
    dialog.addEventListener('keydown', pressKey);
    return () => dialog.removeEventListener('keydown', pressKey);
  }, []);

  return <div className={styles.machine} ref={machine} data-advisory={advisory || undefined}>
    <div className={styles.counter}>
      {resident && <CounterResident key={resident.name} resident={resident} />}
    </div>
    <div className={styles.housing}>
      <div className={styles.display}>
        <h2 ref={heading} tabIndex={-1}>{title}</h2>
        {display}
      </div>
      <div className={styles.printer}>
        <ReceiptPaper key={feed} printable={printable}>{slip}</ReceiptPaper>
      </div>
      <span role="status" className={styles.announcement}>{announcement}</span>
      <div className={styles.keybed} aria-label="Register keys" role="group">
        {keys.map(({ label, press, commit }, index) => <button type="button" key={index} onClick={press}
          data-key={index + 1} data-commit={commit || undefined} aria-keyshortcuts={String(index + 1)}>
          <kbd aria-hidden="true">{index + 1}</kbd><span>{label}</span>
        </button>)}
      </div>
    </div>
  </div>;
}

export function SlipLine({ name, value }: { name: string; value: string | number }) {
  return <p className={styles.line}><span>{name}</span><b>{value}</b></p>;
}
