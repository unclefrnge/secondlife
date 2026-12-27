'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { arcadeGames, chamberAppFilename, gameIconPath, type ArcadeGame } from '@/lib/desktop-games';
import { arcadeSnapshot, storeArcadeValue } from '@/lib/arcade-storage';
import styles from './arcade.module.css';

export function Arcade({ openGame, openTill }: {
  openGame: (game: ArcadeGame) => void; openTill: (opener: HTMLButtonElement) => void;
}) {
  return <div className={styles.library}>
    <ul aria-label="Games">
      {arcadeGames.map(item => {
        const href = '/games/' + item.id;
        const filename = chamberAppFilename(item.id);
        return <li key={item.id}><Link href={href} scroll={false} onNavigate={event => { event.preventDefault(); openGame(item); }}
          aria-label={`${filename} — ${item.name}`} title={`${item.name} — ${item.hint}`}>
          <img src={gameIconPath(item.id)} width="48" height="48" alt="" />
          <span>{filename}</span>
        </Link></li>;
      })}
      <li><button type="button" onClick={event => openTill(event.currentTarget)}
        aria-label="till.ch — Gogo’s Grocer, relief shift and Two Brown Loaves" title="Work the relief shift at Gogo’s Grocer">
        <img src={gameIconPath('till')} width="48" height="48" alt="" />
        <span>{chamberAppFilename('till')}</span>
      </button></li>
    </ul>
    <footer>{arcadeGames.length + 1} games</footer>
  </div>;
}

export function ArcadeSession({ game, active }: { game: ArcadeGame; active: boolean }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [modal, setModal] = useState(false);
  const [sound, setSound] = useState(false);
  const port = useRef<MessagePort | null>(null);
  const state = useRef({ active, sound });

  useEffect(() => {
    state.current = { active, sound };
    port.current?.postMessage({ type: 'activity', active, sound });
  }, [active, sound]);

  useEffect(() => {
    const nonce = Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('');
    const url = new URL('/arcade/' + game.id + '/index.html', location.origin);
    const lang = arcadeSnapshot(game.id).values['chamber.adr.language'];
    if (lang) url.searchParams.set('lang', lang);
    url.hash = nonce;
    let pendingImport: string | undefined;
    function connect(event: MessageEvent) {
      if (event.source !== frame.current?.contentWindow || event.origin !== 'null' ||
          event.data?.type !== 'chamber-connect' || event.data.nonce !== nonce || !event.ports[0]) return;
      port.current?.close();
      const channel = event.ports[0];
      port.current = channel;
      setModal(false);
      channel.onmessage = ({ data }) => {
        if (data?.type === 'sound') { setSound(data.enabled === true); return; }
        if (data?.type === 'modal') { setModal(data.open === true); return; }
        if (data?.type === 'try-import' && game.id === 'a-dark-room' &&
            typeof data.value === 'string' && data.value.length <= 2_500_000) {
          pendingImport = data.value;
          channel.postMessage({ type: 'import-ready' });
          return;
        }
        if (data?.type !== 'save' || typeof data.key !== 'string') return;
        const persistent = storeArcadeValue(game.id, data.key, data.value);
        channel.postMessage({ type: 'saved', id: data.id, persistent });
      };
      channel.postMessage({ type: 'init', ...arcadeSnapshot(game.id), ...state.current, pendingImport });
      pendingImport = undefined;
    }
    window.addEventListener('message', connect);
    if (frame.current) frame.current.src = url.href;
    return () => {
      window.removeEventListener('message', connect);
      port.current?.close();
      port.current = null;
    };
  }, [game.id]);

  return <div className={styles.game} data-active={active}>
    <iframe ref={frame} tabIndex={active ? 0 : -1} title={game.name} sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads"
      allow="autoplay *" />
    <footer>
      <a href={game.id === 'a-dark-room' ? '/arcade/a-dark-room/source.html' : game.source}
        target="_blank" rel="noreferrer" title={'Credits and source for ' + game.name}>
        {game.id === 'a-dark-room' && <img src="/arcade/a-dark-room/img/doublespeak.svg" alt="" width="23" height="18" />}
        {game.credit}
      </a>
      {modal && <button className={styles.speaker} type="button" aria-label="Game sound" aria-pressed={sound}
        title={sound ? 'Mute game sound' : 'Turn on game sound'} onClick={() => setSound(!sound)}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M2 7h3l5-4v14l-5-4H2z" fill="currentColor" />
          <path d={sound ? 'M13 6.5a5 5 0 0 1 0 7m2.5-9.5a8.5 8.5 0 0 1 0 12' : 'm13 7.5 5 5m0-5-5 5'}
            stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </button>}
    </footer>
  </div>;
}
