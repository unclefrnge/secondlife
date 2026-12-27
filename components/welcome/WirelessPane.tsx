'use client';

import { useEffect, useRef, useState } from 'react';
import { connectWireless, setDeskPreference, switchRadio, useDeskPreferences } from '@/lib/hooks/use-desk-preferences';
import { stations, scanStations, wirelessIds, type WirelessId, type WirelessMode } from '@/lib/chamber-wireless';
import styles from './settings.module.css';

export function WirelessPane({ mode }: { mode: WirelessMode }) {
  const prefs = useDeskPreferences();
  const wifi = mode === 'Wi-Fi';
  const enabled = wifi ? prefs.wifiEnabled : prefs.bluetoothEnabled;
  const ids = wirelessIds[mode];
  const [scanning, setScanning] = useState(true);
  const [scan, setScan] = useState(0);
  const [pending, setPending] = useState<WirelessId>();
  const [expanded, setExpanded] = useState<WirelessId>();
  const [visible, setVisible] = useState<WirelessId[]>([]);
  const modal = useRef<HTMLDialogElement>(null);
  const timer = useRef<number>();
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (expanded && enabled) modal.current?.showModal();
  }, [expanded, enabled]);

  useEffect(() => {
    setScanning(enabled);
    if (!enabled) { setPending(undefined); setExpanded(undefined); }
    const scanTimer = window.setTimeout(() => {
      setVisible(scanStations(mode));
      setScanning(false);
    }, 650);
    return () => { clearTimeout(scanTimer); clearTimeout(timer.current); };
  }, [enabled, scan, mode]);

  function connect(id: WirelessId) {
    setPending(id);
    timer.current = window.setTimeout(() => {
      connectWireless(mode, id);
      setPending(undefined);

      requestAnimationFrame(() => {
        panel.current?.querySelector<HTMLButtonElement>(`[data-station="${id}"] [aria-haspopup]`)?.focus();
      });
    }, 850);
  }

  function dismiss(id: WirelessId) {
    modal.current?.close();
    setExpanded(undefined);
    requestAnimationFrame(() => panel.current?.querySelector<HTMLButtonElement>(`[data-station="${id}"] [aria-haspopup]`)?.focus());
  }
  function release(id: WirelessId, forget: boolean) {
    setDeskPreference(id, forget ? 'available' : 'remembered');
    setVisible(current => current.includes(id) ? current : [...current, id]);
    dismiss(id);
  }

  function group(title: string, items: readonly WirelessId[], nearby = false) {
    if (!items.length && !nearby) return null;
    return <section className={styles.group} aria-label={title}>
      <h3>{title}</h3>
      {nearby && scanning ? <p className={styles.hint} role="status">Searching…</p> : items.map(id => {
        const station = stations[id], state = prefs[id], active = state === 'connected', known = state !== 'available';
        const busy = pending === id;
        const status = busy ? (!wifi && !known ? 'Pairing…' : 'Connecting…') : active ? 'Connected' : station.location;
        return <div key={id} data-station={id} role="group" aria-label={station.name} className={styles.station}>
          <div className={styles.device}>
            <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d={wifi ? 'M2 7q8-7 16 0 M5 10q5-5 10 0 M8 13q2-2 4 0 M10 16h.1' : id === 'mokka' ? 'M2 10l3-5h10l3 5v5H2z M3 10h14 M5 13h2 M13 13h2' : 'M5 2h10v16H5z M9 5h2 M10 9a3 3 0 1 0 .01 0z'} />
            </svg>
            <div className={styles.stationName}><strong>{station.name}</strong><small role="status">{status}</small></div>
            {!active && <button className={styles.command} disabled={!!pending} onClick={() => connect(id)}>{busy ? 'Wait…' : wifi ? 'Join' : known ? 'Connect' : 'Pair'}</button>}
            <button className={styles.disclosure} aria-label={'Info about ' + station.name}
              aria-haspopup="dialog" disabled={!!pending} onClick={() => setExpanded(id)}>
              <span className={styles.infoGlyph} aria-hidden="true">i</span>
            </button>
          </div>
        </div>;
      })}
      {nearby && !scanning && !items.length && <p className={styles.hint}>No other {wifi ? 'networks' : 'devices'} nearby.</p>}
    </section>;
  }
  const selected = expanded && stations[expanded];
  return <div ref={panel}>
    <div className={styles.radioBar}><label className={styles.radioPower}><span>Chamber {mode}</span><input type="checkbox" role="switch" checked={enabled}
      onChange={event => { clearTimeout(timer.current); switchRadio(mode, event.target.checked); }} /></label>
      <button className={styles.command} disabled={!enabled || scanning || !!pending} onClick={() => setScan(value => value + 1)}>Rescan</button>
    </div>
    {enabled ? <>
      {group('Connected', ids.filter(id => prefs[id] === 'connected'))}
      {group(wifi ? 'Known networks' : 'Paired devices', ids.filter(id => prefs[id] === 'remembered'))}
      {group(wifi ? 'Nearby networks' : 'Nearby devices', visible.filter(id => prefs[id] === 'available'), true)}
    </> : <p className={styles.hint}>{mode} is off.</p>}
    {expanded && selected && enabled && <dialog ref={modal} className={styles.infoDialog} aria-labelledby="wireless-info-title"
      onKeyDown={event => { if (event.key === 'Escape') event.stopPropagation(); }}
      onCancel={event => { event.preventDefault(); dismiss(expanded); }}>
      <h3 id="wireless-info-title">{wifi ? 'Network information' : 'Device information'}</h3>
      <dl className={styles.properties}>
        <div><dt>Name</dt><dd>{selected.name}</dd></div>
        <div><dt>{wifi ? 'Network type' : 'Device type'}</dt><dd>{selected.type}</dd></div>
        <div><dt>Location</dt><dd>{selected.location}</dd></div>
        <div><dt>Status</dt><dd>{prefs[expanded] === 'connected' ? 'Connected' : prefs[expanded] === 'remembered' ? 'Disconnected' : 'Nearby'}</dd></div>
      </dl>
      <div className={styles.dialogActions}>
        {prefs[expanded] !== 'available' && <button className={styles.command} onClick={() => release(expanded, true)}>Forget {wifi ? 'network' : 'device'}</button>}
        {prefs[expanded] === 'connected' && <button className={styles.command} onClick={() => release(expanded, false)}>Disconnect</button>}
        <button className={styles.command} autoFocus onClick={() => dismiss(expanded)}>Done</button>
      </div>
    </dialog>}
  </div>;
}
