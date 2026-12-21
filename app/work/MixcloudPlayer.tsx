'use client';

import Script from 'next/script';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PlayerEvents } from './playback';
import deck from '@/components/player/chamber-deck.module.css';

type WidgetEvent<T> = { on: (fn: T) => void; off: (fn: T) => void };
type Widget = {
  ready: Promise<void>;
  play: () => Promise<unknown>; pause: () => Promise<unknown>;
  seek: (seconds: number) => Promise<unknown>; setVolume: (fraction: number) => Promise<unknown>;
  events: Record<'play' | 'pause' | 'ended' | 'error', WidgetEvent<() => void>> & {
    progress: WidgetEvent<(position: number, duration: number) => void>;
  };
};
declare global { interface Window { Mixcloud?: { PlayerWidget: (frame: HTMLIFrameElement) => Widget } } }

export function MixcloudPlayer({ src, title, onControls, ...events }: PlayerEvents & { src: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const latest = useRef(events);
  useEffect(() => { latest.current = events; });
  useLayoutEffect(() => {
    if (!ready || !frame.current || !window.Mixcloud) return;
    const widget = window.Mixcloud.PlayerWidget(frame.current);
    let active = true;
    let attached = false;
    let gestureTimer: ReturnType<typeof setTimeout>;
    const listeners = {
      play: () => { clearTimeout(gestureTimer); latest.current.onPlaying(true); },
      pause: () => latest.current.onPlaying(false),
      ended: () => { latest.current.onPlaying(false); latest.current.onEnd(); },
      error: () => latest.current.onError()
    };
    const clock = (position: number, duration: number) => latest.current.onProgress(position, duration);
    const names = Object.keys(listeners) as (keyof typeof listeners)[];
    void widget.ready.then(() => {
      if (!active) return;
      latest.current.onReady?.();
      onControls({ play: () => { void widget.play().catch(listeners.error); }, pause: () => { void widget.pause().catch(listeners.error); },
        seek: seconds => { void widget.seek(seconds).catch(listeners.error); }, volume: level => { void widget.setVolume(level).catch(listeners.error); } });
      for (const name of names) widget.events[name].on(listeners[name]);
      widget.events.progress.on(clock);
      attached = true;
      gestureTimer = setTimeout(() => { if (active) latest.current.onNeedsGesture?.(); }, 5000);
      return widget.play().catch(() => {
        clearTimeout(gestureTimer);
        if (active) latest.current.onNeedsGesture?.();
      });
    }).catch(() => active && listeners.error());
    return () => {
      active = false; clearTimeout(gestureTimer); onControls(null);
      if (attached) { for (const name of names) widget.events[name].off(listeners[name]); widget.events.progress.off(clock); }
    };
  }, [ready, src, onControls]);
  return <>
    <Script src="https://widget.mixcloud.com/media/js/widgetApi.js" onReady={() => setReady(true)} onError={events.onError} />
    <iframe ref={frame} className={deck.embed} data-provider="Mixcloud" src={src} height={60} title={title}
      allow="autoplay; encrypted-media; fullscreen" referrerPolicy="strict-origin-when-cross-origin" onError={events.onError} />
  </>;
}
