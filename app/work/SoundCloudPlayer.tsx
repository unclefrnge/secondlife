'use client';

import Script from 'next/script';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PlayerEvents } from './playback';
import deck from '@/components/player/chamber-deck.module.css';

type EventData = { currentPosition?: number };
type Widget = {
  bind: (name: string, callback: (event: EventData) => void) => void;
  unbind: (name: string) => void;
  getDuration: (callback: (ms: number) => void) => void;
  play: () => void; pause: () => void; seekTo: (ms: number) => void; setVolume: (percent: number) => void;
};
declare global { interface Window { SC?: { Widget: (element: HTMLIFrameElement) => Widget } } }

export function SoundCloudPlayer({ src, title, onControls, ...events }: PlayerEvents & { src: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const latest = useRef(events);
  useEffect(() => { latest.current = events; });
  useLayoutEffect(() => {
    if (!ready || !frame.current || !window.SC) return;
    const widget = window.SC.Widget(frame.current);
    let length = 0;
    let active = true;
    let starting = true;
    let retried = false;
    let retryTimer: ReturnType<typeof setTimeout>;
    const pause = () => { starting = false; clearTimeout(retryTimer); widget.pause(); };
    const handlers: Record<string, (event: EventData) => void> = {
      ready: () => {
        widget.getDuration(ms => { if (active) { length = ms / 1000; latest.current.onProgress(0, length); } });
        onControls({ play: () => widget.play(), pause, seek: sec => widget.seekTo(sec * 1000), volume: level => widget.setVolume(level * 100) });
        widget.play();
      },
      play: () => { if (!starting) latest.current.onPlaying(true); },
      pause: () => {
        if (starting && !retried) {
          retried = true;
          retryTimer = setTimeout(() => { if (active && starting) widget.play(); }, 150);
        } else latest.current.onPlaying(false);
      },
      playProgress: event => {
        const seconds = (event.currentPosition ?? 0) / 1000;
        if (starting && seconds > 0) { starting = false; latest.current.onPlaying(true); }
        latest.current.onProgress(seconds, length);
      },
      finish: () => { latest.current.onPlaying(false); latest.current.onEnd(); }, error: () => latest.current.onError()
    };
    for (const [event, callback] of Object.entries(handlers)) widget.bind(event, callback);
    return () => { active = false; clearTimeout(retryTimer); onControls(null); for (const event of Object.keys(handlers)) widget.unbind(event); };
  }, [src, ready, onControls]);
  return <>
    <Script src="https://w.soundcloud.com/player/api.js" onReady={() => setReady(true)} onError={events.onError} />
    <iframe ref={frame} className={deck.embed} data-provider="SoundCloud" src={src} height={100} title={title} allow="autoplay" onError={events.onError} />
  </>;
}
