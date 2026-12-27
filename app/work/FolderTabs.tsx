'use client';

import Link from 'next/link';
import { useEffect, useRef, type KeyboardEvent } from 'react';
import { FolderMark } from '@/components/desktop/FolderIcon';
import { destinations, type FolderTab, type TabId } from './folder-tabs';
import styles from './work.module.css';

type FolderNavigation = {
  tabs: FolderTab[]; active: TabId; visit: (href: string) => void;
};

function FolderLinks({ tabs, active, visit }: FolderNavigation) {
  return destinations.map(folder => {
    const href = tabs.find(tab => tab.id === folder.slug)?.href ?? folder.href;
    return <Link key={folder.slug} href={href} scroll={false}
      aria-current={active === folder.slug ? 'location' : undefined} onNavigate={() => visit(href)}>
      <FolderMark kind={folder.slug} />{folder.name}
    </Link>;
  });
}

export function FolderSidebar(props: FolderNavigation) {
  return <nav className={styles.folderSidebar} aria-label="Desktop folders">
    <h2>Desktop</h2>
    <FolderLinks {...props} />
  </nav>;
}

export function FolderTabs({ tabs, active, visit, close }: FolderNavigation & { close: (id: TabId) => void }) {
  const strip = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (picker.current) picker.current.open = false;
    const rail = strip.current;
    const tab = rail?.querySelector<HTMLElement>('[data-current=true]');
    if (!rail || !tab) return;
    const reveal = () => {
      const item = tab.getBoundingClientRect(), viewport = rail.getBoundingClientRect();
      if (item.left < viewport.left) rail.scrollLeft += item.left - viewport.left;
      else if (item.right > viewport.right) rail.scrollLeft += item.right - viewport.right;
    };
    reveal();
    const observer = new ResizeObserver(reveal);
    observer.observe(rail);
    observer.observe(tab);
    return () => observer.disconnect();
  }, [active]);
  useEffect(() => {
    function outside(event: PointerEvent | FocusEvent) {
      if (picker.current?.open && event.target instanceof Node && !picker.current.contains(event.target)) picker.current.open = false;
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('focusin', outside); };
  }, []);
  function keys(event: KeyboardEvent<HTMLAnchorElement>, i: number) {
    let target;
    switch (event.key) {
      case 'ArrowRight': target = (i + 1) % tabs.length; break;
      case 'ArrowLeft': target = (i - 1 + tabs.length) % tabs.length; break;
      case 'Home': target = 0; break;
      case 'End': target = tabs.length - 1; break;
      case 'Delete': event.preventDefault(); close(tabs[i].id); return;
      default: return;
    }
    event.preventDefault();
    const link = strip.current?.querySelectorAll<HTMLAnchorElement>('[role=tab]')[target];
    link?.focus(); link?.click();
  }
  return <div className={styles.tabBar}>
    <details ref={picker} className={styles.tabPicker} onKeyDown={event => {
      if (event.key === 'Escape' && picker.current?.open) {
        event.stopPropagation(); picker.current.open = false; picker.current.querySelector('summary')?.focus();
      }
    }}>
      <summary><FolderMark kind="welcome" />Folders</summary>
      <nav aria-label="Desktop folders"><FolderLinks tabs={tabs} active={active} visit={href => {
        if (picker.current) picker.current.open = false;
        visit(href);
      }} /></nav>
    </details>
    <div role="tablist" aria-label="Folder tabs" className={styles.tabList} ref={strip}>
      {tabs.map((tab, index) => {
        const name = destinations.find(folder => folder.slug === tab.id)!.name;
        const current = tab.id === active;
        return <div key={tab.id} role="presentation" className={styles.tab} data-current={current}>
          <Link role="tab" id={'tab-' + tab.id} aria-controls={'panel-' + tab.id} aria-selected={current} aria-label={name}
            tabIndex={current ? 0 : -1} href={tab.href} scroll={false} onNavigate={() => visit(tab.href)}
            onKeyDown={event => keys(event, index)}><FolderMark kind={tab.id} />
            <span className={styles.tabLabel} aria-hidden="true"><span>{name}</span></span>
          </Link>
          {current && <button type="button" title={'Close ' + name + ' tab'} aria-label={'Close ' + name + ' tab'}
            onClick={() => close(tab.id)}>×</button>}
        </div>;
      })}
    </div>
  </div>;
}
