export function createAuditEvent(actor, action, target) { return { actor, action, target, ts: Date.now() }; }
