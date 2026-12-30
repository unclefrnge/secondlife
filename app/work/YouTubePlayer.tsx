'use client';

import { useEffect, useLayoutEffect, useRef, useState, type ElementRef } from 'react';
import YouTubeVideo from 'youtube-video-element/react';
import type { PlayerEvents } from './playback';
import styles from '@/components/player/chamber-deck.module.css';

export default function YouTubePlayer({ href, embed, startAt, onControls, ...events }: PlayerEvents & { href: string; embed?: string; startAt: number }) {
  const ref = useRef<ElementRef<typeof YouTubeVideo>>(null);
  const [start] = useState(startAt);
  const latest = useRef(events);
  useLayoutEffect(() => { latest.current = events; });
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let active = true;
    let attempted = true;
    let gestureTimer: ReturnType<typeof setTimeout>;
    function prompt() { if (active && attempted) latest.current.onNeedsGesture?.(); }
    function update() { attempted = false; clearTimeout(gestureTimer); clock(); latest.current.onPlaying(true); }
    function paused() { if (!attempted) { clearTimeout(gestureTimer); clock(); latest.current.onPlaying(false); } }
    function waiting() { latest.current.onWaiting?.(); }
    function clock() { latest.current.onProgress(element!.currentTime, element!.duration); }
    function finish() { attempted = false; clearTimeout(gestureTimer); latest.current.onPlaying(false); latest.current.onEnd(); }
    function error() { attempted = false; clearTimeout(gestureTimer); latest.current.onError(); }
    onControls({
      position: () => element.currentTime,
      play: () => { attempted = true; clearTimeout(gestureTimer); gestureTimer = setTimeout(prompt, 5000); void element.play().catch(prompt); },
      pause: () => { attempted = false; clearTimeout(gestureTimer); element.pause(); },
      seek: seconds => { element.currentTime = seconds; },
      volume: fraction => { element.volume = fraction; element.muted = fraction === 0; }
    });
    element.addEventListener('playing', update);
    element.addEventListener('pause', paused);
    element.addEventListener('waiting', waiting);
    gestureTimer = setTimeout(prompt, 5000);
    element.addEventListener('timeupdate', clock);
    element.addEventListener('durationchange', clock);
    element.addEventListener('seeked', clock);
    element.addEventListener('ended', finish);
    element.addEventListener('error', error);
    return () => {
      active = false; clearTimeout(gestureTimer);
      onControls(null);
      element.removeEventListener('playing', update);
      element.removeEventListener('pause', paused);
      element.removeEventListener('waiting', waiting);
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
