import { cities, jobs } from './data/finland.js';
import { cars } from './data/vehicles.js';
import { rigs } from './data/hardware.js';
import { devices } from './data/power.js';
import { car, carState } from './engine/car.js';
import { pc, pcState } from './engine/pc.js';
import { living, livingState } from './engine/living.js';
import { licence, licenceState } from './engine/licence.js';
import { salary, salaryState } from './engine/salary.js';
import { power, powerState } from './engine/power.js';
export const titles = [
    'Autot',
    'Tietokoneet',
    'Asuminen',
    'Ajokortti',
    'Palkat',
    'Sähkö',
    'Oma budjetti',
    'Menetelmät',
    'Tietoa palvelusta'
];
export const paths = [
    'autot',
    'tietokoneet',
    'asuminen',
    'ajokortti',
    'palkat',
    'sahko',
    'yhdistelma',
    'menetelmat',
    'tietoa'
];
export const headings = [
    'Autoilun kuukausikulut',
    'Pelikoneen arvolaskuri',
    'Yksin asumisen kulut',
    'Ajokortin hinta',
    'Nettopalkkalaskuri',
    'Sähkölaskuri',
    ...titles.slice(6)
];
export const engines = [
    car,
    pc,
    living,
    licence,
    salary,
    power
];
export const init = [
    carState,
    pcState,
    livingState,
    licenceState,
    salaryState,
    powerState
];
export const slug = (s)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-');
export const presets = [
    cars.map((x)=>[
            x.name,
            x.slug
        ]),
    rigs.map((r)=>r.slice(0, 2)),
    ...[
        0,
        1
    ].map(()=>cities.map((c)=>[
                c.name,
                slug(c.name)
            ])),
    jobs.map(([name])=>[
            name,
            slug(name)
        ]),
    devices.map((x)=>[
            x.name,
            x.slug
        ])
];
export const url = (i, j)=>'/' + paths[i] + (j == null ? '' : '/' + presets[i][j][1]);
export const routes = [
    {
        i: -1,
        path: '/',
        title: 'Paljonko arki oikeasti maksaa?',
        label: 'Etusivu'
    }
];
for (const [i, title] of headings.entries()){
    routes.push({
        i,
        title,
        path: url(i),
        label: titles[i]
    });
    presets[i]?.forEach(([name], j)=>{
        const labels = [
            name + ' – autoilun kulut',
            name + ' – pelikoneen arvo',
            'Yksin asuminen · ' + name,
            'Ajokortin hinta · ' + name,
            name + ' – palkka ja verot',
            name + ' – sähkönkulutus'
        ];
        routes.push({
            i,
            j,
            path: url(i, j),
            title: labels[i],
            label: name
        });
    });
}
routes.push({
    i: 0,
    path: '/autot/sahkoauto-vs-bensa-auto',
    title: 'Sähköauto vai bensiiniauto?',
    label: 'Corolla vai ID.4',
    j: 0
}, {
    i: 2,
    path: '/asuminen/kaupunkivertailu',
    title: 'Asumiskulut kaupungeittain',
    label: 'Kaupunkivertailu',
    j: 0
}, {
    i: 3,
    path: '/ajokortti/opetuslupa-vs-autokoulu',
    title: 'Opetuslupa vai autokoulu?',
    label: 'Opetuslupa',
    custom: {
        private: true
    }
}, {
    i: 3,
    path: '/ajokortti/moottoripyorakortti',
    title: 'Moottoripyöräkortin hinta',
    label: 'Moottoripyöräkortti',
    custom: licenceState(0, 3)
}, {
    i: 5,
    path: '/sahko/kodinkoneet',
    title: 'Kodin sähkönkulutus',
    label: 'Kodinkoneet',
    custom: powerState(0, true)
});
export const route = (path)=>routes.find((r)=>r.path === path.replace(/\/$/, '') || path === '/' && r.i === -1) ?? routes[0];
export const start = (r)=>({
        ...init[r.i]?.(r.j),
        ...r.custom
    });
