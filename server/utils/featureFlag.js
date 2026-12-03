export function isFeatureEnabled(flags, key, defaultVal = false) { return Object.prototype.hasOwnProperty.call(flags, key) ? Boolean(flags[key]) : defaultVal; }
