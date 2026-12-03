export function paginate({ page = 1, limit = 20, maxLimit = 100 } = {}) {
  const safeLimit = Math.min(Math.max(1, Number(limit) || 20), maxLimit);
  const safePage = Math.max(1, Number(page) || 1);
  return { page: safePage, limit: safeLimit, offset: (safePage - 1) * safeLimit };
}
