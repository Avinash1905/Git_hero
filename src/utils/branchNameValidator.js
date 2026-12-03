export function isValidBranchName(name) { return /^(main|develop|(feature|fix|chore|docs)\/[a-z0-9-]+)$/.test(name); }
