import { total, ratio } from '../engine/common.js';
import { engines, init, presets, url } from '../catalog.js';
import { car, secondCar } from '../engine/car.js';
import { salary, needed } from '../engine/salary.js';
import { living, relocate } from '../engine/living.js';
import { licence, school } from '../engine/licence.js';
import { power } from '../engine/power.js';
import { jobs, cities, classes, tax } from '../data/finland.js';
import { cars } from '../data/vehicles.js';
import { rates } from '../data/power.js';
import { cards, cpus, disk, drive, box, psu, platform, tier, ram, quality } from '../data/hardware.js';
import { ico, esc, fmt, percent, money, btn, a, fold, line, share, table } from './base.js';
import { controls, cityNames } from './fields.js';
import { link, budgetUrl } from '../state.js';
import { units } from './home.js';
import { partner } from './layout.js';
export const captions = [
    'Autoilun hinta',
    'Reilu markkinahinta',
    'Kuukausimenot',
    'Kokonaishinta',
    'Nettopalkka',
    'Sähkön vuosihinta',
    'Kuukaudessa jää'
];
export const valueText = (i, v)=>fmt(v, i === 5 || Math.abs(v) < 10 ? 2 : 0) + ' ' + units[i];
export function headline(i, v, sub) {
    return `<div class="number"><div>${captions[i]}</div><output aria-live="polite" class="${v < 0 ? 'negative' : ''}">${fmt(v, i === 5 || Math.abs(v) < 10 ? 2 : 0)} <span>${units[i]}</span></output><p>${sub}</p></div>`;
}
const colors = [
    '#14533e',
    '#568778',
    '#2c4f6b',
    '#86a89b',
    '#a66321',
    '#697b86',
    '#9e6146',
    '#556b4d',
    '#abb5af',
    '#334f45'
];
function item(row, denom, i) {
    return `<div class="entry"><i style="background:${i < 0 ? 'transparent' : colors[i % colors.length]}"></i><span>${esc(row[0])}</span><small>${share(row[1], denom)}</small><b>${money(row[1], 2)}</b></div>`;
}
export function ledger(rows, groups, names, denom = total(rows)) {
    const parts = groups ? groups.map((g, j)=>[
            names[j],
            total(g)
        ]) : rows;
    const positive = parts.reduce((sum, [, n])=>sum + Math.max(0, n), 0);
    return `<div class="bar" aria-hidden="true">${parts.map(([, v], j)=>`<i style="width:${100 * ratio(Math.max(0, v), positive)}%;background:${colors[j % colors.length]}"></i>`).join('')}</div>
 <div class="ledger">${parts.map((r, j)=>{
        const row = item(r, denom, j);
        return groups && groups[j].length > 1 ? fold(row, groups[j].map((row)=>item(row, denom, -1)).join('')) : row;
    }).join('')}</div>`;
}
const note = (s)=>`<p class="note">${s}</p>`;
const radio = (s, k, labels)=>controls(s).tabs(k, k === 'include' ? 'Arvonalenema' : 'Myyntitapa', labels);
export function receipt(i, s, r, saved = {}) {
    const v = r.value, year = money(v * 12) + '/v';
    let sub = '', before = '', after = '', pre = '', names, denom = total(r.rows);
    if (i === 0) {
        sub = year + (s.km ? ' · ' + money(12 * v / s.km, 2) + '/km' : '');
        before = radio(s, 'include', [
            'Ei mukana',
            'Mukana'
        ]);
        names = [
            'Arvo ja rahoitus',
            'Energia',
            'Vakuutukset ja verot',
            'Ylläpito',
            'Pysäköinti'
        ];
        if (s.finance) after = fold('Lainan maksuerät', line('Tavallinen maksuerä', money(r.payment, 2) + '/kk') + line('Viimeinen lisäerä', money(r.final)) + line('Velkaa myyntihetkellä', money(r.balance)) + note('Lainan lyhennystä ei lisätä toistamiseen kustannuksiin.'));
        after += note(s.include ? 'Sisältää keskimäärin ' + money(r.loss, 2) + ' arvonalenemaa kuukaudessa.' : 'Arvonalenema ja lainanlyhennykset eivät sisälly summaan.');
    }
    if (i === 1) {
        sub = 'Pyyntihinta ' + money(r.ask) + ' · nopea myynti ' + money(r.fast);
        before = radio(s, 'parts', [
            'Kokonaisena',
            'Osina'
        ]);
        after = (r.compatible ? '' : `<p class="warn">Tarkista prosessorin, muistin ja emolevyn yhteensopivuus.</p>`) + btn('listing', 'Luo myynti-ilmoitus', 'btn wide');
        const p = init[5]();
        p.items[0].power = r.watts;
        after += a(link(5, p), 'Laske sähkökulut · ' + fmt(r.watts) + ' W', 'textLink');
    }
    if (i === 2) {
        names = [
            'Asunto ja kiinteät',
            'Ruoka',
            'Liikkuminen',
            'Arki ja puskuri'
        ];
        sub = year + ' · asuminen ' + share(r.housing, v);
        const gross = needed(v, s.city);
        after = a(link(4, {
            ...init[4](0, s.city),
            gross
        }), line('Tarvittava bruttopalkka', money(gross) + '/kk'), 'callout');
        if (s.income) after += line('Palkasta jää', money(s.income - v) + '/kk');
    }
    if (i === 3) {
        names = [
            'Opetus ja harjoittelu',
            'Viranomaismaksut',
            'Muut maksut'
        ];
        sub = classes[s.kind] + ' · ' + cities[s.city].name + ' · ' + (s.private ? 'Opetuslupa' : 'Autokoulu');
        if (s.kind !== 4) after = line('Hintaero', money(Math.abs(v - licence({
            ...s,
            private: !s.private
        }).value)));
    }
    if (i === 4) {
        sub = year + ' · ' + money(v / s.hours, 2) + '/h';
        denom = r.gross;
        const raised = salary({
            ...s,
            gross: s.gross + (s.annual ? 1200 : 100)
        });
        const kept = (raised.value - v) / (raised.gross - r.gross) * 100;
        pre = line('Brutto keskimäärin', money(r.gross, 2)) + line('Verot ja maksut', share(r.gross - v, r.gross));
        after = line('Netto kuukaudessa', money(v, 2)) + line('Rajaveroaste', percent(100 - kept)) + note('Seuraavasta sadasta eurosta jää noin ' + money(kept, 2) + '. Verot ja sairausvakuutus vievät ' + share(r.tax, r.gross) + ' brutosta.') + a(link(2, {
            ...init[2](s.city),
            income: +v.toFixed(2)
        }), 'Laske, mitä asumisen jälkeen jää', 'textLink') + a(budgetUrl({
            ...saved,
            4: s,
            2: saved[2] ?? init[2](s.city)
        }), 'Kokeile palkkaa budjetissa', 'textLink');
    }
    if (i === 5) {
        sub = money(v / 12, 2) + '/kk · ' + money(v / 365, 2) + '/pv · ' + fmt(r.kwh, 1) + ' kWh/v';
        after = line('Viidessä vuodessa', money(5 * v, 2)) + note('Kulutukseen sidottu hinta on ' + fmt(100 * r.unit, 2) + ' snt/kWh.');
        if (s.basket) after += fold('Laitteiden osuus kulutuksesta', r.items.map((d, j)=>line(esc(d.name), fmt(r.shares[j], 1) + ' kWh · ' + share(r.shares[j], r.kwh))).join(''), true);
    }
    const pinned = saved[i] && link(i, saved[i]) === link(i, s);
    return `<section class="receipt">${headline(i, v, sub)}${before}${pre}${ledger(r.rows, r.groups, names, denom)}${after}
 <div class="pin">${btn('pin', ico(pinned ? 'check' : 'add') + (pinned ? 'Poista budjetista' : saved[i] ? 'Päivitä budjettiin' : 'Lisää omaan budjettiin'), 'btn primary wide')}${pinned ? a('/yhdistelma', 'Avaa oma budjetti', 'textLink') : ''}</div></section>${partner(i)}`;
}
export function listing(s, r) {
    return [
        `Myydään pelikone – ${cards[s.gpu][0]} ja ${cpus[s.cpu][0]}`,
        '',
        `Pyynti ${money(r.ask)}${s.parts ? ' osista yhteensä' : ''}. ${s.parts ? 'Myyn osina.' : 'Myyn kokonaisena.'}`,
        '',
        'Näytönohjain · ' + cards[s.gpu][0],
        'Prosessori · ' + cpus[s.cpu][0],
        'Muisti · ' + ram[s.memory] + ' DDR' + (s.ddr + 4),
        'Tallennustila · ' + disk[s.space] + ' ' + drive[s.drive],
        'Emolevy · ' + platform[s.platform] + ', ' + tier[s.board].toLowerCase(),
        'Virtalähde · ' + psu[s.psu],
        'Kotelo · ' + box[s.box],
        '',
        'Ikä noin ' + fmt(s.age) + ' v. Kuntoarvio on ' + quality[s.condition].toLowerCase() + '.',
        s.warranty ? 'Kuitti löytyy, takuuta jäljellä ' + s.left + ' kk.' : 'Takuuta ei luvata.',
        s.boxes ? 'Alkuperäiset laatikot mukana.' : '',
        s.assembly ? 'Ammattilaisen kokoama.' : '',
        s.windows ? 'Windows-lisenssi mukana.' : '',
        s.extras ? 'Mukana myös näyttö tai oheislaitteita.' : '',
        s.parts ? '\nOsien hinta-arviot\n' + r.rows.map(([n, v])=>n + ' · ' + money(v)).join('\n') : ''
    ].join('\n').trim();
}
const h = (s)=>`<h2>${s}</h2>`;
const duo = (a, b, x, y, unit = '')=>`<div class="duo">${line(esc(a), money(x) + unit)}${line(esc(b), money(y) + unit)}</div>`;
export function comparison(i, s, r, sort = [
    -1,
    1
]) {
    const { select } = controls(s);
    const sorted = (data)=>sort[0] === -1 ? data : data.sort((x, y)=>sort[1] * (sort[0] === 0 ? x[0].localeCompare(y[0], 'fi') : x[sort[0]] - y[sort[0]]));
    if (i === 0) {
        const b = secondCar(s), other = car(b), boundary = (other.fixed - r.fixed) / (r.unit - other.unit);
        const carA = cars[s.model].name, carB = cars[s.compare].name;
        const breakeven = Number.isFinite(boundary) && boundary > 0 ? `Kustannukset ovat yhtä suuret, kun ajoa kertyy noin ${fmt(boundary * 12)} km vuodessa. Sen jälkeen edullisempi on ${r.unit > other.unit ? carB : carA}.` : 'Näillä oletuksilla autojen kustannukset eivät leikkaa positiivisella ajomäärällä.';
        const points = r.curve.map((v, j)=>[
                15 + j * 94,
                18 + 85 * (1 - ratio(v, s.price))
            ]);
        return h('Vertaile kahta autoa') + select('compare', 'Vertailuauto', cars.map((x)=>x.name)) + duo(carA, carB, r.value, other.value, '/kk') + line('Ero vuodessa', money(Math.abs(r.value - other.value) * 12)) + note(breakeven) + note('Vertailuauto käyttää samaa ajomäärää, omistusaikaa, rahoitustapaa ja pysäköintikulua. Muut autokohtaiset tiedot tulevat mallin oletuksista.') + h('Auton arvo viidessä vuodessa') + `<svg viewBox="0 0 500 122" class="curve" role="img" aria-label="Auton jäännösarvo vuosittain"><path d="M15 18H485M15 60H485M15 103H485" stroke="#dcd9d0"/><polyline points="${points.join(' ')}" fill="none" stroke="#14533e" stroke-width="3"/>${points.map(([x, y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#14533e"/>`).join('')}</svg>` + table([
            'Omistusaika',
            'Jäännösarvo',
            'Arvoa jäljellä'
        ], r.curve.map((v, j)=>[
                j ? j + ' v' : 'Ostohetki',
                money(v),
                share(v, s.price)
            ]));
    }
    if (i === 1) return h('Kokonaisena vai osina?') + duo('Koko kone', 'Osat erikseen', r.whole, r.parts) + line('Ero', money(Math.abs(r.parts - r.whole), 2)) + note(s.memory === 0 ? '8 Gt muistia voi rajoittaa uudempia pelejä. Kerro, onko vapaita muistipaikkoja.' : s.platform === 0 ? 'AM4-alustalle löytyy käytettyjä päivitysosia. DDR5-muisti edellyttää uutta emolevyä.' : 'Näytönohjaimen malli vaikuttaa usein eniten ostajan arvioon. Kerro myös virtalähteen tarkka malli.') + table([
        'Myyntitapa',
        'Nopea',
        'Arvio',
        'Pyynti'
    ], [
        false,
        true
    ].map((parts)=>{
        const x = engines[1]({
            ...s,
            parts
        });
        return [
            btn('set:parts:' + +parts, parts ? 'Osina' : 'Kokonaisena', 'tablebtn'),
            money(x.fast),
            money(x.value),
            money(x.ask)
        ];
    }));
    if (i === 2) {
        const other = living(relocate(s, s.compare)), helsinki = living(relocate(s, 0)).value;
        const rows = cities.map((c, j)=>{
            const copy = relocate(s, j), cost = living(copy).value;
            return [
                c.name,
                s.own ? copy.fee + copy.loan : copy.rent,
                copy.bus,
                cost,
                (cost - helsinki) * 12,
                j
            ];
        });
        return h('Vertaa kaupunkeja') + select('compare', 'Vertailukaupunki', cityNames) + duo(cities[s.city].name, cities[s.compare].name, r.value, other.value, '/kk') + line('Ero vuodessa', money(Math.abs(other.value - r.value) * 12)) + note(s.own ? 'Laina ja vastike pysyvät samoina eri kaupungeissa.' : 'Vertailussa käytetään samaa asunnon kokoa, aluetyyppiä ja kulutustasoa. Oma vuokra koskee valittua kaupunkia.') + table([
            'Kaupunki',
            s.own ? 'Laina ja vastike' : 'Vuokra',
            'Lippu',
            'Yhteensä / kk',
            'Ero Helsinkiin / v'
        ], sorted(rows).map(([name, ...nums])=>[
                btn('set:city:' + nums[4], name, 'tablebtn'),
                ...nums.slice(0, 4).map((n)=>money(n))
            ]), true);
    }
    if (i === 3) {
        const rows = cities.map((c, j)=>{
            const q = {
                ...s,
                ...j === s.city ? {} : school(j, s.kind, s.tier, s.automatic),
                private: false
            }, x = licence(q);
            return [
                c.name,
                q.pack,
                q.hour,
                x.fees,
                x.value,
                j
            ];
        });
        const schoolCost = licence({
            ...s,
            private: false
        }), own = licence({
            ...s,
            private: true
        });
        return (s.kind !== 4 ? h('Autokoulu vai opetuslupa?') + duo('Autokoulu', 'Opetuslupa', schoolCost.value, own.value) + table([
            'Kulut',
            'Autokoulu',
            'Opetuslupa'
        ], [
            'Opetus',
            'Viranomaiset',
            'Muut kulut'
        ].map((k, j)=>[
                k,
                money(total(schoolCost.groups[j])),
                money(total(own.groups[j]))
            ])) : '') + h('Autokoulut paikkakunnittain') + note('Alueelliset hinta-arviot sisältävät valitut koulutukset ja uusinnat. Vaihda esimerkkihinnat saamasi tarjouksen lukuihin.') + table([
            'Kaupunki',
            'Paketti',
            'Lisätunti',
            'Viranomaiset',
            'Yhteensä',
            'Huomio'
        ], sorted(rows).map(([name, p, h, f, v, j])=>[
                btn('set:city:' + j, name, 'tablebtn'),
                money(p),
                money(h),
                money(f),
                money(v),
                v < schoolCost.value ? 'Alle valitun' : v === schoolCost.value ? 'Sama hinta' : 'Yli valitun'
            ]), true);
    }
    if (i === 4) {
        const labels = [
            'Työnantajan TyEL',
            'Sairausvakuutus',
            'Työttömyysvakuutus',
            'Muut vakuutukset'
        ];
        return h('Mitä palkankorotuksesta jää?') + table([
            'Muutos',
            'Brutto / kk',
            'Netto / kk',
            'Ero käteen'
        ], [
            -500,
            0,
            500,
            1000
        ].map((delta)=>{
            const gross = Math.max(0, r.monthly + delta), v = salary({
                ...s,
                gross,
                annual: false
            }).value;
            return [
                btn('raise:' + gross, delta === 0 ? 'Valittu' : (delta > 0 ? '+' : '') + money(gross - r.monthly), 'tablebtn'),
                money(gross),
                money(v),
                money(v - r.value, 2)
            ];
        })) + line('Vähennysten hyöty kuukaudessa', money(r.value - salary({
            ...s,
            travel: 0,
            household: 0,
            costs: 0
        }).value, 2)) + fold('Paljonko työnantaja maksaa?', labels.map((n, j)=>line(n + ' · ' + percent(tax.employer[j], 2), money(r.employer[j], 2))).join('') + line('Yhteensä palkan kanssa', money(r.gross + r.employer.reduce((a, b)=>a + b, 0), 2) + '/kk') + note('Esimerkki tavallisesta työsuhteesta. Vakuutusyhtiö, ikä ja työnantajan palkkasumma voivat muuttaa maksua.'));
    }
    const cost = (n)=>power({
            ...s,
            spot: false,
            fixed: n
        }).value;
    return h('Vertaa sähkön hintoja') + duo('Kiinteähintainen', 'Pörssisähkö', power({
        ...s,
        spot: false
    }).value, power({
        ...s,
        spot: true
    }).value, '/v') + table([
        'Energian hinta',
        'Vuodessa',
        'Ero valittuun'
    ], rates.scenarios.map((n, j)=>[
            btn('price:' + n, [
                'Halpa yö',
                'Keskihinta',
                'Talvipiikki'
            ][j] + ' · ' + n + ' snt', 'tablebtn'),
            money(cost(n), 2),
            money(cost(n) - r.value, 2)
        ])) + note('Jos saat siirrettyä neljänneksen käytöstä 5 sentin tunneille, säästö olisi noin ' + money(Math.max(0, (r.value - cost(5)) * .25), 2) + ' vuodessa. Hintaesimerkit vaihtavat energian kiinteää hintaa.') + (s.basket ? h('Laitekorin kulutus') + ledger(r.items.map((d, j)=>[
            d.name,
            r.shares[j] * r.unit
        ])) + note('Laitteiden vuosihinnat eivät sisällä perusmaksuja.') : '');
}
