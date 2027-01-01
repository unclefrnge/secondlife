'use client';

import publicFeatures from '@/content/public-features.json';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { PublicDesktopChrome } from '@/components/welcome/PublicDesktopChrome';
import { PixelGlyph } from '@/components/desktop/PixelGlyph';
import { playerName } from '@/lib/work-folders';
import { arcadeGameAt, arcadeGames, gameIconPath, type ArcadeGame } from '@/lib/desktop-games';
import { Arcade, ArcadeSession } from '@/components/games/Arcade';
import { useDeskPreferences } from '@/lib/hooks/use-desk-preferences';
import { useWindowSize } from '@/lib/hooks/use-window-size';
import { folderTrail } from './directory';
import { FolderExplorer, FolderToolbar } from './FolderExplorer';
import { FolderSidebar, FolderTabs } from './FolderTabs';
import { closedFiles, closeFolder, destinations, openFolder, tabAt, type Navigation, type TabId } from './folder-tabs';
import { PortfolioFrame } from './PortfolioFrame';
import { PlayerContext, type Recording } from './Recordings';
import { Library } from './Library';
import { recordsEditions, recordsHref, recordsRoot, recordsSlugAt, type RecordsEdition } from '@/lib/records-publication';
import chrome from '@/components/welcome/welcome-window.module.css';
import styles from './work.module.css';

type GameId = ArcadeGame['id'];
type WindowId = 'files' | 'player' | 'records' | GameId;

function RecordsDocument({ edition, active, frame }: { frame: React.RefObject<HTMLIFrameElement>; edition: RecordsEdition; active: boolean }) {

  function sendWidth() {
    const element = frame.current;
    if (!element || element.clientWidth <= 0 || element.clientHeight <= 0) return;
    // The sandboxed document has an opaque origin. Only the visible dimensions are sent.
    element.contentWindow?.postMessage({ type: 'frnge-records-width', width: element.clientWidth, height: element.clientHeight }, '*');
  }
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new ResizeObserver(sendWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <iframe ref={frame} className={styles.documentReader} src={'/documents/records/' + edition.slug + '.html'} title={edition.title}
      onLoad={sendWidth} referrerPolicy="no-referrer" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-modals" tabIndex={active ? 0 : -1} />;
}

export function PublicDesktop({ welcome }: { welcome: ReactNode }) {
  const desktop = useRef<HTMLElement>(null);
  const preferences = useDeskPreferences();
  const pathname = usePathname();
  const router = useRouter();
  const linkedGame = publicFeatures.games && pathname.startsWith('/games/') ? arcadeGameAt(pathname.split('/')[2]) : undefined;
  const linkedRecords = recordsSlugAt(pathname);
  const folderPath = linkedGame ? '/games' : linkedRecords ? '/' : pathname;
  const [lastPath, setLastPath] = useState(pathname);
  const [files, setFiles] = useState(() => openFolder(closedFiles, folderPath));
  const [recording, setRecording] = useState<Recording | null>(null);
  const [recordsOpen, setRecordsOpen] = useState(!!linkedRecords);
  const [recordsMini, setRecordsMini] = useState(false);
  const reader = useRef<HTMLIFrameElement>(null);
  const chapterButton = useRef<HTMLButtonElement>(null);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  useEffect(() => {
    function onReaderMessage(event: MessageEvent) {
      // Only the current opaque-origin Records frame can update its own UI state.
      if (!reader.current || event.source !== reader.current.contentWindow || event.origin !== 'null') return;
      if (event.data?.type === 'frnge-chapter-state' && typeof event.data.open === 'boolean') {
        setChaptersOpen(event.data.open);
        if (!event.data.open && event.data.restoreFocus === true) chapterButton.current?.focus();
      }
    }
    window.addEventListener('message', onReaderMessage);
    return () => window.removeEventListener('message', onReaderMessage);
  }, []);

  function readingTool(action: 'list' | 'print') {
    reader.current?.contentWindow?.postMessage({ type: 'frnge-reading-tool', action }, '*');
  }
  const [recordsSlug, setRecordsSlug] = useState(linkedRecords ?? 'archive');
  useEffect(() => { setChaptersOpen(false); }, [recordsSlug, recordsOpen, recordsMini]);
  const [musicOpen, setMusicOpen] = useState(pathname === '/music');
  const [incoming, setIncoming] = useState<Recording | null>(null);
  const [mini, setMini] = useState(false);
  const [stack, setStack] = useState<WindowId[]>(() => linkedRecords ? ['player', 'files', 'records'] : linkedGame ? ['player', 'files', linkedGame.id] : ['player', 'files']);
  const [minimisedGames, setMinimisedGames] = useState<GameId[]>([]);
  const [large, setLarge] = useState<WindowId[]>([]);
  const { expanded, toggleSize, restore } = useWindowSize(desktop);
  const windowMenu = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const requested = useRef<{ href: string; direction: Navigation; focusTab: boolean | 'preserve' } | null>(null);

  function raise(id: WindowId) {
    setStack(current => current.at(-1) === id ? current : [...current.filter(item => item !== id), id]);
  }
  function showGame(id: GameId) {
    if (!publicFeatures.games) return;
    setMinimisedGames(current => current.includes(id) ? current.filter(item => item !== id) : current);
    raise(id);
  }
  const visibleWindows = stack.filter(id => {
    if (id === 'files') return !files.hidden;
    if (id === 'player') return musicOpen && !mini;
    if (id === 'records') return recordsOpen && !recordsMini;
    return !minimisedGames.includes(id);
  });
  const front = visibleWindows.at(-1);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (linkedRecords) {
      setRecordsSlug(linkedRecords); setRecordsOpen(true); setRecordsMini(false); raise('records');
    } else if (pathname === '/music') {
      setMusicOpen(true); setMini(false); raise('player');
    } else if (tabAt(pathname)) {
      const direction = requested.current?.href === pathname ? requested.current.direction : 'browser';
      setFiles(current => openFolder(current, folderPath, direction));
      if (linkedGame) showGame(linkedGame.id);
      else raise('files');
    }
  }
  const tab = files.tabs.find(item => item.id === files.active);
  const folder = tab?.href.startsWith('/work/') ? folderTrail(tab.href.split('/').slice(2))?.at(-1) : undefined;
  const title = folder?.name ?? (tab?.id === 'games' ? 'Games' : 'Files');

  function focus(id?: WindowId, tabFocus = false) {
    requestAnimationFrame(() => {
      const frame = desktop.current?.querySelector<HTMLElement>(`[data-public-window="${id}"]:not([hidden])`);
      const target = (tabFocus && frame?.querySelector<HTMLElement>('[role=tab][id^="tab-"][aria-selected=true]')) || frame ||
        windowMenu.current || desktop.current?.querySelector<HTMLElement>('nav[aria-label="Desktop shortcuts"] a');
      target?.focus({ preventScroll: true });
    });
  }
  useEffect(() => {
    const request = requested.current;
    requested.current = null;
    if (linkedRecords) focus('records');
    else if (pathname === '/music') focus('player');
    else if (linkedGame) focus(linkedGame.id);
    else if (request?.href === pathname && request.focusTab !== 'preserve') focus('files', request.focusTab);
  }, [pathname, linkedGame, linkedRecords]);
  function navigate(href: string, direction: Navigation = 'visit', focusTab: boolean | 'preserve' = false) {
    if (href !== pathname) {
      requested.current = { href, direction, focusTab };
      if (direction === 'back' || direction === 'forward') router.push(href, { scroll: false });
      return;
    }
    if (recordsSlugAt(href)) { setRecordsSlug(recordsSlugAt(href)!); setRecordsOpen(true); restoreRecords(); return; }
    if (href === '/music') { setMusicOpen(true); restorePlayer(); return; }
    setFiles(current => openFolder(current, href, direction));
    raise('files');
    if (focusTab !== 'preserve') focus('files', focusTab);
  }
  function folderHref(slug: string) {
    return files.tabs.find(item => item.id === slug)?.href ?? destinations.find(folder => folder.slug === slug)!.href;
  }
  function resize(id: WindowId, enlarge: boolean) {
    const next = expanded ? large.filter(item => item !== id) : [];
    if (enlarge) next.push(id);
    setLarge(next);
    if (enlarge && !expanded) toggleSize();
    else if (!next.length && expanded) restore();
  }
  function putFilesAway(close: boolean) {
    if (close) setFiles(closedFiles);
    else setFiles(current => ({ ...current, hidden: true }));
    focus(visibleWindows.filter(id => id !== 'files').at(-1));
  }
  function closeTab(id: TabId) {
    const next = closeFolder(files, id);
    if (!next.active) { resize('files', false); putFilesAway(true); return; }
    setFiles(next);
    const nextHref = next.tabs.find(item => item.id === next.active)!.href;
    if (nextHref !== pathname) router.replace(nextHref, { scroll: false });
    focus('files', true);
  }
  function openRecording(file: Recording, anchor: HTMLAnchorElement) {
    trigger.current = anchor;
    setIncoming(file); setRecording(file); setMusicOpen(true); setMini(false); raise('player'); focus('player');
  }
  function restorePlayer() {
    setMini(false); raise('player'); focus('player');
  }
  function putPlayerAway(close: boolean) {
    if (close) {
      setMusicOpen(false); setRecording(null); setIncoming(null); setMini(false);
      if (pathname === '/music') router.replace(tab?.href ?? '/work/releases-radio', { scroll: false });
    }
    else setMini(true);
    const opener = trigger.current;
    if (close && opener?.isConnected && opener.getClientRects().length) opener.focus({ preventScroll: true });
    else focus(visibleWindows.filter(id => id !== 'player').at(-1));
  }

  function restoreRecords() {
    setRecordsMini(false); raise('records'); focus('records');
  }
  function openRecords(slug: string) {
    const href = recordsHref(slug);
    if (!recordsSlugAt(href)) return;
    setRecordsSlug(recordsSlugAt(href)!); setRecordsOpen(true); restoreRecords();
    if (href !== pathname) router.push(href, { scroll: false });
  }
  function putRecordsAway(close: boolean) {
    if (close) {
      setRecordsOpen(false); setRecordsMini(false);
      setStack(current => current.filter(id => id !== 'records'));
      if (linkedRecords) router.replace(tab?.href ?? '/', { scroll: false });
    } else setRecordsMini(true);
    focus(visibleWindows.filter(id => id !== 'records').at(-1));
  }

  function selectGame(id: GameId) {
    showGame(id);
    focus(id);
  }
  function putGameAway(id: GameId, close: boolean) {
    if (close) {
      setStack(current => current.filter(item => item !== id));
      if (linkedGame?.id === id) router.replace('/games', { scroll: false });
    } else setMinimisedGames(current => [...current.filter(item => item !== id), id]);
    const next = visibleWindows.filter(item => item !== id).at(-1);
    const launcher = desktop.current?.querySelector<HTMLAnchorElement>(`#panel-games a[href="/games/${id}"]`);
    if (next === 'files' && launcher?.getClientRects().length) launcher.focus({ preventScroll: true });
    else focus(next);
  }

  const welcomeActive = tab?.id === 'welcome';
  const filesTitle = welcomeActive ? 'Welcome' : 'Files';
  const windows = [];
  if (tab) windows.push({
    name: filesTitle, state: files.hidden ? 'minimised' as const : front === 'files' ? 'active' as const : 'open' as const,
    select: () => { navigate(tab.href); if (tab.href !== pathname) router.push(tab.href, { scroll: false }); }
  });
  if (musicOpen) windows.push({
    name: playerName, state: mini ? 'minimised' as const : front === 'player' ? 'active' as const : 'open' as const,
    select: restorePlayer
  });
  const edition = recordsEditions.find(item => item.slug === recordsSlug);
  if (recordsOpen) windows.push({
    name: edition?.title ?? 'Records', state: recordsMini ? 'minimised' as const : front === 'records' ? 'active' as const : 'open' as const,
    select: restoreRecords
  });
  const runningGames = publicFeatures.games ? arcadeGames.filter(game => stack.includes(game.id)) : [];
  for (const game of runningGames) windows.push({
    name: game.name, state: minimisedGames.includes(game.id) ? 'minimised' as const : front === game.id ? 'active' as const : 'open' as const,
    select: () => selectGame(game.id)
  });
  const desktopShown = visibleWindows.length === 0;
  if (!linkedRecords && pathname !== '/music' && !tabAt(pathname)) return null;
  return <main ref={desktop} className={styles.desktop} data-workspace="public" data-welcome-open={welcomeActive && !files.hidden} data-plate={preferences.iconPlate}>
    <PlayerContext.Provider value={{ href: recording?.href, open: openRecording }}>
      {!files.hidden && front === 'files' && tab?.id === 'welcome' && <a className={chrome.skip} href="#listen">skip to music</a>}
      <PublicDesktopChrome windows={windows} windowsRef={windowMenu} animateWallpaper={!expanded}
        desktopShown={desktopShown} folderHref={folderHref} onOpenFolder={navigate}
        onDesktop={() => {
          if (desktopShown) { navigate('/'); if (pathname !== '/') router.push('/'); return; }
          restore(); setLarge([]); setFiles(current => ({ ...current, hidden: true })); if (musicOpen) setMini(true);
          setMinimisedGames(runningGames.map(game => game.id)); if (recordsOpen) setRecordsMini(true);
          focus();
        }} wallpaperClass={styles.wallpaper}
        welcomeShortcut={<>
          <Link data-welcome-shortcut href="/" scroll={false} onNavigate={() => navigate('/')}><PixelGlyph name="welcome" /><span>Welcome</span></Link>
          <Link href={recordsRoot} scroll={false} onNavigate={() => navigate(recordsRoot)}>
            <PixelGlyph name="records" /><span>Records</span>
          </Link>
        </>}>
      {(utilityInFront, openTill) => <div className={styles.workspace} data-window-area="" data-files-origin={files.openedFrom}>
        {tab && <PortfolioFrame id="files" kind="files" title={filesTitle} layer={2 + stack.indexOf('files')}
          icon={<PixelGlyph name={welcomeActive ? 'welcome' : 'folder'} size={24} />} toolbar={welcomeActive ? <div className={styles.folderToolbar}><h1>Welcome</h1></div> : <FolderToolbar title={title} back={tab.back.at(-1)} forward={tab.forward.at(-1)}
            navigate={navigate} />}
          hidden={files.hidden} expanded={expanded && large.includes('files')} focused={front === 'files'}
          onSize={enlarge => resize('files', enlarge)} onFocus={() => raise('files')}
          onClose={() => putFilesAway(true)} onMinimise={() => putFilesAway(false)}>
          <div className={styles.folderLayout}>
            {!welcomeActive && <FolderSidebar tabs={files.tabs} active={tab.id} visit={href => navigate(href, 'visit', true)} />}
            <div className={styles.folderMain}>
              {!welcomeActive && <FolderTabs tabs={files.tabs} active={tab.id} visit={href => navigate(href, 'visit', true)} close={closeTab} />}
              {files.tabs.map(item => {
                const visible = item.id === tab.id;
                const directory = item.href.startsWith('/work/') && folderTrail(item.href.split('/').slice(2))?.at(-1);
                return <div key={item.id} role={welcomeActive ? undefined : 'tabpanel'} id={'panel-' + item.id}
                  aria-labelledby={welcomeActive ? undefined : 'tab-' + item.id}
                  className={styles.tabPanel} hidden={!visible}>
                  {item.id === 'welcome' && <div className={styles.welcomeBody}>{welcome}</div>}
                  {directory && <FolderExplorer folder={directory} href={item.href} navigate={navigate} />}
                  {publicFeatures.games && item.id === 'games' && <Arcade openGame={game => selectGame(game.id)} openTill={openTill} />}
                </div>;
              })}
            </div>
          </div>
        </PortfolioFrame>}
        {runningGames.map(game => <PortfolioFrame key={game.id} id={game.id} kind="games" title={game.name}
          icon={<img src={gameIconPath(game.id)} width="20" height="20" alt="" />} layer={2 + stack.indexOf(game.id)}
          hidden={minimisedGames.includes(game.id)} expanded={expanded && large.includes(game.id)} focused={front === game.id}
          onFocus={() => raise(game.id)} onSize={enlarge => resize(game.id, enlarge)}
          onClose={() => putGameAway(game.id, true)} onMinimise={() => putGameAway(game.id, false)}>
          <ArcadeSession game={game} active={front === game.id && !utilityInFront} />
        </PortfolioFrame>)}
        {recordsOpen && <PortfolioFrame id="records" kind="document" title={edition?.title ?? 'Records archive'} layer={2 + stack.indexOf('records')}
          icon={<PixelGlyph name="records" size={24} />}
          toolbar={edition ? <div className={styles.readerTitle}>
            <button className={styles.readerBack} type="button" title="Back to archive" aria-label="Back to archive"
              onPointerDown={event => event.stopPropagation()} onDoubleClick={event => event.stopPropagation()} onClick={() => openRecords('archive')} />
            <span title={edition.title}>{edition.title}</span>
            <div className={styles.readerActions} onPointerDown={event => event.stopPropagation()} onDoubleClick={event => event.stopPropagation()}>
              <button ref={chapterButton} type="button" title="Chapters" aria-label="Chapters" aria-expanded={chaptersOpen} onClick={() => readingTool('list')}>
                <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M2 5h2m3 0h11M2 10h2m3 0h11M2 15h2m3 0h11"/></svg>
              </button>
              <button type="button" title="Screenshot mode" aria-label="Screenshot mode" onClick={() => window.location.assign('/documents/records/' + edition.slug + '.html#screenshot')}>
                <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M2 6h4l2-3h4l2 3h4v11H2z"/><circle cx="10" cy="11" r="3"/></svg>
              </button>
              <button type="button" title="Print" aria-label="Print" onClick={() => readingTool('print')}>
                <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M5 7V2h10v5M5 14H2V7h16v7h-3M5 11h10v7H5zM14 9h2"/></svg>
              </button>
            </div>
          </div> : undefined}
          hidden={recordsMini} expanded={expanded && large.includes('records')} focused={front === 'records'}
          onSize={enlarge => resize('records', enlarge)} onFocus={() => raise('records')}
          onClose={() => putRecordsAway(true)} onMinimise={() => putRecordsAway(false)}>
          {edition ? <RecordsDocument frame={reader} key={edition.slug} edition={edition} active={front === 'records' && !utilityInFront} />
            : <div className={styles.documentArchive}><div>
              <h1>Records archive</h1>
              {recordsEditions.length ? <ul>{[...recordsEditions].sort((a,b) => b.year - a.year).map(item => <li key={item.slug}>
                <Link href={recordsHref(item.slug)} scroll={false} onNavigate={() => navigate(recordsHref(item.slug))}><span>{item.title}</span><small>{item.year} · {item.records} {item.records === 1 ? 'record' : 'records'}</small><i aria-hidden="true">→</i></Link>
              </li>)}</ul> : <p>First edition coming soon.</p>}
            </div></div>}
        </PortfolioFrame>}
        {musicOpen && <PortfolioFrame id="player" kind="music" title={playerName} layer={2 + stack.indexOf('player')}
          icon={<PixelGlyph name="music" size={24} />} opener={trigger}
          mini={mini ? { title: recording?.playerTitle ?? recording?.name ?? playerName,
            artwork: recording?.cover, restore: restorePlayer } : undefined}
          hidden={mini} expanded={expanded && large.includes('player')} focused={front === 'player'}
          onSize={enlarge => resize('player', enlarge)} onFocus={() => raise('player')}
          onClose={() => putPlayerAway(true)} onMinimise={() => putPlayerAway(false)}>
          <Library incoming={incoming} mini={mini} onTrack={setRecording} />
        </PortfolioFrame>}
      </div>}
      </PublicDesktopChrome>
    </PlayerContext.Provider>
  </main>;
}
