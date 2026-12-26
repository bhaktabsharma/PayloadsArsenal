import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

test('payloads.json is valid, non-empty, and has zero exact duplicates per category', () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'payloads.json'), 'utf8'));
  const cats = Object.keys(data);
  assert.ok(cats.length >= 25);
  let total = 0;
  for (const cat of cats) {
    const arr = data[cat];
    assert.ok(Array.isArray(arr) && arr.length > 0, `Category ${cat} should be non-empty array`);
    const unique = new Set(arr);
    assert.equal(unique.size, arr.length, `Duplicate payload found in ${cat}`);
    for (const item of arr) {
      assert.equal(typeof item, 'string');
    }
    total += arr.length;
  }
  assert.equal(total, 807);
});

test('index.html has strict CSP, no arsenal-ai.js, and no innerHTML interpolation', () => {
  assert.equal(fs.existsSync(path.join(ROOT, 'arsenal-ai.js')), false);
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  assert.doesNotMatch(html, /arsenal-ai\.js/i);
  assert.match(html, /connect-src 'self'/);
  assert.doesNotMatch(html, /innerHTML\s*=\s*`/);
});
