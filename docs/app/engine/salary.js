import { tax as t, cities, jobs } from '../data/finland.js';
import { total, clamp } from './common.js';
export function salaryState(job = 0, city = 0) {
    const [, low, mid, high] = jobs[job];
    return {
        job,
        low,
        mid,
        high,
        gross: mid,
        annual: false,
        bonus: false,
        extra: 0,
        city,
        local: cities[city].local,
        age: 1,
        church: 0,
        churchRate: cities[city].ev,
        union: 0,
        dues: 1.2,
        fund: 8,
        travel: 0,
        household: 0,
        costs: 0,
        hours: 160,
        pension: t.pension[1],
        unemployment: t.unemployment[1],
        daily: t.daily,
        health: t.health
    };
}
export function salary(s) {
    const monthly = s.gross / (s.annual ? 12 : 1);
    const gross = monthly * (s.bonus ? 12.5 : 12) + s.extra * 12;
    const pension = gross / 12 >= t.pensionMin ? gross * s.pension / 100 : 0;
    const unemployment = gross * s.unemployment / 100;
    const daily = gross >= t.dailyFloor && s.age <= 1 ? gross * s.daily / 100 : 0;
    const pure = Math.max(0, gross - Math.max(s.costs, t.costFloor) - s.travel);
    const basis = Math.max(0, pure - pension - unemployment - daily - (s.union === 1 ? s.fund * 12 : 0));
    const allowance = Math.max(0, t.base - t.baseDecay * Math.max(0, basis - t.base));
    const taxable = Math.max(0, basis - allowance);
    const state = t.steps.reduce((x, [start, p], i)=>x + Math.max(0, Math.min(taxable, t.steps[i + 1]?.[0] ?? Infinity) - start) * p / 100, 0);
    const credit = Math.min(gross * t.workRate, s.age >= 2 ? t.older : t.work) - t.decay * clamp(pure - t.from, 0, t.to - t.from);
    const offset = credit + s.household;
    const city = taxable * s.local / 100, church = taxable * (s.church ? s.churchRate : 0) / 100, care = taxable * s.health / 100;
    const other = city + church + care;
    const factor = other ? clamp(1 - Math.max(0, offset - state) / other, 0, 1) : 0;
    const yle = s.age ? clamp((pure - t.yleFloor) * t.yleRate, 0, t.yleLimit) : 0;
    const dues = s.union === 2 ? gross * s.dues / 100 : s.union === 1 ? 12 * s.fund : 0;
    const lines = [
        [
            'Valtion tulovero',
            Math.max(0, state - offset)
        ],
        [
            'Kunnallisvero',
            city * factor
        ],
        [
            'Kirkollisvero',
            church * factor
        ],
        [
            'Sairaanhoitomaksu',
            care * factor
        ],
        [
            'Päivärahamaksu',
            daily
        ],
        [
            'Yle-vero',
            yle
        ],
        [
            'TyEL',
            pension
        ],
        [
            'Työttömyysvakuutus',
            unemployment
        ],
        [
            'Liitto tai kassa',
            dues
        ]
    ];
    const rows = lines.map(([k, v])=>[
            k,
            v / 12
        ]);
    const value = gross / 12 - total(rows);
    return {
        rows,
        value,
        gross: gross / 12,
        monthly,
        taxable,
        tax: total(rows.slice(0, 6)),
        employer: t.employer.map((p)=>gross / 12 * p / 100)
    };
}
export function needed(net, city) {
    const s = salaryState(0, city);
    let lo = 0, hi = Math.max(2000, net * 4);
    for(let i = 0; i < 32; i++){
        const gross = (lo + hi) / 2;
        if (salary({
            ...s,
            gross
        }).value < net) lo = gross;
        else hi = gross;
    }
    return Math.ceil(hi);
}
