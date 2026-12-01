const MINUTES = { focus: 25, short: 5, long: 15 };
const LABELS = { focus: 'Focus', short: 'Short break', long: 'Long break' };
const LONG_EVERY = 4;

const duration = (phase) => MINUTES[phase] * 60_000;

// `done` counts completed focus sessions.
function next(phase, done) {
  if (phase !== 'focus') return { phase: 'focus', done };
  done += 1;
  return { phase: done % LONG_EVERY ? 'short' : 'long', done };
}

function format(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

module.exports = { LABELS, duration, next, format };

if (require.main === module) {
  const assert = require('node:assert/strict');
  assert.deepEqual(next('focus', 0), { phase: 'short', done: 1 });
  assert.deepEqual(next('focus', 3), { phase: 'long', done: 4 });
  assert.deepEqual(next('long', 4), { phase: 'focus', done: 4 });
  assert.equal(format(duration('focus')), '25:00');
  assert.equal(format(59_001), '01:00');
  assert.equal(format(-5), '00:00');
  console.log('ok');
}
