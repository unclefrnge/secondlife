'use client';

import { useLayoutEffect, useRef } from 'react';
import type { PlayerEvents } from './playback';

export function HostedPlayer({ src, onControls, ...events }: PlayerEvents & { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const latest = useRef(events);
  useLayoutEffect(() => { latest.current = events; });
  useLayoutEffect(() => {
    const node = audio.current!;
    let live = true;
    const play = () => { void node.play().catch((error: DOMException) => {
      if (!live || error.name === 'AbortError') return;
      if (error.name === 'NotAllowedError') latest.current.onNeedsGesture?.();
      else latest.current.onError();
    }); };
    onControls({ play, pause: () => node.pause(), seek: value => { node.currentTime = value; },
      position: () => node.currentTime, volume: value => { node.volume = value; } });
    play();
    return () => { live = false; node.pause(); onControls(null); };
  }, [src, onControls]);
  return <audio ref={audio} src={src} preload="metadata" onPlaying={() => events.onPlaying(true)}
    onWaiting={events.onWaiting} onPause={() => events.onPlaying(false)} onError={events.onError} onEnded={events.onEnd}
    onTimeUpdate={event => events.onProgress(event.currentTarget.currentTime, event.currentTarget.duration)} />;
}
