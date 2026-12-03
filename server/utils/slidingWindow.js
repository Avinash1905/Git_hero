export function countInWindow(timestamps, windowMs, now = Date.now()) { return timestamps.filter(t => now - t < windowMs).length; }
