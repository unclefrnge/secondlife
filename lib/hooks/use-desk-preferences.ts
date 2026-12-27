'use client';

import { useSyncExternalStore } from 'react';
import { isWallpaper, type Wallpaper } from '@/components/welcome/wallpapers';

import { wirelessIds, type WirelessMode, type WirelessId } from '@/lib/chamber-wireless';

export const settingsSections = ['General', 'Desktop', 'Wi-Fi', 'Bluetooth', 'Clock'] as const;
export type SettingsSection = typeof settingsSections[number];
export type Connection = 'available' | 'remembered' | 'connected';

export type DeskPreferences = Record<WirelessId, Connection> & {
  wifiEnabled: boolean;
  bluetoothEnabled: boolean;
  section: SettingsSection;
  wallpaper: Wallpaper;
  animate: boolean;
  iconPlate: boolean;
  brightness: number;
  wallpaperSpeed: 'slow' | 'normal';
  clock: 'device' | 'johannesburg';
  hours: 'device' | '12' | '24';
  paper: 'cream' | 'pink' | 'green';
  stamp: 'none' | 'customer copy' | 'bakery copy';
  feed: 'roller' | 'instant';
};

function connections(data: Record<string, unknown>): Record<WirelessId, Connection> {
  return Object.fromEntries(Object.values(wirelessIds).flat().map(id => [id, connection(data[id])])) as Record<WirelessId, Connection>;
}

const defaults: DeskPreferences = {
  section: 'Desktop', wifiEnabled: true, bluetoothEnabled: true,
  ...connections({}), brightness: 100, wallpaperSpeed: 'normal',
  wallpaper: 'pond', animate: true, iconPlate: false,
  clock: 'device', hours: 'device', paper: 'cream', stamp: 'none', feed: 'roller'
};
export const deskPreferencesKey = 'chamber-desk-preferences-v1';
const legacyKey = 'chamber-wallpaper';
let current = defaults;
let memoryOnly = false;
const listeners = new Set<() => void>();

function connection(value: unknown): Connection {
  return value === 'remembered' || value === 'connected' ? value : 'available';
}

function refresh() {
  if (memoryOnly) return;
  try {
    const data = JSON.parse(localStorage.getItem(deskPreferencesKey) ?? '{}') ?? {};
    const wallpaper = data.wallpaper ?? localStorage.getItem(legacyKey);
    const next: DeskPreferences = {
      section: settingsSections.includes(data.section) ? data.section : defaults.section,
      wifiEnabled: data.wifiEnabled !== false, bluetoothEnabled: data.bluetoothEnabled !== false,
      ...connections(data),
      wallpaperSpeed: data.wallpaperSpeed === 'slow' ? 'slow' : 'normal',
      brightness: typeof data.brightness === 'number' ? Math.max(35, Math.min(125, data.brightness)) : defaults.brightness,
      wallpaper: isWallpaper(wallpaper) ? wallpaper : defaults.wallpaper,
      animate: data.animate !== false, iconPlate: data.iconPlate === true,
      clock: data.clock === 'johannesburg' ? data.clock : defaults.clock,
      hours: ['12', '24'].includes(data.hours) ? data.hours : defaults.hours,
      paper: ['pink', 'green'].includes(data.paper) ? data.paper : defaults.paper,
      stamp: ['customer copy', 'bakery copy'].includes(data.stamp) ? data.stamp : defaults.stamp,
      feed: data.feed === 'instant' ? data.feed : defaults.feed
    };
    if (Object.keys(next).some(k => next[k as keyof DeskPreferences] !== current[k as keyof DeskPreferences])) {
      current = next;
    }
  } catch { /* Keep this visit's preferences if storage is unavailable. */ }
}
function notify() { listeners.forEach(listener => listener()); }
function onStorage(event: StorageEvent) {
  if (event.key === deskPreferencesKey || event.key === legacyKey || event.key === null) { refresh(); notify(); }
}
function subscribe(listener: () => void) {
  if (!listeners.size) window.addEventListener('storage', onStorage);
  listeners.add(listener);
  refresh();
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener('storage', onStorage);
  };
}

export function setDeskPreference<K extends keyof DeskPreferences>(setting: K, value: DeskPreferences[K]) {
  refresh();
  store({ ...current, [setting]: value });
}

function store(next: DeskPreferences) {
  current = next;
  try { localStorage.setItem(deskPreferencesKey, JSON.stringify(current)); }
  catch { memoryOnly = true; }
  notify();
}

export function switchRadio(mode: WirelessMode, enabled: boolean) {
  refresh();
  const key = mode === 'Wi-Fi' ? 'wifiEnabled' : 'bluetoothEnabled';
  const next = { ...current, [key]: enabled };
  if (!enabled) {
    for (const id of wirelessIds[mode]) if (next[id] === 'connected') next[id] = 'remembered';
  }
  store(next);
}

export function connectWireless(mode: WirelessMode, target: WirelessId) {
  refresh();
  if (!(mode === 'Wi-Fi' ? current.wifiEnabled : current.bluetoothEnabled)) return;
  const next = { ...current };
  for (const id of wirelessIds[mode]) {
    if (id === target) next[id] = 'connected';
    else if (next[id] === 'connected') next[id] = 'remembered';
  }
  store(next);
}

export function useDeskPreferences() {
  return useSyncExternalStore(subscribe, () => current, () => defaults);
}
