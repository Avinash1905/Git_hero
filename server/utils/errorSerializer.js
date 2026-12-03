export function serializeError(err, includeStack = false) {
  const out = { name: err?.name || 'Error', message: err?.message || 'Unknown error', code: err?.code || 'INTERNAL_ERROR' };
  if (includeStack && err?.stack) out.stack = err.stack;
  return out;
}
