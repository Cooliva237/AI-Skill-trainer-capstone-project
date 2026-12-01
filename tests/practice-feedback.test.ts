import test from 'node:test';
import assert from 'node:assert/strict';
import { newFeedbackLog, recordFeedback, snapshotFeedback } from '../lib/pose/feedback';
test('repeated and returning cues group while retaining first and last timestamps', () => {
 const log = newFeedbackLog();
 recordFeedback(log, 'Lower with control.', 1, true);
 recordFeedback(log, 'Keep your arm visible.', 2, false);
 recordFeedback(log, 'Lower with control.', 3, true);
 assert.equal(log.cues.length, 2);
 assert.deepEqual(log.cues[0], { message: 'Lower with control.', firstSecond: 1, lastSecond: 3 });
 assert.equal(log.samples, 3); assert.equal(log.trackedSamples, 2);
});
test('finished feedback is a stable snapshot and a new session starts empty', () => {
 const log = newFeedbackLog(); recordFeedback(log, 'Reset at the top.', 2, true);
 const result = snapshotFeedback(log); recordFeedback(log, 'Reset at the top.', 7, true);
 assert.equal(result.cues[0].lastSecond, 2);
 assert.deepEqual(newFeedbackLog(), { samples: 0, trackedSamples: 0, cues: [] });
});
test('invalid timestamps and empty cues do not create misleading feedback', () => {
 const log = newFeedbackLog();
 for (const time of [NaN, Infinity, -1]) recordFeedback(log, 'Cue', time, true);
 recordFeedback(log, ' ', 0, true);
 assert.equal(log.samples, 0); assert.equal(log.cues.length, 0);
});
