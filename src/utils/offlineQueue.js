export function enqueueAction(queue, action, max = 100) { const next = [...queue, action]; return next.length > max ? next.slice(next.length - max) : next; }
