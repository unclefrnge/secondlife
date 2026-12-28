import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const glyphs = JSON.parse(read('lib/desktop-glyphs.json'));

test('every desktop glyph is a unique, bounded 12 by 12 single-ink bitmap', () => {
  const seen = new Set();
  for (const [name, rows] of Object.entries(glyphs)) {
    assert.equal(rows.length, 12, name);
    assert.ok(rows.every(row => /^[.#]{12}$/.test(row)), name);
    assert.ok(rows.every(row => row[0] === '.' && row[11] === '.'), name);
    assert.equal(rows[0], '............', name);
    assert.equal(rows[11], '............', name);
    assert.ok(rows.join('').includes('#'), name);
    assert.ok(!seen.has(rows.join('')), name);
    seen.add(rows.join(''));
  }
});

test('the records launcher and title bar share the record-crate glyph', () => {
  const desktop = read('app/work/PublicDesktop.tsx');
  assert.equal((desktop.match(/<PixelGlyph name="records"/g) || []).length, 2);
  assert.match(read('components/welcome/PublicDesktopChrome.tsx'), /<PixelGlyph name="music"/);
});
