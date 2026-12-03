export function toCsvRow(fields) { return fields.map(f => '"' + String(f ?? '').replace(/"/g, '""') + '"').join(','); }
