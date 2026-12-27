'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { discIcon } from '@/components/player/ChamberDeck';
import { allRecordings, collections, duration, releases, resolveRecording, songKinds, kindLabels, type LibraryTrack, type Release, type Section } from '@/lib/music-catalogue';
import { SourcePlayer, type Recording } from './Recordings';
import { appendTrack, changeShuffle, emptyQueue, makeQueue, nextIndex, removeUpcoming, type RepeatMode } from '@/lib/listening-queue';
import type { PlaybackControls } from './playback';
import { BandcampDeck } from './BandcampDeck';
import { ReleaseCredits } from './ReleaseCredits';
import { useTransportPosition } from './use-transport-position';
import { PlaybackIcon } from './PlaybackIcon';
import styles from './library.module.css';

const sections: Section[] = ['Releases', 'Songs', 'Radio shows', 'Live sets', 'Music videos', 'Films', 'FRNGE features', 'Screen work', 'You’ll Live launch'];
const marks = ['▦', '♫', '◉', '◈', '▣', '▸', '≡', '≡', '≡'];

function playbackSource(track: LibraryTrack, useVideo: boolean): Recording {
  if (track.preferred && (useVideo || (!track.soundcloud && typeof track.media === 'string'))) {
    return { ...track, href: track.preferred, media: 'YouTube' };
  }
  if (track.audioUrl) return { ...track, href: track.audioUrl, media: 'Audio file' };
  if (track.soundcloud) return { ...track, href: track.soundcloud, media: 'SoundCloud' };
  return track;
}

function isBandcamp(track: LibraryTrack) { return typeof playbackSource(track, false).media === 'object'; }
const nativeTracks = new Map(allRecordings.filter(isBandcamp).map(track => [track.href, track]));

function searchText(value: string) {
  return value.toLocaleLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[’‘]/g, "'");
}

function Cover({ item, wide = false }: { item: { cover?: string }; wide?: boolean }) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState<string>();
  const art = item.cover && failed !== item.cover ? item.cover : discIcon;
  return <img className={styles.cover} data-wide={wide || undefined} src={art} alt="" width="240" height={wide ? 135 : 240}
    onError={() => setFailed(item.cover)} />;
}

function TrackFace({ track, number, playing }: { track: LibraryTrack; number?: number; playing: boolean }) {
  return <span className={styles.trackFace} data-number={number !== undefined || undefined}>
    {number === undefined ? <Cover item={track} wide={track.video}/> : <span className={styles.number}>{String(number).padStart(2, '0')}</span>}
    <span className={styles.faceKey} aria-hidden="true"><PlaybackIcon name={playing ? 'pause' : 'play'}/></span>
  </span>;
}

function Tracks({ tracks, selected, playing = false, choose, action, remove = false, numbered = false, lead }: {
  tracks: LibraryTrack[]; selected?: string; playing?: boolean; choose: (track: LibraryTrack, index: number) => void;
  action: (track: LibraryTrack, index: number) => void; remove?: boolean; numbered?: boolean; lead?: string;
}) {
  return <ol className={styles.tracks}>{tracks.map((track, i) => {
    if (track.href === lead) return null;
    const active = track.href === selected, pausedKey = active && playing;
    const native = isBandcamp(track);
    return <li data-kind={track.kind} data-current-track={active || undefined} data-playing={pausedKey || undefined} key={track.href + ':' + i}>
      {track.media === 'Publisher' ? <a className={styles.publisherLink} href={track.href} target="_blank" rel="noreferrer">
        <Cover item={track}/><span className={styles.rowText}><strong>{track.name}</strong><small>{track.artist}</small></span><span>Listen on Diesel ↗</span>
      </a> : <>{native && <span className={styles.rowNative} data-art={!numbered || undefined}>
          {numbered ? <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span> : <Cover item={track}/>}
          <span className={styles.rowKeySlot} data-bc-slot={track.href} data-bc-context={remove ? 'queue:'+i : 'list'}/></span>}
        <button type="button" aria-label={(native ? 'Open player for ' : pausedKey ? 'Pause ' : 'Play ') + track.name}
          aria-current={active ? 'true' : undefined} onClick={() => choose(track, i)}>
          {!native && <TrackFace track={track} number={numbered ? i + 1 : undefined} playing={pausedKey}/>}
          <span className={styles.rowText}><strong>{track.name}</strong><small>{track.kind && <><span className={styles.kind}>{track.kind}</span> · </>}{track.artist}</small></span>
          <span className={styles.length}>{duration(track.seconds) || track.date}</span>
        </button>
        <button className={styles.trackAction} type="button" aria-label={(remove ? 'Remove from queue: ' : 'Add to queue: ') + track.name}
          title={remove ? 'Remove from queue' : 'Add to queue'} onClick={() => action(track, i)}><PlaybackIcon name={remove ? 'remove' : 'add'} /><span>{remove ? 'Remove' : 'Queue'}</span></button></>}
    </li>;
  })}</ol>;
}

export function Library({ incoming, mini, onTrack }: { incoming: Recording | null; mini: boolean; onTrack: (track: LibraryTrack) => void }) {
  const [section, setSection] = useState<Section>('Releases');
  const [filter, setFilter] = useState('All');
  const [collabsOnly, setCollabsOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [layout, setLayout] = useState<'Shelf' | 'List'>('Shelf');
  const [release, setRelease] = useState<Release>();
  const [origin, setOrigin] = useState<Section>();
  const [queue, setQueue] = useState(emptyQueue);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>('off');
  const [view, setView] = useState<'browse' | 'now' | 'queue'>('browse');
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [videoVersion, setVideoVersion] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [run, setRun] = useState(0);
  const [clock, setClock] = useState({ position: 0, length: 0 });
  const [volume, setVolume] = useState(1);
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState<{ text: string }>();
  const [incomingSeen, setIncomingSeen] = useState<Recording | null>(null);
  const shell = useRef<HTMLDivElement>(null);
  const actionSlot = useRef<HTMLDivElement>(null);
  const controls = useRef<PlaybackControls | null>(null);
  const bindControls = useCallback((value: PlaybackControls | null) => { controls.current = value; }, []);
  const scroller = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const browseOffset = useRef(0);
  const previousView = useRef(view);
  useLayoutEffect(() => {
    if (previousView.current === view || !scroller.current) return;
    const pane = scroller.current;
    pane.scrollTop = view === 'browse' ? browseOffset.current : 0;
    previousView.current = view;
  }, [view]);
  const current = queue.order[queue.index]?.track;
  const availableNative = useMemo(() => {
    if (!current || nativeTracks.has(current.href) || !isBandcamp(current)) return nativeTracks;
    return new Map(nativeTracks).set(current.href, current);
  }, [current]);
  const source = current && playbackSource(current, videoVersion);
  const youtube = source?.media === 'YouTube';
  const soundcloud = source?.media === 'SoundCloud';
  const fileAudio = source?.media === 'Audio file';
  const bandcamp = !!source && typeof source.media === 'object';
  const timedSource = source && !bandcamp && source.media !== 'Apple Music' ? source.href : undefined;
  const showStage = loaded && youtube && view === 'now' && !failed;
  const nativeAudio = loaded && !!source && !youtube && !soundcloud && !fileAudio && !bandcamp && !failed;
  const sourceOwnsPlay = nativeAudio || showStage || (bandcamp && loaded);
  const term = searchText(query.trim());
  const categories = section === 'Songs' ? songKinds.map(kind => kindLabels[kind])
    : section === 'Radio shows' ? ['Distortion Chamber', 'Guest appearances', 'Tracks played'] : [];
  const scoped = section === 'Songs' || section === 'Radio shows';
  const matches = (item: { name: string; artist: string; release?: string; category?: string; href: string; label?: string; kind?: string }) =>
    [item.name, item.artist, item.release, item.category, item.kind, item.label, new URL(item.href).hostname.split('.')[0]].some(value => value && searchText(value).includes(term));
  const shelf = releases.filter(item => (term || section !== 'Releases' || filter === 'All' || item.format === filter) && matches(item));
  const listing = release ? release.tracks : term && !scoped ? allRecordings.filter(matches) : section === 'Releases' ? []
    : collections[section].filter(item => matches(item) && (section !== 'Songs' || !collabsOnly || item.collaboration)
      && (!categories.length || filter === 'All' || (item.kind ? kindLabels[item.kind] : item.category) === filter));
  const shownRelease = section === 'Releases' && !!release;
  const heading = shownRelease ? release!.name : term ? 'Search results' : section;
  const upcoming = queue.order.slice(queue.index + 1).map(entry => entry.track);
  const previous = nextIndex(queue, -1, repeat);
  const next = nextIndex(queue, 1, repeat);
  const length = clock.length || current?.seconds || 0;
  const hasCollection = shownRelease || (!term && section !== 'Releases') || (!!term && (scoped || listing.length > 0));
  const collectionHere = hasCollection && view === 'browse' && !mini;
  const currentInList = !!current && listing.some(track => track.href === current.href);
  const showCollectionKey = useTransportPosition(shell, scroller, actionSlot, release?.href ?? [section, filter, query].join('|'), collectionHere && !menu);
  const activeCollection = currentInList && (shownRelease || origin === section);
  const inlineNative = showCollectionKey && activeCollection && nativeAudio;
  const ownsCurrent = showCollectionKey && (!current || activeCollection);
  const nativeInDock = nativeAudio && !inlineNative;

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(undefined), 2400);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!pending || !timedSource) return;
    const timer = setTimeout(() => { setPending(false); setPlaying(false); setFailed(true); }, 18000);
    return () => clearTimeout(timer);
  }, [pending, timedSource, run]);

  function loadRecording() {
    setLoaded(true); setPlaying(false); setFailed(false); setPending(true);
    setClock({ position: 0, length: 0 });
  }
  if (incoming && incoming !== incomingSeen) {
    setIncomingSeen(incoming); setMenu(false);
    const album = releases.find(item => item.href === incoming.href && typeof incoming.media === 'object' && incoming.media.bandcamp === 'album');
    if (album) {
      setSection('Releases'); setFilter('All'); setRelease(album); setQuery(''); setView('browse');
      if (youtube) setPlaying(false);
    } else {
      const item = resolveRecording(incoming);
      if (item.href !== current?.href) { setVideoVersion(false); setOrigin(undefined); setQueue(makeQueue([item], item, false)); loadRecording(); }
      setView('now');
    }
  }

  function navigate(to: typeof view) {
    if (showStage && to !== 'now') {
      const position = controls.current?.position?.();
      if (position !== undefined) reportProgress(position, length);
      controls.current?.pause();
      setPlaying(false); setPending(false);
    }
    setView(to);
  }

  function togglePlayback() {
    if (!current) {
      const initial = listing.length ? listing.filter(item => item.media !== 'Publisher') : shelf[0]?.tracks;
      if (initial?.length) select(initial[0], initial);
      return;
    }
    if (!loaded || failed) {
      loadRecording(); setRun(value => value + 1);
    } else if (playing) controls.current?.pause();
    else if (controls.current) { setPending(true); controls.current.play(); }
    if (youtube) setView('now');
  }
  function select(track: LibraryTrack, order: LibraryTrack[], randomStart = false) {
    // Mount hosted audio and call play() while Safari still owns the initiating gesture.
    if (navigator.userActivation?.isActive) flushSync(() => selectRecording(track, order, randomStart));
    else selectRecording(track, order, randomStart);
  }
  function selectRecording(track: LibraryTrack, order: LibraryTrack[], randomStart: boolean) {
    const nextQueue = makeQueue(order.filter(item => item.media !== 'Publisher'), track, shuffle, randomStart);
    const first = nextQueue.order[nextQueue.index].track;
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (first.href !== current?.href || !loaded || failed) {
      loadRecording(); setRun(value => value + 1);
    } else if (!playing && !videoVersion) controls.current?.play();
    setVideoVersion(false);
    setOrigin(section); setQueue(nextQueue); setView(playbackSource(first, false).media === 'YouTube' ? 'now' : 'browse'); setMenu(false); onTrack(first);
  }
  function playTrack(track: LibraryTrack, order: LibraryTrack[]) {
    if (track.href === current?.href && loaded && !failed) {
      if (bandcamp) { navigate('now'); return; }
      togglePlayback();
    } else {
      select(track, order);
      if (isBandcamp(track)) setView('now');
    }
  }
  function goTo(index: number) {
    const target = queue.order[index]?.track;
    if (!target) return;
    if (playbackSource(target, videoVersion).media === 'YouTube') setView('now');
    loadRecording(); setRun(value => value + 1); setQueue({ ...queue, index }); onTrack(target);
  }
  function skip(offset: 1 | -1, ended = false) {
    const index = nextIndex(queue, offset, repeat, ended);
    if (index !== undefined) goTo(index);
    else if (ended) setPlaying(false);
  }
  function enqueue(track: LibraryTrack) {
    if (!current) { setOrigin(section); onTrack(track); }
    setQueue(value => appendTrack(value, track)); setNotice({ text: 'Queued · ' + track.name });
  }
  function toggleShuffle() { setShuffle(!shuffle); setQueue(value => changeShuffle(value, !shuffle)); }
  function cycleRepeat() { setRepeat(repeat === 'off' ? 'all' : repeat === 'all' ? 'one' : 'off'); }
  function showQueue() { if (current) { navigate('queue'); setMenu(false); } }
  function playRelease() {
    if (activeCollection && (!bandcamp || current?.href === firstPlayable?.href)) {
      togglePlayback();
      return;
    }
    const first = listing.find(track => track.media !== 'Publisher');
    if (first) select(first, listing, true);
  }
  function back() {
    if (menu) setMenu(false);
    else if (view !== 'browse') {
      navigate('browse'); requestAnimationFrame(() => { if (trigger.current?.isConnected) trigger.current.focus({ preventScroll: true }); });
    } else if (release) setRelease(undefined);
    else if (term) setQuery('');
    else setMenu(true);
  }
  function resetBrowseScroll() {
    browseOffset.current = 0;
    scroller.current?.scrollTo(0, 0);
  }
  function changeSection(value: Section) {
    setSection(value); setFilter('All'); setCollabsOnly(false); setRelease(undefined); navigate('browse'); setMenu(false); setQuery(''); resetBrowseScroll();
  }
  function openRelease(item: Release) {
    setRelease(item); setSection('Releases'); navigate('browse'); setMenu(false); resetBrowseScroll();
  }
  function reportProgress(position: number, seconds: number) {
    if (!Number.isFinite(position)) return;
    const pos = Math.max(0, Math.floor(position));
    setClock(old => {
      const len = Number.isFinite(seconds) && seconds > 0 ? Math.round(seconds) : old.length;
      return old.position === pos && old.length === len ? old : { position: pos, length: len };
    });
  }
  function onPlaying(state: boolean) {
    setPending(false); setPlaying(state);
    if (state) { setFailed(false); if (soundcloud || fileAudio) controls.current?.volume(volume); }
  }
  function onError() { setPending(false); setPlaying(false); setFailed(true); }
  const orderButtons = <>
    <button type="button" className={styles.orderKey} aria-label="Shuffle" title="Shuffle" aria-pressed={shuffle} onClick={toggleShuffle}><PlaybackIcon name="shuffle" /></button>
    <button type="button" className={styles.orderKey} aria-label={'Repeat: ' + repeat} title={'Repeat: ' + repeat} aria-pressed={repeat !== 'off'} onClick={cycleRepeat}>
      <PlaybackIcon name="repeat" />{repeat === 'one' && <b>1</b>}</button>
  </>;
  const queueButton = <button type="button" className={styles.orderKey} aria-label={'View queue, ' + upcoming.length + ' upcoming'}
    disabled={!current} title="View queue" onClick={showQueue}><PlaybackIcon name="queue" /></button>;
  const collectionName = heading;
  const collectionPlaying = activeCollection && playing;
  const firstPlayable = listing.find(track => track.media !== 'Publisher');
  const lead = activeCollection && current && !bandcamp ? current : firstPlayable;
  const nativeLead = lead && isBandcamp(lead) && (!shuffle || activeCollection || listing.length === 1) ? lead : undefined;
  // On a native release the large key is also the track key. Both surfaces operate the same live recording.
  const mergeLead = nativeLead === firstPlayable ? nativeLead : undefined;
  const collectionControls = <div className={styles.releaseActions} role="group" aria-label={collectionName + ' playback'}
    data-current-track={mergeLead && current?.href === mergeLead.href || undefined}>
    <div className={styles.keySlot} data-widget={activeCollection && nativeAudio || undefined} ref={actionSlot}
      data-bc-slot={mergeLead?.href} data-bc-context={nativeLead ? 'collection' : undefined}>
      {nativeLead || (activeCollection && nativeAudio) ? <span aria-hidden="true" className={styles.keyWell}/>
        : <button type="button" className={styles.releasePlay} disabled={!firstPlayable} aria-busy={pending && activeCollection && !bandcamp || undefined}
          aria-label={(collectionPlaying ? 'Pause ' : 'Play ') + collectionName} title={collectionPlaying ? 'Pause' : 'Play'}
          onClick={playRelease}><PlaybackIcon name={collectionPlaying ? 'pause' : 'play'} /></button>}
    </div>
    {mergeLead && <div className={styles.leadText}><strong>{mergeLead.name}</strong><small>{[mergeLead.kind, mergeLead.artist, duration(mergeLead.seconds)].filter(Boolean).join(' · ')}</small></div>}
    {orderButtons}{queueButton}
    {mergeLead && <button type="button" className={styles.orderKey} aria-label={'Add to queue: ' + mergeLead.name}
      title="Add to queue" onClick={() => enqueue(mergeLead)}><PlaybackIcon name="add"/></button>}
  </div>;
  function releaseTile(item: Release) {
    const selected = current && item.tracks.some(track => track.href === current.href);
    const track = selected ? current : item.tracks[0];
    const live = !!selected && playing;
    const kind = item.format === 'Single' && item.tracks[0]?.kind;
    // Search also shows a recording row for the same track, where its native key lives.
    const native = !!track && isBandcamp(track);
    return <div key={item.href} className={styles.tile} data-release-tile="" data-record-state={selected ? (live ? 'playing' : 'current') : undefined}>
      <div className={styles.tileArt}><button type="button" aria-label={native ? 'Open ' + item.name : (live ? 'Pause ' : 'Play ') + item.name}
        onClick={() => native ? openRelease(item) : playTrack(track, item.tracks)}><Cover item={item}/>
        {(!native || !term) && <span className={styles.artKey}><PlaybackIcon name={live ? 'pause' : 'play'}/></span>}</button>
        {native && !term && <span className={styles.shelfNative} data-bc-slot={track.href} data-bc-context={item.href}/>}
      </div>
      <button className={styles.tileLabel} aria-label={'Open release ' + item.name} onClick={() => openRelease(item)}>
        <strong>{item.name}{selected && <span role="img" aria-label={live ? 'Playing' : 'Current release'} className={styles.shelfSpeaker}>
          {live ? <PlaybackIcon name="volume"/> : '◉'}</span>}</strong>
        <small>{[kind && kind !== 'Original' && kind, item.format, item.date].filter(Boolean).join(' · ')}</small>
      </button>
    </div>;
  }
  function radioTile(track: LibraryTrack) {
    const live = current?.href === track.href && playing;
    const station = track.category === 'Distortion Chamber';
    const date = (station ? track.name.split(' · ').at(-1) : track.date)?.replace(/^\d{1,2}\s+/, '');
    const title = station ? track.detail === 'FRNGE' ? 'Distortion Chamber' : track.detail : track.name;
    const contents = <><span className={styles.tileArt}><Cover item={track}/>
      {track.media !== 'Publisher' && <span className={styles.artKey}><PlaybackIcon name={live ? 'pause' : 'play'}/></span>}</span>
      <strong>{title}</strong><small>{date}</small></>;
    return <div key={track.href} className={styles.tile} data-record-state={current?.href === track.href ? (live ? 'playing' : 'current') : undefined}>
      {track.media === 'Publisher' ? <a className={styles.radioTile} href={track.href} target="_blank" rel="noreferrer">{contents}<small>Listen on Diesel ↗</small></a>
        : <><button type="button" className={styles.radioTile} aria-label={(live ? 'Pause ' : 'Play ') + title + ', ' + date}
          onClick={() => playTrack(track, listing)}>{contents}</button>
          <button type="button" className={styles.tileQueue} aria-label={'Add to queue: ' + track.name} title="Add to queue" onClick={() => enqueue(track)}><PlaybackIcon name="add"/></button></>}
    </div>;
  }
  const canBack = view !== 'browse' || !!release || !!term;
  const sourceName = fileAudio ? 'Chamber' : typeof source?.media === 'string' ? source.media : 'Bandcamp';
  const fallback = current?.alternate ?? (source?.href !== current?.href ? current?.href : undefined);
  const time = pending && !bandcamp ? 'Loading…' : length ? '−' + duration(Math.max(0, length - clock.position)) : '–:––';
  const engine = loaded && source && !bandcamp && !failed && <SourcePlayer key={source.href + ':' + run} file={source} startAt={clock.position}
    onReady={() => setPending(false)} onNeedsGesture={() => setNotice({ text: 'Press Play in the radio player' })} onWaiting={() => setPending(true)} onControls={bindControls} onPlaying={onPlaying} onProgress={reportProgress} onEnd={() => skip(1, true)} onError={onError} />;
  const fallbackLinks = source && <>
    <a href={source.href} target="_blank" rel="noreferrer">Open on {sourceName} ↗</a>
    {fallback && <a href={fallback} target="_blank" rel="noreferrer">Alternate source ↗</a>}
    {current?.preferred && !youtube && <button type="button" className={styles.navKey} onClick={() => {
      setVideoVersion(true); loadRecording(); setView('now');
    }}>Use YouTube version</button>}
    {videoVersion && current && playbackSource(current, false).media !== 'YouTube' && <button type="button" className={styles.navKey} onClick={() => {
      setVideoVersion(false); loadRecording(); setView('browse');
    }}>Use audio version</button>}
  </>;
  return <div className={styles.library} data-collection-visible={showCollectionKey || undefined} data-mini={mini} data-current={!!current}>
    <div ref={shell} className={styles.shell}>
      <div className={styles.location} data-can-back={canBack}>
        <button type="button" className={styles.navKey} onClick={back} aria-label={canBack ? 'Back to ' + (view !== 'browse' ? heading : term && release ? 'Search results' : 'library') : menu ? 'Close library menu' : 'Library menu'}
          aria-expanded={canBack ? undefined : menu}>{canBack ? <PlaybackIcon name="back" /> : <span aria-hidden="true">☰</span>}{canBack ? 'Back' : 'Library'}</button>
      </div>
      <div className={styles.toolbar} data-native-audio={nativeInDock || undefined} data-video-only={showStage && previous === undefined && next === undefined || undefined} role="group" aria-label="Now playing controls">
        <div className={styles.buttons}>
          <button aria-label="Previous recording" disabled={previous === undefined} onClick={() => skip(-1)}><PlaybackIcon name="previous" /></button>
          {!ownsCurrent && !sourceOwnsPlay && <button data-play-key="" className={styles.mainKey} disabled={!current && !listing.some(track => track.media !== 'Publisher') && (section !== 'Releases' || !shelf.length)} aria-busy={pending && !bandcamp || undefined} aria-label={failed ? 'Retry recording' : playing ? 'Pause recording' : 'Play recording'} onClick={togglePlayback}>
            <PlaybackIcon name={playing ? 'pause' : 'play'} /></button>}
          <button aria-label="Next recording" disabled={next === undefined} onClick={() => skip(1)}><PlaybackIcon name="next" /></button>
        </div>
        {!youtube && <div className={styles.inlineSource} data-collection-key={inlineNative ? 'widget' : undefined} hidden={!nativeAudio}>{engine}</div>}
        {nativeInDock && !mini && <button type="button" className={styles.dockInfo} aria-label="View queue and playback options"
          title="Queue and playback options" onClick={showQueue}><PlaybackIcon name="queue" /></button>}
        {mini && bandcamp && loaded && <span className={styles.bcDock} data-bc-slot={current!.href} data-bc-context="dock"/>}
        {!nativeInDock && <div className={styles.lcd}>
          <button className={styles.display} disabled={!current || mini || view === 'now'} onClick={() => { setMenu(false); navigate('now'); }} aria-label={'Now playing: ' + (current?.name ?? 'No track')}>
            {current && (bandcamp && !mini ? <span className={styles.bcDock} data-bc-slot={current.href} data-bc-context="dock"><Cover item={current}/></span> : <Cover item={current} />)}<span className={styles.readout}><strong>{current?.name ?? 'No track playing'}</strong>
              {current && <small>{current.artist}</small>}</span><span className={styles.time} aria-label="Time remaining">{failed ? 'Unavailable' : bandcamp && loaded ? '' : time}</span>
          </button>
          {soundcloud && source && !failed && <a className={styles.sourceCredit} href={source.href} target="_blank" rel="noreferrer"><span className={styles.mobileCredit}>{current?.artist} · </span>SoundCloud</a>}
          {!!current && (soundcloud || fileAudio) && length > 0 && <input className={styles.scrub} type="range" min={0} max={length} step={1} value={Math.min(clock.position,length)}
            aria-label="Seek recording" aria-valuetext={duration(clock.position)} disabled={!loaded || failed}
            onChange={event => {
              const seconds = Number(event.target.value);
              if (controls.current) { controls.current.seek(seconds); reportProgress(seconds, length); }
            }} />}
        </div>}
        {loaded && (soundcloud || fileAudio) && !failed && <div className={styles.audioKeys}>
          <label title="Volume" className={styles.volume}><PlaybackIcon name="volume" /><input type="range" aria-label="Volume" min="0" max="1" step=".02" value={volume}
            onChange={event => { const level = Number(event.target.value); setVolume(level); controls.current?.volume(level); }} /></label>
        </div>}
      </div>
      <label className={styles.search}><span aria-hidden="true">⌕</span><input type="search" aria-label="Search library" placeholder="Search library" value={query}
        onChange={event => { setQuery(event.target.value); setRelease(undefined); navigate('browse'); setMenu(false); resetBrowseScroll(); }} /></label>
      <div className={styles.body} data-view={view} data-stage-open={showStage} data-video={youtube} data-error={failed}>
        {showStage && <div className={styles.stage} data-stage="" tabIndex={-1} aria-label="Video player">{engine}</div>}
        <nav className={styles.sidebar} data-open={menu} aria-label="Music library">
          {sections.map((name, i) => <div key={name}>{(i === 0 || i === 6) && <h2>{i === 0 ? 'Library' : 'Playlists'}</h2>}
            <button data-playing-list={playing && origin === name && sections.indexOf(name) >= 6 || undefined} aria-current={section === name ? 'page' : undefined} onClick={() => changeSection(name)}><span aria-hidden="true">{marks[i]}</span>{name}{playing && origin === name && i >= 6 && <PlaybackIcon name="volume" />}</button></div>)}
        </nav>
        <div className={styles.content}>
        <div ref={scroller} className={styles.browser} onScroll={event => {
          if (view === 'browse') browseOffset.current = event.currentTarget.scrollTop;
        }}>
          <div hidden={view !== 'browse'}>
            {failed && current && <div className={styles.problem} role="status"><strong>Couldn’t play {current.name}</strong>
              <button type="button" className={styles.navKey} onClick={togglePlayback}>Retry</button>{fallbackLinks}</div>}
            <div className={styles.heading}>
              {!shownRelease && <h1>{heading}</h1>}
              {section === 'Releases' && !release && !term && <div className={styles.choice} aria-label="Release view">{(['Shelf', 'List'] as const).map(mode =>
                <button key={mode} aria-pressed={layout === mode} onClick={() => setLayout(mode)}>{mode}</button>)}</div>}
            </div>
            {term && !release && !scoped ? <>
              {shelf.length > 0 && <><h2 className={styles.resultType}>Releases</h2><div className={styles.releases} data-layout="List">{shelf.map(releaseTile)}</div></>}
              {listing.length > 0 && <><h2 className={styles.resultType}>Recordings</h2>{collectionControls}<Tracks lead={mergeLead?.href} action={enqueue} tracks={listing} selected={current?.href} playing={playing} choose={item => playTrack(item, listing)} /></>}
              {!shelf.length && !listing.length && <p className={styles.empty}>No matches for “{query}”.</p>}
            </> : section === 'Releases' && !release ? <>
              <div className={styles.filters} aria-label="Release format">{['All', ...new Set(releases.map(item => item.format))].map(format =>
                <button key={format} aria-pressed={filter === format} onClick={() => setFilter(format)}>{format === 'All' ? format : format + 's'}</button>)}</div>
              {shelf.length ? <div className={styles.releases} data-layout={layout}>{shelf.map(releaseTile)}</div>
                : <p className={styles.empty}>No releases match this search.</p>}
            </> : <>
              {shownRelease && <>
                <div className={styles.releaseHead}>{lead && !isBandcamp(lead) ? <button className={styles.headCover} type="button"
                  aria-label={(collectionPlaying ? 'Pause ' : 'Play ') + release!.name + ' from artwork'} onClick={playRelease}>
                  <Cover item={release!}/><span className={styles.artKey}><PlaybackIcon name={collectionPlaying ? 'pause' : 'play'}/></span></button> : <Cover item={release!}/>}<div><small>{release!.format}</small>
                  <h1>{release!.name}</h1><p>{release!.artist}</p>
                  <small>{[release!.date, release!.format === 'Compilation' ? listing.length + ' credited track' : listing.length === 1 ? '1 track' : listing.length + ' tracks', duration(listing.reduce((sum, item) => sum + (item.seconds ?? 0), 0))].filter(Boolean).join(' · ')}</small>
                </div></div>
                </>}
              {!release && categories.length > 0 && <div className={styles.filters} aria-label={section + ' categories'}>
                {['All', ...categories].map(value => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}
                {section === 'Songs' && <button className={styles.collabs} aria-pressed={collabsOnly} onClick={() => setCollabsOnly(!collabsOnly)}>Collaborations only</button>}
              </div>}
              {hasCollection && collectionControls}
              {section === 'Radio shows' && listing.length ? <div className={styles.releases} aria-label="Radio shows" data-layout="Radio">{listing.map(radioTile)}</div>
                : listing.length ? <Tracks lead={mergeLead?.href} action={enqueue} tracks={listing} choose={item => playTrack(item, listing)} selected={current?.href} playing={playing} numbered={shownRelease} /> : <p className={styles.empty}>No recordings match this search.</p>}
              {shownRelease && <ReleaseCredits release={release!}/>}
            </>}
          </div>
          {current && view !== 'browse' && <section aria-label={view === 'now' ? 'Current recording' : 'Queue'}>
            {view === 'now' && <div className={styles.listen}>
              {!(youtube && showStage && !failed) && <div className={styles.sleeve}><Cover item={current} wide={current.video} /></div>}
              <div className={styles.ident}><h2>{current.name}</h2><p>{current.artist}</p>{(current.kind || current.release) && <small>{[current.kind, current.release !== current.name && current.release].filter(Boolean).join(' · ')}</small>}</div>
            </div>}
            {failed ? <div className={styles.problem} role="status"><strong>Playback unavailable here</strong>{fallbackLinks}</div>
              : source && <details className={styles.trouble}><summary>Playback options</summary>{fallbackLinks}</details>}
            <section className={styles.queue} aria-label="Up next"><div className={styles.queueHeading}><h3>Up next</h3><div className={styles.orderKeys}>{orderButtons}</div></div>
              {upcoming.length ? <Tracks tracks={upcoming} choose={(_, i) => goTo(queue.index + 1 + i)} numbered remove
                action={(item, i) => { setQueue(value => removeUpcoming(value, value.index + 1 + i)); setNotice({ text: 'Removed · ' + item.name }); }} />
                : <p>End of queue</p>}</section>
          </section>}
          <BandcampDeck tracks={availableNative} browse={!menu && !mini && view === 'browse'} current={loaded && bandcamp ? current?.href : undefined}
            screen={[section, filter, query, layout, release?.href, view, mini, menu, shuffle, nativeLead?.href, queue.order.length, queue.index, current?.href, collabsOnly, loaded, failed].join('|')}
            onSelect={(item, context) => {
              if (context.startsWith('queue:')) { const i = queue.index + 1 + Number(context.slice(6)); if (queue.order[i]?.track.href === item.href) goTo(i); }
              else { const album = releases.find(entry => entry.href === context); select(item, album?.tracks ?? (listing.some(entry => entry.href === item.href) ? listing : [item])); }
            }}/>
        </div>
        </div>
      </div>
      {notice && <p className={styles.queueNotice} role="status">{notice.text}</p>}
    </div>
  </div>;
}
