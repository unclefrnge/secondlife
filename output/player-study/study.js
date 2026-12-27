import '@player.style/winamp';
import { tracks } from '../../lib/config';
import { getTrackAudioUrl } from '../../lib/audio';
import { paintWallpaper } from '../../components/welcome/wallpapers';
import pixel from '../../public/fonts/GeistPixel-Square.woff2';
import plex from '../../public/fonts/IBMPlexSans-Regular.woff2';
import folderIcon from '../../public/icons/breeze/folder.svg';
import fileIcon from '../../public/icons/breeze/text-x-generic.svg';
import playerIcon from '../../public/icons/breeze/media-playback-start.svg';

const byId = (id) => document.getElementById(id);
const audio = byId('audio');
const player = byId('player');
const album = {
  name: 'Second Life',
  artist: 'FRNGE',
  tracks: [...tracks].sort((a, b) => a.order - b.order).map(track => ({
    name: track.audioFile, title: track.title, url: getTrackAudioUrl(track)
  }))
};
let localFolder = null;
let browsing = album;
let playing = null;
let index = -1;
let selection = 0;
let status = 'ready';

for (const [name, uri] of [['Chamber Pixel', pixel], ['Chamber Plex', plex]]) {
  const face = new FontFace(name, 'url(' + uri + ')');
  document.fonts.add(face);
  face.load().catch(() => {});
}
for (const [key, uri] of [['--folder', folderIcon], ['--file', fileIcon], ['--player-icon', playerIcon]]) {
  document.documentElement.style.setProperty(key, 'url("' + uri.replaceAll('"', '%22') + '")');
}
function drawWallpaper() {
  const canvas = byId('wallpaper');
  canvas.width = Math.ceil(innerWidth / 4);
  canvas.height = Math.ceil(innerHeight / 4);
  paintWallpaper.reeds(canvas.getContext('2d'), canvas.width, canvas.height, 0.2);
}
drawWallpaper();
window.addEventListener('resize', drawWallpaper);

function item(button) {
  const li = document.createElement('li');
  li.append(button);
  return li;
}
function showFiles() {
  byId('folder-name').textContent = browsing?.name ?? 'releases';
  byId('root').disabled = !browsing;
  byId('crumb').textContent = browsing ? ' / ' + browsing.name : '';
  const folders = [album, localFolder].filter(Boolean);
  const contents = browsing?.tracks ?? folders;
  byId('folder-info').textContent = contents.length + (browsing ? (contents.length === 1 ? ' file' : ' files') : (contents.length === 1 ? ' folder' : ' folders'));
  byId('entries').replaceChildren(...contents.map((entry, idx) => {
    const button = document.createElement('button');
    button.className = 'row';
    const glyph = document.createElement('span');
    glyph.className = browsing ? 'file-icon' : 'folder-icon';
    glyph.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = entry.name;
    button.append(glyph, label);
    if (browsing && playing === browsing && index === idx) {
      button.setAttribute('aria-current', 'true');
      const current = document.createElement('small');
      current.textContent = 'selected';
      button.append(current);
    }
    button.onclick = () => {
      if (browsing) openTrack(browsing, idx, true);
      else {
        browsing = entry;
        showFiles();
        byId('entries').querySelector('button')?.focus();
      }
    };
    return item(button);
  }));
}
function showQueue() {
  byId('queue-count').textContent = '(' + playing.tracks.length + ')';
  byId('queue-list').replaceChildren(...playing.tracks.map((track, idx) => {
    const button = document.createElement('button');
    button.textContent = String(idx + 1).padStart(2, '0') + '　' + track.title;
    if (idx === index) button.setAttribute('aria-current', 'true');
    button.onclick = () => {
      openTrack(playing, idx, false);
      byId('queue-list').querySelector('[aria-current]')?.focus();
    };
    return item(button);
  }));
}
function reveal() {
  player.hidden = false;
  byId('restore').hidden = true;
  byId('player-title').focus({ preventScroll: true });
  if (matchMedia('(max-width: 700px)').matches) player.scrollIntoView({ block: 'start' });
}
function notice(message) {
  byId('notice').hidden = !message;
  byId('notice').textContent = message;
}
async function startAudio() {
  const token = selection;
  try { await audio.play(); }
  catch (error) {
    if (token === selection && error.name === 'NotAllowedError') notice('Press play to start the track.');
  }
}
function openTrack(folder, idx, openWindow) {
  selection++;
  playing = folder;
  index = idx;
  const track = folder.tracks[idx];
  byId('release').textContent = [folder.artist, folder.name].filter(Boolean).join(' / ');
  byId('position').textContent = (idx + 1) + ' / ' + folder.tracks.length;
  byId('track').textContent = byId('classic-track').textContent = track.title;
  byId('prev').disabled = idx === 0;
  byId('next').disabled = idx === folder.tracks.length - 1;
  notice('');
  status = 'loading';
  audio.src = track.url;
  updateClock();
  showFiles();
  showQueue();
  if (openWindow) reveal();
  startAudio();
}
function time(seconds) {
  const value = Math.floor(seconds);
  return Math.floor(value / 60) + ':' + String(value % 60).padStart(2, '0');
}
function updateClock() {
  byId('elapsed').textContent = time(audio.currentTime || 0);
  byId('total').textContent = Number.isFinite(audio.duration) ? '/ ' + time(audio.duration) : '';
  byId('state').textContent = status;
}
function returnToFiles() {
  const row = byId('entries').querySelector('[aria-current], button');
  row?.focus({ preventScroll: true });
}
byId('root').onclick = () => {
  browsing = null;
  showFiles();
  byId('entries').querySelector('button')?.focus();
};
byId('restore').onclick = reveal;
byId('min').onclick = () => {
  player.hidden = true;
  byId('restore').hidden = false;
  byId('restore').focus();
};
byId('close').onclick = () => {
  selection++;
  playing = null;
  index = -1;
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  player.hidden = true;
  byId('restore').hidden = true;
  showFiles();
  returnToFiles();
};
byId('prev').onclick = () => { if (index > 0) openTrack(playing, index - 1, false); };
byId('next').onclick = () => { if (playing && index + 1 < playing.tracks.length) openTrack(playing, index + 1, false); };
byId('skin').onchange = (event) => {
  const classic = event.target.value === 'classic';
  const resume = !audio.paused && !audio.ended;
  const parent = byId(classic ? 'winamp' : 'deck');
  if (parent.moveBefore) parent.moveBefore(audio, null);
  else parent.append(audio);
  byId('classic').hidden = !classic;
  byId('chamber').hidden = classic;
  if (resume) startAudio();
};
byId('pick').onclick = () => byId('local').click();
byId('local').onchange = (event) => {
  const files = [...event.target.files];
  if (!files.length) return;
  const oldFolder = localFolder;
  localFolder = {
    name: 'local files',
    tracks: files.map(file => ({ name: file.name, title: file.name.replace(/\.[^.]+$/, ''), url: URL.createObjectURL(file) }))
  };
  browsing = localFolder;
  if (playing && playing === oldFolder) openTrack(localFolder, 0, true);
  else showFiles();
  oldFolder?.tracks.forEach(track => URL.revokeObjectURL(track.url));
  event.target.value = '';
};
for (const type of ['loadedmetadata', 'durationchange', 'timeupdate']) audio.addEventListener(type, updateClock);
for (const [type, label] of [['playing', 'playing'], ['pause', 'paused'], ['waiting', 'buffering']]) {
  audio.addEventListener(type, () => {
    if (!playing || audio.error) return;
    status = label;
    if (type === 'playing') notice('');
    updateClock();
  });
}
audio.addEventListener('ended', () => {
  if (!playing) return;
  if (index + 1 < playing.tracks.length) openTrack(playing, index + 1, false);
  else { status = 'finished'; updateClock(); }
});
audio.addEventListener('error', () => {
  if (!playing || !audio.getAttribute('src')) return;
  status = 'unavailable';
  notice('This file could not play. Select the file again to retry, or open local audio.');
  updateClock();
});
showFiles();
