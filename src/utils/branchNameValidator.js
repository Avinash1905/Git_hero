export function isValidBranchName(name) { return /^(main|master|develop|(feature|fix|chore|docs)\/[a-z0-9-]+)$/.test(name); }
