import assert from 'assert';
import { hasReachedMilestone } from '../../src/utils/achievementEvaluator.js';
assert.strictEqual(hasReachedMilestone(10, 10), true);
console.log('achievementEvaluator.test.js passed');
