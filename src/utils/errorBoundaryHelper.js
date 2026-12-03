export function createErrorState(err) { return { hasError: true, message: err?.message || 'Unexpected UI error' }; }
