export type Row=[string,number,string?]
export const total=(rows:Row[])=>rows.reduce((sum,[,n])=>sum+n,0)
export const ratio=(n:number,d:number)=>d?n/d:0
export const clamp=(n:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,n))
