import { start, titles, presets, url, init, engines } from '../catalog.js';
import { notes } from '../data/editorial.js';
import { cars } from '../data/vehicles.js';
import { classes, cities, jobs } from '../data/finland.js';
import { cards } from '../data/hardware.js';
import { total, ratio } from '../engine/common.js';
import { example, settings, budget } from '../engine/budget.js';
import { link } from '../state.js';
import { top, after, info, partner } from './layout.js';
import { home } from './home.js';
import { inputs, controls } from './fields.js';
import { receipt, comparison, valueText, headline, ledger } from './results.js';
import { esc, ico, btn, a, money, percent, line, fold } from './base.js';
export const dock = (i, v)=>btn('drawer', `<strong>${valueText(i, v)}</strong><span>Näytä erittely ${ico('up', 17)}</span>`, 'dock');
export function summary(i, s) {
    if (!s) return 'Ei lisätty';
    return [
        cars[s.model]?.name,
        cards[s.gpu]?.[0],
        cities[s.city]?.name,
        classes[s.kind] + ' · ' + cities[s.city]?.name,
        money(s.gross) + (s.annual ? ' vuodessa' : ' kuussa'),
        s.basket ? 'Kodin laitekori' : s.items?.[s.active]?.name
    ][i];
}
export function budgetView(data, opts, isExample, shared = false) {
    const r = budget(data, opts);
    const { num, check } = controls(opts);
    const source = isExample ? 'Esimerkkibudjetti' : shared ? 'Jaettu budjetti' : 'Omat tallennukset';
    const lines = [
        4,
        2,
        0,
        5,
        3,
        1
    ].map((i)=>{
        const s = data[i], state = s || init[i](), included = opts['inc' + i];
        const sum = s ? engines[i](s).value : 0;
        return `<div class="budgetRow">${s ? check('inc' + i, titles[i]) : '<b>' + titles[i] + '</b>'}<span>${esc(summary(i, s))}</span>
  <strong>${s && included ? valueText(i, sum) : '–'}</strong>${a(link(i, state), s ? 'Muokkaa' : 'Lisää', 'edit')}${s ? btn('delete:' + i, ico('close', 17), 'iconBtn', 'aria-label="Poista ' + titles[i] + '"') : ''}</div>`;
    }).join('');
    return `<div class="work"><div class="inputs"><section class="group"><h2>${source}</h2>
 <p class="note">${isExample ? 'Tutustu esimerkkiin tai aloita tyhjästä. Muutokset eivät korvaa omia tallennuksia ilman tallennusta.' : 'Valitse laskelmat, jotka haluat mukaan. Tallenna muokattu laskelma laskurin tulospaneelista.'}</p>
 ${lines}</section><section class="group"><h2>Budjetin asetukset</h2>
 ${data[5] && data[2] ? check('replace', 'Korvaa asumisen sähkönkulutus sähkölaskelmalla') : ''}
 ${data[5] && data[0] && data[5].items.some((d)=>d.id === 8) ? check('ev', 'Jätä kotilataus pois auton kuluista') : ''}
 ${data[2]?.transport === 0 && data[0] ? check('keepBus', 'Säilytä matkalippu auton rinnalla') : ''}
 ${data[3] || data[1] ? num('months', 'Kertahankintojen säästöaika', 'kk', 60, 1, 1) : '<p class="note">Lisää ajokortti tai tietokone, niin voit jakaa hankinnan usealle kuukaudelle.</p>'}
 <div class="presets">${btn('saveBudget', 'Tallenna budjetti', 'btn primary')}${btn('clear', isExample || shared ? 'Aloita tyhjästä' : 'Tyhjennä budjetti')}</div></section></div>
 <div class="side"><section class="receipt">${headline(6, r.value, money(r.annual) + ' ensimmäisenä vuonna')}
 ${line('Nettopalkka', money(r.income))}${ledger(r.rows)}${line('Kuukauden menot', money(total(r.rows), 2))}
 ${line('Vapaaksi jäävä osuus', r.income ? percent(ratio(r.value, r.income) * 100) : '–')}
 ${r.edits.map((t)=>'<p class="note">' + t + '</p>').join('')}<p class="note">Säästöaste kuvaa vapaata osuutta nettopalkasta puskurin ja valittujen tavoitteiden jälkeen.</p></section></div></div>${dock(6, r.value)}`;
}
const quick = [
    [
        0,
        1,
        2,
        3,
        4,
        5,
        6
    ],
    [
        0,
        1,
        2,
        3,
        5
    ],
    [
        0,
        1,
        2,
        3,
        6,
        15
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
        4
    ],
    [
        0,
        6,
        7,
        8
    ]
];
export function buttons(i, s) {
    const idx = [
        s.model,
        s.rig,
        s.city,
        s.city,
        s.job,
        s.items?.[s.active]?.id
    ][i];
    return quick[i].map((j)=>btn('preset:' + j, i === 0 && j !== 6 ? [
            'Corolla',
            'Octavia',
            'ID.4',
            'Model 3',
            'XC60',
            'BMW 320d'
        ][j] : presets[i][j][0], j === idx ? 'btn selected' : 'btn', `aria-pressed="${j === idx}"`)).join('');
}
export function page(r, exampleText = '') {
    const i = r.i;
    if (i === -1) return home();
    if (i > 6) return info(r);
    if (i === 6) return top(r, 'Yhdistä tulot, menot ja kertahankinnat samaan kuukausibudjettiin.') + '<div id="budget">' + budgetView(example(), settings, true) + '</div>';
    const s = start(r), x = engines[i](s);
    return top(r, notes[i].intro) + `<div class="presetRow"><div class="presets" id="presets">${buttons(i, s)}</div>${btn('reset', ico('reset', 16) + 'Palauta', 'reset')}</div>
 <div class="work"><div class="left"><div id="inputs" class="inputs">${inputs(i, s)}</div>
 <section class="compare" id="vertailu">${comparison(i, s, x)}${partner(i, true)}</section>
 ${after(i, exampleText)}</div><div class="side" id="side">${receipt(i, s, x)}</div></div>
 <div id="dock">${dock(i, x.value)}</div>`;
}
