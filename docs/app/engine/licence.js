import { cities, fees as f } from '../data/finland.js';
import { total } from './common.js';
export function school(city, kind, tier, automatic) {
    const c = cities[city], multiplier = automatic && kind === 0 ? 1.04 : 1;
    return {
        pack: Math.round(c.school * f.scale[kind] * f.tier[tier] * multiplier),
        hour: Math.round(c.hour * multiplier)
    };
}
export function licenceState(city = 0, kind = 0) {
    return {
        city,
        kind,
        ...school(city, kind, 1, false),
        private: false,
        automatic: false,
        tier: 1,
        extra: 0,
        first: kind !== 4,
        eas: f.eas,
        rtk: f.rtk,
        licence: f.licence,
        theory: f.theory,
        exam: f.exam[kind],
        retry: f.retry[kind],
        reTheory: 0,
        reExam: 0,
        reHandling: 0,
        photos: f.photos,
        doctor: 0,
        pedal: f.pedal,
        inspection: 0,
        practice: f.practice,
        teaching: f.teaching,
        vehicle: 0
    };
}
export function licence(s) {
    const privateLesson = s.private && s.kind !== 4, pedal = s.kind === 0 || s.kind === 2;
    const service = privateLesson ? [
        [
            pedal ? 'Poljin ja asennus' : 'Opetusvarusteet',
            s.pedal
        ],
        [
            'Varustetarkistus',
            s.inspection
        ],
        [
            'Harjoittelun kulut',
            s.practice
        ]
    ] : [
        [
            'Autokoulun paketti',
            s.pack
        ]
    ];
    service.push([
        'Lisäajotunnit',
        s.extra * s.hour
    ], [
        'EAS-koulutus',
        s.first && s.kind !== 4 ? s.eas : 0
    ], [
        'Riskientunnistamiskoulutus',
        s.kind === 0 ? s.rtk : 0
    ]);
    const authority = [
        [
            'Ajokorttilupa',
            s.licence
        ],
        [
            'Teoriakokeet',
            (1 + s.reTheory) * s.theory
        ],
        [
            s.kind === 1 ? 'Käsittelykokeet' : 'Ajokokeet',
            (1 + s.reExam) * s.exam
        ],
        [
            'Käsittelykokeen uusinnat',
            s.kind >= 3 ? s.reHandling * s.retry : 0
        ],
        [
            'Opetuslupa',
            privateLesson ? s.teaching : 0
        ]
    ];
    const groups = [
        service,
        authority,
        [
            [
                'Passikuvat',
                s.photos
            ],
            [
                'Lääkärintodistus',
                s.doctor
            ],
            [
                'Tutkintoajoneuvo',
                s.vehicle * (1 + s.reExam)
            ]
        ]
    ];
    return {
        rows: groups.flat(),
        groups,
        value: total(groups.flat()),
        fees: total(authority)
    };
}
