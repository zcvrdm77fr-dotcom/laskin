import { titles, paths, url } from '../catalog.js';
import { ratio } from '../engine/common.js';
const formatters = new Map();
export function fmt(v, d = 0) {
    if (!formatters.has(d)) formatters.set(d, new Intl.NumberFormat('fi-FI', {
        minimumFractionDigits: d,
        maximumFractionDigits: d,
        useGrouping: true
    }));
    return formatters.get(d).format(Math.abs(v) < .5 * 10 ** -d ? 0 : v);
}
export const money = (x, d = 0)=>fmt(x, d) + ' €';
export const percent = (x, d = 1)=>fmt(x, d) + ' %';
export const share = (a, b)=>percent(ratio(a, b) * 100);
export const plain = (x, k = '')=>k === 'year' ? String(x) : fmt(x, String(+x.toFixed(5)).split('.')[1]?.length || 0);
export const esc = (s)=>String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const icons = {
    search: 'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
    wallet: 'M20 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6m18 6h-5a2 2 0 1 0 0 4h5',
    menu: 'M3 6h18M3 12h18M3 18h18',
    close: 'M5 5l14 14M19 5 5 19',
    chev: 'M9 5l7 7-7 7',
    arrow: 'M3 12h18m-7-7 7 7-7 7',
    car: 'M3 10l2.4-5A2 2 0 0 1 7 4h10a2 2 0 0 1 1.6 1l2.4 5m-18 0h18l1 3v5H2v-5l1-3 M3 18v2h3v-2m12 0v2h3v-2 M5 14h2m10 0h2M1 9h2m18 0h2',
    pc: 'M2 4h20v13H2zM12 17v4m-5 0h10',
    home: 'M3 10l9-7 9 7v11h-7v-7h-4v7H3z',
    license: 'M2 5h20v14H2zM5 15q3-4 6 0M10 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0M14 10h5m-5 4h4',
    pay: 'M20 7A8 8 0 1 0 20 17M3 10h12M3 14h11',
    bolt: 'M14 2 4 14h7l-1 8 10-12h-7z',
    share: 'M12 3v12M7 8l5-5 5 5M4 13v8h16v-8',
    print: 'M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6zM17 11.5h1',
    add: 'M4 12h16M12 4v16',
    check: 'M4 12l5 5 11-11',
    down: 'M5 9l7 7 7-7',
    up: 'M5 15l7-7 7 7',
    copy: 'M9 9h11v12H9zM15 6V3H4v12h2',
    reset: 'M4 4v6h6M4 10a8.3 8.3 0 1 1 .5 6',
    tag: 'M5 3h14v18l-7-5-7 5z',
    book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    shield: 'M12 2l9 4v5c0 6-5 9-9 11-4-2-9-5-9-11V6zM8 12l3 3 5-6',
    sort: 'M8 20V4m-4 4 4-4 4 4m4-4v16m-4-4 4 4 4-4'
};
export const ico = (k, w = 19)=>`<svg aria-hidden="true" width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
export const symbols = [
    'car',
    'pc',
    'home',
    'license',
    'pay',
    'bolt'
];
export const number = (i)=>String(i + 1).padStart(2, '0');
export const basePath = typeof document === 'undefined' ? '' : document.documentElement.dataset.base || '';
export const directoryUrl = (path)=>path.replace(/^\/[^?#]*/, (part)=>part.endsWith('/') || part.includes('.') ? part : part + '/');
export const a = (href, label, cls = '')=>`<a href="${esc(href.startsWith('/') ? basePath + directoryUrl(href) : href)}" class="${cls}">${label}</a>`;
export const btn = (action, label, cls = 'btn', attr = '')=>`<button type="button" class="${cls}" data-action="${action}" ${attr}>${label}</button>`;
export const iconBtn = (action, label, icon, cls = 'iconBtn')=>btn(action, ico(icon, 22), cls, `title="${label}" aria-label="${label}"`);
export const nav = (i)=>paths.slice(0, 6).map((_, j)=>a(url(j), titles[j], i === j ? 'current' : '')).join('');
export const line = (name, value, cls = '')=>`<div class="line ${cls}"><span>${name}</span><strong>${value}</strong></div>`;
export const fold = (title, body, open = false)=>`<details ${open ? 'open' : ''}><summary>${title}${ico('down', 17)}</summary><div class="inside">${body}</div></details>`;
export const table = (labels, rows, sort = false)=>`<div class="scroll" tabindex="0" role="region" aria-label="Vertailutaulukko"><table><thead><tr>${labels.map((n, j)=>`<th scope="col">${sort ? btn('sort:' + j, n + ico('sort', 13), 'sort') : n}</th>`).join('')}</tr></thead><tbody>${rows.map((row)=>'<tr>' + row.map((v, j)=>j ? `<td>${v}</td>` : `<th scope="row">${v}</th>`).join('') + '</tr>').join('')}</tbody></table></div>`;
