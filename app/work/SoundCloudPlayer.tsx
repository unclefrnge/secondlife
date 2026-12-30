'use client';

import Script from 'next/script';
import { useLayoutEffect, useRef, useState } from 'react';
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
  useLayoutEffect(() => { latest.current = events; });
  useLayoutEffect(() => {
    if (!ready || !frame.current || !window.SC) return;
    const widget = window.SC.Widget(frame.current);
    let length = 0;
    let active = true;
    let starting = false;
    let requested = false;
    let retried = false;
    let position = 0;
    let startPosition = 0;
    let bound = false;
    let nativeEnabled = false;
    let awaitingGesture = false;
    let gestureTimer: ReturnType<typeof setTimeout>;
    let retryTimer: ReturnType<typeof setTimeout>;
    const needsGesture = () => {
      if (!active || !starting) return;
      requested = false; starting = false; nativeEnabled = true; awaitingGesture = true;
      clearTimeout(retryTimer); clearTimeout(gestureTimer);
      latest.current.onNeedsGesture?.();
    };
    const play = () => {
      if (!active || requested) return;
      requested = true; starting = true; retried = false; awaitingGesture = false; startPosition = position;
      clearTimeout(gestureTimer); gestureTimer = setTimeout(needsGesture, 5000);
      widget.play();
    };
    const pause = () => {
      requested = false; starting = false; awaitingGesture = false; clearTimeout(retryTimer); clearTimeout(gestureTimer);
      widget.pause();
    };
    const handlers: Record<string, (event: EventData) => void> = {
      ready: () => {
        if (!active || bound) return;
        bound = true;
        widget.getDuration(ms => { if (active) { length = ms / 1000; latest.current.onProgress(position, length); } });
        onControls({ play, pause, seek: sec => { position = sec; startPosition = sec; widget.seekTo(sec * 1000); }, volume: level => widget.setVolume(level * 100) });
        latest.current.onReady?.();
        play();
      },
      play: () => {
        if (!active) return;
        if (nativeEnabled && !requested) {
          requested = true; starting = true; retried = true; awaitingGesture = false; startPosition = position;
          clearTimeout(gestureTimer); gestureTimer = setTimeout(needsGesture, 5000);
        }
        if (requested && !starting) latest.current.onPlaying(true);
      },
      pause: () => {
        if (!active) return;
        if (starting && requested && !retried) {
          retried = true;
          retryTimer = setTimeout(() => { if (active && requested && starting) widget.play(); }, 150);
        } else if (starting && requested) {
          needsGesture();
        } else if (!awaitingGesture) {
          requested = false; latest.current.onPlaying(false);
        }
      },
      playProgress: event => {
        if (!active) return;
        const seconds = (event.currentPosition ?? 0) / 1000;
        if ((requested && starting && seconds > startPosition) || (awaitingGesture && seconds > position)) {
          requested = true; starting = false; awaitingGesture = false; clearTimeout(retryTimer); clearTimeout(gestureTimer); latest.current.onPlaying(true);
        }
        position = seconds;
        latest.current.onProgress(seconds, length);
      },
      finish: () => { if (active) { requested = false; starting = false; clearTimeout(retryTimer); clearTimeout(gestureTimer); latest.current.onPlaying(false); latest.current.onEnd(); } },
      error: () => { if (active) latest.current.onError(); }
    };
    for (const [event, callback] of Object.entries(handlers)) widget.bind(event, callback);
    return () => { active = false; requested = false; clearTimeout(retryTimer); clearTimeout(gestureTimer); onControls(null); for (const event of Object.keys(handlers)) widget.unbind(event); };
  }, [src, ready, onControls]);
  return <>
    <Script src="https://w.soundcloud.com/player/api.js" onReady={() => setReady(true)} onError={events.onError} />
    <iframe ref={frame} className={deck.embed} data-provider="SoundCloud" src={src} height={100} title={title} allow="autoplay" onError={events.onError} />
  </>;
}
