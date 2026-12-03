export function formatTreeLine(name, depth = 0, isLast = false) { return '  '.repeat(depth) + (isLast ? '└─ ' : '├─ ') + name; }
