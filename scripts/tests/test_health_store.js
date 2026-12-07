'use strict';

var H = require('../../app/js/health-store.js');
var now = new Date(2026, 11, 7, 15, 0, 0);
var failed = 0;

function assert(cond, msg) {
  if (!cond) {
    failed += 1;
    console.error('fail: ' + msg);
  }
}

var empty = H.load(null, now);
assert(empty.date === '2026-12-07' && empty.steps === 0, 'empty starts at 0 for today');

var same = H.load(JSON.stringify({ date: '2026-12-07', steps: 420 }), now);
assert(same.steps === 420, 'same-day total is kept');

var stale = H.load(JSON.stringify({ date: '2026-12-06', steps: 9000 }), now);
assert(stale.steps === 0 && stale.date === '2026-12-07', 'new day resets to 0');

assert(H.load('not-json', now).steps === 0, 'bad JSON is 0');
assert(H.load(JSON.stringify({ date: '2026-12-07', steps: -3 }), now).steps === 0, 'negative is 0');

assert(H.DEMO_STEPS === 1000, 'demo add is 1000 steps');
var added = H.add(JSON.stringify({ date: '2026-12-07', steps: 50 }), H.DEMO_STEPS, now);
assert(added.steps === 1050, 'demo add increases by DEMO_STEPS');

var reset = H.reset(now);
assert(reset.steps === 0 && reset.date === '2026-12-07', 'reset is 0 today');

if (failed) {
  process.exit(1);
}
console.log('test_health_store: ok');
