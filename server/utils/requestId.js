'use strict';

const crypto = require('crypto');

/**
 * Generates a unique correlation ID for incoming HTTP requests.
 * @param {string} [existingId] - Optional incoming X-Request-ID header value.
 * @returns {string} A valid correlation ID.
 */
function generateRequestId(existingId) {
  if (typeof existingId === 'string' && existingId.trim().length > 0 && existingId.trim().length <= 128) {
    return existingId.trim();
  }
  return crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(16).toString('hex');
}

module.exports = { generateRequestId };
