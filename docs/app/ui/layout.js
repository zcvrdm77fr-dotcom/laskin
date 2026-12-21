import { titles, url, presets } from '../catalog.js';
import { ico, iconBtn, btn, nav, a, fold, esc } from './base.js';
import { notes } from '../data/editorial.js';
import { partners, feedbackAddress } from '../data/partners.js';
export const logo = a('/', `<svg width="32" height="30" aria-hidden="true" viewBox="0 0 32 30" fill="#14533e"><path d="M1 27 5 15h6L7 27ZM10 27l6-19h6l-6 19ZM19 27l8-25h5l-8 25Z"/></svg><span>Paljonko<span>.fi</span></span>`, 'logo');
export function header(i) {
    const budget = a('/yhdistelma', ico('wallet', 20) + 'Oma budjetti<small class="badge" hidden></small>', 'budgetLink');
    return `<a class="skip" href="#sisalto">Siirry sisältöön</a><header><div class="wrap">${logo}<nav>${nav(i)}</nav><div class="actions">${budget}${iconBtn('search', 'Hae laskuria', 'search')}${iconBtn('menu', 'Valikko', 'menu', 'iconBtn mobile')}</div></div></header>`;
}
export function footer() {
    return `<footer><div class="wrap"><div class="footgrid"><div>${logo}<p>Mitä asiat oikeasti maksavat Suomessa.</p></div>
 <div><b>Laskurit</b>${nav(-1)}</div><div><b>Esimerkkejä</b>${[
        0,
        1,
        2
    ].map((j)=>a(url(2, j), 'Asuminen · ' + presets[2][j][0])).join('')}${[
        0,
        1,
        4
    ].map((j)=>a(url(4, j), presets[4][j][0])).join('')}</div>
 <div><b>Palvelu</b>${a('/yhdistelma', 'Oma budjetti')}${a('/menetelmat', 'Laskentamenetelmät')}${a('/tietoa', 'Tietoa palvelusta')}${a('/tietoa#rahoitus', 'Rahoitus ja tietosuoja')}${a('/tietoa#palaute', 'Anna palautetta')}</div></div>
 <div class="copyright"><span>© Paljonko.fi</span><span>Muokattavat arviot ovat budjetoinnin tueksi. Tarkista verot ja maksut aina viranomaiselta.</span></div></div></footer>
 <dialog id="dialog" aria-labelledby="modalTitle"></dialog><div class="toast" role="status" hidden></div>`;
}
export function top(r, desc, actions = true) {
    const nested = r.path.split('/').length > 2;
    return `<div class="crumb">${a('/', 'Etusivu')} / ${nested ? a(url(r.i), titles[r.i]) + ' / ' + r.label : titles[r.i]}</div>
 <div class="pagehead"><div><h1>${r.title}</h1><p>${desc}</p></div>${actions ? '<div class="pageactions">' + btn('share', ico('share') + 'Jaa laskelma') + iconBtn('print', 'Tulosta laskelma', 'print') + '</div>' : ''}</div>`;
}
export function partner(i, compact = false) {
    const [title, note, href] = partners[i];
    if (!href) return '';
    return `<aside class="partner"><small>Mainoslinkki</small>
 ${a(href, title, 'ad')}${compact ? '' : '<p>' + note + '</p>'}${a('/tietoa#rahoitus', 'Tietoa rahoituksesta')}</aside>`;
}
const sources = (i)=>`<p>${notes[i].source}</p><p>Oletukset on koottu 21.12.2026. Hintoja ei haeta reaaliajassa.</p><div class="links">${notes[i].links.map(([name, href])=>a(href, name)).join('')}</div>`;
export function after(i, example = '') {
    const other = [
        [
            5,
            4,
            3
        ],
        [
            5,
            4
        ],
        [
            4,
            5,
            0
        ],
        [
            0,
            4
        ],
        [
            2,
            6
        ],
        [
            1,
            0,
            2
        ]
    ][i];
    const n = notes[i];
    return `<section class="reading">${example ? '<h2>Esimerkki oletusarvoilla</h2><p>' + esc(example) + '</p>' : ''}<h2>Laskentaperusteet</h2>${fold('Miten tämä lasketaan?', '<p>' + n.formula + '</p>')}${fold('Oletusarvot ja lähteet', sources(i))}
 <h2>Usein kysyttyä</h2>${n.faq.map(([q, v])=>fold(q, '<p>' + v + '</p>')).join('')}
 <h2>Katso myös</h2><div class="links">${other.map((j)=>a(url(j), titles[j])).join('')}</div>
 ${fold('Kaikki esimerkit', `<div class="links">${presets[i].map(([n], j)=>a(url(i, j), n)).join('')}</div>`)}</section>`;
}
export function info(r) {
    return r.i === 7 ? top(r, 'Mistä luvut tulevat ja mitä ne sisältävät?', false) + `<section class="article"><p>Esimerkit kuvaavat Suomen hintatasoa joulukuussa 2026. Ne ovat muokattavia arvioita. Päivitämme oletuksia käsin, kun hinnastot tai vuoden veroperusteet muuttuvat. Tarkista päivämäärä ja vaihda vanha luku omaan hintaasi.</p>
 ${notes.map((n, i)=>`<h2>${a(url(i), titles[i])}</h2><p>${n.formula}</p>${sources(i)}`).join('')}</section>` : top(r, 'Paljonko.fi auttaa vertaamaan arjen menoja ennen päätöstä.', false) + `<section class="article"><h2>Kuusi maksutonta laskuria</h2>
 <p>Laske auton, asunnon tai sähkön kustannukset, arvioi pelikoneen hinta ja suunnittele ajokortin hankintaa. Voit yhdistää luvut palkkaasi omassa budjetissa. ${a('/menetelmat', 'Tutustu laskentaan.')}</p>
 <h2 id="rahoitus">Miten rahoitamme sivuston?</h2><p>Etusivulla ja laskureissa voidaan näyttää Google AdSense ‑mainoksia. Mainokset ja mahdolliset mainoslinkit on merkitty erikseen. Mainostajat eivät vaikuta laskentaan tai tulosten järjestykseen.</p>
 <h2>Tietosuoja</h2><p>Laskenta tapahtuu selaimessasi. Budjettiin tallentamasi tiedot säilyvät tämän selaimen paikallisessa tallennustilassa. Voit poistaa ne budjettisivulta. Jaetun linkin osoite sisältää laskelman luvut. Linkki voi jäädä selaushistoriaan ja palvelimen lokiin. Älä liitä mukaan henkilö- tai yhteystietoja.</p>
 <h2>Google-mainokset ja evästeet</h2>
 <p>Kun selain ottaa yhteyttä Googleen mainoksia ja suostumuskyselyä varten, Google saa esimerkiksi IP-osoitteen ja selaintietoja. Google ja sen kumppanit voivat käyttää evästeitä ja laitetunnisteita mainosten näyttämiseen, kohdentamiseen ja tehokkuuden mittaamiseen valintojesi mukaan.</p>
 <p>Voit kieltäytyä mainosevästeistä ja silti käyttää kaikkia laskureita. Kun Googlen suostumusviesti on käytössä, voit muuttaa valintaasi tai perua suostumuksen sivun alareunan tietosuoja-asetuksista. ${a('https://policies.google.com/technologies/partner-sites?hl=fi', 'Näin Google käyttää tietoja kumppanisivustoilla.')}</p>
 <p>Oma budjetti, tietosivu ja laskentamenetelmät toimivat ilman mainoskoodia. Sitä ei ladata myöskään laskelmalinkissä, jonka osoite sisältää syötettyjä arvoja.</p>
 <h2 id="palaute">Anna palautetta</h2><p>${feedbackAddress ? 'Palaute avautuu GitHubissa tarkistettavaksi. Julkaistu palaute näkyy kaikille, joten jätä henkilötiedot pois.' : 'Voit luoda palautetekstin ja kopioida sen. Lomake ei lähetä tietoja.'}</p>
 <label>Aihe<select id="topic"><option>Korjaus laskuriin</option><option>Uusi laskuri</option><option>Muu palaute</option></select></label>
 <label>Viesti<textarea id="message" rows="5" maxlength="2500"></textarea></label>${btn('feedback', feedbackAddress ? 'Avaa palaute GitHubissa' : 'Kopioi palaute', 'btn primary')}</section>`;
}
