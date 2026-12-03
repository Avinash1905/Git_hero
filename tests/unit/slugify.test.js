import assert from 'assert';
import { slugify } from '../../server/utils/slugify.js';
assert.strictEqual(slugify('Hello Git Hero! 100'), 'hello-git-hero-100');
console.log('slugify.test.js passed');
