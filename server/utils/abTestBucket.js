export function assignBucket(userId, buckets = ['A', 'B']) { let h = 0; for (const c of String(userId)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return buckets[h % buckets.length]; }
