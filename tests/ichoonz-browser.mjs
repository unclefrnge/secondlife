import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
// Use the project's local preview-audio overrides and an externally installed Playwright.
const { chromium, webkit } = await import(process.env.ICHOONZ_PLAYWRIGHT_MODULE ?? 'playwright');
const base = process.env.ICHOONZ_BASE_URL ?? 'http://localhost:3100/music';
const output = process.env.ICHOONZ_TEST_OUTPUT ?? 'output/playwright/ichoonz';
await mkdir(output, { recursive: true });

function tone(frequency) {
  const sampleRate = 16000,
    samples = sampleRate * 30;
  const buffer = Buffer.alloc(44 + samples * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(buffer.length - 8, 4);
  buffer.write('WAVEfmt ', 8);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(samples * 2, 40);
  for (let i = 0; i < samples; i++)
    buffer.writeInt16LE(Math.round(240 * Math.sin((2 * Math.PI * frequency * i) / sampleRate)), 44 + i * 2);
  return buffer;
}
const fixtures = new Map([
  ['/preview-audio/transport-a.wav', tone(330)],
  ['/preview-audio/transport-b.wav', tone(440)],
]);
async function fixtureRoute(route) {
  const url = new URL(route.request().url());
  if (url.origin !== new URL(base).origin) return route.abort();
  const body = fixtures.get(url.pathname);
  if (!body) return route.continue();
  const range = route
    .request()
    .headers()
    .range?.match(/^bytes=(\d+)-(\d*)$/);
  if (!range) return route.fulfill({ contentType: 'audio/wav', body, headers: { 'accept-ranges': 'bytes' } });
  const start = Number(range[1]),
    end = Math.min(range[2] ? Number(range[2]) : body.length - 1, body.length - 1);
  return route.fulfill({
    status: 206,
    contentType: 'audio/wav',
    body: body.subarray(start, end + 1),
    headers: { 'accept-ranges': 'bytes', 'content-range': `bytes ${start}-${end}/${body.length}` },
  });
}
const engines = [
  ['chrome', () => chromium.launch({ channel: 'chrome', headless: true })],
  ['webkit', () => webkit.launch({ headless: true })],
];
for (const [name, launch] of engines) {
  const browser = await launch();
  try {
    for (const [width, phone, landscape] of name === 'chrome'
      ? [
          [320, false],
          [390, false],
          [640, false],
          [641, false],
          [768, false],
          [1024, false],
          [320, true],
          [390, true],
          [640, false, true],
        ]
      : [
          [390, true],
          [1024, false],
        ]) {
      const page = await browser.newPage({
        viewport: { width: phone ? width : landscape ? 844 : 1440, height: landscape ? 390 : 850 },
        reducedMotion: 'reduce',
      });
      page.on('pageerror', (error) => console.log('PAGE ERROR', error.message));
      await page.route('**/*', fixtureRoute);
      await page.goto(base, { waitUntil: 'domcontentloaded', timeout: 60000 });
      const frame = page.locator('[data-work-window=music]');
      const key = page.locator('[data-play-key]');
      const group = page.getByRole('group', { name: 'Now playing controls' });
      const pane = page.locator('[class*="library-module"][class*="browser"]');
      const volume = group.getByRole('slider', { name: 'Volume' });
      await key.waitFor({ timeout: 60000 });
      await page.waitForTimeout(1200);
      const resize = async () => {
        if (!phone)
          await frame.evaluate((el, w) => {
            const library = el.querySelector('[data-mini]');
            el.style.width =
              w + el.getBoundingClientRect().width - library.getBoundingClientRect().width + 'px';
          }, width);
      };
      await resize();
      await page.waitForTimeout(150);
      const actualWidth = await page
        .locator('[data-mini]')
        .evaluate((el) => el.getBoundingClientRect().width);
      if (!phone)
        assert.ok(Math.abs(actualWidth - width) <= 1, `container width ${actualWidth} expected ${width}`);
      const position = async () => {
        const k = await key.boundingBox(),
          f = await frame.boundingBox();
        return {
          x: k.x + k.width / 2 - f.x,
          y: k.y + k.height / 2 - f.y,
          bottom: f.y + f.height - k.y - k.height / 2,
          width: f.width,
        };
      };
      await key.evaluate((el) => {
        window.originalTransportKey = el;
      });
      const anchor = await position();
      assert.equal(await volume.isVisible(), true);
      assert.equal(await volume.isEnabled(), true);
      await volume.fill('0.36');
      const anchored = async (label) => {
        const now = await position();
        assert.ok(
          Math.abs(now.x - anchor.x) <= 1 && Math.abs(now.y - anchor.y) <= 1,
          `${name} ${width} ${label}: ${JSON.stringify(anchor)} -> ${JSON.stringify(now)}`,
        );
        assert.equal(await key.count(), 1);
        assert.equal(await key.evaluate((el) => el === window.originalTransportKey), true);
      };
      await page.getByRole('button', { name: 'Open release ALSO', exact: true }).click();
      await anchored('release');
      await key.click();
      await page.waitForFunction(
        () => {
          const a = document.querySelector('audio');
          return a && !a.paused && a.currentTime > 0.2;
        },
        undefined,
        { timeout: 15000 },
      );
      await anchored('playing');
      await page.waitForFunction(() => Math.abs(document.querySelector('audio').volume - 0.36) < 0.001);
      await volume.fill('0.62');
      await page.waitForFunction(() => Math.abs(document.querySelector('audio').volume - 0.62) < 0.001);
      await key.focus();
      await pane.evaluate((el) => (el.scrollTop = el.scrollHeight));
      await anchored('scroll');
      assert.equal(await key.evaluate((el) => el === document.activeElement), true);
      await pane.evaluate((el) => (el.scrollTop = 0));
      await anchored('return');
      if ((phone && width === 390) || width === 1024)
        await page.screenshot({ path: `${output}/after-${name}-${width}.png` });
      const songs = page.getByRole('button', { name: 'Songs', exact: true });
      if (!(await songs.isVisible())) {
        await page.getByRole('button', { name: 'Back', exact: true }).click();
        await page.getByRole('button', { name: 'Library menu' }).click();
      }
      await songs.click();
      await anchored('songs');
      assert.equal(await page.getByRole('button', { name: 'Play Songs', exact: true }).isVisible(), true);
      assert.equal(
        await page.getByRole('button', { name: 'Pause Brown Tint', exact: true }).isVisible(),
        true,
      );
      await page.getByRole('searchbox', { name: 'Search library' }).fill('zzzz-no-such-track');
      await anchored('no results while playing');
      await group.getByRole('button', { name: /View queue/ }).click();
      await anchored('queue');
      await key.click();
      const paused = await page.locator('audio').evaluate((a) => a.currentTime);
      await page.waitForTimeout(350);
      assert.equal(await page.locator('audio').evaluate((a) => a.paused), true);
      assert.ok(Math.abs((await page.locator('audio').evaluate((a) => a.currentTime)) - paused) < 0.1);
      await page.getByRole('button', { name: 'Switch to mini player' }).click();
      await page.locator('[data-mini-player=true]').waitFor();
      if (!phone) await frame.evaluate((el) => el.style.removeProperty('width'));
      await page.waitForTimeout(150);
      const mini = await position();
      assert.equal(await volume.isVisible(), true);
      assert.ok(Math.abs(mini.x - mini.width / 2) <= 1, `mini anchor ${JSON.stringify(mini)}`);
      await key.click();
      await page.waitForFunction(
        (t) => {
          const a = document.querySelector('audio');
          return a && !a.paused && a.currentTime > t + 0.1;
        },
        paused,
        { timeout: 8000 },
      );
      const miniPlaying = await position();
      assert.equal(await volume.inputValue(), '0.62');
      assert.ok(
        Math.abs(mini.x - miniPlaying.x) <= 1 && Math.abs(mini.y - miniPlaying.y) <= 1,
        `mini ${JSON.stringify(mini)} -> ${JSON.stringify(miniPlaying)}`,
      );
      await key.click();
      await page.getByRole('button', { name: 'Enlarge player' }).click();
      await page.locator('[data-mini=false]').waitFor();
      await page.waitForTimeout(150);
      await resize();
      await page.waitForTimeout(150);
      await page.getByRole('searchbox', { name: 'Search library' }).fill('zzzz-another-no-such-track');
      await anchored('search');
      assert.equal(await key.isEnabled(), true);
      await key.click();
      await page.waitForFunction(() => !document.querySelector('audio').paused);
      await group.getByRole('button', { name: /Now playing:/ }).click();
      await anchored('now');
      await group.getByRole('button', { name: 'Next recording' }).click();
      await page.waitForFunction(
        () =>
          document.querySelector('audio')?.src.includes('transport-b.wav') &&
          !document.querySelector('audio').paused,
      );
      assert.equal(await page.locator('audio').count(), 1);
      await frame.getByRole('button', { name: /Close/ }).first().click();
      await page.waitForFunction(() => !document.querySelector('audio'));
      console.log('PASS', name, { width, actualWidth, phone, landscape }, anchor, 'pause', paused.toFixed(2));
      await page.close();
    }
  } finally {
    await browser.close();
  }
}

// Exercise delayed provider callbacks independently of external network timing.
const fakeSoundCloud = `window.testWidgets = [];
window.SC = { Widget() {
  const handlers = {}, saved = {};
  const widget = {
    plays: 0, pauses: 0, volume: 100,
    bind(name, callback) { handlers[name] = saved[name] = callback; },
    unbind(name) { delete handlers[name]; },
    getDuration(callback) { callback(120000); },
    play() { this.plays++; },
    pause() { this.pauses++; handlers.pause?.({}); },
    seekTo() {}, setVolume(value) { this.volume = value; },
    emit(name, data = {}, stale = false) { (stale ? saved : handlers)[name]?.(data); }
  };
  window.testWidgets.push(widget);
  return widget;
}};`;

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 850 }, reducedMotion: 'reduce' });
  await page.route('**/*', fixtureRoute);
  await page.route('https://w.soundcloud.com/player/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<html></html>' }),
  );
  await page.route('https://w.soundcloud.com/player/api.js', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: fakeSoundCloud }),
  );
  // Install the bridge directly so the iframe route never depends on script scheduling.
  await page.addInitScript(fakeSoundCloud);
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  const key = page.locator('[data-play-key]');
  const search = page.getByRole('searchbox', { name: 'Search library' });
  const controls = page.getByRole('group', { name: 'Now playing controls' });
  const label = () => key.getAttribute('aria-label');
  await key.waitFor();
  await page.waitForTimeout(1500);
  await search.fill('Not Bad');
  await page.getByRole('button', { name: /^Play not bad$/i }).click();
  await page.waitForFunction(() => window.testWidgets.length === 1);
  await page.evaluate(() => window.testWidgets[0].emit('ready'));
  await page.evaluate(() => window.testWidgets[0].emit('play'));
  assert.equal(await label(), 'Cancel start of recording');
  await page.evaluate(() => window.testWidgets[0].emit('pause'));
  await key.click();
  await page.waitForTimeout(250);
  assert.equal(await label(), 'Play recording');
  assert.equal(await page.evaluate(() => window.testWidgets[0].plays), 1);
  await key.click();
  await page.waitForFunction(() => window.testWidgets.length === 2);
  await page.evaluate(() => window.testWidgets[1].emit('ready'));
  await search.fill('my oh my');
  await page
    .getByRole('button', { name: /^Play my oh my$/i })
    .last()
    .click();
  await page.waitForFunction(() => window.testWidgets.length === 3);
  await page.evaluate(() => window.testWidgets[1].emit('error', {}, true));
  await page.evaluate(() => window.testWidgets[1].emit('playProgress', { currentPosition: 5000 }, true));
  assert.equal(await label(), 'Cancel start of recording');
  await page.evaluate(() => {
    const widget = window.testWidgets[2];
    widget.emit('ready');
    widget.emit('pause');
    widget.emit('pause');
  });
  await page.waitForFunction(
    () => document.querySelector('[data-play-key]').getAttribute('aria-label') === 'Play recording',
  );
  assert.equal(await page.locator('iframe[data-provider=SoundCloud]').isVisible(), true);
  await page.evaluate(() => {
    const widget = window.testWidgets[2];
    widget.emit('play');
    widget.emit('playProgress', { currentPosition: 1000 });
  });
  await page.waitForFunction(
    () => document.querySelector('[data-play-key]').getAttribute('aria-label') === 'Pause recording',
  );
  assert.equal(await page.evaluate(() => window.testWidgets[2].plays), 1);
  await controls.getByRole('slider', { name: 'Volume' }).fill('0.4');
  assert.equal(await page.evaluate(() => window.testWidgets[2].volume), 40);
  await page
    .getByRole('button', { name: /^Pause my oh my$/i })
    .last()
    .click();
  assert.equal(await label(), 'Play recording');
  await page.getByRole('button', { name: 'Switch to mini player' }).click();
  await page.locator('[data-mini-player=true]').waitFor();
  await key.click();
  await page.evaluate(() => window.testWidgets[2].emit('playProgress', { currentPosition: 1500 }));
  await page.waitForFunction(
    () => document.querySelector('[data-play-key]').getAttribute('aria-label') === 'Pause recording',
  );
  assert.equal(await page.evaluate(() => window.testWidgets[2].plays), 2);
  await page.getByRole('button', { name: 'Enlarge player' }).click();
  await controls.getByRole('button', { name: /View queue/ }).click();
  await page.evaluate(() => window.testWidgets[2].emit('error'));
  await page.waitForFunction(
    () => document.querySelector('[data-play-key]').getAttribute('aria-label') === 'Retry recording',
  );
  await key.click();
  await page.waitForFunction(() => window.testWidgets.length === 4);
  await page.evaluate(() => window.testWidgets[3].emit('ready'));
  assert.equal(await page.evaluate(() => window.testWidgets[3].plays), 1);
  console.log(
    'PASS deterministic SoundCloud start, cancellation, stale callbacks, native gesture, pause, mini resume and retry',
  );
  await page.close();
} finally {
  await browser.close();
}

const navigationBrowser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await navigationBrowser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  await page.route('**/*', fixtureRoute);
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  const key = page.locator('[data-play-key]');
  const toolbar = page.getByRole('group', { name: 'Now playing controls' });
  const pane = page.locator('[class*="library-module"][class*="browser"]');
  await key.waitFor();
  await page.waitForTimeout(1200);
  await page.getByRole('button', { name: 'Open release ALSO' }).click();
  const add = page.getByRole('button', { name: 'Add to queue: Brown Tint' });
  await add.click();
  await add.click();
  await page.getByRole('button', { name: 'Add to queue: Entourage of Digital Messages' }).click();
  assert.equal(await page.locator('audio').count(), 0);
  await toolbar.getByRole('button', { name: 'View queue, 3 upcoming' }).click();
  const upNext = page.getByRole('region', { name: 'Up next' });
  assert.equal(await upNext.getByRole('listitem').count(), 3);
  await upNext.getByRole('button', { name: 'Remove from queue: Brown Tint' }).first().click();
  assert.equal(await upNext.getByRole('listitem').count(), 2);
  await key.click();
  await page.waitForFunction(
    () =>
      document.querySelector('audio')?.src.includes('transport-a.wav') &&
      !document.querySelector('audio').paused,
  );
  await toolbar.getByRole('button', { name: /Now playing:/ }).click();
  await toolbar.getByRole('slider', { name: 'Seek recording' }).fill('12');
  await page.waitForFunction(() => document.querySelector('audio')?.currentTime >= 11.9);
  await key.click();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  assert.equal(await page.getByRole('region', { name: 'Queue', exact: true }).isVisible(), true);
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  assert.equal(await page.getByRole('heading', { name: 'ALSO', exact: true }).isVisible(), true);
  await pane.evaluate((el) => {
    el.scrollTop = 350;
  });
  const offset = await pane.evaluate((el) => el.scrollTop);
  await toolbar.getByRole('button', { name: /Now playing:/ }).click();
  await toolbar.getByRole('button', { name: /View queue/ }).click();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  assert.equal(await page.getByRole('region', { name: 'Current recording' }).isVisible(), true);
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  assert.ok(Math.abs((await pane.evaluate((el) => el.scrollTop)) - offset) <= 1);
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  assert.equal(await page.getByRole('button', { name: 'Open release ALSO' }).isVisible(), true);
  console.log('PASS idle queue duplicates, removal, seek and Back history with scroll restoration');
  await page.close();
} finally {
  await navigationBrowser.close();
}

// Bandcamp's real control must occupy the reserved key, without reloading the active frame.
const nativeBrowser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  for (const width of [1200, 390]) {
    const page = await nativeBrowser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
    await page.route('**/*', fixtureRoute);
    await page.route('https://bandcamp.com/EmbeddedPlayer/**', (route) =>
      route.fulfill({
        contentType: 'text/html',
        body: `<button aria-label="Play" style="position:absolute;inset:0;width:42px;height:42px">▶</button>
        <script>
          const button = document.querySelector('button');
          button.onclick = () => {
            const playing = button.getAttribute('aria-label') === 'Play';
            button.setAttribute('aria-label', playing ? 'Pause' : 'Play');
          };
          setTimeout(() => parent.postMessage('playerinited', '*'), 100);
        </script>`,
      }),
    );
    await page.goto(base, { waitUntil: 'domcontentloaded' });
    const key = page.locator('[data-play-key]');
    const toolbar = page.getByRole('group', { name: 'Now playing controls' });
    const volume = toolbar.getByRole('slider', { name: 'Volume' });
    await key.waitFor();
    await page.waitForTimeout(1200);
    await page.getByRole('searchbox', { name: 'Search library' }).fill('Private Number');
    const before = await key.boundingBox();
    const opener = page.getByRole('button', { name: 'Open player for Search results' });
    await opener.focus();
    await opener.press('Enter');
    const dock = page.locator('[data-native-track][data-dock]');
    await page.locator('[data-native-track][data-dock][data-ready=ready]').waitFor();
    const nativeFrame = dock.locator('iframe');
    const assertDocked = async () => {
      await page.waitForFunction(
        () => {
          const anchor = document.querySelector('[data-play-key]')?.getBoundingClientRect();
          const real = document.querySelector('[data-native-track][data-dock]')?.getBoundingClientRect();
          return anchor && real && Math.abs(real.x - anchor.x) <= 1 && Math.abs(real.y - anchor.y) <= 1;
        },
        undefined,
        { timeout: 3000 },
      );
      const anchor = await key.boundingBox();
      const real = await dock.boundingBox();
      assert.ok(Math.abs(real.x - anchor.x) <= 1 && Math.abs(real.y - anchor.y) <= 1);
      assert.ok(Math.abs(real.width - anchor.width) <= 1 && Math.abs(real.height - anchor.height) <= 1);
      return anchor;
    };
    const active = await assertDocked();
    assert.ok(Math.abs(active.x - before.x) <= 1 && Math.abs(active.y - before.y) <= 1);
    assert.equal(await volume.isVisible(), true);
    assert.equal(await volume.isDisabled(), true);
    assert.equal(await toolbar.getByText('Device volume').isVisible(), true);
    await nativeFrame.evaluate((element) => {
      element.dataset.testIdentity = 'original';
    });
    await nativeFrame.contentFrame().getByRole('button', { name: 'Play' }).click();
    await toolbar.getByRole('button', { name: /View queue/ }).click();
    await assertDocked();
    await page.getByRole('button', { name: 'Switch to mini player' }).click();
    await page.locator('[data-mini-player=true]').waitFor();
    await assertDocked();
    assert.equal(await nativeFrame.getAttribute('data-test-identity'), 'original');
    assert.equal(await volume.isVisible(), true);
    await nativeFrame.contentFrame().getByRole('button', { name: 'Pause' }).click();
    await nativeFrame.contentFrame().getByRole('button', { name: 'Play' }).waitFor();
    console.log('PASS native Bandcamp transport dock and device-volume indicator', width);
    await page.close();
  }
} finally {
  await nativeBrowser.close();
}

// The Mixcloud bridge does not define a volume method. Playback must keep working.
const mixcloudBrowser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await mixcloudBrowser.newPage({
    viewport: { width: 1200, height: 850 },
    reducedMotion: 'reduce',
  });
  const mixcloudScript = `window.Mixcloud = { PlayerWidget() {
    const listeners = {};
    return {
      ready: Promise.resolve(),
      events: Object.fromEntries(['play','pause','ended','error','progress'].map(name => [name, {
        on(callback) { listeners[name] = callback; }, off() { delete listeners[name]; }
      }])),
      play() { listeners.play?.(); return Promise.resolve(); },
      pause() { listeners.pause?.(); return Promise.resolve(); },
      seek() { return Promise.resolve(true); }
    };
  }};`;
  await page.route('**/*', fixtureRoute);
  await page.route('https://player-widget.mixcloud.com/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<html></html>' }),
  );
  await page.route('https://widget.mixcloud.com/media/js/widgetApi.js', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: mixcloudScript }),
  );
  await page.addInitScript(mixcloudScript);
  await page.goto(base, { waitUntil: 'domcontentloaded' });
  const key = page.locator('[data-play-key]');
  const volume = page.getByRole('slider', { name: 'Volume' });
  await key.waitFor();
  await page.waitForTimeout(1200);
  await page.getByRole('searchbox', { name: 'Search library' }).fill('Bassmint Party 8');
  await page.getByRole('button', { name: /^Play Bassmint Party 8$/i }).click();
  await page.waitForFunction(
    () => document.querySelector('[data-play-key]').getAttribute('aria-label') === 'Pause recording',
  );
  assert.equal(await volume.isDisabled(), true);
  await key.click();
  assert.equal(await key.getAttribute('aria-label'), 'Play recording');
  await key.click();
  await page.waitForFunction(
    () => document.querySelector('[data-play-key]').getAttribute('aria-label') === 'Pause recording',
  );
  console.log('PASS Mixcloud play and pause without a volume API');
  await page.close();
} finally {
  await mixcloudBrowser.close();
}
