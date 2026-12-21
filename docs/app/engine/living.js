import { cities, living as l } from '../data/finland.js';
import { total } from './common.js';
export function livingState(city = 1) {
    return {
        city,
        area: 1,
        kind: 0,
        size: 30,
        own: false,
        rent: cities[city].one,
        autoRent: true,
        fee: l.fee,
        loan: l.loan,
        water: l.water,
        insurance: l.insurance,
        base: l.base,
        power: l.power,
        net: l.net,
        food: l.food[1],
        transport: 0,
        bus: cities[city].bus,
        car: 400,
        phone: l.phone,
        hobby: l.hobby,
        stream: l.stream,
        other: l.other,
        percent: true,
        saving: l.saving,
        income: 0,
        compare: city === 0 ? 3 : 0
    };
}
export function rent(s) {
    const c = cities[s.city];
    const key = s.kind === 0 ? c.one : s.kind === 1 ? c.two : s.size <= 35 ? c.one : c.two;
    const reference = s.kind === 0 ? 30 : s.kind === 1 ? 50 : s.size <= 35 ? 30 : 50;
    return Math.round(key * (s.size / reference) ** .64 * l.area[s.area]);
}
export function relocate(s, city) {
    if (city === s.city) return s;
    return {
        ...s,
        city,
        rent: rent({
            ...s,
            city
        }),
        bus: cities[city].bus,
        autoRent: true
    };
}
export function living(s) {
    const housing = s.own ? [
        [
            'Hoitovastike',
            s.fee
        ],
        [
            'Lainan kuukausierä',
            s.loan
        ]
    ] : [
        [
            'Vuokra',
            s.rent
        ]
    ];
    housing.push([
        'Vesi',
        s.water
    ], [
        'Kotivakuutus',
        s.insurance
    ], [
        'Sähkön perusmaksut',
        s.base
    ], [
        'Sähkön kulutus',
        s.power
    ], [
        'Netti',
        s.net
    ]);
    const mobility = [
        s.bus,
        0,
        s.car
    ][s.transport];
    const groups = [
        housing,
        [
            [
                'Ruoka ja päivittäistavarat',
                s.food
            ]
        ],
        [
            [
                [
                    'Joukkoliikenne',
                    'Kävely ja pyöräily',
                    'Auto'
                ][s.transport],
                mobility
            ]
        ],
        [
            [
                'Puhelin',
                s.phone
            ],
            [
                'Harrastukset',
                s.hobby
            ],
            [
                'Suoratoisto',
                s.stream
            ],
            [
                'Vaatteet ja muut',
                s.other
            ]
        ]
    ];
    const costs = total(groups.flat()), saving = s.percent ? costs * s.saving / 100 : s.saving;
    groups[3].push([
        'Puskurisäästö',
        saving
    ]);
    return {
        rows: groups.flat(),
        groups,
        value: costs + saving,
        housing: total(housing),
        mobility,
        saving
    };
}
