import { auto as a, cars } from '../data/vehicles.js';
import { total, clamp } from './common.js';
export function estimate(year, type) {
    const age = Math.max(0, a.year - year);
    return {
        loss: +Math.max(a.min, a.decline[type] - age * a.decay).toFixed(1),
        service: a.service[type] + age * a.wear
    };
}
export function carState(model = 0) {
    const { name, slug, ...v } = cars[model];
    return {
        model,
        ...v,
        ...estimate(v.year, v.type),
        autoLoss: true,
        autoService: true,
        years: 5,
        km: a.km,
        finance: false,
        down: 20,
        asPercent: true,
        months: a.months,
        interest: a.interest,
        admin: a.admin,
        setup: 0,
        balloon: 0,
        opportunity: false,
        cashRate: a.cashRate,
        fuel: v.type === 1 ? a.diesel : a.fuel,
        home: a.home,
        public: a.public,
        share: a.share,
        ev: a.ev,
        insuranceType: 2,
        tyres: a.tyres,
        test: a.test,
        wash: a.wash,
        park: a.park,
        include: true,
        compare: model === 2 ? 0 : 2
    };
}
export function car(s) {
    const years = s.years, N = years * 12, keep = 1 - s.loss / 100;
    const residual = s.price * keep ** years;
    const loss = (s.price - residual) / N;
    const borrowed = Math.max(0, s.price - (s.asPercent ? s.price * s.down / 100 : s.down));
    const r = s.interest / 1200, final = Math.min(borrowed, s.balloon);
    const payment = r > 1e-9 ? (borrowed - final) * r / (1 - (1 + r) ** -s.months) + final * r : (borrowed - final) / s.months;
    let balance = borrowed, interest = 0;
    for(let i = 0; i < Math.min(N, s.months); i++){
        const cost = balance * r;
        interest += cost;
        balance = Math.max(0, balance + cost - payment);
    }
    const capital = s.finance ? borrowed ? (interest + s.setup + Math.min(N, s.months) * s.admin) / N : 0 : s.opportunity ? (s.price + residual) / 2 * s.cashRate / 1200 : 0;
    const electric = s.type === 4 ? 1 : s.type === 3 ? s.ev / 100 : 0;
    const liquid = (1 - electric) * s.litres * s.fuel / 100;
    const power = electric * s.kwh * (s.home * s.share + s.public * (100 - s.share)) / 1e6;
    const kasko = [
        0,
        a.part,
        1
    ][s.insuranceType] * s.cover;
    const groups = [
        [
            [
                'Arvonalenema',
                s.include ? loss : 0
            ],
            [
                s.finance ? 'Korot ja lainakulut' : 'Pääoman kustannus',
                capital
            ]
        ],
        [
            [
                'Polttoaine',
                liquid * s.km / 12
            ],
            [
                'Lataussähkö',
                power * s.km / 12
            ]
        ],
        [
            [
                'Liikennevakuutus',
                s.insurance / 12
            ],
            [
                'Kasko',
                kasko / 12
            ],
            [
                'Ajoneuvoveron perusvero',
                s.baseTax / 12
            ],
            [
                'Käyttövoimavero',
                s.driveTax / 12
            ]
        ],
        [
            [
                'Huollot ja korjaukset',
                s.service / 12
            ],
            [
                'Renkaat',
                s.tyres / 12
            ],
            [
                'Katsastus',
                s.test / 12
            ],
            [
                'Pesut ja nesteet',
                s.wash
            ]
        ],
        [
            [
                'Pysäköinti',
                s.park
            ]
        ]
    ];
    const rows = groups.flat(), value = total(rows);
    return {
        value,
        rows,
        groups,
        loss,
        residual,
        unit: liquid + power,
        fixed: value - (liquid + power) * s.km / 12,
        payment: borrowed ? payment + s.admin : 0,
        final,
        balance: N < s.months ? balance : 0,
        charging: power * s.km / 12,
        curve: Array.from({
            length: 6
        }, (_, i)=>s.price * keep ** i)
    };
}
export function secondCar(s) {
    return {
        ...carState(s.compare),
        km: s.km,
        years: s.years,
        include: s.include,
        home: s.home,
        public: s.public,
        share: s.share,
        finance: s.finance,
        months: s.months,
        interest: s.interest,
        down: s.down,
        asPercent: s.asPercent,
        setup: s.setup,
        admin: s.admin,
        balloon: s.balloon,
        opportunity: s.opportunity,
        cashRate: s.cashRate,
        park: s.park
    };
}
export function changeDown(s) {
    return s.asPercent ? clamp(s.price ? s.down / s.price * 100 : 0, 0, 100) : s.price * s.down / 100;
}
