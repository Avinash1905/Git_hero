export function formatNumber(n, locale = 'en-US') { return new Intl.NumberFormat(locale).format(n); }
