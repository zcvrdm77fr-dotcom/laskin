import { start, engines } from './catalog.js';
import { cars } from './data/vehicles.js';
import { cards, cpus } from './data/hardware.js';
import { cities, jobs } from './data/finland.js';
import { fmt, money } from './ui/base.js';
import { licence } from './engine/licence.js';
import { car, secondCar } from './engine/car.js';
import { living, relocate } from './engine/living.js';
export function snippet(r) {
    const { i, path } = r, calculate = engines[i];
    if (!calculate) return '';
    if (path.split('/').length === 2) return [
        'Mitä auto maksaa kuukaudessa ja kilometriä kohti? Laske arvonalenema, polttoaine, lainakulut, huollot ja vakuutukset. Vertaa kahta autoa rinnakkain.',
        'Arvioi käytetyn tietokoneen myyntihinta näytönohjaimen, prosessorin, iän ja kunnon perusteella. Vertaa kokonaisen koneen arvoa osien hintoihin.',
        'Paljonko rahaa tarvitset omaan kotiin? Laske vuokra, sähkö, ruoka, liikkuminen ja säästövara. Vertaa yksin asumisen hintaa eri kaupungeissa.',
        'Laske ajokortin kokonaishinta kursseineen, ajotunteineen ja viranomaismaksuineen. Vertaa autokoulua ja opetuslupaa eri paikkakunnilla.',
        'Laske bruttopalkasta käteen jäävä summa kuukaudessa ja vuodessa. Kokeile eri kotikuntia ja tarkista, miten verot ja vakuutusmaksut vaikuttavat.',
        'Laske laitteen sähkönkulutus ja kustannus käyttöajan ja tehon avulla. Ota mukaan sähkön hinta, siirto, verot ja kodin muut laitteet.'
    ][i];
    const s = start(r), x = calculate(s);
    if (path.endsWith('/sahkoauto-vs-bensa-auto')) {
        const b = car(secondCar(s));
        return `Kun ajoa kertyy ${fmt(s.km)} km vuodessa, Corolla maksaa arviolta ${money(x.value)}/kk ja ID.4 ${money(b.value)}/kk. Kokeile, miten ajomäärä vaikuttaa hintaeroon.`;
    }
    if (path.endsWith('/kaupunkivertailu')) {
        const b = living(relocate(s, s.compare));
        return `Yksiössä asuvan kuukausibudjetti on esimerkissä ${money(x.value)} Helsingissä ja ${money(b.value)} Oulussa. Vertaa kaikkia ${cities.length} paikkakuntaa samoilla arjen menoilla.`;
    }
    if (path.endsWith('/opetuslupa-vs-autokoulu')) return `B-kortti opetusluvalla maksaa esimerkissä ${money(x.value)} ja autokoulussa ${money(licence({
        ...s,
        private: false
    }).value)}. Vertaa kursseja, kokeita ja opetusauton kuluja.`;
    if (i === 0) return `${cars[s.model].name} (${s.year}) maksaa esimerkissä ${money(x.value)}/kk, kun ajoa kertyy ${fmt(s.km)} km vuodessa. Arvonaleneman osuus on ${money(x.loss)}/kk.`;
    if (i === 1) return `Käytetyn pelikoneen hinta-arvio on ${money(x.value)}. Esimerkkikoneessa on ${cards[s.gpu][0]} ja ${cpus[s.cpu][0]}. Vertaa myyntiä kokonaisena ja osina.`;
    if (i === 2) return `${cities[s.city].name} · Yksin asuvan esimerkkibudjetti on ${money(x.value)}/kk. Siihen sisältyy ${money(s.rent)} vuokraa, ${money(s.food)} ruokaan ja ${money(s.bus)} matkalippuun.`;
    if (i === 3) return `${cities[s.city].name} · ${s.kind === 3 ? 'Moottoripyöräkortin' : 'B-kortin'} hinta on esimerkissä ${money(x.value)}, josta viranomaismaksuja on ${money(x.fees)}. Kokeile lisäajotuntien ja uusintojen vaikutusta.`;
    if (i === 4) return `${jobs[s.job][0]} · Esimerkkipalkasta ${money(s.gross)}/kk jää käteen arviolta ${money(x.value)}/kk. Vaihda bruttopalkka ja kotikunta omiin tietoihisi.`;
    return `${s.basket ? 'Kodin laitekori' : s.items[0].name} kuluttaa esimerkissä ${fmt(x.kwh, 1)} kWh vuodessa. Arvio on ${money(x.value, 2)}/v siirtoineen ja veroineen. Laske hinta omalla sopimuksellasi.`;
}
export function searchTitle(r) {
    if (r.i === -1) return 'Arjen kustannukset Suomessa – 6 ilmaista laskuria';
    const pick = [
        'Autoilun kulut kuukaudessa – autolaskuri',
        'Käytetyn pelikoneen arvo – hintalaskuri',
        'Yksin asumisen kulut – vuokra ja arjen menot',
        'Ajokortin hinta – autokoulu ja opetuslupa',
        'Nettopalkkalaskuri 2026 – paljonko jää käteen?',
        'Sähkölaskuri – laitteiden kulutus ja hinta'
    ];
    if (r.path.split('/').length === 2) return pick[r.i] || r.title;
    if (r.i === 4) return r.label + ' – bruttopalkka ja nettopalkka 2026';
    if (r.i === 2 && r.j !== undefined && !r.path.endsWith('vertailu')) return r.label + ' – yksin asumisen kulut ja yksiön vuokra';
    return r.title;
}
