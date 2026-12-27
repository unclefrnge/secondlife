// The desk owns persistent saves. This sandbox sees only its own game's keys.
(() => {
  const channel = new MessageChannel();
  const port = channel.port1;
  const outputs = new Map();
  const values = new Map();
  const pending = new Map();
  let nextId = 0;
  let front = false;
  let sound = false;
  let speaker;
  let persistent = true;
  let pendingImport;
  let resolveReady;
  const ready = new Promise(resolve => { resolveReady = resolve; });

  function resume() {
    if (!api.audible) return;
    for (const context of outputs.keys()) {
      if (context.state === 'suspended' || context.state === 'interrupted') context.resume().catch(() => {});
    }
  }
  function sync() {
    for (const [context, gain] of outputs) {
      if (context.state === 'closed') outputs.delete(context);
      else gain.gain.value = api.audible ? 1 : 0;
    }
    if (speaker) {
      speaker.setAttribute('aria-pressed', String(sound));
      speaker.title = sound ? 'Mute game sound' : 'Turn on game sound';
    }
    window.dispatchEvent(new Event('chamberstatechange'));
    resume();
  }
  const api = window.chamberGame = {
    ready,
    get active() { return front && !document.hidden; },
    get audible() { return sound && this.active; },
    get pendingImport() { return pendingImport; },
    modal(open) { port.postMessage({ type: 'modal', open }); },
    tryImport(value) { port.postMessage({ type: 'try-import', value }); },
    get persistent() { return persistent; },
    read(key) { return values.get(key) ?? null; },
    write(key, value) {
      if (value !== null && values.get(key) === value) return this.flush();
      if (value === null) values.delete(key);
      else values.set(key, value);
      const id = ++nextId;
      const saved = new Promise(resolve => pending.set(id, resolve));
      port.postMessage({ type: 'save', key, value, id });
      return saved;
    },
    flush() {
      // Acknowledgements on the same MessagePort arrive in write order.
      if (!pending.size) return Promise.resolve();
      const id = nextId;
      const previous = pending.get(id);
      return new Promise(resolve => pending.set(id, () => { previous(); resolve(); }));
    },
    output(context) {
      if (!outputs.has(context)) {
        const gain = context.createGain();
        gain.connect(context.destination);
        gain.gain.value = this.audible ? 1 : 0;
        outputs.set(context, gain);
      }
      return outputs.get(context);
    }
  };
  port.onmessage = ({ data }) => {
    if (data.type === 'import-ready') { location.reload(); return; }
    if (data.type === 'saved') {
      if (!data.persistent && persistent) {
        persistent = false;
        window.dispatchEvent(new Event('chamberstoragechange'));
      }
      pending.get(data.id)?.();
      pending.delete(data.id);
      return;
    }
    if (data.type === 'init') {
      for (const [key, value] of Object.entries(data.values)) values.set(key, value);
      persistent = data.persistent;
      pendingImport = data.pendingImport;
      resolveReady();
    }
    front = data.active === true;
    sound = data.sound === true;
    sync();
  };
  document.addEventListener('DOMContentLoaded', () => {
    const controls = document.createElement('div');
    controls.className = 'chamber-sound-bar';
    speaker = document.createElement('button');
    speaker.type = 'button';
    speaker.setAttribute('aria-label', 'Game sound');
    speaker.setAttribute('aria-pressed', String(sound));
    speaker.title = sound ? 'Mute game sound' : 'Turn on game sound';
    speaker.innerHTML = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M2 7h3l5-4v14l-5-4H2z" fill="currentColor"/><g stroke="currentColor" stroke-width="1.6"><path class="off" d="m13 7.5 5 5m0-5-5 5"/><path class="on" d="M13 6.5a5 5 0 0 1 0 7m2.5-9.5a8.5 8.5 0 0 1 0 12"/></g></svg>';
    // Keep a speaker tap or keypress out of the game's input handlers.
    for (const event of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'keydown', 'keyup']) {
      speaker.addEventListener(event, e => e.stopPropagation());
    }
    speaker.addEventListener('click', e => {
      e.stopPropagation();
      sound = !sound;
      sync();
      port.postMessage({ type: 'sound', enabled: sound });
    });
    controls.append(speaker);
    document.body.append(controls);
  });
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('pointerdown', resume, true);
  document.addEventListener('keydown', resume, true);
  if (parent !== window && location.hash) {
    parent.postMessage({ type: 'chamber-connect', nonce: location.hash.slice(1) }, location.origin, [channel.port2]);
  } else if (parent === window) {
    const game = location.pathname.split('/')[2];
    location.replace('/games/' + encodeURIComponent(game) + location.search);
  }
})();
