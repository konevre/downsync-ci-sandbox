const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { REPORT_CACHE } = require('../src/cache');

test('the report cache lists exactly the flags the report code reads', () => {
  const src = path.join(__dirname, '..', 'src');
  const read = new Set();
  for (const file of fs.readdirSync(src)) {
    for (const m of fs.readFileSync(path.join(src, file), 'utf8').matchAll(/isEnabled\('([A-Z_]+)'\)/g)) read.add(m[1]);
  }
  assert.deepStrictEqual([...read].sort(), [...REPORT_CACHE.flags].sort());
});
