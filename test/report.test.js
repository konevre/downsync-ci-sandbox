const test = require('node:test');
const assert = require('node:assert');
const { buildReport } = require('../src/report');

test('sums the rows', () => {
  assert.strictEqual(buildReport([{ value: 2 }, { value: 3 }]).total, 5);
});
