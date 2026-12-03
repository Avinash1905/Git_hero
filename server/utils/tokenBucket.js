export function consumeToken(tokens, cost = 1) { return tokens >= cost ? { allowed: true, remaining: tokens - cost } : { allowed: false, remaining: tokens }; }
