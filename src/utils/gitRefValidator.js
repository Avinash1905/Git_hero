export function isValidGitRef(ref) {
  return typeof ref === 'string' && ref.length > 0 && !/[\s~^:?*\[\\]/.test(ref) && !ref.includes('..');
}
