export function batchEvents(events, batchSize = 25) { const out = []; for (let i = 0; i < events.length; i += batchSize) out.push(events.slice(i, i + batchSize)); return out; }
