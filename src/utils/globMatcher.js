export function matchGlob(pattern, text) { const re = new RegExp('^' + pattern.replace(/\./g, '\\.').replace(/\*/g, '.*') + '$'); return re.test(text); }
