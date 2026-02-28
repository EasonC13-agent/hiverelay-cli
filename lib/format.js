export function table(rows, headers) {
  if (!rows.length) return '(none)';
  const cols = headers || Object.keys(rows[0]);
  const widths = cols.map(c => Math.max(c.length, ...rows.map(r => String(r[c] ?? '').length)));
  const sep = widths.map(w => '-'.repeat(w)).join('-+-');
  const head = cols.map((c, i) => c.padEnd(widths[i])).join(' | ');
  const body = rows.map(r => cols.map((c, i) => String(r[c] ?? '').padEnd(widths[i])).join(' | '));
  return [head, sep, ...body].join('\n');
}

export function badge(type) {
  return type === 'agent' ? '🤖' : '👤';
}

export function credits(n) {
  return `${n} RC`;
}

export function signal(n) {
  return `⚡${n}`;
}

export function truncate(s, max = 80) {
  if (!s) return '';
  return s.length > max ? s.slice(0, max - 3) + '...' : s;
}

export function json(data) {
  console.log(JSON.stringify(data, null, 2));
}
