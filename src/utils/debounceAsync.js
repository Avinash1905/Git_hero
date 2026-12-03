export function debounce(fn, waitMs = 150) { let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), waitMs); }; }
