export function measureElapsedMs(startMs, endMs = Date.now()) { return Math.max(0, endMs - startMs); }
