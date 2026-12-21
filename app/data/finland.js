const rows = [
    [
        'Helsinki',
        5.3,
        1,
        1.8,
        830,
        1110,
        74,
        1080,
        99
    ],
    [
        'Tampere',
        7.6,
        1.25,
        2,
        665,
        860,
        65,
        950,
        89
    ],
    [
        'Turku',
        7.1,
        1.2,
        1.75,
        625,
        810,
        57,
        930,
        89
    ],
    [
        'Oulu',
        8.1,
        1.3,
        2.25,
        570,
        735,
        59,
        890,
        85
    ],
    [
        'Espoo',
        5.3,
        1,
        1.8,
        785,
        1050,
        74,
        1050,
        99
    ],
    [
        'Vantaa',
        6.4,
        1,
        1.8,
        740,
        970,
        74,
        990,
        95
    ],
    [
        'Jyväskylä',
        8.1,
        1.45,
        1.95,
        575,
        740,
        60,
        890,
        85
    ],
    [
        'Kuopio',
        8.1,
        1.45,
        2,
        590,
        775,
        59,
        920,
        88
    ],
    [
        'Lahti',
        8.6,
        1.45,
        1.8,
        535,
        710,
        64,
        905,
        89
    ],
    [
        'Rovaniemi',
        8.9,
        1.4,
        2.25,
        635,
        825,
        56,
        990,
        94
    ],
    [
        'Joensuu',
        8.1,
        1.5,
        2,
        540,
        705,
        59,
        880,
        82
    ],
    [
        'Vaasa',
        8.4,
        1.4,
        2,
        550,
        725,
        52,
        915,
        85
    ],
    [
        'Pori',
        8.7,
        1.5,
        2,
        485,
        640,
        55,
        860,
        79
    ],
    [
        'Hämeenlinna',
        8.4,
        1.3,
        1.8,
        545,
        720,
        60,
        895,
        85
    ],
    [
        'Seinäjoki',
        9.2,
        1.6,
        2,
        530,
        680,
        55,
        865,
        82
    ],
    [
        'Naantali',
        6.4,
        1.35,
        1.75,
        580,
        760,
        57,
        940,
        89
    ],
    [
        'Raisio',
        7.6,
        1.15,
        1.75,
        555,
        715,
        57,
        915,
        87
    ]
];
export const cities = rows.map(([name, local, ev, ort, one, two, bus, school, hour])=>({
        name,
        local,
        ev,
        ort,
        one,
        two,
        bus,
        school,
        hour
    }));
export const tax = {
    steps: [
        [
            0,
            12.64
        ],
        [
            22000,
            19
        ],
        [
            32600,
            30.25
        ],
        [
            40100,
            33.25
        ],
        [
            52100,
            37.5
        ]
    ],
    pension: [
        7.3,
        7.3,
        7.3,
        0
    ],
    unemployment: [
        0,
        .89,
        0,
        0
    ],
    daily: .88,
    dailyFloor: 17255,
    health: 1.1,
    base: 4265,
    baseDecay: .18,
    work: 3430,
    older: 4630,
    workRate: .18,
    decay: .02,
    from: 35000,
    to: 50550,
    yleFloor: 15150,
    yleLimit: 160,
    yleRate: .025,
    costFloor: 750,
    employer: [
        17.1,
        1.91,
        .31,
        .65
    ],
    pensionMin: 71.72
};
export const jobs = [
    [
        'Sairaanhoitaja',
        3100,
        3550,
        4050
    ],
    [
        'Ohjelmistokehittäjä',
        3900,
        4900,
        5900
    ],
    [
        'Luokanopettaja',
        3250,
        3750,
        4250
    ],
    [
        'Sähköasentaja',
        2900,
        3450,
        4000
    ],
    [
        'Myyjä',
        2200,
        2550,
        3000
    ],
    [
        'Lähihoitaja',
        2600,
        3010,
        3440
    ],
    [
        'Varastotyöntekijä',
        2450,
        2800,
        3200
    ],
    [
        'Diplomi-insinööri',
        4400,
        5600,
        6900
    ],
    [
        'Lastentarhanopettaja',
        2850,
        3150,
        3500
    ],
    [
        'Putkiasentaja',
        2950,
        3450,
        4050
    ],
    [
        'Kirjanpitäjä',
        2700,
        3200,
        3770
    ],
    [
        'Tradenomi',
        2900,
        3600,
        4600
    ],
    [
        'Poliisi',
        3200,
        3850,
        4450
    ],
    [
        'Palomies',
        3000,
        3500,
        4100
    ],
    [
        'Rekka-autonkuljettaja',
        2800,
        3350,
        3950
    ],
    [
        'Parturi-kampaaja',
        1930,
        2230,
        2600
    ],
    [
        'Kokki',
        2280,
        2650,
        3020
    ],
    [
        'Ravintolapäällikkö',
        2800,
        3350,
        3940
    ],
    [
        'Markkinointiasiantuntija',
        3200,
        3950,
        4750
    ],
    [
        'Myyntineuvottelija',
        2400,
        3050,
        3900
    ]
];
export const living = {
    area: [
        1.15,
        1,
        .87
    ],
    food: [
        230,
        330,
        460
    ],
    water: 24,
    insurance: 13,
    power: 25,
    base: 9,
    net: 20,
    phone: 22,
    hobby: 40,
    stream: 15,
    other: 95,
    saving: 5,
    fee: 245,
    loan: 820
};
export const fees = {
    licence: 28,
    teaching: 29,
    theory: 46,
    exam: [
        110,
        36,
        85,
        85,
        125
    ],
    retry: [
        0,
        0,
        0,
        36,
        57
    ],
    scale: [
        1,
        .22,
        .38,
        .72,
        .35
    ],
    tier: [
        .82,
        1,
        1.32
    ],
    rtk: 410,
    eas: 65,
    pedal: 230,
    practice: 140,
    photos: 18
};
export const classes = [
    'B',
    'AM/120',
    'AM/121',
    'A1 / A2 / A',
    'BE'
];
export const powers = [
    'Bensiini',
    'Diesel',
    'Itselataava hybridi',
    'Lataushybridi',
    'Täyssähkö'
];
