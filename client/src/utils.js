/** "0 1 2 3" වගේ text එකක් number array එකකට හරවනවා. */
export function parseNumbers(text) {
  const parts = String(text).trim().split(/[\s,]+/).filter(Boolean);
  return parts.map((part) => {
    const n = Number(part);
    if (!Number.isFinite(n)) throw new Error(`"${part}" is not a number.`);
    return n;
  });
}

/** Process එකකට ලස්සන color එකක් — හැම එකකටම වෙනස්. */
export const PALETTE = [
  '#2563eb', '#f59e0b', '#10b981', '#8b5cf6',
  '#ef4444', '#0891b2', '#db2777', '#65a30d',
  '#7c3aed', '#0ea5e9', '#f97316', '#14b8a6',
];

export function buildColorMap(pids) {
  const map = {};
  pids.forEach((pid, i) => {
    map[pid] = PALETTE[i % PALETTE.length];
  });
  return map;
}

/** 5.25 -> "5.25" · 5 -> "5" */
export const formatNumber = (value) =>
  Number.isInteger(value) ? String(value) : value.toFixed(2);