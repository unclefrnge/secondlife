'use client';

import publicFeatures from '@/content/public-features.json';
import { useRef, useState } from 'react';
import { setDeskPreference as change, useDeskPreferences, settingsSections, type SettingsSection } from '@/lib/hooks/use-desk-preferences';
import { useChamberClock } from '@/lib/hooks/use-chamber-clock';
import { usePrefersReducedMotion } from '@/lib/hooks/use-prefers-reduced-motion';
import { GeneralSettings, type GeneralPage } from './GeneralSettings';
import { WirelessPane } from './WirelessPane';
import { PixelMoon } from '@/components/topbar/PixelMoon';
import { WallpaperCanvas } from './WallpaperCanvas';
import { wallpapers, type Wallpaper } from './wallpapers';
import { FolderIcon } from '../desktop/FolderIcon';
import styles from './settings.module.css';

const icons: Record<SettingsSection, string> = {
  General: 'M3 4h14v12H3z M6 8h8 M6 12h5',
  Desktop: 'M2 3h16v11H2z M7 17h6 M10 14v3',
  'Wi-Fi': 'M1 6q9-8 18 0 M4 9q6-6 12 0 M7 12q3-3 6 0 M10 16h.1',
  Bluetooth: 'M5 5l10 10-5 4V1l5 4L5 15',
  Clock: 'M10 2a8 8 0 1 0 .01 0z M10 5v5l3 2'
};

export function SystemSettings() {
  const [detail, setDetail] = useState(false);
  const [generalPage, setGeneralPage] = useState<GeneralPage>();
  const generalScroll = useRef(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const nav = useRef<HTMLElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const settings = useDeskPreferences();
  const { chamberCycle, localTime, localDate } = useChamberClock();
  const reduced = usePrefersReducedMotion();

  const section = settings.section;
  function open(next: SettingsSection) {
    setGeneralPage(undefined);
    change('section', next);
    setDetail(true);
    requestAnimationFrame(() => {
      pane.current?.scrollTo(0, 0);
      heading.current?.focus({ preventScroll: true });
    });
  }
  const subpage = section === 'General' ? generalPage : undefined;
  function openGeneral(page: GeneralPage) {
    generalScroll.current = pane.current?.scrollTop ?? 0;
    setGeneralPage(page);
    requestAnimationFrame(() => {
      pane.current?.scrollTo(0, 0);
      heading.current?.focus({ preventScroll: true });
    });
  }
  function back() {
    if (subpage) {
      setGeneralPage(undefined);
      requestAnimationFrame(() => {
        pane.current?.scrollTo(0, generalScroll.current);
        pane.current?.querySelector<HTMLButtonElement>(`[data-general-page="${subpage}"]`)?.focus({ preventScroll: true });
      });
      return;
    }
    setDetail(false);
    requestAnimationFrame(() => nav.current?.querySelector<HTMLButtonElement>('[aria-current="page"]')?.focus());
  }
  return <section className={styles.settings} data-detail={detail} aria-label="System preferences">
    <nav ref={nav} className={styles.sections} aria-label="Settings sections">
      {settingsSections.map(name => <button key={name} aria-current={name === section ? 'page' : undefined} onClick={() => open(name)}>
        <svg viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d={icons[name]} /></svg>
        {name}<span aria-hidden="true" className={styles.chevron}>›</span>
      </button>)}
    </nav>
    <div ref={pane} className={styles.sheet}>
      <button type="button" className={subpage ? styles.paneBack : styles.back} onClick={back}>‹ {subpage ? 'General' : 'Settings'}</button>
      <h2 ref={heading} tabIndex={-1}>{subpage ?? section}</h2>
      {section === 'General' && <GeneralSettings page={subpage} onOpen={openGeneral} />}
      {section === 'Desktop' && <>
        <div className={styles.monitor} data-plate={settings.iconPlate}>
          <WallpaperCanvas scene={settings.wallpaper} brightness={settings.brightness} speed={settings.wallpaperSpeed} running={settings.animate} className={styles.landscape} />
          <span><FolderIcon kind={publicFeatures.games ? "games" : "welcome"} /><small>{publicFeatures.games ? "Games" : "Welcome"}</small></span>
        </div>
        <label className={styles.row}>wallpaper
          <select value={settings.wallpaper} onChange={e => change('wallpaper', e.target.value as Wallpaper)}>
            {Object.entries(wallpapers).map(([id, label]) => <option value={id} key={id}>{label}</option>)}
          </select>
        </label>
        <label className={styles.row}>Wallpaper brightness
          <input type="range" min="35" max="125" step="5" value={settings.brightness} onChange={e => change('brightness', Number(e.target.value))} />
          <output>{settings.brightness}%</output>
        </label>
        <label className={styles.check}><input type="checkbox" checked={settings.animate && !reduced} disabled={reduced}
          onChange={e => change('animate', e.target.checked)} />animate wallpaper</label>
        <label className={styles.row}>Animation speed
          <select disabled={reduced || !settings.animate} value={settings.wallpaperSpeed} onChange={e => change('wallpaperSpeed', e.target.value === 'slow' ? 'slow' : 'normal')}>
            <option value="slow">Slow</option><option value="normal">Normal</option>
          </select>
        </label>
        {reduced && <p className={styles.hint}>Motion is off in your device settings.</p>}
        <label className={styles.check}><input type="checkbox" checked={settings.iconPlate}
          onChange={e => change('iconPlate', e.target.checked)} />solid backing behind icons</label>
      </>}
      {(section === 'Wi-Fi' || section === 'Bluetooth') && <WirelessPane key={section + detail} mode={section} />}
      {section === 'Clock' && <>
        <div className={styles.clockFace}><PixelMoon fraction={chamberCycle?.fraction} /><div><strong>{localTime}</strong><small>{localDate}</small></div></div>
        <label className={styles.row}>time zone<select value={settings.clock} onChange={e => change('clock', e.target.value === 'johannesburg' ? 'johannesburg' : 'device')}>
          <option value="device">device time</option><option value="johannesburg">Johannesburg</option>
        </select></label>
        <label className={styles.row}>clock format<select value={settings.hours} onChange={e => change('hours', e.target.value as typeof settings.hours)}>
          <option value="device">device format</option><option value="12">12 hour</option><option value="24">24 hour</option>
        </select></label>
      </>}
    </div>
  </section>;
}
