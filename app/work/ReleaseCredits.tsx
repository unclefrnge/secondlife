import releaseNotes from '@/content/music/release-credits.json';
import type { Release } from '@/lib/music-catalogue';
import styles from './library.module.css';

type Credit = { role: string; names: string };
type Notes = { released: string; digitalDate?: string; label?: string; labelSource?: string; catalogueNumber?: string; people?: Credit[]; rights?: string; rightsSource?: string };
const notes: Record<string, Notes | undefined> = releaseNotes;
const fullDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' });

function DateStamp({ value }: { value: string }) {
  return <time dateTime={value}>{fullDate.format(new Date(value + 'T00:00:00Z'))}</time>;
}

export function ReleaseCredits({ release }: { release: Release }) {
  const info = notes[release.href];
  if (!info) return null;
  return <section className={styles.releaseCredits} aria-label="Release credits">
    <h2>Release credits</h2>
    <dl>
      <dt>{info.digitalDate ? 'Bandcamp release' : 'Released'}</dt><dd><DateStamp value={info.released}/></dd>
      {info.digitalDate && <><dt>Apple Music release</dt><dd><DateStamp value={info.digitalDate}/></dd></>}
      {info.label && <><dt>Label</dt><dd>{info.label}</dd></>}
      {info.catalogueNumber && <><dt>Catalogue number</dt><dd>{info.catalogueNumber}</dd></>}
      {info.people?.map(({ role, names }) => <div key={role}><dt>{role}</dt><dd>{names}</dd></div>)}
    </dl>
    {info.rights && <p>{info.rights}</p>}
    <div className={styles.creditSources}><a href={release.href} target="_blank" rel="noreferrer">Bandcamp liner notes ↗</a>
      {info.labelSource && <a href={info.labelSource} target="_blank" rel="noreferrer">Label credit ↗</a>}
      {info.rightsSource && <a href={info.rightsSource} target="_blank" rel="noreferrer">Apple Music credits ↗</a>}</div>
  </section>;
}
