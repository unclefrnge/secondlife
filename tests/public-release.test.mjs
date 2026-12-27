import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import config from '../next.config.mjs';
import publicFeatures from '../content/public-features.json' with { type: 'json' };

test('public game visibility and direct route redirects use the same release switch', async () => {
  const redirects = await config.redirects();
  for (const source of ['/games/:path*', '/arcade/:path*', '/chamber-text-quest']) {
    const rule = redirects.find(item => item.source === source);
    if (publicFeatures.games) assert.equal(rule, undefined);
    else assert.deepEqual(rule, { source, destination: '/', permanent: false });
  }
  for (const path of ['app/work/folder-tabs.ts', 'app/work/PublicDesktop.tsx', 'components/welcome/PublicDesktopChrome.tsx', 'components/welcome/WelcomeBar.tsx', 'components/welcome/SystemSettings.tsx', 'lib/desk-apps.ts']) {
    assert.match(readFileSync(new URL('../' + path, import.meta.url), 'utf8'), /publicFeatures\.games/);
  }
});
