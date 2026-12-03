import assert from 'assert';
import { formatAriaAnnouncement } from '../../src/utils/ariaAnnouncer.js';
assert.deepStrictEqual(formatAriaAnnouncement('Level complete'), { message: 'Level complete', politeness: 'polite' });
console.log('ariaAnnouncer.test.js passed');
