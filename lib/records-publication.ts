import index from '@/content/records/index.json';

export type RecordsEdition = { slug: string; title: string; year: number; records: number; revision: string; genres: string[]; tags: string[] };
export const recordsEditions: readonly RecordsEdition[] = index;
export const recordsRoot = '/records';

export function recordsSlugAt(pathname: string): string | null {
  if (pathname === recordsRoot || pathname === recordsRoot + '/') return 'archive';
  const match = /^\/records\/([a-z0-9-]+)\/?$/.exec(pathname);
  if (!match) return null;
  if (recordsEditions.some(e => e.slug === match[1])) return match[1];
  return match[1] === '2026' && recordsEditions.some(e => e.slug === 'records-2026') ? 'records-2026' : null;
}
export function recordsHref(slug: string) {
  return slug === 'archive' ? recordsRoot : recordsRoot + '/' + slug;
}
