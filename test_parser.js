const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');

// Exercise the real application parser without changing the app's module configuration.
async function main() {
  const { parseCSV } = await import('./app/lib/utils.js');
  const csv = readFileSync(join(__dirname, 'fixtures', 'synthetic-tolls.csv'), 'utf8');
  const parsed = parseCSV(csv);
  assert.deepEqual(parsed.map((toll) => toll.Amount), [9, 4.5, -3]);
  assert.equal(parsed[1].Location, 'Demo Entry');
  assert.ok(parsed.every((toll) => toll.Plate === 'DEMO01'));
  console.log('PASS: synthetic toll import');
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
