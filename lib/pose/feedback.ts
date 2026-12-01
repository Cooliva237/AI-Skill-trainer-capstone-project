export type FeedbackCue = { message: string; firstSecond: number; lastSecond: number };
export type FeedbackLog = { samples: number; trackedSamples: number; cues: FeedbackCue[] };
export function newFeedbackLog(): FeedbackLog {
  return { samples: 0, trackedSamples: 0, cues: [] };
}
// Group repeated frame-by-frame messages without implying a continuous interval.
export function recordFeedback(log: FeedbackLog, message: string, second: number, tracked: boolean): void {
  if (!Number.isFinite(second) || second < 0 || !message.trim()) return;
  log.samples += 1;
  if (tracked) log.trackedSamples += 1;
  const existing = log.cues.find(cue => cue.message === message);
  if (existing) existing.lastSecond = Math.max(existing.lastSecond, second);
  else log.cues.push({ message, firstSecond: second, lastSecond: second });
}
export function snapshotFeedback(log: FeedbackLog): FeedbackLog {
  return { ...log, cues: log.cues.map(cue => ({ ...cue })) };
}
