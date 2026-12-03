import assert from 'assert';
import { sanitizeInput } from '../../server/utils/sanitizeInput.js';
assert.strictEqual(sanitizeInput(' <script>alert("x")</script> '), '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;');
assert.strictEqual(sanitizeInput(null), '');
console.log('sanitizeInput.test.js passed');
