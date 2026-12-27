import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const greys = [
  '0c0c0c', '161616', '242424', '343434', '474747',
  '606060', '7a7a7a', '959595', 'b0b0b0', 'cccccc',
];
const gold = ['4d412d', '928058'];

for (const resident of ['pj', 'sister-crumb']) {
  test(`${resident} fits the till portrait grid and palette`, async () => {
    const path = fileURLToPath(new URL(`../public/games/till/${resident}.webp`, import.meta.url));
    const { data, info } = await sharp(path).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    assert.deepEqual([info.width, info.height], [312, 384], 'resident drawing must cover the largest counter at 2× density');

    const thumbnail = await sharp(path).resize(39, 48, { kernel: 'nearest' }).png().toBuffer();
    const enlarged = await sharp(thumbnail).resize(info.width, info.height, { kernel: 'nearest' }).ensureAlpha().raw().toBuffer();
    assert.ok(!data.equals(enlarged), 'export from the approved drawing, not an enlarged thumbnail');

    const used = new Set();
    const alphas = new Set();
    for (let offset = 0; offset < data.length; offset += 4) {
      const alpha = data[offset + 3];
      alphas.add(alpha);
      if (alpha === 0) continue;
      const colour = data.toString('hex', offset, offset + 3);
      used.add(colour);
      if (greys.includes(colour)) continue;
      const row = Math.floor(offset / (4 * info.width));
      assert.ok(resident === 'sister-crumb' && gold.includes(colour) && row >= 280,
        `Unexpected swatch #${colour} on row ${row}`);
    }
    assert.deepEqual(alphas, new Set([0, 255]), 'sprite needs hard edges and a transparent surround');
    assert.ok(used.size <= 10, `${used.size} opaque colours exceeds PJ’s ten-colour budget`);
  });
}
