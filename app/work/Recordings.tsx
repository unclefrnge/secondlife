'use client';

import dynamic from 'next/dynamic';
import { createContext, useContext, type ReactNode } from 'react';
import type { PlaybackSource, WorkFile } from './directory';
import { sources } from '@/lib/music-catalogue';
import { HostedPlayer } from './HostedPlayer';
import { MixcloudPlayer } from './MixcloudPlayer';
import { SoundCloudPlayer } from './SoundCloudPlayer';
import type { PlayerEvents } from './playback';
import deck from '@/components/player/chamber-deck.module.css';

const YouTubePlayer = dynamic(() => import('./YouTubePlayer'), {
  ssr: false,
  loading: () => <div className={deck.pendingVideo} role="status">Loading video…</div>
});
export type Recording = WorkFile & { media: PlaybackSource };
type Playback = {
  href?: string;
  open: (file: Recording, trigger: HTMLAnchorElement) => void;
};
export const PlayerContext = createContext<Playback | null>(null);
export function SourcePlayer({ file, startAt, ...events }: PlayerEvents & { file: Recording; startAt: number }) {
  const { media, href } = file;
  if (media === 'Audio file') return <HostedPlayer src={href} {...events} />;
  if (media === 'Publisher') return <a href={href} target="_blank" rel="noreferrer">Listen on the publisher’s site ↗</a>;
  if (media === 'YouTube') return <YouTubePlayer startAt={startAt} href={href} embed={sources[href]?.embed} {...events} />;
  const title = (file.playerTitle ?? file.name) + ' on ' + media;
  let src: string;
  let height: number;
  if (media === 'Mixcloud') {
    const url = new URL(sources[href]?.embed ?? 'https://player-widget.mixcloud.com/?feed=' + encodeURIComponent(href));
    url.searchParams.set('mini', '1');
    return <MixcloudPlayer src={url.href} title={title} {...events} />;
  } else if (media === 'SoundCloud') {
    const url = new URL(sources[href]?.embed ?? 'https://w.soundcloud.com/player/?url=' + encodeURIComponent(href));
    url.searchParams.set('visual', 'false');
    url.searchParams.set('auto_play', 'false');
    url.searchParams.set('color', '#465c43');
    return <SoundCloudPlayer src={url.href} title={title} {...events} />;
  } else if (media === 'Apple Music') {
    const url = new URL(href);
    url.hostname = 'embed.music.apple.com';
    src = sources[href]?.embed ?? url.href;
    height = 175;
  } else {
    src = `https://bandcamp.com/EmbeddedPlayer/${media.bandcamp}=${media.id}/size=small/bgcol=293d32/linkcol=d9e8c6/artwork=none/transparent=true/`;
    height = 42;
  }
  return <iframe className={deck.embed} data-provider={typeof media === 'string' ? media : 'Bandcamp'} src={src} height={height} onError={events.onError}
    title={(file.playerTitle ?? file.name) + ' on ' + (typeof media === 'string' ? media : 'Bandcamp')}
    allow="autoplay; encrypted-media; fullscreen" referrerPolicy="strict-origin-when-cross-origin" />;
}

export function RecordingLink({ file, media, children }: { file: WorkFile; media: PlaybackSource; children: ReactNode }) {
  const player = useContext(PlayerContext);
  return (
    <a href={file.href} aria-current={player?.href === file.href ? 'true' : undefined}
      title={'Open ' + (file.playerTitle ?? file.name) + ' in player'}
      onClick={event => {
        if (!player || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        player.open({ ...file, media }, event.currentTarget);
      }}>
      {children}
    </a>
  );
}
