import { start, route, url, paths, init } from './catalog.js';
import { cities, jobs } from './data/finland.js';
import { clamp } from './engine/common.js';
import { cards, cpus } from './data/hardware.js';
import { deviceState } from './engine/power.js';
import { devices } from './data/power.js';
export const numeric = (x)=>Number(String(x).replace(/\s/g, '').replace(',', '.'));
const selectors = {
    model: 6,
    type: 4,
    insuranceType: 2,
    rig: 5,
    gpu: cards.length - 1,
    cpu: cpus.length - 1,
    memory: 3,
    ddr: 1,
    space: 3,
    drive: 2,
    platform: 3,
    board: 2,
    psu: 2,
    box: 2,
    condition: 3,
    city: cities.length - 1,
    area: 2,
    transport: 2,
    tier: 2,
    job: jobs.length - 1,
    church: 2,
    union: 2,
    load: 2,
    season: 1,
    id: devices.length - 1
};
export function normalize(i, source, base) {
    const out = {
        ...base
    };
    const limits = {
        year: [
            1950,
            2026
        ],
        years: [
            1,
            10
        ],
        months: i === 6 ? [
            1,
            60
        ] : [
            12,
            84
        ],
        size: [
            8,
            500
        ],
        hours: i === 5 ? [
            0,
            24
        ] : [
            1,
            744
        ],
        days: [
            0,
            365
        ],
        age: i === 4 ? [
            0,
            3
        ] : [
            0,
            25
        ],
        extra: i === 3 ? [
            0,
            15
        ] : [
            0,
            1000000
        ],
        discount: [
            0,
            40
        ],
        interest: [
            0,
            100
        ],
        cashRate: [
            0,
            100
        ],
        loss: [
            0,
            100
        ],
        share: [
            0,
            100
        ],
        ev: [
            0,
            100
        ],
        kind: [
            0,
            i === 2 ? 2 : 4
        ],
        compare: [
            0,
            i === 0 ? 6 : cities.length - 1
        ],
        km: [
            0,
            1000000
        ],
        gross: [
            0,
            12000000
        ],
        average: [
            -100,
            1000
        ],
        down: [
            0,
            source?.asPercent === false ? 1000000 : 100
        ],
        pension: [
            0,
            100
        ],
        unemployment: [
            0,
            100
        ],
        local: [
            0,
            100
        ],
        churchRate: [
            0,
            100
        ],
        daily: [
            0,
            100
        ],
        health: [
            0,
            100
        ],
        dues: [
            0,
            100
        ],
        reTheory: [
            0,
            50
        ],
        reExam: [
            0,
            50
        ],
        reHandling: [
            0,
            50
        ],
        left: [
            0,
            120
        ],
        heating: [
            0,
            1440
        ],
        bathing: [
            0,
            1440
        ],
        price: [
            0,
            1000000
        ],
        frequency: [
            0,
            10000
        ]
    };
    for (const [k, v] of Object.entries(base)){
        const x = source?.[k];
        if (x == null) continue;
        if (typeof v === 'number') {
            if (![
                'number',
                'string'
            ].includes(typeof x)) continue;
            const n = numeric(x);
            if (!Number.isFinite(n) || String(x).trim() === '') continue;
            const [min, max] = limits[k] ?? [
                0,
                selectors[k] ?? 1000000
            ];
            out[k] = clamp(k in selectors || [
                'kind',
                'year',
                'years',
                'months',
                'compare',
                'age',
                'active',
                'reTheory',
                'reExam',
                'reHandling'
            ].includes(k) ? Math.round(n) : n, min, max);
        } else if (typeof v === 'boolean') out[k] = [
            true,
            '1',
            1,
            'true'
        ].includes(x);
        else if (typeof v === 'string' && typeof x === 'string') out[k] = x.slice(0, 60);
        else if (k === 'items' && Array.isArray(x) && x.length) out.items = x.slice(0, 40).map((d)=>normalize(5, d, deviceState(Number.isInteger(d?.id) && devices[d.id] ? d.id : 0)));
    }
    if ('active' in out) out.active = Math.min(out.active, out.items.length - 1);
    if ('frequency' in out) {
        const kind = devices[out.id].kind;
        if (kind === 'pc' || kind === 'w' || kind === 'custom' && !out.cycle) out.frequency = Math.min(7, out.frequency);
    }
    return out;
}
export function diff(state, base) {
    const d = {};
    for (const k of Object.keys(base))if (JSON.stringify(state[k]) !== JSON.stringify(base[k])) {
        d[k] = k === 'items' ? state.items.map((v)=>({
                id: v.id,
                ...diff(v, deviceState(v.id))
            })) : state[k];
    }
    return d;
}
export function parse(text) {
    try {
        return JSON.parse(text || '{}') ?? {};
    } catch  {
        return {};
    }
}
export function restore(r, q) {
    const base = start(r), raw = Object.fromEntries(q);
    if (raw.items) raw.items = parse(raw.items);
    if (raw.asPercent === '0') raw.asPercent = false;
    return normalize(r.i, raw, base);
}
export function link(i, state, path = url(i)) {
    const params = new URLSearchParams();
    for (const [k, v] of Object.entries(diff(state, start(route(path)))))params.set(k, typeof v === 'object' ? JSON.stringify(v) : typeof v === 'boolean' ? String(+v) : String(v));
    return path + (params.size ? '?' + params : '');
}
export function pins(data) {
    const out = {};
    for (const [i, get] of init.entries())if (data?.[i] && typeof data[i] === 'object') out[i] = normalize(i, data[i], get());
    return out;
}
export function budgetUrl(states, opts = {}) {
    const q = new URLSearchParams();
    for(const k in states)q.set(paths[k], JSON.stringify(diff(states[k], init[k]())));
    q.set('valinnat', JSON.stringify(opts));
    return url(6) + '?' + q;
}
export function budgetQuery(q) {
    const data = {};
    init.forEach((_, i)=>{
        if (q.has(paths[i])) data[i] = parse(q.get(paths[i]));
    });
    return pins(data);
}
