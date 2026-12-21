import { devices, rates as r } from '../data/power.js';
import { total } from './common.js';
export function deviceState(id = 0) {
    const { name, power, hours, frequency } = devices[id];
    return {
        id,
        name,
        power,
        hours,
        frequency,
        load: 1,
        standby: false,
        idle: 5,
        monitor: true,
        screen: 45,
        heating: 45,
        bathing: 45,
        season: 0,
        days: r.season[0],
        cycle: false
    };
}
export function powerState(id = 0, basket = false) {
    return {
        basket,
        items: basket ? [
            2,
            3,
            4,
            12
        ].map(deviceState) : [
            deviceState(id)
        ],
        active: 0,
        spot: false,
        fixed: r.fixed,
        average: r.spot,
        margin: r.margin,
        grid: true,
        transfer: r.transfer,
        tax: +r.tax.toFixed(5),
        fees: basket,
        base: r.base,
        network: r.grid
    };
}
export function consumption(d) {
    const kind = devices[d.id].kind, weeks = 365 / 7, uses = d.frequency * weeks;
    const hours = d.hours * uses;
    if (kind === 'pc') return ((d.power + (d.monitor ? d.screen : 0)) * hours + (d.standby ? d.idle * (8760 - hours) : 0)) / 1000;
    if (kind === 'year') return d.power;
    if (kind === 'car') return d.power * uses / 100;
    if (kind === 'cycle' || kind === 'custom' && d.cycle) return d.power * uses;
    if (kind === 'sauna') return d.power / 1000 * (d.heating + d.bathing * r.saunaDuty) / 60 * uses;
    if (kind === 'pump') return d.power / 1000 * d.days * d.hours;
    return d.power / 1000 * hours;
}
export function power(s) {
    const items = s.basket ? s.items : [
        s.items[s.active]
    ];
    const shares = items.map((d)=>consumption(d)), kwh = shares.reduce((a, b)=>a + b, 0);
    const energy = s.spot ? s.average + s.margin : s.fixed;
    const unit = (energy + (s.grid ? s.transfer + s.tax : 0)) / 100;
    const rows = [
        [
            'Sähköenergia',
            energy * kwh / 100
        ],
        [
            'Sähkönsiirto',
            s.grid ? s.transfer * kwh / 100 : 0
        ],
        [
            'Sähkövero',
            s.grid ? s.tax * kwh / 100 : 0
        ],
        [
            'Myyjän perusmaksu',
            s.fees ? s.base * 12 : 0
        ],
        [
            'Verkon perusmaksu',
            s.grid && s.fees ? s.network * 12 : 0
        ]
    ];
    return {
        value: total(rows),
        rows,
        unit,
        kwh,
        shares,
        items,
        energy
    };
}
