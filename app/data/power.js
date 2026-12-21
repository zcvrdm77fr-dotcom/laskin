export const rates = {
    fixed: 8.5,
    spot: 6.5,
    margin: .49,
    transfer: 4.5,
    tax: 2.325 * 1.255,
    base: 4.99,
    grid: 8,
    scenarios: [
        5,
        10,
        25
    ],
    loads: [
        80,
        420,
        720
    ],
    pump: [
        620,
        450
    ],
    season: [
        210,
        70
    ],
    saunaDuty: .5
};
const profiles = [
    [
        'Pelikone',
        'pelikone-kulutus',
        'pc',
        420,
        4,
        7
    ],
    [
        'Kannettava tietokone',
        'kannettava',
        'w',
        45,
        6,
        6
    ],
    [
        'Jääkaappipakastin',
        'jaakaappi',
        'year',
        230,
        0,
        7
    ],
    [
        'Astianpesukone',
        'astianpesukone',
        'cycle',
        .9,
        0,
        5
    ],
    [
        'Pyykinpesukone',
        'pyykinpesukone',
        'cycle',
        .65,
        0,
        4
    ],
    [
        'Kuivausrumpu',
        'kuivausrumpu',
        'cycle',
        1.8,
        0,
        3
    ],
    [
        'Sähkökiuas',
        'sahkosauna-hinta',
        'sauna',
        6000,
        0,
        2
    ],
    [
        'Ilmalämpöpumppu',
        'ilmalampopumppu-kustannus',
        'pump',
        620,
        12,
        7
    ],
    [
        'Sähköauton kotilataus',
        'sahkoauton-kotilataus',
        'car',
        20,
        0,
        250
    ],
    [
        'Kahvinkeitin',
        'kahvinkeitin',
        'w',
        1000,
        .15,
        7
    ],
    [
        'Televisio 55″ OLED',
        'oled-tv',
        'w',
        105,
        3,
        7
    ],
    [
        'Televisio 65″ LED',
        'led-tv',
        'w',
        120,
        3,
        7
    ],
    [
        'Wi-Fi-reititin',
        'reititin',
        'w',
        10,
        24,
        7
    ],
    [
        'Pelikonsoli (PS5 / Xbox)',
        'pelikonsoli',
        'w',
        175,
        2,
        5
    ],
    [
        'Robotti-imuri',
        'robotti-imuri',
        'cycle',
        .06,
        0,
        5
    ],
    [
        'Kylpyhuoneen lattialämmitys',
        'lattialammitys',
        'w',
        400,
        8,
        7
    ],
    [
        'Oma laite',
        'oma-laite',
        'custom',
        100,
        2,
        7
    ]
];
export const devices = profiles.map(([name, slug, kind, power, hours, frequency])=>({
        name,
        slug,
        kind,
        power,
        hours,
        frequency
    }));
