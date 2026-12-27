'use client';

import { useEffect, useRef, useState, type ElementRef } from 'react';
import YouTubeVideo from 'youtube-video-element/react';
import type { PlayerEvents } from './playback';
import styles from '@/components/player/chamber-deck.module.css';

export default function YouTubePlayer({ href, embed, startAt, onControls, ...events }: PlayerEvents & { href: string; embed?: string; startAt: number }) {
  const ref = useRef<ElementRef<typeof YouTubeVideo>>(null);
  const [start] = useState(startAt);
  const latest = useRef(events);
  useEffect(() => { latest.current = events; });
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    function update() { clock(); latest.current.onPlaying(!element!.paused && !element!.ended); }
    function clock() { latest.current.onProgress(element!.currentTime, element!.duration); }
    function finish() { latest.current.onPlaying(false); latest.current.onEnd(); }
    function error() { latest.current.onError(); }
    onControls({
      position: () => element.currentTime,
      play: () => { void element.play().catch(error); },
      pause: () => element.pause(),
      seek: seconds => { element.currentTime = seconds; },
      volume: fraction => { element.volume = fraction; element.muted = fraction === 0; }
    });
    element.addEventListener('playing', update);
    element.addEventListener('pause', update);
    element.addEventListener('timeupdate', clock);
    element.addEventListener('durationchange', clock);
    element.addEventListener('seeked', clock);
    element.addEventListener('ended', finish);
    element.addEventListener('error', error);
    return () => {
      onControls(null);
      element.removeEventListener('playing', update);
      element.removeEventListener('pause', update);
      element.removeEventListener('timeupdate', clock);
      element.removeEventListener('durationchange', clock);
      element.removeEventListener('seeked', clock);
      element.removeEventListener('ended', finish);
      element.removeEventListener('error', error);
    };
  }, [onControls, href]);
  const id = embed ? new URL(embed).pathname.split('/').pop() : new URL(href).searchParams.get('v');
  return <div className={styles.screen}>
    <YouTubeVideo ref={ref} src={'https://www.youtube-nocookie.com/embed/' + id + (start ? '?t=' + start : '')} controls autoplay playsInline />
  </div>;
}
