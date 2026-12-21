export const total = (rows)=>rows.reduce((sum, [, n])=>sum + n, 0);
export const ratio = (n, d)=>d ? n / d : 0;
export const clamp = (n, lo, hi)=>Math.max(lo, Math.min(hi, n));
