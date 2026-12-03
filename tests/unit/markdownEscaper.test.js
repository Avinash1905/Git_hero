import assert from 'assert';
import { escapeMarkdown } from '../../src/utils/markdownEscaper.js';
assert.strictEqual(escapeMarkdown('*bold*'), '\\*bold\\*');
console.log('markdownEscaper.test.js passed');
