/* SPDX-License-Identifier: MPL-2.0 */
var AudioEngine = (() => {
  const tracks = { background: null, event: null };
  const playing = new Map();
  const effects = new Set();
  const cache = new Map();
  const pending = new Map();
  const maxBytes = 6 * 1024 * 1024;
  let bytes = 0;
  let context, master, volume = 1, backgroundVolume = 1, generation = 0;

  function ramp(param, value, seconds) {
    const now = context.currentTime;
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    param.linearRampToValueAtTime(value, now + seconds);
  }
  function resume() {
    if (!chamberGame.audible) return;
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    if (!context) {
      context = new Audio();
      master = context.createGain();
      master.gain.value = volume;
      master.connect(chamberGame.output(context));
    }
    if (context.state !== 'running') context.resume().catch(() => {});
  }
  function bufferFor(src) {
    const hit = cache.get(src);
    if (hit) {
      cache.delete(src);
      cache.set(src, hit);
      return Promise.resolve(hit);
    }
    if (pending.has(src)) return pending.get(src).promise;
    const controller = new AbortController();
    const promise = fetch(src, { signal: controller.signal, credentials: 'omit' })
      .then(response => { if (!response.ok) throw Error('Audio unavailable'); return response.arrayBuffer(); })
      .then(data => context.decodeAudioData(data))
      .then(buffer => {
        if (controller.signal.aborted) return null;
        const size = buffer.length * buffer.numberOfChannels * 4;
        if (size <= maxBytes) {
          while (bytes + size > maxBytes) {
            const key = cache.keys().next().value;
            const oldest = cache.get(key);
            bytes -= oldest.length * oldest.numberOfChannels * 4;
            cache.delete(key);
          }
          cache.set(src, buffer);
          bytes += size;
        }
        return buffer;
      }).catch(() => null).finally(() => {
        if (pending.get(src)?.controller === controller) pending.delete(src);
      });
    pending.set(src, { controller, promise });
    return promise;
  }
  function stopTrack(kind, seconds) {
    const entry = playing.get(kind);
    if (!entry) return;
    playing.delete(kind);
    ramp(entry.gain.gain, 0, seconds);
    entry.source.stop(context.currentTime + seconds);
  }
  function updateBackground(seconds) {
    const entry = playing.get('background');
    if (entry) ramp(entry.gain.gain, tracks.event ? 0.2 : backgroundVolume, seconds);
  }
  async function startTrack(kind) {
    const track = tracks[kind];
    if (!track || !chamberGame.audible || !context || playing.get(kind)?.track === track) return;
    const buffer = await bufferFor(track.src);
    if (!buffer || tracks[kind] !== track || !chamberGame.audible || playing.get(kind)?.track === track) return;
    const seconds = kind === 'event' ? 2 : 1;
    stopTrack(kind, seconds);
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    source.loop = true;
    source.connect(gain).connect(master);
    gain.gain.value = 0;
    source.onended = () => { source.disconnect(); gain.disconnect(); };
    playing.set(kind, { track, source, gain });
    source.start(0, ((performance.now() - track.since) / 1000) % buffer.duration);
    ramp(gain.gain, kind === 'background' ? (tracks.event ? 0.2 : backgroundVolume) : 1, seconds);
  }
  function setTrack(kind, src) {
    tracks[kind] = { src, since: performance.now() };
    if (kind === 'event') updateBackground(2);
    startTrack(kind);
  }
  function silence() {
    generation++;
    for (const { controller } of pending.values()) controller.abort();
    pending.clear();
    for (const kind of playing.keys()) stopTrack(kind, 0);
    for (const entry of effects) entry.stop();
    effects.clear();
    cache.clear();
    bytes = 0;
  }
  function sync() {
    if (!chamberGame.audible) { silence(); return; }
    resume();
    startTrack('background');
    startTrack('event');
  }
  return {
    init() {
      window.addEventListener('chamberstatechange', sync);
      window.addEventListener('pagehide', silence);
      window.addEventListener('pageshow', sync);
      sync();
    },
    isAudioContextRunning() { return context?.state === 'running'; },
    tryResumingAudioContext: resume,
    playBackgroundMusic(src) { setTrack('background', src); },
    playEventMusic(src) { setTrack('event', src); },
    stopEventMusic() { tracks.event = null; stopTrack('event', 2); updateBackground(2); },
    async playSound(src) {
      if (!chamberGame.audible || !context) return;
      const ticket = generation;
      const buffer = await bufferFor(src);
      if (!buffer || ticket !== generation || [...effects].some(source => source.buffer === buffer)) return;
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(master);
      source.onended = () => { effects.delete(source); source.disconnect(); };
      effects.add(source);
      source.start();
    },
    setBackgroundMusicVolume(value = 1, seconds = 1) { backgroundVolume = value; updateBackground(seconds); },
    setMasterVolume(value = 1, seconds = 1) { volume = value; if (master) ramp(master.gain, value, seconds); }
  };
})();
