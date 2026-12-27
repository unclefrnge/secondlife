import { useLayoutEffect, useState, type RefObject } from 'react';

// The native player must keep its DOM node when its control moves between the page and the dock.
// Moving or reparenting the iframe would restart a recording already in progress.
export function useTransportPosition(
  shell: RefObject<HTMLDivElement>, scroller: RefObject<HTMLDivElement>, target: RefObject<HTMLDivElement>,
  collection: string, enabled: boolean
) {
  const [visible, setVisible] = useState(false);
  useLayoutEffect(() => {
    const host = shell.current, pane = scroller.current, slot = target.current;
    if (!enabled || !host || !pane || !slot) return;
    const measure = () => {
      const place = slot.getBoundingClientRect(), bounds = pane.getBoundingClientRect(), origin = host.getBoundingClientRect();
      host.style.setProperty('--collection-key-x', (place.left - origin.left) + 'px');
      host.style.setProperty('--collection-key-y', (place.top - origin.top) + 'px');
      host.style.setProperty('--collection-key-width', place.width + 'px');
      setVisible(place.width > 0 && place.top >= bounds.top - 1 && place.bottom <= bounds.bottom + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    for (const el of [host, pane, slot, ...(slot.parentElement?.parentElement?.children ?? [])]) observer.observe(el);
    pane.addEventListener('scroll', measure, { passive: true });
    return () => { observer.disconnect(); pane.removeEventListener('scroll', measure); };
  }, [shell, scroller, target, collection, enabled]);
  return enabled && visible;
}
