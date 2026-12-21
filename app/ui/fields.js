import { ico, esc, fmt, plain, money, btn, a, fold } from './base.js';
import { cities, jobs, powers, classes, living as livingDefaults } from '../data/finland.js';
import { cars } from '../data/vehicles.js';
import { cards, cpus, ram, disk, drive, box, psu, platform, tier, quality, hw } from '../data/hardware.js';
import { devices } from '../data/power.js';
import { presets, url } from '../catalog.js';
import { car } from '../engine/car.js';
import { link } from '../state.js';
export const cityNames = cities.map((x)=>x.name);
const hint = (t)=>t ? btn('hint', '?', 'hint', `aria-label="Lisätietoja" data-tip="${esc(t)}"`) : '';
export function controls(state, prefix = '') {
    const val = (k)=>state[k];
    const num = (k, name, unit = '€', max = 1000000, min = 0, step = 0, help = '', limit = max)=>{
        const key = prefix + k, v = val(k);
        const slider = step ? `<input type="range" min="${min}" max="${max}" step="${(v - min) % step === 0 ? step : 'any'}" data-step="${step}" value="${v}" data-range="${key}" aria-label="${name}" style="--pct:${Math.min(100, (v - min) * 100 / (max - min))}%">` : '';
        return `<div class="field ${slider ? 'hasrange' : ''}"><div><label for="${key}">${name}</label>${hint(help)}</div>
  <div class="box"><input inputmode="decimal" autocomplete="off" data-key="${key}" id="${key}" data-min="${min}" data-max="${limit}" value="${plain(v, k)}" aria-label="${name} ${unit}"><span>${unit}</span></div>${slider}</div>`;
    };
    const select = (k, name, opts, search = false)=>{
        const key = prefix + k;
        return `<div class="field select"><label for="${key}">${name}</label>${search ? btn('find:' + key, ico('search', 16) + 'Hae', 'find', 'aria-label="Hae valikosta"') : ''}<select data-key="${key}" id="${key}">${opts.map((t, i)=>`<option value="${i}" ${val(k) === i ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div>`;
    };
    const tabs = (k, name, opts, help = '')=>`<div class="field tabs"><div>${name}${hint(help)}</div><div role="group" aria-label="${name}" class="segments">${opts.map((t, i)=>btn('set:' + prefix + k + ':' + i, esc(t), +val(k) === i ? 'on' : '', `aria-pressed="${+val(k) === i}"`)).join('')}</div></div>`;
    const check = (k, name, help = '')=>`<div class="check"><label><input type="checkbox" data-key="${prefix + k}" ${val(k) ? 'checked' : ''}><span>${name}</span></label>${hint(help)}</div>`;
    const text = (k, name)=>`<label class="text">${name}<input data-key="${prefix + k}" maxlength="60" value="${esc(val(k))}"></label>`;
    return {
        num,
        select,
        tabs,
        check,
        text
    };
}
const title = (name)=>`<h2>${name}</h2>`;
const note = (body)=>`<p class="note">${body}</p>`;
const group = (name, ...fields)=>`<section class="group">${title(name)}${fields.join('')}</section>`;
const both = (s)=>`<div class="pair">${s}</div>`;
export function inputs(i, s, saved = {}) {
    const { num: n, select: sel, tabs: t, check: c } = controls(s);
    const month = (k, label)=>n(k, label, '€/kk');
    const year = (k, label)=>n(k, label, '€/v');
    const price = (k, label)=>n(k, label, 'snt/kWh', 1000);
    const city = ()=>sel('city', i === 4 ? 'Kotikunta' : 'Paikkakunta', cityNames, true);
    if (i === 0) return group('Auto ja ajomäärä', both(sel('model', 'Automalli', cars.map((x)=>x.name)) + sel('type', 'Käyttövoima', powers)), n('price', 'Ostohinta', '€', 120000, 0, 100, 'Käytä nykyarvoa, jos omistat auton jo.', 1000000), n('year', 'Vuosimalli', '', 2026, 1950), n('years', 'Omistusaika', 'v', 10, 1, 1), n('km', 'Ajomäärä vuodessa', 'km', 50000, 0, 500, 'Voit syöttää myös yli 50 000 km.', 1000000)) + group('Hankinta', t('finance', 'Maksutapa', [
        'Käteinen',
        'Rahoitus'
    ]), s.finance ? t('asPercent', 'Käsirahan yksikkö', [
        'Eurot',
        'Prosentit'
    ]) + n('down', 'Käsiraha', s.asPercent ? '%' : '€', s.asPercent ? 100 : s.price) + n('months', 'Laina-aika', 'kk', 84, 12, 1) + n('interest', 'Nimelliskorko', '%', 100) + n('setup', 'Perustamismaksu') + month('admin', 'Käsittelykulu') + n('balloon', 'Viimeinen lisäerä') + note('Lisäerä rajataan lainapääomaan. Maksuerä ja mahdollinen jäännösvelka näkyvät erittelyssä.') : c('opportunity', 'Laske mukaan sidotun pääoman kustannus', 'Tuotto, jonka voisit saada auton sijaan muusta sijoituksesta.') + (s.opportunity ? n('cashRate', 'Vaihtoehtoinen vuosituotto', '%', 100) : '')) + group('Energia', s.type === 3 ? n('ev', 'Sähköllä ajettu osuus', '%', 100, 0, 1) : '', s.type !== 4 ? n('litres', 'Polttoaineen kulutus', 'l/100 km') + n('fuel', 'Polttoaineen hinta', '€/l') : '', s.type >= 3 ? n('kwh', 'Sähkönkulutus häviöineen', 'kWh/100 km') + price('home', 'Kotilataus') + price('public', 'Julkinen lataus') + n('share', 'Kotona ladattu osuus', '%', 100, 0, 1) : '') + group('Arvonalenema ja vakuutukset', c('autoLoss', 'Arvioi arvonalenema iän ja käyttövoiman mukaan'), n('loss', 'Arvonalenema vuodessa', '%', 100), year('insurance', 'Liikennevakuutus'), t('insuranceType', 'Kaskon laajuus', [
        'Vain liikenne',
        'Osakasko',
        'Laaja kasko'
    ]), s.insuranceType ? year('cover', 'Laajan kaskon hinta') + (s.insuranceType === 1 ? note('Osakaskon arvio on 48 % laajan kaskon hinnasta.') : '') : '', n('baseTax', 'Ajoneuvoveron perusvero', '€/v', 1000000, 0, 0, 'Perusvero määräytyy muun muassa päästöjen tai massan mukaan. Tarkista summa verolipusta.'), year('driveTax', 'Käyttövoimavero')) + group('Muut käyttökulut', c('autoService', 'Arvioi huollot auton iän mukaan'), year('service', 'Huollot ja korjaukset'), year('tyres', 'Renkaat'), year('test', 'Katsastus'), month('wash', 'Pesut ja nesteet'), month('park', 'Pysäköinti'));
    if (i === 1) {
        const part = (k, label, parts)=>sel(k, label, parts.map(([name, v], j)=>j === parts.length - 1 ? name + ' / oma hinta' : name + ' · ' + fmt(v * (1 - hw.spread)) + '–' + money(v * (1 + hw.spread))), true) + n(k + 'Price', 'Oma hinta-arvio') + n(k + 'W', 'Teho pelatessa', 'W', 5000);
        return group('Näytönohjain ja prosessori', part('gpu', 'Näytönohjain', cards), part('cpu', 'Prosessori', cpus)) + group('Muut osat', both(sel('memory', 'Keskusmuisti', ram) + sel('ddr', 'Muistityyppi', [
            'DDR4',
            'DDR5'
        ]) + sel('space', 'Tallennustila', disk) + sel('drive', 'Levytyyppi', drive) + sel('platform', 'Suoritinkanta', platform) + sel('board', 'Emolevyn taso', tier)), sel('psu', 'Virtalähde', psu), sel('box', 'Kotelo ja jäähdytys', box)) + group('Kunto ja lisävarusteet', n('age', 'Koneen ikä', 'v', 25, 0, 1), sel('condition', 'Kunto', quality), c('warranty', 'Kuitti ja voimassa oleva takuu'), s.warranty ? n('left', 'Takuuta jäljellä', 'kk', 120) : '', c('boxes', 'Alkuperäiset laatikot tallessa'), c('assembly', 'Ammattilaisen kokoama'), c('windows', 'Siirrettävä Windows-lisenssi'), c('extras', 'Mukana näyttö tai oheislaitteita'), s.extras ? n('extra', 'Oheislaitteiden arvo') : '', n('discount', 'Pakettialennus', '%', 40, 0, 1));
    }
    if (i === 2) return group('Asunto', city(), t('area', 'Sijainti', [
        'Keskusta',
        'Muu alue',
        'Lähiö'
    ]), t('kind', 'Asuntotyyppi', [
        'Yksiö',
        'Kaksio',
        'Oma koko'
    ]), n('size', 'Pinta-ala', 'm²', 150, 8, 1, 'Syötä haluamasi pinta-ala. Oletusvuokra skaalautuu koon mukaan.', 500), t('own', 'Asumismuoto', [
        'Vuokra',
        'Omistusasunto'
    ]), s.own ? month('fee', 'Hoitovastike') + month('loan', 'Laina korkoineen') : month('rent', 'Vuokra') + c('autoRent', 'Arvioi vuokra koon ja alueen mukaan')) + group('Kiinteät menot', month('water', 'Vesimaksu'), month('insurance', 'Kotivakuutus'), month('base', 'Sähkön perusmaksut'), month('power', 'Sähkö siirtoineen'), month('net', 'Nettiyhteys')) + group('Ruoka ja liikkuminen', `<div class="presets">${livingDefaults.food.map((v, j)=>btn('food:' + v, [
            'Säästeliäs',
            'Keskitaso',
            'Mukava'
        ][j], s.food === v ? 'btn selected' : 'btn')).join('')}</div>`, n('food', 'Ruoka ja päivittäistavarat', '€/kk', 1000, 0, 5, '', 10000), sel('transport', 'Liikkuminen', [
        'Joukkoliikenne',
        'Kävely tai pyöräily',
        'Oma auto'
    ]), s.transport === 0 ? month('bus', 'Matkalippu') : s.transport === 2 ? month('car', 'Auton kulut') + (saved[0] ? btn('usecar', 'Käytä tallennettua autoa · ' + money(car(saved[0]).value) + '/kk') : a('/autot', 'Laske ja tallenna oman auton kulut', 'btn')) : '') + group('Arki ja vapaa-aika', month('phone', 'Puhelin'), month('hobby', 'Liikunta ja harrastukset'), month('stream', 'Suoratoistot'), month('other', 'Vaatteet, hygienia ja muut'), t('percent', 'Puskurisäästö', [
        'Euroina',
        'Osuus menoista'
    ]), n('saving', 'Puskuri', s.percent ? '%' : '€/kk', s.percent ? 100 : 1000000), month('income', 'Oma nettopalkka (valinnainen)'));
    if (i === 3) return group('Kortti ja opetustapa', city(), t('kind', 'Ajokorttiluokka', classes), note([
        'Henkilöauto',
        'Mopo',
        'Mopoauto',
        'Moottoripyörä, suora tutkinto',
        'Henkilöauto ja raskas perävaunu. Vertailu koskee autokoulupaketteja.'
    ][s.kind]), s.kind !== 4 ? t('private', 'Opetustapa', [
        'Autokoulu',
        'Opetuslupa'
    ]) : '', s.kind === 0 ? t('automatic', 'Vaihteisto', [
        'Manuaali',
        'Automaatti'
    ]) + (s.automatic ? note('Automaattivaihteisella autolla suoritetusta ajokokeesta seuraa yleensä erityisehto 78. Silloin saat ajaa vain automaattivaihteista autoa.') : '') : '', s.private ? n('teaching', 'Opetuslupa') + n('pedal', s.kind === 0 || s.kind === 2 ? 'Opetuspoljin ja asennus' : 'Opetusvarusteet') + n('inspection', 'Vapaaehtoinen tarkistus') + n('practice', 'Harjoittelun kulut') : sel('tier', 'Paketti', [
        'Peruspaketti',
        'Keskipaketti',
        'Laaja paketti'
    ]) + n('pack', 'Paketti ilman erilliskursseja'), n('extra', 'Lisäajotunnit', 'h', 15, 0, 1), n('hour', 'Lisätunnin hinta', '€/h')) + group('Erilliset koulutukset', s.kind !== 4 ? c('first', 'Ensimmäinen ajokortti') + (s.first ? n('eas', 'Ensimmäisen ajokortin koulutus (EAS)') : '') : note('BE-kortti edellyttää B-korttia.'), s.kind === 0 ? n('rtk', 'Riskientunnistamiskoulutus (RTK)', '€', 100000, 0, 0, 'B-korttiin vaadittava riskikoulutus myös opetusluvalla. Merkitse nolla, jos se sisältyy pakettiin.') : '') + group('Lupa, kokeet ja muut maksut', n('licence', 'Ajokorttilupa'), n('theory', 'Teoriakoe'), n('reTheory', 'Teoriakokeen uusinnat', 'kpl', 5, 0, 1, '', 50), n('exam', s.kind === 1 ? 'Käsittelykoe' : 'Ajokoe'), n('reExam', s.kind === 1 ? 'Käsittelykokeen uusinnat' : 'Ajokokeen uusinnat', 'kpl', 5, 0, 1, '', 50), s.kind >= 3 ? n('retry', 'Erillinen käsittelykokeen uusinta') + n('reHandling', 'Käsittelykokeen uusinnat', 'kpl', 5, 0, 1, '', 50) : '', n('vehicle', 'Ajoneuvon vuokra kokeeseen', '€/kerta'), n('photos', 'Passikuvat'), n('doctor', 'Lääkärintodistus tarvittaessa'));
    if (i === 4) return group('Palkka ja lisät', sel('job', 'Ammatti', jobs.map((j)=>j[0]), true), note('Suuntaa-antavia palkka-arvioita, joita voit muuttaa.'), `<div class="presets">${[
        'low',
        'mid',
        'high'
    ].map((k, j)=>btn('pay:' + k, [
            'Q1',
            'Mediaani',
            'Q3'
        ][j] + ' · ' + money(s[k]), s.gross === s[k] * (s.annual ? 12 : 1) ? 'btn selected' : 'btn')).join('')}</div>`, fold('Muokkaa palkkahaarukkaa', month('low', 'Alaneljännes (Q1)') + month('mid', 'Mediaani') + month('high', 'Yläneljännes (Q3)')), t('annual', 'Palkkakausi', [
        'Kuukausi',
        'Vuosi'
    ]), n('gross', 'Bruttopalkka', s.annual ? '€/v' : '€/kk', s.annual ? 144000 : 12000, 0, s.annual ? 600 : 50, 'Peruspalkka ilman erikseen lisättäviä lisiä tai lomarahaa.', s.annual ? 12000000 : 1000000), month('extra', 'Lisät ja bonukset'), c('bonus', 'Lisää lomaraha (puolet kuukausipalkasta)'), n('hours', 'Työtunnit kuukaudessa', 'h', 744, 1)) + group('Verotus ja jäsenmaksut', city(), n('local', 'Kunnallisvero', '%', 100), sel('age', 'Ikä vuoden alussa', [
        '17 vuotta',
        '18–64 vuotta',
        '65–67 vuotta',
        '68 vuotta tai enemmän'
    ]), sel('church', 'Kirkollisvero', [
        'Ei kirkollisveroa',
        'Evankelis-luterilainen',
        'Ortodoksinen'
    ]), s.church ? n('churchRate', 'Kirkollisveroprosentti', '%', 100) : '', sel('union', 'Jäsenyys', [
        'Ei jäsenyyttä',
        'Työttömyyskassa',
        'Ammattiliitto'
    ]), s.union === 1 ? month('fund', 'Kassamaksu') : s.union === 2 ? n('dues', 'Jäsenmaksu palkasta', '%', 100) : '', fold('Vähennykset', year('travel', 'Matkakulut omavastuun jälkeen') + year('household', 'Hyväksytty kotitalousvähennys') + year('costs', 'Tulonhankkimiskulut yhteensä') + note('Automaattinen tulonhankkimisvähennys on enintään 750 €. Syötä kulut kokonaisina.')), fold('Työntekijän vakuutusmaksut', n('pension', 'TyEL', '%', 100, 0, 0, 'Työntekijän eläkevakuutusmaksu. Vuonna 2026 maksu on sama kaikissa vakuutetuissa ikäryhmissä.') + n('unemployment', 'Työttömyysvakuutus', '%', 100) + n('daily', 'Päivärahamaksu', '%', 100) + n('health', 'Sairaanhoitomaksu', '%', 100)));
    const d = s.items[s.active], kind = devices[d.id].kind;
    const { num: m, select: pick, tabs: seg, check: yes, text } = controls(d, 'device.');
    return group('Kulutus', t('basket', 'Laskentatapa', [
        'Yksittäinen laite',
        'Kodin laitekori'
    ]), s.basket ? `<div class="presets basket">${s.items.map((x, j)=>btn('device:' + j, esc(x.name || 'Oma laite'), j === s.active ? 'btn selected' : 'btn')).join('')}${btn('add', ico('add', 16) + 'Lisää laite')}</div>` : '', pick('id', 'Laite', devices.map((v)=>v.name), true), kind === 'custom' ? text('name', 'Laitteen nimi') + seg('cycle', 'Kulutustapa', [
        'Teho',
        'Kulutus / kerta'
    ]) : '', kind === 'pc' ? seg('load', 'Käyttö', [
        'Kevyt',
        'Pelaaminen',
        'Huipputeho'
    ]) : kind === 'pump' ? seg('season', 'Kausi', [
        'Lämmitys',
        'Viilennys'
    ]) : '', kind === 'year' ? m('power', 'Vuosikulutus', 'kWh/v') : kind === 'cycle' || kind === 'custom' && d.cycle ? m('power', 'Kulutus kerralla', 'kWh') + m('frequency', 'Käyttökertoja viikossa', 'kpl', 50, 0, 1, '', 500) : kind === 'car' ? m('power', 'Kulutus lataushäviöineen', 'kWh/100 km') + m('frequency', 'Ajomäärä viikossa', 'km', 1500, 0, 10, '', 10000) : kind === 'sauna' ? `<div class="presets">${btn('sauna:6000', '6 kW')}${btn('sauna:9000', '9 kW')}</div>` + m('power', 'Kiukaan teho', 'W') + m('heating', 'Lämmitys', 'min', 180, 0, 5) + m('bathing', 'Saunominen', 'min', 180, 0, 5) + m('frequency', 'Saunakertoja viikossa', 'kpl', 14, 0, 1) + note('Saunomisen aikana käytämme keskimäärin puolta kiukaan tehosta.') : m('power', 'Keskiteho', 'W', kind === 'pc' ? 1200 : 3000, 0, 5, '', 1000000) + m('hours', 'Käyttö päivässä', 'h', 24, 0, .25) + (kind === 'pump' ? m('days', 'Kauden pituus', 'pv', 365, 0, 1) : m('frequency', 'Käyttöpäiviä viikossa', 'pv', 7, 0, 1)), kind === 'pc' ? yes('monitor', 'Pelinäyttö käytössä') + (d.monitor ? m('screen', 'Näytön teho', 'W') : '') + yes('standby', 'Lepotila muun ajan') + (d.standby ? m('idle', 'Lepotilan teho', 'W') : '') : '', s.basket && s.items.length > 1 ? btn('remove', 'Poista valittu laite', 'btn danger') : '') + group('Sähkösopimus', t('spot', 'Hinnoittelu', [
        'Kiinteähintainen',
        'Pörssisähkö'
    ]), s.spot ? n('average', 'Oma keskihinta', 'snt/kWh', 1000, -100) + price('margin', 'Myyjän marginaali') : price('fixed', 'Sähköenergia'), c('grid', 'Siirtomaksu ja sähkövero', 'Paikallinen verkkoyhtiö veloittaa sähkön siirrosta ja kerää sähköveron.'), s.grid ? price('transfer', 'Siirtomaksu') + price('tax', 'Sähkövero ja huoltovarmuusmaksu') : '', c('fees', 'Lisää perusmaksut'), s.fees ? month('base', 'Sähkön myynti') + (s.grid ? month('network', 'Sähkönsiirto') : '') : '', note('Syötä kaikki hinnat arvonlisäveroineen. Laske perusmaksut koko kodille vain kerran.'));
}
