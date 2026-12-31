'use client';

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { discIcon } from '@/components/player/ChamberDeck';
import { allRecordings, collections, duration, releases, resolveRecording, songKinds, kindLabels, type LibraryTrack, type Release, type Section } from '@/lib/music-catalogue';
import { SourcePlayer, type Recording } from './Recordings';
import { appendTrack, changeShuffle, emptyQueue, makeQueue, nextIndex, removeUpcoming, type RepeatMode } from '@/lib/listening-queue';
import { playbackAction, type PlaybackControls, type PlaybackPhase } from './playback';
import { BandcampDeck } from './BandcampDeck';
import { ReleaseCredits } from './ReleaseCredits';
import { PlaybackIcon } from './PlaybackIcon';
import styles from './library.module.css';

const sections: Section[] = ['Releases', 'Songs', 'Radio shows', 'Live sets', 'Music videos', 'Films', 'FRNGE features', 'Screen work', 'You’ll Live launch'];
const marks = ['▦', '♫', '◉', '◈', '▣', '▸', '≡', '≡', '≡'];

type SourceVersion = 'default' | 'video' | 'native';

function playbackSource(track: LibraryTrack, version: SourceVersion): Recording {
  if (version === 'native') return track;
  if (track.preferred && (version === 'video' || (!track.soundcloud && typeof track.media === 'string'))) {
    return { ...track, href: track.preferred, media: 'YouTube' };
  }
  if (track.audioUrl) return { ...track, href: track.audioUrl, media: 'Audio file' };
  if (track.soundcloud) return { ...track, href: track.soundcloud, media: 'SoundCloud' };
  return track;
}

function isBandcamp(track: LibraryTrack) { return typeof playbackSource(track, 'default').media === 'object'; }
const nativeTracks = new Map(allRecordings.filter(isBandcamp).map(track => [track.href, track]));

function searchText(value: string) {
  return value.toLocaleLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[’‘]/g, "'");
}

function Cover({ item, wide = false }: { item: { cover?: string }; wide?: boolean }) {
  const [failed, setFailed] = useState<string>();
  const art = item.cover && failed !== item.cover ? item.cover : discIcon;
  return <img className={styles.cover} data-wide={wide || undefined} src={art} alt="" width="240" height={wide ? 135 : 240}
    onError={() => setFailed(item.cover)} />;
}

function TrackFace({ track, number, icon }: { track: LibraryTrack; number?: number; icon: ReturnType<typeof playbackAction>['icon'] }) {
  return <span className={styles.trackFace} data-number={number !== undefined || undefined}>
    {number === undefined ? <Cover item={track} wide={track.video}/> : <span className={styles.number}>{String(number).padStart(2, '0')}</span>}
    <span className={styles.faceKey} aria-hidden="true"><PlaybackIcon name={icon}/></span>
  </span>;
}

function Tracks({ tracks, selected, playing = false, getAction, choose, action, remove = false, numbered = false, lead }: {
  tracks: LibraryTrack[]; selected?: string; playing?: boolean; choose: (track: LibraryTrack, index: number) => void;
  getAction?: (track: LibraryTrack) => ReturnType<typeof playbackAction>;
  action: (track: LibraryTrack, index: number) => void; remove?: boolean; numbered?: boolean; lead?: string;
}) {
  return <ol className={styles.tracks}>{tracks.map((track, i) => {
    if (track.href === lead) return null;
    const active = track.href === selected, pausedKey = active && playing;
    const nativeTrack = isBandcamp(track);
    const decision = getAction?.(track) ?? playbackAction('idle', true, nativeTrack);
    const native = nativeTrack && decision.kind === 'open';
    return <li data-kind={track.kind} data-current-track={active || undefined} data-playing={pausedKey || undefined} key={track.href + ':' + i}>
      {track.media === 'Publisher' ? <a className={styles.publisherLink} href={track.href} target="_blank" rel="noreferrer">
        <Cover item={track}/><span className={styles.rowText}><strong>{track.name}</strong><small>{track.artist}</small></span><span>Listen on Diesel ↗</span>
      </a> : <>{native && <span className={styles.rowNative} data-art={!numbered || undefined}>
          {numbered ? <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span> : <Cover item={track}/>}
          <span className={styles.rowKeySlot} data-bc-slot={track.href} data-bc-context={remove ? 'queue:'+i : 'list'}/></span>}
        <button type="button" aria-label={decision.label + ' ' + track.name}
          aria-current={active ? 'true' : undefined} aria-busy={decision.busy || undefined} onClick={() => choose(track, i)}>
          {!native && <TrackFace track={track} number={numbered ? i + 1 : undefined} icon={decision.icon}/>}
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
  const [originKey, setOriginKey] = useState<string>();
  const [queue, setQueue] = useState(emptyQueue);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState<RepeatMode>('off');
  const [view, setView] = useState<'browse' | 'now' | 'queue'>('browse');
  const [loaded, setLoaded] = useState(false);
  const [showSoundCloud, setShowSoundCloud] = useState(false);
  const [sourceVersion, setSourceVersion] = useState<SourceVersion>('default');
  const [phase, setPhase] = useState<PlaybackPhase>('idle');
  const pending = phase === 'starting' || phase === 'buffering';
  const failed = phase === 'failed';
  const playing = phase === 'playing' || phase === 'buffering';
  const [run, setRun] = useState(0);
  const [clock, setClock] = useState({ position: 0, length: 0 });
  const [volume, setVolume] = useState(1);
  const volumeHintId = useId();
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState<{ text: string }>();
  const [incomingSeen, setIncomingSeen] = useState<Recording | null>(null);
  const shell = useRef<HTMLDivElement>(null);
  const controls = useRef<PlaybackControls | null>(null);
  const generation = useRef(0);
  const endedGeneration = useRef(-1);
  const bindControls = useCallback((value: PlaybackControls | null) => {
    if (generation.current === run) controls.current = value;
  }, [run]);
  const scroller = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const viewHistory = useRef<{ view: typeof view; scroll: number; focus: HTMLElement | null }[]>([]);
  const releaseReturn = useRef<{ scroll: number; focus: HTMLElement | null; section: Section; filter: string; query: string; collabsOnly: boolean }>();
  const restore = useRef<{ scroll: number; focus: HTMLElement | null }>();
  useLayoutEffect(() => {
    if (!restore.current || !scroller.current) return;
    const { scroll, focus } = restore.current;
    restore.current = undefined;
    scroller.current.scrollTop = scroll;
    if (focus?.isConnected && focus.getClientRects().length) focus.focus({ preventScroll: true });
    else if (focus) {
      const label = focus.getAttribute('aria-label');
      const opener = label && Array.from(shell.current?.querySelectorAll<HTMLElement>('[aria-label]') ?? [])
        .find(element => element.getAttribute('aria-label') === label && element.getClientRects().length);
      (opener || shell.current?.querySelector<HTMLElement>('[data-native-track][data-dock] iframe, [data-native-track][data-dock] button')
        || shell.current?.querySelector<HTMLElement>('[data-play-key]'))?.focus({ preventScroll: true });
    }
  }, [view, release]);
  const current = queue.order[queue.index]?.track;
  const availableNative = useMemo(() => {
    if (!current || nativeTracks.has(current.href) || !isBandcamp(current)) return nativeTracks;
    return new Map(nativeTracks).set(current.href, current);
  }, [current]);
  const source = current && playbackSource(current, sourceVersion);
  const youtube = source?.media === 'YouTube';
  const soundcloud = source?.media === 'SoundCloud';
  const fileAudio = source?.media === 'Audio file';
  const bandcamp = !!source && typeof source.media === 'object';
  const timedSource = source && !bandcamp && source.media !== 'Apple Music' ? source.href : undefined;
  const showStage = loaded && youtube && !failed;
  const nativeAudio = loaded && (source?.media === 'Mixcloud' || source?.media === 'Apple Music' || soundcloud && showSoundCloud) && !failed;
  const nativeOnly = bandcamp || source?.media === 'Apple Music';
  const dockBandcamp = bandcamp && loaded && !!current;
  const volumeHint = bandcamp || source?.media === 'Mixcloud' ? 'Device volume' : source?.media === 'Apple Music' ? 'Player volume' : undefined;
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
  const next = current ? nextIndex(queue, 1, repeat) : undefined;
  const length = clock.length || current?.seconds || 0;
  const hasCollection = shownRelease || (!term && section !== 'Releases') || (!!term && (scoped || listing.length > 0));
  const collectionKey = shownRelease ? 'release:' + release!.href : JSON.stringify([section, filter, term, collabsOnly]);
  const activeCollection = !!current && originKey === collectionKey;
  const shelfPlayable = !release && (section === 'Releases' || (!!term && !scoped))
    ? shelf.find(item => item.tracks.some(track => track.media !== 'Publisher')) : undefined;
  const eligibleListing = listing.filter(track => track.media !== 'Publisher');
  const initial = eligibleListing.length ? eligibleListing : shelfPlayable?.tracks.filter(track => track.media !== 'Publisher') ?? [];
  const waitingTrack = queue.order[0]?.track ?? (!shuffle ? initial[0] : undefined);
  const initialNative = !current && waitingTrack && (isBandcamp(waitingTrack) || playbackSource(waitingTrack, 'default').media === 'Apple Music');
  const primary = playbackAction(phase, !!current || !!queue.order.length || !!initial.length, !!nativeOnly || !!initialNative);
  const trackAction = (track: LibraryTrack) => track.href === current?.href ? primary : playbackAction('idle', true,
    isBandcamp(track) || playbackSource(track, 'default').media === 'Apple Music');

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(undefined), 2400);
    return () => clearTimeout(timer);
  }, [notice]);

  const invalidateSource = useCallback(() => {
    generation.current += 1;
    controls.current?.pause();
    controls.current = null;
    setRun(generation.current);
  }, []);
  const failPlayback = useCallback(() => {
    invalidateSource();
    setLoaded(false);
    setPhase('failed');
  }, [invalidateSource]);
  const loadRecording = useCallback((track: LibraryTrack, version: SourceVersion = 'default') => {
    invalidateSource();
    const media = playbackSource(track, version).media;
    setLoaded(true);
    setShowSoundCloud(false);
    setPhase(typeof media === 'object' || media === 'Apple Music' ? 'native' : 'starting');
    setClock({ position: 0, length: 0 });
  }, [invalidateSource]);
  useEffect(() => {
    if (!pending || !timedSource) return;
    const timer = setTimeout(() => {
      if (generation.current === run) failPlayback();
    }, 18000);
    return () => clearTimeout(timer);
  }, [pending, timedSource, run, failPlayback]);
  useLayoutEffect(() => {
    if (!incoming || incoming === incomingSeen) return;
    // Consume each external Files/calendar request once, before the new adapter is painted.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIncomingSeen(incoming); setMenu(false);
    const album = releases.find(item => item.href === incoming.href && typeof incoming.media === 'object' && incoming.media.bandcamp === 'album');
    if (album) {
      setSection('Releases'); setFilter('All'); setRelease(album); setQuery(''); setView('browse');
      viewHistory.current = [];
    } else {
      const item = resolveRecording(incoming);
      if (item.href !== current?.href) { setSourceVersion('default'); setOrigin(undefined); setOriginKey(undefined); setQueue(makeQueue([item], item, false)); loadRecording(item); }
      setView('now');
    }
  }, [incoming, incomingSeen, current?.href, loadRecording]);

  function focusTarget() {
    return document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }
  function navigate(to: typeof view) {
    if (to === view) return;
    if (to === 'browse') viewHistory.current = [];
    else viewHistory.current.push({ view, scroll: scroller.current?.scrollTop ?? 0, focus: focusTarget() });
    restore.current = { scroll: 0, focus: null };
    setView(to);
  }
  function openProvider(navigateToPlayer = true) {
    if (navigateToPlayer && !mini) navigate('now');
    requestAnimationFrame(() => {
      const target = shell.current?.querySelector<HTMLElement>('[data-native-track][data-dock] iframe, [data-native-track][data-dock] button, iframe[data-provider="Apple Music"]');
      target?.focus({ preventScroll: true });
    });
  }
  function startCurrent(track: LibraryTrack) {
    if (navigator.userActivation?.isActive) flushSync(() => loadRecording(track, sourceVersion));
    else loadRecording(track, sourceVersion);
  }
  function togglePlayback() {
    if (!current) {
      if (queue.order.length) { goTo(0); return; }
      if (initial.length) select(initial[0], initial, true, shownRelease ? collectionKey : eligibleListing.length ? collectionKey : 'release:' + shelfPlayable?.href);
      return;
    }
    switch (primary.kind) {
      case 'open':
        if (!loaded) startCurrent(current);
        openProvider();
        break;
      case 'cancel':
        // Cancel an unconfirmed start by invalidating the adapter, including delayed readiness and autoplay.
        if (clock.position > 0 && controls.current) controls.current.pause();
        else { invalidateSource(); setLoaded(false); }
        setPhase('paused');
        break;
      case 'pause':
        controls.current?.pause(); setPhase('paused');
        break;
      case 'retry':
      case 'replay':
        startCurrent(current);
        break;
      case 'play':
        if (!loaded) startCurrent(current);
        else if (controls.current) { setPhase('starting'); controls.current.play(); }
        break;
    }
  }
  function select(track: LibraryTrack, order: LibraryTrack[], randomStart = false, context = collectionKey) {
    // Mount hosted audio and call play() while Safari still owns the initiating gesture.
    if (navigator.userActivation?.isActive) flushSync(() => selectRecording(track, order, randomStart, context));
    else selectRecording(track, order, randomStart, context);
  }
  function selectRecording(track: LibraryTrack, order: LibraryTrack[], randomStart: boolean, context: string) {
    const nextQueue = makeQueue(order.filter(item => item.media !== 'Publisher'), track, shuffle, randomStart);
    const first = nextQueue.order[nextQueue.index]?.track;
    if (!first) return;
    trigger.current = focusTarget();
    loadRecording(first);
    setSourceVersion('default');
    setOrigin(section); setOriginKey(context); setQueue(nextQueue);
    const media = playbackSource(first, 'default').media;
    if (media === 'YouTube' || media === 'Apple Music' || typeof media === 'object') navigate('now');
    setMenu(false); onTrack(first);
  }
  function playTrack(track: LibraryTrack, order: LibraryTrack[]) {
    if (track.href === current?.href) togglePlayback();
    else {
      select(track, order);
      const media = playbackSource(track, 'default').media;
      if (typeof media === 'object' || media === 'Apple Music') openProvider(false);
    }
  }
  function goTo(index: number) {
    const target = queue.order[index]?.track;
    if (!target) return;
    const start = () => {
      const media = playbackSource(target, 'default').media;
      if (media === 'YouTube' || media === 'Apple Music' || typeof media === 'object') navigate('now');
      setSourceVersion('default'); loadRecording(target); setQueue({ ...queue, index }); onTrack(target);
    };
    if (navigator.userActivation?.isActive) flushSync(start);
    else start();
  }
  function skip(offset: 1 | -1, ended = false) {
    const index = nextIndex(queue, offset, repeat, ended);
    if (index !== undefined) goTo(index);
    else if (ended) setPhase('ended');
  }
  function enqueue(track: LibraryTrack) {
    if (track.media === 'Publisher') return;
    setQueue(value => appendTrack(value, track)); setNotice({ text: 'Queued · ' + track.name });
  }
  function toggleShuffle() { setShuffle(!shuffle); setQueue(value => changeShuffle(value, !shuffle)); }
  function cycleRepeat() { setRepeat(repeat === 'off' ? 'all' : repeat === 'all' ? 'one' : 'off'); }
  function showQueue() { if (queue.order.length) { navigate('queue'); setMenu(false); } }
  function playRelease() {
    if (activeCollection) {
      togglePlayback();
      return;
    }
    const first = listing.find(track => track.media !== 'Publisher');
    if (first) select(first, listing, true);
  }
  function back() {
    if (menu) setMenu(false);
    else if (view !== 'browse') {
      const previous = viewHistory.current.pop();
      restore.current = previous ?? { scroll: 0, focus: trigger.current };
      setView(previous?.view ?? 'browse');
    } else if (release) {
      const snapshot = releaseReturn.current;
      restore.current = snapshot ?? { scroll: 0, focus: null };
      if (snapshot) {
        setSection(snapshot.section); setFilter(snapshot.filter); setQuery(snapshot.query); setCollabsOnly(snapshot.collabsOnly);
      }
      releaseReturn.current = undefined;
      setRelease(undefined);
    } else if (term) setQuery('');
    else setMenu(true);
  }
  function resetBrowseScroll() {
    scroller.current?.scrollTo(0, 0);
  }
  function changeSection(value: Section) {
    releaseReturn.current = undefined;
    setSection(value); setFilter('All'); setCollabsOnly(false); setRelease(undefined); navigate('browse'); setMenu(false); setQuery(''); resetBrowseScroll();
  }
  function openRelease(item: Release) {
    releaseReturn.current = { scroll: scroller.current?.scrollTop ?? 0, focus: focusTarget(), section, filter, query, collabsOnly };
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
    if (!state && endedGeneration.current === run) return;
    if (state && endedGeneration.current === run) endedGeneration.current = -1;
    setPhase(state ? 'playing' : 'paused');
    if (state) controls.current?.volume?.(volume);
  }
  function onError() { failPlayback(); }
  const orderButtons = <>
    <button type="button" className={styles.orderKey} aria-label="Shuffle" title="Shuffle" aria-pressed={shuffle} onClick={toggleShuffle}><PlaybackIcon name="shuffle" /></button>
    <button type="button" className={styles.orderKey} aria-label={'Repeat: ' + repeat} title={'Repeat: ' + repeat} aria-pressed={repeat !== 'off'} onClick={cycleRepeat}>
      <PlaybackIcon name="repeat" />{repeat === 'one' && <b>1</b>}</button>
  </>;
  const queueButton = <button type="button" className={styles.orderKey} aria-label={'View queue, ' + upcoming.length + ' upcoming'}
    disabled={!queue.order.length} title="View queue" onClick={showQueue}><PlaybackIcon name="queue" /></button>;
  const collectionName = heading;
  const firstPlayable = listing.find(track => track.media !== 'Publisher');
  const collectionAction = activeCollection ? primary : playbackAction('idle', !!firstPlayable,
    !!firstPlayable && isBandcamp(firstPlayable) && (!shuffle || listing.length === 1));
  const lead = activeCollection && current && !bandcamp ? current : firstPlayable;
  const nativeLead = !activeCollection && lead && lead.href !== current?.href && isBandcamp(lead) && (!shuffle || listing.length === 1) ? lead : undefined;
  // On a native release the large key is also the track key. Both surfaces operate the same live recording.
  const mergeLead = nativeLead === firstPlayable ? nativeLead : undefined;
  const collectionControls = <div className={styles.releaseActions} role="group" aria-label={collectionName + ' playback'}
    data-current-track={mergeLead && current?.href === mergeLead.href || undefined}>
    <div className={styles.keySlot}
      data-bc-slot={mergeLead?.href} data-bc-context={nativeLead ? 'collection' : undefined}>
      {nativeLead ? <button className={styles.releasePlay} type="button" aria-label={'Open player for ' + collectionName} onClick={() => { playRelease(); openProvider(false); }}><PlaybackIcon name="controls"/></button>
        : <button type="button" className={styles.releasePlay} disabled={!firstPlayable} aria-busy={pending && activeCollection && !bandcamp || undefined}
          aria-label={collectionAction.label + ' ' + collectionName} title={collectionAction.label}
          onClick={playRelease}><PlaybackIcon name={collectionAction.icon} /></button>}
    </div>
    {mergeLead && <div className={styles.leadText}><strong>{mergeLead.name}</strong><small>{[mergeLead.kind, mergeLead.artist, duration(mergeLead.seconds)].filter(Boolean).join(' · ')}</small></div>}
    {orderButtons}{queueButton}
    {mergeLead && <button type="button" className={styles.orderKey} aria-label={'Add to queue: ' + mergeLead.name}
      title="Add to queue" onClick={() => enqueue(mergeLead)}><PlaybackIcon name="add"/></button>}
  </div>;
  function releaseTile(item: Release) {
    const selected = current && item.tracks.some(track => track.href === current.href);
    const sameContext = originKey === 'release:' + item.href && selected;
    const track = sameContext ? current : item.tracks.find(track => track.media !== 'Publisher');
    const tileAction = sameContext ? primary : playbackAction('idle', !!track, false);
    const live = !!sameContext && playing;
    const kind = item.format === 'Single' && item.tracks[0]?.kind;
    // Search also shows a recording row for the same track, where its native key lives.
    const native = !!track && isBandcamp(track) && !(sameContext && !nativeOnly);
    return <div key={item.href} className={styles.tile} data-release-tile="" data-record-state={selected ? (live ? 'playing' : 'current') : undefined}>
      <div className={styles.tileArt}><button type="button" aria-label={native && !sameContext ? 'Open ' + item.name : tileAction.label + ' ' + item.name}
        disabled={!track} aria-busy={tileAction.busy || undefined} onClick={() => { if (sameContext) togglePlayback(); else if (native) openRelease(item); else if (track) select(track, item.tracks, true, 'release:' + item.href); }}><Cover item={item}/>
        {!native && <span className={styles.artKey}><PlaybackIcon name={tileAction.icon}/></span>}</button>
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
    const action = trackAction(track);
    const station = track.category === 'Distortion Chamber';
    const date = (station ? track.name.split(' · ').at(-1) : track.date)?.replace(/^\d{1,2}\s+/, '');
    const title = station ? track.detail === 'FRNGE' ? 'Distortion Chamber' : track.detail : track.name;
    const contents = <><span className={styles.tileArt}><Cover item={track}/>
      {track.media !== 'Publisher' && <span className={styles.artKey}><PlaybackIcon name={action.icon}/></span>}</span>
      <strong>{title}</strong><small>{date}</small></>;
    return <div key={track.href} className={styles.tile} data-record-state={current?.href === track.href ? (live ? 'playing' : 'current') : undefined}>
      {track.media === 'Publisher' ? <a className={styles.radioTile} href={track.href} target="_blank" rel="noreferrer">{contents}<small>Listen on Diesel ↗</small></a>
        : <><button type="button" className={styles.radioTile} aria-label={action.label + ' ' + title + ', ' + date} aria-busy={action.busy || undefined}
          onClick={() => playTrack(track, listing)}>{contents}</button>
          <button type="button" className={styles.tileQueue} aria-label={'Add to queue: ' + track.name} title="Add to queue" onClick={() => enqueue(track)}><PlaybackIcon name="add"/></button></>}
    </div>;
  }
  const canBack = view !== 'browse' || !!release || !!term;
  const sourceName = fileAudio ? 'Chamber' : typeof source?.media === 'string' ? source.media : 'Bandcamp';
  const fallback = current?.alternate ?? (source?.href !== current?.href ? current?.href : undefined);
  const time = phase === 'gesture' ? 'Press Play' : pending ? 'Loading…' : length ? '−' + duration(Math.max(0, length - clock.position)) : '–:––';
  const currentEvent = (callback: () => void) => { if (generation.current === run) callback(); };
  const engine = loaded && source && !bandcamp && !failed && <SourcePlayer key={source.href + ':' + run} file={source} startAt={clock.position}
    onNeedsGesture={() => currentEvent(() => {
      if (soundcloud) setShowSoundCloud(true);
      setPhase('gesture');
    })}
    onWaiting={() => currentEvent(() => { if (playing) setPhase('buffering'); })} onControls={bindControls}
    onPlaying={state => currentEvent(() => onPlaying(state))}
    onProgress={(position, seconds) => currentEvent(() => reportProgress(position, seconds))}
    onEnd={() => currentEvent(() => { if (endedGeneration.current !== run) { endedGeneration.current = run; skip(1, true); } })}
    onError={() => currentEvent(onError)} />;
  const fallbackLinks = source && <>
    <a href={source.href} target="_blank" rel="noreferrer">Open on {sourceName} ↗</a>
    {fallback && <a href={fallback} target="_blank" rel="noreferrer">Alternate source ↗</a>}
    {current?.preferred && !youtube && <button type="button" className={styles.navKey} onClick={() => {
      setSourceVersion('video'); loadRecording(current, 'video'); navigate('now');
    }}>Use YouTube version</button>}
    {youtube && current?.media === 'Apple Music' && <button type="button" className={styles.navKey} onClick={() => {
      setSourceVersion('native'); loadRecording(current, 'native'); navigate('now');
    }}>Use Apple Music player</button>}
    {sourceVersion === 'video' && current && playbackSource(current, 'default').media !== 'YouTube' && <button type="button" className={styles.navKey} onClick={() => {
      setSourceVersion('default'); loadRecording(current); navigate('browse');
    }}>Use audio version</button>}
  </>;
  return <div className={styles.library} data-mini={mini} data-current={!!current}>
    <div ref={shell} className={styles.shell}>
      <div className={styles.location} data-can-back={canBack}>
        <button type="button" className={styles.navKey} onClick={back} aria-label={canBack ? 'Back' : menu ? 'Close library menu' : 'Library menu'}
          aria-expanded={canBack ? undefined : menu}>{canBack ? <PlaybackIcon name="back" /> : <span aria-hidden="true">☰</span>}{canBack ? 'Back' : 'Library'}</button>
      </div>
      <div className={styles.toolbar} role="group" aria-label="Now playing controls">
        <div className={styles.buttons}>
          <button aria-label="Previous recording" disabled={previous === undefined} onClick={() => skip(-1)}><PlaybackIcon name="previous" /></button>
          <button data-play-key="" className={styles.mainKey} disabled={!primary.enabled} aria-busy={primary.busy || undefined}
            data-bc-slot={dockBandcamp ? current.href : undefined} data-bc-context={dockBandcamp ? 'dock' : undefined}
            aria-label={dockBandcamp ? 'Focus Bandcamp playback control' : primary.label + ' recording'}
            onFocus={dockBandcamp ? () => openProvider(false) : undefined}
            onClick={dockBandcamp ? () => openProvider(false) : togglePlayback}>
            {!dockBandcamp && <PlaybackIcon name={primary.icon} />}</button>
          <button aria-label="Next recording" disabled={next === undefined} onClick={() => skip(1)}><PlaybackIcon name="next" /></button>
        </div>
        <div className={styles.lcd}>
          <button className={styles.display} disabled={!current || mini || view === 'now'} onClick={() => { setMenu(false); navigate('now'); }} aria-label={'Now playing: ' + (current?.name ?? 'No track')}>
            {current && <Cover item={current}/>}<span className={styles.readout}><strong>{current?.name ?? (queue.order.length ? 'Ready to play queue' : 'No track playing')}</strong>
              {current && <small>{current.artist}</small>}</span><span className={styles.time} aria-label={nativeOnly && loaded ? 'Playback provider' : 'Time remaining'}>{failed ? 'Unavailable' : nativeOnly && loaded ? sourceName : time}</span>
          </button>
          {!!current && (soundcloud || fileAudio) && length > 0 && <input className={styles.scrub} type="range" min={0} max={length} step={1} value={Math.min(clock.position,length)}
            aria-label="Seek recording" aria-valuetext={duration(clock.position)} disabled={!loaded || failed}
            onChange={event => {
              const seconds = Number(event.target.value);
              if (controls.current) { controls.current.seek(seconds); reportProgress(seconds, length); }
            }} />}
        </div>
        <div className={styles.dockQueue}>{queueButton}</div>
        {soundcloud && source && !failed && <a className={styles.sourceCredit} href={source.href} target="_blank" rel="noreferrer">SoundCloud</a>}
        {mini && source && !soundcloud && <span className={styles.sourceCredit}>{sourceName}</span>}
        <div className={styles.audioKeys}>
          <label title={bandcamp ? 'Use your device volume for Bandcamp' : volumeHint ? 'Use the provider or device volume' : 'Volume'} className={styles.volume}>
            <PlaybackIcon name="volume" /><input type="range" aria-label="Volume" aria-describedby={volumeHint ? volumeHintId : undefined}
              min="0" max="1" step=".02" value={volume} disabled={!!volumeHint}
              onChange={event => { const level = Number(event.target.value); setVolume(level); controls.current?.volume?.(level); }} />
            {volumeHint && <span className={styles.volumeHint} id={volumeHintId}>{volumeHint}</span>}
          </label>
        </div>
      </div>
      <label className={styles.search}><span aria-hidden="true">⌕</span><input type="search" aria-label="Search library" placeholder="Search library" value={query}
        onChange={event => { releaseReturn.current = undefined; setQuery(event.target.value); setRelease(undefined); navigate('browse'); setMenu(false); resetBrowseScroll(); }} /></label>
      <div className={styles.body} data-view={view} data-stage-open={showStage || nativeAudio} data-video={youtube} data-error={failed}>
        <div className={styles.stage} data-stage="" data-native={!youtube || undefined} hidden={!showStage && !nativeAudio}>
          {engine}
          {phase === 'gesture' && nativeAudio && <p className={styles.gesturePrompt} role="status">Press Play in the provider or use the transport.</p>}
        </div>
        <nav className={styles.sidebar} data-open={menu} aria-label="Music library">
          {sections.map((name, i) => <div key={name}>{(i === 0 || i === 6) && <h2>{i === 0 ? 'Library' : 'Playlists'}</h2>}
            <button data-playing-list={playing && origin === name && sections.indexOf(name) >= 6 || undefined} aria-current={section === name ? 'page' : undefined} onClick={() => changeSection(name)}><span aria-hidden="true">{marks[i]}</span>{name}{playing && origin === name && i >= 6 && <PlaybackIcon name="volume" />}</button></div>)}
        </nav>
        <div className={styles.content}>
        <div ref={scroller} className={styles.browser}>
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
              {listing.length > 0 && <><h2 className={styles.resultType}>Recordings</h2>{collectionControls}<Tracks lead={mergeLead?.href} action={enqueue} tracks={listing} selected={current?.href} playing={playing} getAction={trackAction} choose={item => playTrack(item, listing)} /></>}
              {!shelf.length && !listing.length && <p className={styles.empty}>No matches for “{query}”.</p>}
            </> : section === 'Releases' && !release ? <>
              <div className={styles.filters} aria-label="Release format">{['All', ...new Set(releases.map(item => item.format))].map(format =>
                <button key={format} aria-pressed={filter === format} onClick={() => setFilter(format)}>{format === 'All' ? format : format + 's'}</button>)}</div>
              {shelf.length ? <div className={styles.releases} data-layout={layout}>{shelf.map(releaseTile)}</div>
                : <p className={styles.empty}>No releases match this search.</p>}
            </> : <>
              {shownRelease && <>
                <div className={styles.releaseHead}>{lead && (!isBandcamp(lead) || activeCollection && !nativeOnly) ? <button className={styles.headCover} type="button"
                  aria-label={collectionAction.label + ' ' + release!.name + ' from artwork'} aria-busy={collectionAction.busy || undefined} onClick={playRelease}>
                  <Cover item={release!}/><span className={styles.artKey}><PlaybackIcon name={collectionAction.icon}/></span></button> : <Cover item={release!}/>}<div><small>{release!.format}</small>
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
                : listing.length ? <Tracks lead={mergeLead?.href} action={enqueue} tracks={listing} choose={item => playTrack(item, listing)} selected={current?.href} playing={playing} getAction={trackAction} numbered={shownRelease} /> : <p className={styles.empty}>No recordings match this search.</p>}
              {shownRelease && <ReleaseCredits release={release!}/>}
            </>}
          </div>
          {view !== 'browse' && <section aria-label={view === 'now' ? 'Current recording' : 'Queue'}>
            {current && view === 'now' && <div className={styles.listen}>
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
          <BandcampDeck tracks={availableNative} generation={run} browse={!menu && !mini && view === 'browse'} current={loaded && bandcamp ? current?.href : undefined}
            screen={[section, filter, query, layout, release?.href, view, mini, menu, shuffle, nativeLead?.href, queue.order.length, queue.index, current?.href, collabsOnly, loaded, failed].join('|')}
            onSelect={(item, context) => {
              if (context.startsWith('queue:')) { const i = queue.index + 1 + Number(context.slice(6)); if (queue.order[i]?.track.href === item.href) goTo(i); }
              else { const album = releases.find(entry => entry.href === context); select(item, album?.tracks ?? (listing.some(entry => entry.href === item.href) ? listing : [item]), false, album ? 'release:' + album.href : collectionKey); }
            }}/>
        </div>
        </div>
      </div>
      {notice && <p className={styles.queueNotice} role="status">{notice.text}</p>}
    </div>
  </div>;
}
