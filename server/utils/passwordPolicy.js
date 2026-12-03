export function validatePasswordStrength(pw) { const ok = typeof pw === 'string' && pw.length >= 8 && /[A-Z]/.test(pw) && /[0-9]/.test(pw); return { valid: ok }; }
