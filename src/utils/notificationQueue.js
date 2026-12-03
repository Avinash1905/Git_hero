export function pushToast(list, toast, max = 3) { return [...list, toast].slice(-max); }
