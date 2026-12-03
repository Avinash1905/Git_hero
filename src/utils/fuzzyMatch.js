export function fuzzyMatch(query, target) {
  let qi = 0; const q = query.toLowerCase(), t = target.toLowerCase();
  for (let i = 0; i < t.length && qi < q.length; i++) if (t[i] === q[qi]) qi++;
  return qi === q.length;
}
