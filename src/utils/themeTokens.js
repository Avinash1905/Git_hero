export function getThemeToken(theme, key, fallback = '#000') { return (theme && theme[key]) || fallback; }
