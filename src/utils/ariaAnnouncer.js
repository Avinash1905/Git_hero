export function formatAriaAnnouncement(msg, politeness = 'polite') { return { message: String(msg || '').trim(), politeness }; }
