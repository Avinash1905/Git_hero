import assert from 'assert';
import { rankPlayers } from '../../src/utils/leaderboardRanker.js';
assert.strictEqual(rankPlayers([{id:1,xp:10},{id:2,xp:50}])[0].id, 2);
console.log('leaderboardRanker.test.js passed');
