import { titles, paths, init, engines, presets, url } from '../catalog.js';
import { link } from '../state.js';
import { a, btn, fmt, ico, number, money, symbols, esc } from './base.js';
import { art } from './illustrations.js';
import { salaryState, salary } from '../engine/salary.js';
import { powerState, power } from '../engine/power.js';
import { living, livingState } from '../engine/living.js';
import { licence, licenceState } from '../engine/licence.js';
import { car, carState } from '../engine/car.js';
const topics = [
    'Auton todelliset kuukausikulut',
    'Käytetyn pelikoneen arvo',
    'Yksin asumisen kuukausimenot',
    'Ajokortin hinta kaikkine kuluineen',
    'Käteen jäävä palkka verojen jälkeen',
    'Laitteiden ja kodin sähkökulut'
];
const shortcuts = [
    [
        'Corolla',
        'Octavia',
        'ID.4'
    ],
    [
        'RTX 3060 Ti',
        'RTX 4070',
        'RTX 4080'
    ],
    [
        'Helsinki',
        'Tampere',
        'Turku'
    ],
    [
        'B-kortti',
        'Opetuslupa',
        'Moottoripyörä'
    ],
    [
        'Sairaanhoitaja',
        'Myyjä',
        'Sähköasentaja'
    ],
    [
        'Pelikone',
        'Kiuas',
        'Kodinkoneet'
    ]
];
const choices = [
    [
        0,
        1,
        2
    ],
    [
        1,
        2,
        3
    ],
    [
        0,
        1,
        2
    ],
    [
        0,
        1,
        2
    ],
    [
        0,
        4,
        3
    ],
    [
        0,
        6,
        2
    ]
];
export const units = [
    '€/kk',
    '€',
    '€/kk',
    '€',
    '€/kk',
    '€/v',
    '€/kk'
];
const ranges = [
    [
        0,
        2,
        4,
        5
    ],
    [
        0,
        1,
        2,
        3
    ],
    [
        0,
        1,
        2,
        3,
        12
    ],
    [
        0,
        2,
        3,
        4,
        8
    ],
    [
        0,
        1,
        4,
        9
    ],
    [
        0,
        6,
        7
    ]
];
export function examples(annual = false) {
    const rows = [
        [
            0,
            0,
            'Toyota Corolla Hybrid'
        ],
        [
            2,
            1,
            'Yksiö Tampereella'
        ],
        [
            5,
            0,
            'Pelikone 4 h/pv'
        ],
        [
            4,
            0,
            'Sairaanhoitajan netto'
        ]
    ];
    return rows.map(([i, j, label])=>{
        const n = engines[i](init[i](j)).value * (annual ? 12 : 1) / (i === 5 ? 12 : 1);
        return a(url(i, j), `${ico(symbols[i], 21)}<span>${label}</span><b>${money(n, n < 20 ? 2 : 0)}<small>/${annual ? 'v' : 'kk'}</small></b>${ico('chev', 14)}`, 'sample');
    }).join('');
}
function indexCell(i) {
    const costs = ranges[i].map((j)=>engines[i](init[i](j)).value);
    const links = shortcuts[i].map((n, j)=>a(i === 3 ? [
            '/ajokortti',
            '/ajokortti/opetuslupa-vs-autokoulu',
            '/ajokortti/moottoripyorakortti'
        ][j] : i === 5 && j === 2 ? '/sahko/kodinkoneet' : url(i, choices[i][j]), n)).join('');
    return `<article class="cell">${art(i)}<span class="num">${number(i)}</span><h3>${a(url(i), titles[i])}</h3>
 <p>${topics[i]}</p><div class="range" title="Valittujen esimerkkien vaihteluväli">${fmt(Math.min(...costs))}–${fmt(Math.max(...costs))} ${units[i]}</div>
 <div class="shortcuts">${links}</div>${a(url(i), 'Avaa laskuri' + ico('arrow'), 'go')}</article>`;
}
function comparisons() {
    const pay = {
        ...salaryState(),
        gross: 4000
    }, electric = {
        ...powerState(),
        spot: true
    }, school = licenceState();
    const list = [
        [
            '/autot/sahkoauto-vs-bensa-auto#vertailu',
            'Corolla vai ID.4, kun ajat 15 000 km vuodessa?',
            'Ero ' + money(Math.abs(car(carState()).value - car(carState(2)).value)) + '/kk'
        ],
        [
            '/asuminen/kaupunkivertailu#vertailu',
            'Paljonko yksin asuva säästää Oulussa Helsinkiin verrattuna?',
            money((living(livingState(0)).value - living(livingState(3)).value) * 12) + '/v'
        ],
        [
            '/ajokortti/opetuslupa-vs-autokoulu#vertailu',
            'Mitä eroa on autokoulun ja opetusluvan hinnalla?',
            'Ero ' + money(licence(school).value - licence({
                ...school,
                private: true
            }).value)
        ],
        [
            link(4, pay),
            'Paljonko 4 000 euron palkasta jää käteen?',
            money(salary(pay).value) + '/kk'
        ],
        [
            link(5, electric),
            'Mitä neljä tuntia pelaamista päivässä maksaa pörssisähköllä?',
            money(power(electric).value) + '/v'
        ]
    ];
    return list.map(([u, t, v])=>a(u, `<span>${t}</span><b>${v}</b>${ico('chev', 16)}`, 'question')).join('');
}
export function home() {
    return `<section class="hero"><div class="lead">
 <h1>Paljonko arki<br><span>oikeasti maksaa?</span></h1>
 <p>Laske ja vertaile arjen kustannuksia Suomessa. Kuusi ilmaista laskuria ilman kirjautumista.</p>
 <div class="finder">${ico('search', 25)}<input id="quick" type="search" autocomplete="off" placeholder="Hae laskuria, autoa tai kaupunkia…" aria-label="Hae laskuria"><kbd>Ctrl K</kbd><div id="results" class="results" hidden></div></div>
 <div class="try"><span>Kokeile</span>${a(url(0, 0), 'Toyota Corolla')}${a(url(2, 2), 'Yksiö Turussa')}${a(url(5, 0), 'Pelikone')}</div></div>
 <section class="ticket"><div class="ticketTop"><h2>Hintaesimerkkejä</h2><div class="period">${btn('sample:0', 'Kk', 'on', 'aria-pressed="true" aria-label="Kuukaudessa"')}${btn('sample:1', 'Vuosi', '', 'aria-pressed="false"')}</div></div>
 <div id="samples">${examples()}</div><div class="ticketBase"><span>Arviot · 12/2026</span><i aria-hidden="true"></i></div></section></section>
 <section class="directory"><div class="heading"><h2>Laskurit</h2>${a('/menetelmat', ico('book', 17) + 'Miten hinnat lasketaan?')}</div>
 <div class="cells">${topics.map((_, i)=>indexCell(i)).join('')}</div></section>
 <section class="popular"><h2>Suosittuja vertailuja</h2>${comparisons()}</section>
 <section class="principles">${[
        [
            'book',
            'Avoimet kaavat',
            'Näet, mistä summa syntyy. Voit muuttaa oletuksia rivi kerrallaan.'
        ],
        [
            'check',
            'Aina ilmainen',
            'Kaikki laskurit ja tulokset ovat käytössä ilman tunnuksia.'
        ],
        [
            'shield',
            'Reilu rahoitus',
            'Merkitsemme mainoslinkit erikseen. Kaupalliset linkit eivät vaikuta laskelmiin.'
        ]
    ].map(([k, t, d])=>`<div>${ico(k, 22)}<h3>${t}</h3><p>${d}</p></div>`).join('')}</section>`;
}
