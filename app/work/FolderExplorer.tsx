import Link from 'next/link';
import { useId, useState, type KeyboardEvent, type ReactNode } from 'react';
import { workFolders } from '@/lib/work-folders';
import { FolderIcon } from '@/components/desktop/FolderIcon';
import { folderTrail, radioIndex, type WorkFile, type WorkFolder } from './directory';
import { RecordingLink } from './Recordings';
import styles from './work.module.css';

type Navigate = (href: string, direction?: 'visit', focusTab?: 'preserve') => void;

export function FolderToolbar({ title, icon, back, forward, navigate }: {
  title: string; icon?: string; back?: string; forward?: string; navigate: (href: string, direction: 'back' | 'forward') => void;
}) {
  return <div className={styles.folderToolbar}>
    <div className={styles.history} role="group" aria-label="Folder history">
      {(['back', 'forward'] as const).map(direction => {
        const href = direction === 'back' ? back : forward;
        const name = href && (href.startsWith('/games') ? 'Games' : folderTrail(href.split('/').slice(2))?.at(-1)?.name);
        const action = direction === 'back' ? 'Back' : 'Forward';
        const label = name ? action + ' to ' + name : action;
        return <button type="button" key={direction} data-direction={direction} disabled={!href}
          aria-label={label} title={label} onClick={() => href && navigate(href, direction)} />;
      })}
    </div>
    {icon && <img src={icon} width="20" height="20" alt="" />}<h1 tabIndex={-1}>{title}</h1>
  </div>;
}

function FolderList({ folders, href, navigate }: { folders: WorkFolder[]; href: string; navigate: Navigate }) {
  const illustrated = folders.some(child => child.artwork);
  return <ul className={illustrated ? styles.icons : styles.list} aria-label="Folders in this location">
    {folders.map(child => {
      const url = href + '/' + child.slug;
      return <li key={url}><Link href={url} scroll={false} onNavigate={() => navigate(url)}>
        <FolderIcon kind={child.slug}>{child.artwork && <img className={styles.folderPrint} src={child.artwork.src}
          data-logo={child.artwork.src.endsWith('.svg')} width={child.artwork.width} height={child.artwork.height} alt="" />}</FolderIcon>
        <span><span className={styles.folderName}>{child.name}</span>{child.detail && <small>{child.detail}</small>}</span>
        {child.date && <span className={illustrated ? styles.year : styles.date}>{child.date}</span>}
      </Link></li>;
    })}
  </ul>;
}

function FileList({ files, label, press = false }: { files: WorkFile[]; label: string; press?: boolean }) {
  return <ul className={styles.list} data-press={press || undefined} aria-label={label}>
    {files.map(file => {
      const contents = <>
        {press && file.mark ? <span className={styles.publisher}><img src={file.mark} alt="" width="36" height="36" /></span>
          : file.media ? <img className={styles.trackIcon} src="/icons/breeze/media-playback-start.svg" width="20" height="20" alt="" />
          : <i className={styles.pageIcon} aria-hidden="true" />}
        <span>{file.name}{file.detail && <small>{file.detail}</small>}</span>
        {file.date && <span className={styles.date}>{file.date}</span>}
      </>;
      return <li key={file.href}>{file.media ? <RecordingLink file={file} media={file.media}>{contents}</RecordingLink>
        : <a href={file.href} target="_blank" rel="noreferrer">{contents}</a>}</li>;
    })}
  </ul>;
}

function FolderStatus({ count }: { count: string }) {
  return <footer className={styles.status}><span>{count}</span><Link href="/contact">Commission enquiries</Link></footer>;
}

const pressTabs = [
  { id: 'feature', title: 'Features' },
  { id: 'campaign', title: 'Campaign coverage' },
  { id: 'mention', title: 'Mentions & credits' }
] as const;

type Section = { title: string; content: ReactNode; count: string; href?: string };

function SectionExplorer({ label, groups, selectedIndex, select }: {
  label: string; groups: Section[]; selectedIndex: number; select: (index: number) => void;
}) {
  const prefix = useId();

  function moveFocus(event: KeyboardEvent<HTMLElement>, index: number) {
    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = (index + groups.length - 1) % groups.length; break;
      case 'ArrowRight': next = (index + 1) % groups.length; break;
      case 'Home': next = 0; break;
      case 'End': next = groups.length - 1; break;
      default: return;
    }
    event.preventDefault();
    const target = document.getElementById(prefix + '-tab-' + next);
    target?.focus();
    if (next !== selectedIndex) target?.click();
  }

  return <div className={`${styles.explorer} ${styles.sectionExplorer}`}>
    <div role="tablist" aria-label={label} className={styles.sectionTabs}>
      {groups.map(({ title, href }, index) => {
        const props = {
          role: 'tab', id: prefix + '-tab-' + index, 'aria-controls': prefix + '-panel-' + index,
          'aria-selected': selectedIndex === index, tabIndex: selectedIndex === index ? 0 : -1,
          onKeyDown: (event: KeyboardEvent<HTMLElement>) => moveFocus(event, index)
        };
        return href
          ? <Link key={title} {...props} href={href} scroll={false} onNavigate={() => select(index)}>{title}</Link>
          : <button key={title} {...props} type="button" onClick={() => select(index)}>{title}</button>;
      })}
    </div>
    {groups.map(({ title, href, content }, index) => <section key={href ?? title} className={styles.pane} role="tabpanel"
      id={prefix + '-panel-' + index} aria-labelledby={prefix + '-tab-' + index} hidden={selectedIndex !== index}>
      {content}
    </section>)}
    <FolderStatus count={groups[selectedIndex].count} />
  </div>;
}

function PressExplorer({ files }: { files: WorkFile[] }) {
  const [selectedIndex, select] = useState(0);
  const groups = pressTabs.map(({ id, title }) => {
    const items = files.filter(file => file.coverage === id);
    return { title, content: <FileList files={items} label={title} press />, count: items.length + ' of ' + files.length + ' articles' };
  });
  return <SectionExplorer label="Press coverage" groups={groups} selectedIndex={selectedIndex} select={select} />;
}

type FolderProps = { folder: WorkFolder; href: string; navigate: Navigate };

const musicRoot = '/work/' + workFolders.releases.slug;
const radioRoot = musicRoot + '/' + radioIndex.slug;

function MusicExplorer({ href, navigate }: Pick<FolderProps, 'href' | 'navigate'>) {
  const root = folderTrail([workFolders.releases.slug])!.at(-1)!;
  const branch = folderTrail(href.split('/').slice(2))![2];
  const active = branch?.radio ? 1 : 0;
  const [locations, setLocations] = useState([musicRoot, radioRoot]);

  // Each tab keeps its folder when the other tab or the browser history is used.
  if (locations[active] !== href) {
    setLocations(locations.map((location, index) => index === active ? href : location));
  }
  const groups = locations.map((location, index) => {
    const title = index === 0 ? 'Releases' : radioIndex.name;
    if (location === musicRoot || location === radioRoot) {
      const folders = root.folders!.filter(folder => Boolean(folder.radio) === (index === 1));
      return { title, href: location, count: folderCount(folders.length, 0),
        content: <FolderList folders={folders} href={musicRoot} navigate={navigate} /> };
    }
    const folder = folderTrail(location.split('/').slice(2))!.at(-1)!;
    return { title, href: location, count: folderCount(folder.folders?.length, folder.files?.length),
      content: <FolderContents folder={folder} href={location} navigate={navigate} /> };
  });
  return <SectionExplorer label="Releases and radio" groups={groups} selectedIndex={active}
    select={index => { if (index !== active) navigate(locations[index], 'visit', 'preserve'); }} />;
}

function folderCount(folders = 0, files = 0) {
  return [
    folders && folders + (folders === 1 ? ' folder' : ' folders'),
    files && files + (files === 1 ? ' file' : ' files')
  ].filter(Boolean).join(' · ');
}

function FolderContents({ folder, href, navigate }: FolderProps) {
  const folders = folder.folders ?? [];
  const files = folder.files ?? [];
  const dates = [...folders, ...files].flatMap(item => item.date ? [item.date] : []);
  const dateColumn = dates.every(date => /^\d{4}$/.test(date)) ? 'Year' : 'Date';
  const showColumns = !folders.some(child => child.artwork);
  return <>
      {folder.note && <div className={styles.info}>
        {folder.artwork && <img className={styles.art} data-logo={folder.artwork.src.endsWith('.svg')}
          src={folder.artwork.src} alt="" width={folder.artwork.width} height={folder.artwork.height} />}
        <p>{folder.note}</p>
      </div>}
      {showColumns && <div className={styles.columnNames} aria-hidden="true">
        <span>Name</span>{dates.length > 0 && <span>{dateColumn}</span>}
      </div>}
      {folders.length > 0 && <div className={styles.folderGroup}><FolderList folders={folders} href={href} navigate={navigate} /></div>}
      {files.length > 0 && <FileList files={files} label="Files in this location" />}
  </>;
}

export function FolderExplorer({ folder, href, navigate }: FolderProps) {
  if (folder.slug === 'press') return <PressExplorer files={folder.files ?? []} />;
  if (href === musicRoot || href.startsWith(musicRoot + '/')) return <>
    {href === musicRoot && <Link className={styles.libraryLink} href="/music" scroll={false} onNavigate={() => navigate('/music')}>Open music library <span aria-hidden="true">↗</span></Link>}
    <MusicExplorer href={href} navigate={navigate} /></>;
  return <div className={styles.explorer}>
    <section key={href} className={styles.pane} aria-label={folder.name}>
      <FolderContents folder={folder} href={href} navigate={navigate} />
    </section>
    <FolderStatus count={folderCount(folder.folders?.length, folder.files?.length)} />
  </div>;
}
