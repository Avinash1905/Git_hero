export function pushCommandHistory(history, cmd, max = 50) { const filtered = history.filter(c => c !== cmd); return [...filtered, cmd].slice(-max); }
