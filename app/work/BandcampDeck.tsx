'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { LibraryTrack } from '@/lib/music-catalogue';
import { PlaybackIcon } from './PlaybackIcon';
import styles from './library.module.css';

type Position = { left: number; top: number; width: number; height: number; dock: boolean };
type Slot = Position & { href: string; context: string };

function NativeKey({ track, slot, active, select }: {
  track: LibraryTrack; slot: Slot; active: boolean; select: () => void;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const previous = useRef(active);
  useLayoutEffect(() => {
    // Replacing only the outgoing frame stops its audio. The incoming frame keeps the user's gesture.
    if (previous.current && !active) { setState('loading'); setAttempt(value => value + 1); }
    previous.current = active;
  }, [active]);
  useLayoutEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin === 'https://bandcamp.com' && event.source === frame.current?.contentWindow && event.data === 'playerinited') setState('ready');
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);
  useEffect(() => {
    if (state !== 'loading') return;
    const timeout = setTimeout(() => setState('error'), 14000);
    return () => clearTimeout(timeout);
  }, [attempt, state]);
  if (typeof track.media !== 'object') return null;
  const { left, top, width, height, dock } = slot;
  const src = 'https://bandcamp.com/EmbeddedPlayer/' + track.media.bandcamp + '=' + track.media.id + '/size=small/bgcol=293d32/linkcol=d9e8c6/artwork=none/transparent=true/';
  return <div className={styles.nativeKey} data-native-track={track.href} data-dock={dock || undefined} data-ready={state} data-shelf={slot.context.startsWith('https:') || undefined} data-current={active || undefined}
    style={{ left, top, width, height }} title={track.name + ' on Bandcamp'}>
    {state !== 'error' && <iframe ref={frame} key={attempt} src={src} title={'Play or pause ' + track.name + ' on Bandcamp'} data-provider="Bandcamp"
      data-native-context={slot.context} data-native-href={track.href}
      allow="autoplay" referrerPolicy="strict-origin-when-cross-origin"
      style={dock ? undefined : { transform: 'scale(' + ((width - 4) / 42) + ')' }}
      onError={() => setState('error')} />}
    {!active && state === 'ready' && slot.context.startsWith('https:') && <span className={styles.nativeShelfFace}><PlaybackIcon name="play"/></span>}
    {state === 'loading' && <span className={styles.pendingKey} role="status" aria-label={'Loading ' + track.name}>…</span>}
    {state === 'error' && <button type="button" aria-label={'Retry ' + track.name} title="Retry Bandcamp" onClick={() => {
      select(); setState('loading'); setAttempt(value => value + 1);
    }}>↻</button>}
  </div>;
}

// The keys live in the scrolling pane, so the browser moves and clips them with the covers.
// The active iframe stays mounted when its control switches to the fixed transport.
export function BandcampDeck({ tracks, current, screen, browse, onSelect }: {
  tracks: Map<string, LibraryTrack>;
  current?: string; screen: string; browse: boolean; onSelect: (track: LibraryTrack, context: string) => void;
}) {
  const layer = useRef<HTMLDivElement>(null);
  const [slots, setSlots] = useState<Slot[]>([]);
  const latest = useRef(onSelect);
  useLayoutEffect(() => { latest.current = onSelect; });
  useLayoutEffect(() => {
    const browser = layer.current?.parentElement;
    const host = browser?.closest<HTMLElement>('.' + styles.shell);
    if (!host || !browser) return;
    const anchors = Array.from(host.querySelectorAll<HTMLElement>('[data-bc-slot]')).filter(anchor =>
      anchor.getClientRects().length && (anchor.dataset.bcContext === 'dock' || browse || anchor.dataset.bcContext?.startsWith('queue:')));
    const warm = new Set<HTMLElement>();
    const measure = () => {
      const bounds = browser.getBoundingClientRect(), origin = host.getBoundingClientRect();
      const slots = new Map<string, Slot>();
      const visible = new Set<string>();
      for (const anchor of anchors) {
        const href = anchor.dataset.bcSlot!, context = anchor.dataset.bcContext!;
        const rect = anchor.getBoundingClientRect(), dock = context === 'dock';
        if (!rect.width || !rect.height) continue;
        const inView = rect.top >= bounds.top - 1 && rect.bottom <= bounds.bottom + 1;
        const distance = Math.max(bounds.top - rect.bottom, rect.top - bounds.bottom);
        // Prepare the next screen, and retain recently passed covers through small reversals.
        if (distance <= bounds.height) warm.add(anchor);
        if (distance > 3 * bounds.height) warm.delete(anchor);
        if (!dock && !warm.has(anchor)) continue;
        if (!dock && href === current && !inView) continue;
        if (visible.has(href)) continue;
        if (!dock && inView) visible.add(href);
        // Include the pane's scroll offset once. The resulting content coordinates stay constant during a swipe.
        slots.set(href, { href, context, dock, width: rect.width, height: rect.height,
          left: dock ? rect.left - origin.left : rect.left - bounds.left + browser.scrollLeft - browser.clientLeft,
          top: dock ? rect.top - origin.top : rect.top - bounds.top + browser.scrollTop - browser.clientTop });
      }
      const next = [...slots.values()];
      setSlots(old => old.length === next.length && old.every((v,i) => v.href === next[i].href && v.context === next[i].context &&
        v.top === next[i].top && v.left === next[i].left && v.width === next[i].width && v.height === next[i].height) ? old : next);
    };
    measure();
    const sizes = new ResizeObserver(measure);
    sizes.observe(host); sizes.observe(browser);
    for (const child of browser.children) if (child !== layer.current) sizes.observe(child);
    const nearby = new IntersectionObserver(measure, { root: browser, rootMargin: '100% 0px' });
    const active = new IntersectionObserver(measure, { root: browser, threshold: [0, 1] });
    for (const anchor of anchors) {
      sizes.observe(anchor);
      if (anchor.dataset.bcContext === 'dock') continue;
      nearby.observe(anchor);
      if (anchor.dataset.bcSlot === current) active.observe(anchor);
    }
    return () => { sizes.disconnect(); nearby.disconnect(); active.disconnect(); };
  }, [current, screen, browse]);
  useEffect(() => {
    if (!slots.length) return;
    let last: Element | null = null;
    let keyboard = false;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Tab') keyboard = true; };
    const pointer = () => { keyboard = false; };
    const check = () => {
      const focus = document.activeElement;
      if (focus === last) return;
      last = focus;
      if (keyboard || !(focus instanceof HTMLIFrameElement) || !layer.current?.contains(focus)) return;
      const track = tracks.get(focus.dataset.nativeHref ?? '');
      if (track && focus.dataset.nativeContext && track.href !== current) latest.current(track, focus.dataset.nativeContext);
    };
    // The browser transfers focus into the embedded document even for a direct touch.
    // Moving between two frames may leave the outer window blurred throughout.
    const timer = setInterval(check, 100);
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('pointermove', pointer, true);
    document.addEventListener('pointerdown', pointer, true);
    return () => { clearInterval(timer); document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('pointermove', pointer, true); document.removeEventListener('pointerdown', pointer, true); };
  }, [slots.length, current, tracks]);
  return <div ref={layer} className={styles.nativeDeck}>{slots.map(slot => {
    const track = tracks.get(slot.href);
    return track && <NativeKey key={slot.href} track={track} slot={slot} active={current === slot.href} select={() => onSelect(track, slot.context)}/>;
  })}</div>;
}
