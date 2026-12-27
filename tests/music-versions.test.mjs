import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';

function load(filename) {
  return JSON.parse(readFileSync(new URL('../content/music/' + filename, import.meta.url), 'utf8'));
}
const releases = load('expanded-releases.json');
const tracks = [...releases, ...Object.values(load('release-tracks.json'))].flatMap(release => release.tracks);

test('each release track declares one version independently of collaboration credits', () => {
  for (const track of tracks) {
    assert.ok(['Original', 'Edit', 'Remix', 'Flip'].includes(track.kind), track.name);
    if (track.collaboration !== undefined) assert.equal(typeof track.collaboration, 'boolean', track.name);
  }
});

test('mixed releases retain the artist’s per-track version credits', () => {
  const changed = releases.find(item => item.name === 'SONGS I CHANGED - VOL 1').tracks;
  assert.equal(changed.find(item => item.name.includes('COBRAH')).kind, 'Remix');
  assert.equal(changed.find(item => item.name.includes('Claws')).kind, 'Edit');
  assert.equal(changed.find(item => item.name.includes('IC3PEAK')).kind, 'Flip');
  const ytmp3 = releases.find(item => item.name === 'YTMP3 Edits').tracks;
  assert.deepEqual(ytmp3.map(item => item.kind), ['Edit', 'Edit', 'Original']);
  const ghosts = tracks.find(item => item.name.startsWith('Let There Be Ghosts'));
  assert.deepEqual([ghosts.kind, ghosts.collaboration], ['Original', true]);
});

test('release credits are keyed to the edition and distinguish dates from recording rights', () => {
  const notes = load('release-credits.json');
  const urls = [...Object.keys(load('release-tracks.json')), ...releases.map(item => item.href)];
  assert.deepEqual(Object.keys(notes).sort(), [...new Set(urls)].sort());
  for (const [url, credit] of Object.entries(notes)) {
    assert.equal(new Date(credit.released).toISOString().slice(0, 10), credit.released, url);
    if (credit.rights) assert.ok(credit.rightsSource, url);
  }
  const soft = notes['https://occhiolismrecords.bandcamp.com/album/soft-colours'];
  assert.deepEqual([soft.released, soft.digitalDate], ['2019-09-05', '2019-08-30']);
  const pubg = notes['https://distortionboredom.bandcamp.com/track/pubg-money'];
  assert.equal(pubg.people[0].role, 'Contributors');
  assert.equal(pubg.people[0].names.split(', ').length, 9);
});
