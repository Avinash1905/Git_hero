export function createShutdownRegistry() { const hooks = []; return { register: fn => hooks.push(fn), runAll: () => Promise.all(hooks.map(fn => fn())) }; }
