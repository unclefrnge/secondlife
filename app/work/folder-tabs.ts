import publicFeatures from '@/content/public-features.json';
import { desktopWorkFolders } from '@/lib/work-folders';
import { arcadeGameAt } from '@/lib/desktop-games';
import { folderTrail, radioIndex } from './directory';

export const destinations = [
  { slug: 'welcome', name: 'Welcome', href: '/' },
  ...desktopWorkFolders.map(folder => ({ ...folder, href: '/work/' + folder.slug })),
  ...(publicFeatures.games ? [{ slug: 'games', name: 'Games', href: '/games' } as const] : [])
] as const;
export type TabId = typeof destinations[number]['slug'];
export type FolderTab = { id: TabId; href: string; back: string[]; forward: string[] };
export type Navigation = 'visit' | 'back' | 'forward' | 'browser';
export type FolderSession = { tabs: FolderTab[]; active?: TabId; openedFrom?: TabId; hidden: boolean };
export const closedFiles: FolderSession = { tabs: [], hidden: true };

export function tabAt(href: string): TabId | undefined {
  if (href === '/') return 'welcome';
  const [, root, ...path] = href.split('/');
  if (publicFeatures.games && root === 'games' && (!path.length || (path.length === 1 && arcadeGameAt(path[0])))) return 'games';
  if (root === 'work' && folderTrail(path)) return desktopWorkFolders.find(folder => folder.slug === path[0])?.slug;
}

function newTab(id: TabId, href: string): FolderTab {
  const parts = href.split('/');
  const rootLength = id === 'games' ? 2 : 3;
  const back = parts.slice(rootLength).map((_, index) => parts.slice(0, rootLength + index).join('/'));
  const branch = id === 'releases-radio' && folderTrail(parts.slice(2))?.[2];
  if (branch && branch.radio && branch !== radioIndex) back.splice(1, 0, back[0] + '/' + radioIndex.slug);
  return { id, href, back, forward: [] };
}

export function openFolder(session: FolderSession, href: string, direction: Navigation = 'visit'): FolderSession {
  const id = tabAt(href);
  if (!id) return session;
  const tabs = [...session.tabs];
  const index = tabs.findIndex(tab => tab.id === id);
  if (index < 0) tabs.push(newTab(id, href));
  else {
    const old = tabs[index];
    if (old.href !== href) {
      let back = old.back, forward = old.forward;
      if (direction === 'back' || (direction === 'browser' && back.at(-1) === href)) {
        back = back.slice(0, -1); forward = [...forward, old.href];
      } else if (direction === 'forward' || (direction === 'browser' && forward.at(-1) === href)) {
        back = [...back, old.href]; forward = forward.slice(0, -1);
      } else { back = [...back, old.href]; forward = []; }
      tabs[index] = { id, href, back, forward };
    } else if (session.active === id && !session.hidden) return session;
  }
  return { tabs, active: id, openedFrom: session.openedFrom ?? id, hidden: false };
}

export function closeFolder(session: FolderSession, id: TabId): FolderSession {
  const index = session.tabs.findIndex(tab => tab.id === id);
  if (index < 0) return session;
  const tabs = session.tabs.filter(tab => tab.id !== id);
  if (!tabs.length) return closedFiles;
  return { ...session, tabs, active: session.active === id ? tabs[Math.min(index, tabs.length - 1)].id : session.active };
}
