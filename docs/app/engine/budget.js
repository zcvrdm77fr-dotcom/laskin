import { engines, init } from '../catalog.js';
import { total } from './common.js';
export const settings = {
    months: 12,
    replace: true,
    ev: true,
    keepBus: false,
    inc0: true,
    inc1: true,
    inc2: true,
    inc3: true,
    inc4: true,
    inc5: true
};
export const example = ()=>({
        4: init[4](),
        2: init[2](),
        0: init[0](),
        5: init[5](0, true)
    });
export function budget(states, opts) {
    const active = (i)=>states[i] && opts['inc' + i];
    const result = (i)=>active(i) ? engines[i](states[i]) : null;
    const income = result(4)?.value ?? 0, home = result(2), car = result(0), power = result(5);
    let living = home?.value ?? 0, vehicle = car?.value ?? 0;
    const edits = [];
    if (home && car && (states[2].transport === 2 || !opts.keepBus)) {
        living -= home.mobility;
        if (home.mobility) edits.push('Asumisen liikkumiskulu on korvattu auton kuluilla.');
    }
    if (home && power && opts.replace) {
        living -= states[2].power + (states[5].fees ? states[2].base : 0);
        edits.push(states[5].fees ? 'Kodin sähkörivi korvaa asumisen sähkökulut.' : 'Asumisen sähkönkulutus on korvattu. Perusmaksu säilyy.');
    }
    if (car && power?.items.some((d)=>d.id === 8) && opts.ev && car.charging) {
        vehicle -= car.charging * states[0].share / 100;
        edits.push('Kotilataus on poistettu auton energiakuluista.');
    }
    const rows = [
        [
            'Asuminen ja arki',
            living
        ],
        [
            'Auto',
            vehicle
        ],
        [
            'Sähkö',
            (power?.value ?? 0) / 12
        ],
        [
            'Ajokortti',
            (result(3)?.value ?? 0) / opts.months
        ],
        [
            'Pelikone',
            (result(1)?.value ?? 0) / opts.months
        ]
    ];
    const value = income - total(rows);
    const annual = value * 12 + (rows[3][1] + rows[4][1]) * Math.max(0, 12 - opts.months);
    return {
        income,
        rows,
        value,
        annual,
        edits
    };
}
