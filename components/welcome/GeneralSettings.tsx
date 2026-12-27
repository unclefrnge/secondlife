import { useEffect, useState } from 'react';
import { chamberBuild } from '@/lib/config';
import { stations, wirelessIds } from '@/lib/chamber-wireless';
import { deskPreferencesKey, useDeskPreferences } from '@/lib/hooks/use-desk-preferences';
import { INTERCOM_KEY } from '@/lib/intercom';
import styles from './settings.module.css';

function savedSize(key: string) {
  try {
    const bytes = new Blob([localStorage.getItem(key) ?? '']).size;
    return bytes < 1024 ? bytes + ' B' : (bytes / 1024).toFixed(1) + ' KB';
  } catch { return 'Unavailable'; }
}

const pages = ['Storage', 'Software Update', 'Devices on this desk'] as const;
export type GeneralPage = typeof pages[number];

export function GeneralSettings({ page, onOpen }: { page?: GeneralPage; onOpen: (page: GeneralPage) => void }) {
  const prefs = useDeskPreferences();
  const devices = wirelessIds.Bluetooth.filter(id => prefs[id] !== 'available');
  const [storage, setStorage] = useState<string[]>([]);
  const [update, setUpdate] = useState<'idle' | 'checking' | 'current' | 'available' | 'failed'>('idle');
  useEffect(() => {
    const measure = () => setStorage([savedSize(deskPreferencesKey), savedSize(INTERCOM_KEY)]);
    measure();
    window.addEventListener('storage', measure);
    return () => window.removeEventListener('storage', measure);
  }, [prefs]);
  async function check() {
    setUpdate('checking');
    try {
      const response = await fetch('/api/system-version', { cache: 'no-store' });
      if (!response.ok) throw Error();
      const { version } = await response.json();
      if (typeof version !== 'string') throw Error();
      setUpdate(version === chamberBuild ? 'current' : 'available');
    } catch { setUpdate('failed'); }
  }
  if (page === 'Storage') return <dl className={styles.properties}>
    <div><dt>Desk preferences</dt><dd>{storage[0]}</dd></div>
    <div><dt>Saved progress</dt><dd>{storage[1]}</dd></div>
  </dl>;
  if (page === 'Software Update') return <div className={styles.updatePane}>
    <dl className={styles.properties}><div><dt>Installed build</dt><dd>{chamberBuild}</dd></div></dl>
    <button className={styles.command} onClick={check} disabled={update === 'checking'}>Check for update</button>
    <p role="status">{({ idle: '', checking: 'Checking…', current: 'Running the published build.', available: 'A different build is available.', failed: 'Could not reach the update service.' })[update]}</p>
    {update === 'available' && <button className={styles.command} onClick={() => location.reload()}>Reload ChamberOS</button>}
  </div>;
  if (page === 'Devices on this desk') return devices.length
    ? <dl className={styles.properties}>{devices.map(id => <div key={id}><dt>{stations[id].name}</dt><dd>{prefs[id] === 'connected' ? 'Connected' : 'Paired'}</dd></div>)}</dl>
    : <p>No paired devices.</p>;
  return <>
    <dl className={styles.properties}>
      <div><dt>System</dt><dd>ChamberOS</dd></div>
      <div><dt>Installed build</dt><dd>{chamberBuild}</dd></div>
      <div><dt>Resident</dt><dd>Knight / FRNGE</dd></div>
    </dl>
    <nav className={styles.generalRows} aria-label="General settings">
      {pages.map(name => <button key={name} data-general-page={name} onClick={() => onOpen(name)}>
        {name}{name === 'Devices on this desk' && <small>{devices.length}</small>}<span aria-hidden="true">›</span>
      </button>)}
    </nav>
  </>;
}
