export function rankPlayers(players) { return [...players].sort((a, b) => b.xp - a.xp).map((p, i) => ({ ...p, rank: i + 1 })); }
