import imported from '@/content/music/sources.json';
import expandedReleases from '@/content/music/expanded-releases.json';
import soundcloudMatches from '@/content/music/soundcloud-alternates.json';
import trackLists from '@/content/music/release-tracks.json';
import { portfolio, type WorkFolder } from '@/app/work/directory';
import type { Recording } from '@/app/work/Recordings';

export const sources: Record<string, { title: string; embed: string; cover?: string }> = imported;
export const songKinds = ['Original', 'Edit', 'Remix', 'Flip'] as const;
export type SongKind = typeof songKinds[number];
export const kindLabels: Record<SongKind, string> = { Original: 'Originals', Edit: 'Edits', Remix: 'Remixes', Flip: 'Flips' };
function reviewedKind(value: string): SongKind {
  const kind = songKinds.find(item => item === value);
  if (!kind) throw new Error('Unrecognised song version: ' + value);
  return kind;
}
export type LibraryTrack = Recording & { artist: string; audioUrl?: string; seconds?: number; preferred?: string; release?: string; video?: boolean; kind?: SongKind; collaboration?: boolean; category?: string; soundcloud?: string; label?: string; alternate?: string };
export type Release = { href: string; name: string; artist: string; cover?: string; format: string; date?: string; tracks: LibraryTrack[] };
const lists: Record<string, { id: number; tracks: { name: string; href: string; id: number; seconds: number; preferred?: string; kind: string; collaboration?: boolean }[] }> = trackLists;
const releasesRoot = portfolio.folders!.find(folder => folder.slug === 'releases-radio')!;
const selected = portfolio.folders!.find(folder => folder.slug === 'selected-work')!;
const folder = (slug: string) => releasesRoot.folders!.find(item => item.slug === slug)!;
function recordings(group: WorkFolder): Recording[] {
  return [...(group.files ?? []).filter((file): file is Recording => !!file.media), ...(group.folders ?? []).flatMap(recordings)];
}
const alsoHref = 'https://chambercollective.bandcamp.com/album/also';
const also: Recording = { name: 'ALSO', date: '2026', href: alsoHref, cover: '/artwork/also.webp', media: { bandcamp: 'album', id: lists[alsoHref].id } };
const credits = recordings(folder('production-credits'));
const bandcampReleases = [also, ...credits.filter(file => file.name === 'Black 02'), ...recordings(folder('own-releases')), ...credits.filter(file => file.name !== 'Black 02')];
const soundcloud: Record<string, string> = soundcloudMatches;
const originalReleases: Release[] = bandcampReleases.map(file => {
  const groupChat = file.name === 'group chat';
  const artist = file === also ? 'Jaco van der Merwe, trxstxssx & FRNGE' : groupChat ? 'FRNGE, Tzara & trxstxssx' : 'FRNGE';
  const tracks: LibraryTrack[] = lists[file.href].tracks.map(track => ({
    ...track, name: groupChat ? 'group chat' : track.name, cover: file.cover, artist, date: file.date,
    kind: reviewedKind(track.kind),
    audioUrl: track.href === 'https://chambercollective.bandcamp.com/track/brown-tint' ? process.env.NEXT_PUBLIC_BROWN_TINT_AUDIO_URL :
      track.href === 'https://chambercollective.bandcamp.com/track/entourage-of-digital-messages' ? process.env.NEXT_PUBLIC_ENTOURAGE_AUDIO_URL : undefined,
    soundcloud: soundcloud[track.href], release: file.name, media: { bandcamp: 'track', id: track.id }
  }));
  return { href: file.href, name: file.name, artist, date: file.date, cover: file.cover,
    format: file === also ? 'Album' : groupChat ? 'Single' : 'EP', tracks };
});

export const releases: Release[] = [...originalReleases, ...expandedReleases.map(item => ({
  ...item, tracks: item.tracks.map(track => ({ ...track, audioUrl: track.id === 1353308671 ? '/api/music/baauer' : undefined, kind: reviewedKind(track.kind), media: { bandcamp: 'track' as const, id: track.id },
    soundcloud: soundcloud[track.href], release: item.name, date: item.date, cover: item.cover,
    label: item.href.startsWith('https://distortionboredom.') ? 'DISTORTION BOREDOM' : undefined }))
}))];
const featureSources: Record<string, [string, number]> = {
  'Pearl In a Needlestack': ['olraevtbshI', 251], 'DREAM of ME': ['aZJuBhMpGQ8', 224], VOLT: ['goDIjvr7hfY', 240]
};
const youtube = (id: string) => 'https://www.youtube.com/watch?v=' + id;
export const features: LibraryTrack[] = recordings(folder('features')).map(file => {
  const [id, seconds] = featureSources[file.name];
  return { ...file, kind: 'Original' as const, collaboration: true, cover: file.cover?.replace('/200x200bb.jpg', '/600x600bb.jpg'), artist: file.detail!.split(' · ')[0], seconds, release: file.detail!.split(' · ')[1], preferred: youtube(id) };
});
const remixes = recordings(folder('remixes')).map(file => ({ ...file, kind: 'Remix' as const, artist: file.detail!.split(' · ')[0] + ' / FRNGE' }));
const compilationTracks = recordings(folder('compilations')).filter(file => !features.some(track => track.href === file.href))
  .map(file => ({ ...file, kind: 'Original' as const, artist: 'FRNGE', release: file.detail?.split(' · ')[0] }));
const gosh = 'https://soundcloud.com/frngemusic/jamie-xx-gosh-frnge-edit';
const earToEar: LibraryTrack[] = [
  ['MIyM_JlY7nE', 48], ['-VRTOrmcBzM', 60], ['3RbVpi1F5Zk', 112], ['r6-8Q9PZhY8', 64],
  ['RK4ccSncSww', 60], ['Yg1aaKdXSLU', 60], ['oQN57W1jTLk', 60]
].map(([id, seconds], index) => ({
  ...videoRecording(String(id), 'EAR TO EAR / Composition ' + (index + 1), 'FRNGE', Number(seconds)),
  kind: 'Original', date: '2017', release: 'EAR TO EAR'
}));
const extraSongs: LibraryTrack[] = [
  { name: 'Jamie xx - Gosh (FRNGE Edit)', artist: 'FRNGE', href: gosh, seconds: 174, kind: 'Edit' as const, media: 'SoundCloud', cover: sources[gosh]?.cover },
  { name: 'APART (feat. Daeshaun) (FRNGE Remix)', artist: 'Kollaba feat. Daeshaun · FRNGE', seconds: 223, href: youtube('HAXpdT_hHog'),
    alternate: 'https://open.spotify.com/track/7DzmtMtKbh9GZ78jAp1Kcf', kind: 'Remix' as const, media: 'YouTube',
    cover: 'https://image-cdn-ak.spotifycdn.com/image/ab67616d0000b2734343cc942a007a6cc1b1b3a3' },
  { name: 'steady (FRNGE Remix)', artist: 'MOONGA K. · FRNGE', seconds: 261, href: youtube('VSwbATLEM9A'),
    alternate: 'https://open.spotify.com/track/3h1kSzdKo9Wy5PYJiBhvuU', kind: 'Remix' as const, media: 'YouTube',
    cover: 'https://image-cdn-fa.spotifycdn.com/image/ab67616d0000b2733f0612b02adccddff3d1ac8f' },
  { ...videoRecording('UwIO2IToEcA', 'Benz Truck (FRNGE Remix)', 'Lil Peep · FRNGE', 195), video: false, kind: 'Remix', date: '2017' },
  { ...videoRecording('GAYKG_xHHGo', 'Made Up Dreams (FRNGE Remix)', 'FrankJavCee · FRNGE', 224), video: false, kind: 'Remix', date: '2017' },
  ...earToEar
];
const releaseTracks = releases.flatMap(release => release.tracks);
export const songs: (LibraryTrack & { kind: SongKind })[] = [...releaseTracks, ...features, ...remixes.filter(item => !releaseTracks.some(track => track.href === item.href)), ...compilationTracks, ...extraSongs].map(track => ({ ...track, kind: reviewedKind(track.kind ?? '') }));
const broadcasts: LibraryTrack[] = [...recordings(folder('distortion-chamber')), ...recordings(folder('radio-appearances'))].map(file => ({
  ...file, category: file.playerTitle ? 'Distortion Chamber' : file.name === 'GRRL on NTS' ? 'Tracks played' : 'Guest appearances', name: file.playerTitle?.replace(/ · \d{1,2} (\w{3} \d{4})$/, ' · $1') ?? file.name, artist: file.playerTitle ? 'The Other Radio · ' + file.detail : file.detail ?? 'FRNGE',
  cover: file.cover ?? sources[file.href]?.cover
}));
broadcasts.push({ name: 'Diesel × NTS TRACKS SA mix', artist: 'FRNGE · Cape Town', date: '2024', href: 'https://diesel.co.za/pages/frnge',
  category: 'Guest appearances', media: 'Publisher', cover: '/work/diesel-nts-tracks.svg' });
const radioSets: LibraryTrack[] = [
  { name: 'Bassmint Party 8', artist: 'FRNGE', href: 'https://www.mixcloud.com/frnge/frnge-bassmint-party-8-set/' },
  { name: 'Grietfest 2015', artist: 'Two Lives Left', href: 'https://www.mixcloud.com/frnge/two-lives-left-live-grietfest-2015/' }
].map(file => ({ ...file, media: 'Mixcloud', cover: sources[file.href]?.cover }));
function videoRecording(id: string, name: string, artist: string, seconds?: number): LibraryTrack {
  const href = youtube(id);
  return { href, name, artist, seconds, media: 'YouTube', video: true, cover: sources[href]?.cover };
}
const launchSet = videoRecording('6MWLnIZUzKg', 'FRNGE at Chamber Collective & CHAOS!', 'Odous · You’ll Live launch · Evol, Cape Town', 2257);
const live: LibraryTrack[] = [
  videoRecording('dr_7uFEfYYw', 'FRNGE B2B Odous @ Bored & Distorted Fest II', 'FRNGE & Odous · DISTORTION BOREDOM', 1902),
  launchSet,
  videoRecording('3pbho5rzRjY', 'Bored & Distorted Festival Set', 'FRNGE', 1709),
  ...radioSets
];
const launch: LibraryTrack[] = [launchSet,
  videoRecording('rQfGVtiQwxs', 'Odous at Chamber Collective & CHAOS!', 'Odous · Evol, Cape Town', 5116),
  videoRecording('GiuhFMsV85s', 'Rosie Parade at Chamber Collective & CHAOS!', 'Rosie Parade · Evol, Cape Town', 3847),
  videoRecording('jKe9jzjeNbI', 'Tactix B2B Damage at Chamber Collective & CHAOS!', 'Tactix & Damage · Evol, Cape Town', 5345),
  videoRecording('-ZnAPssfGhs', 'Tonii Polonii at Chamber Collective & CHAOS!', 'Tonii Polonii · Evol, Cape Town', 3690)
];
const films: LibraryTrack[] = selected.folders!.flatMap(group => recordings(group).filter(file => file.media === 'YouTube')
  .map(file => ({ ...file, name: file.playerTitle ?? group.name, artist: group.detail ?? group.name, video: true,
    cover: group.slug === 'dissipate' ? '/work/dissipate.webp' : sources[file.href]?.cover })));
const studio: LibraryTrack[] = [
  videoRecording('WrKoUKdgilg', 'Baauer Bop Battle · Week 6 track breakdown', 'FRNGE · Studio', 1251),
  videoRecording('A8MpvT_IX80', 'Jamming with Maschine MK3', 'FRNGE · Studio performance', 219),
  videoRecording('EbrzNopJro8', 'MOTION / / short', 'Film and music by FRNGE', 62),
  videoRecording('YVaK5PquJwU', 'JANUARY / video diary', 'Music by FRNGE', 93),
  videoRecording('qSunosy0sGk', 'Pineapples Don’t Go on Pizza', 'Buli · FRNGE artist interview', 741)
];
const videos: LibraryTrack[] = [
  videoRecording('_qNtj1VYodM', 'Let There Be Ghosts', 'FRNGE feat. Killian Black · Chamber Collective', 251),
  videoRecording('4b1eMJOavpM', 'A NEW CHAT, IS A PERSON', 'trxstxssx · Co-directed and edited by FRNGE', 239),
  videoRecording('Q7mZKVzS7kk', 'On My Way', 'FRNGE', 215),
  videoRecording('8EfGkfIQG_g', 'I Sleep With The Light On', 'FRNGE', 267),
  videoRecording('txPsPUpdNig', 'Takalani Sesame Seed', 'FRNGE', 282),
  { name: 'group chat', artist: 'FRNGE, Tzara & trxstxssx', href: youtube('TZ1c8vktxIU'),
  media: 'YouTube', video: true, cover: sources[youtube('TZ1c8vktxIU')]?.cover }];
export const collections = { Songs: songs, 'Radio shows': broadcasts, 'Live sets': live, 'Music videos': videos,
  Films: films, 'FRNGE features': features, 'Screen work': [...films, ...videos, ...earToEar, ...studio], 'You’ll Live launch': launch };
export type Section = 'Releases' | keyof typeof collections;

const index = new Map([...songs, ...broadcasts, ...live, ...films, ...videos, ...launch, ...studio].map(item => [item.href, item]));
export const allRecordings = [...index.values()];
export function resolveRecording(file: Recording): LibraryTrack {
  return index.get(file.href) ?? { ...file, name: file.playerTitle ?? file.name, artist: file.detail ?? 'FRNGE' };
}
export function duration(seconds?: number) {
  return seconds !== undefined && Number.isFinite(seconds) ? Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0') : '';
}
