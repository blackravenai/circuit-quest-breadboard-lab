'use strict';

const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runUno } = require('./uno.cjs');

// Every row describes a change in the two outputs. Times are relative to
// the first rising edge, so startup overhead does not change the test.
const expected = [
  //   ms   D12   D13
  [     0,    1,    0 ], // green
  [   600,    0,    0 ],
  [  1000,    0,    1 ], // red and the board's L indicator
  [  1600,    0,    0 ],
  [  2000,    1,    0 ], // green
  [  2600,    0,    0 ],
  [  5000,    1,    0 ], // next cycle
];
const toleranceMs = 1;

function check(actual) {
  let passed = true;
  console.log('Edge    Expected ms   Observed ms    D12 D13    Result');
  for (let i = 0; i < Math.max(expected.length, actual.length); i++) {
    const goal = expected[i];
    const edge = actual[i];
    if (!goal || !edge) {
      console.log('Edge ' + (i + 1) + (edge ? ' unexpected' : ' missing'));
      passed = false;
      continue;
    }
    const [ms, d12, d13] = edge;
    const error = ms - goal[0];
    const problems = [];
    if (d12 !== goal[1] || d13 !== goal[2]) {
      problems.push('expected D12=' + goal[1] + ', D13=' + goal[2]);
    }
    if (Math.abs(error) > toleranceMs) {
      problems.push(Math.abs(error).toFixed(1) + ' ms ' + (error < 0 ? 'early' : 'late'));
    }
    if (problems.length) passed = false;
    console.log(
      String(i + 1).padStart(4),
      String(goal[0]).padStart(14),
      ms.toFixed(3).padStart(13),
      String(d12).padStart(6),
      String(d13).padStart(3),
      '  ', problems.join(', ') || 'OK'
    );
  }
  return passed;
}

function run() {
  const flags = process.argv.slice(2);
  if (flags.length && (flags.length !== 1 || flags[0] !== '--demo-failure')) {
    throw new Error('Use node check.cjs or node check.cjs --demo-failure');
  }
  let sketch = readFileSync(join(__dirname, '..', 'sketch.ino'), 'utf8');
  if (flags.length) {
    // Change the copy in memory only. The next rising edge stays on time.
    const middle = /digitalWrite\(ROUND_2, HIGH\);\s*delay\(600\);\s*digitalWrite\(ROUND_2, LOW\);\s*delay\(400\);/;
    if (!middle.test(sketch)) throw new Error('The demo needs the original ROUND_2 pulse.');
    sketch = sketch.replace(middle, block => block.replace('600', '500').replace('400', '500'));
    console.log('Demo: the middle beat uses 500 ms on + 500 ms off.');
  }
  const passed = check(runUno(sketch));
  console.log(passed ? 'PASS. All seven output changes match.' : 'FAIL. Compare the trace with the timing table.');
  process.exitCode = passed ? 0 : 1;
}

try {
  run();
} catch (error) {
  console.error('Could not complete the test:', error.message);
  process.exitCode = 2;
}
