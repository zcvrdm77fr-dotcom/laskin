# Paljonko.fi

**Mitä asiat oikeasti maksavat Suomessa?** Paljonko.fi yhdistää kuusi maksutonta laskuria ja oman kuukausibudjetin. Tulokset päivittyvät kirjoittaessa. Laskelmat voi jakaa linkillä tai tulostaa.

Sivusto on staattinen. Node.js tuottaa 99 HTML-sivua, ja selain hoitaa laskennan. Käyttöön ei tarvita palvelintaustaa, API-avaimia, tietokantaa tai käyttäjätunnuksia.

## Kokeile paikallisesti

Tarvitset **Node.js 24:n** tai uudemman. Alla oleva esikatselukomento käyttää Python 3:a. Riippuvuuksia ei tarvitse asentaa.

```sh
git clone https://github.com/zcvrdm77fr-dotcom/laskin.git
cd laskin
npm run check
python3 -m http.server 8080 --directory dist
```

Avaa [localhost:8080](http://localhost:8080/). Windowsissa voit korvata komennon `python3` komennolla `py -3`. Avaa sivut HTTP-palvelimen kautta, jotta selaimen moduulilataus ja juuresta alkavat linkit toimivat.

| Komento | Mitä se tekee |
| --- | --- |
| `npm test` | Testaa laskukaavat, reitit, syötteet, jakolinkit ja budjetin. |
| `npm run build` | Luo juuriosoitteeseen sopivan `dist/`-hakemiston. |
| `npm run check` | Ajaa testit, rakentaa sivuston ja tarkistaa sisäiset viittaukset sekä metatiedot. |
| `npm run pages` | Rakentaa ja tarkistaa GitHub Pagesiin sopivan `docs/`-hakemiston polkuun `/laskin/`. |

## Laskurit

| Osoite | Mitä voit laskea |
| --- | --- |
| `/autot` | Omistamisen kulut kuukaudessa ja kilometriä kohti, rahoitus, arvonalenema ja kahden auton vertailu. |
| `/tietokoneet` | Käytetyn koneen arvo osina ja kokonaisena, myyntihinnat, ilmoitusteksti ja arvio pelitehosta. |
| `/asuminen` | Yksin asumisen kulut 17 paikkakunnalla, omistus- ja vuokra-asuminen sekä tarvittava bruttopalkka. |
| `/ajokortti` | Autokoulu ja opetuslupa, kurssit, viranomaismaksut ja kokeiden uusiminen eri korttiluokissa. |
| `/palkat` | Nettotulot 20 esimerkkiammatissa tai omalla palkalla, vähennykset ja korotuksen vaikutus. |
| `/sahko` | Laitteiden kulutus ja vuosihinta. Mukana ovat siirto, vero ja valinnaiset perusmaksut. |
| `/yhdistelma` | Kuukauden käyttövara ja säästöaste. Myös ajokortin ja tietokoneen voi jakaa säästötavoitteiksi. |

**Kokeile laskureita yhdessä.** Valitse palkkalaskurissa ammatti ja kotikunta. Lisää tulos budjettiin, laske asuminen ja tallenna sekin. Avaa sitten *Oma budjetti*. Jos lisäät auton, voit valita, säilyykö myös matkalippu. Sähkörivin voi käyttää joko lisäkuluna tai asumisen sähköarvion korvaajana.

Haku avautuu näppäimillä **Ctrl + K** tai **⌘ + K**. Hae esimerkiksi *Tampere yksiö*, *RTX 4070* tai *sairaanhoitaja*. Tuloksen voi tallentaa PDF-tiedostoksi selaimen tulostustoiminnolla.

## Julkaisu

### GitHub Pages

**[Avaa julkinen sivusto](https://zcvrdm77fr-dotcom.github.io/laskin/)**

GitHub Pages julkaisee [gh-pages-haaran](https://github.com/zcvrdm77fr-dotcom/laskin/tree/gh-pages) juurihakemiston. Lähdekoodi ja rakennettu [docs](docs/)-kansio ovat `main`-haarassa. Pelkkä muutos `main`-haaraan ei päivitä julkista sivustoa.

Tee muutokset lähdetiedostoihin ja aja `npm run check` sekä `npm run pages`. Tallenna myös päivitetty `docs/` samaan commitiin ja pushaa `main` GitHubiin. Rakennus luo kohdehakemiston uudelleen, joten pidä pysyvät kuvat ja mahdollinen oma `CNAME` lähdekansiossa `public/`.

Julkaise tarkistetun `main`-haaran `docs/`-sisältö seuraavilla komennoilla Bashissa. Varmista ensin, että olet repon juuressa ja että edellinen julkaisu vastaa odotuksiasi.

```bash
git fetch origin main gh-pages &&
julkaisu=$(git commit-tree origin/main:docs -p origin/gh-pages -m "Päivitä Paljonko.fi") &&
git push origin "$julkaisu:refs/heads/gh-pages"
```

Tarkista [julkaisun tila](https://github.com/zcvrdm77fr-dotcom/laskin/actions) ja avaa julkinen sivusto, kun julkaisu on valmis.

### Oma verkkotunnus tai toinen polku

Oletuksena `npm run build` käyttää ensisijaisissa osoitteissa verkkotunnusta `https://paljonko.fi`. Verkkotunnuksen rekisteröinti, DNS ja palvelimen asetukset tehdään erikseen. Vaihda kanoninen osoite ja sivuston juuripolku asettamalla `SITE_URL` ennen rakennusta.

```sh
SITE_URL=https://esimerkki.fi/laskin/ npm run build
```

Julkaise `dist/`-hakemiston sisältö valitsemaasi polkuun. Palvelimen pitää osata tarjota hakemiston `index.html`. Rakennus luo myös `sitemap.xml`-, `robots.txt`- ja `404.html`-tiedostot. Jokaisella laskurilla on omat metatiedot, murupolku sekä sovelluksen ja kysymysten rakenteiset tiedot.

## Rakenne ja tietojen päivitys

| Tiedosto tai kansio | Sisältö |
| --- | --- |
| [src/engine](src/engine/) | Käyttöliittymästä riippumattomat laskentamoduulit ja budjetti. |
| [src/data/finland.ts](src/data/finland.ts) | Kunnat, veroprosentit, valtion asteikko, palkkahaarukat, vuokrat ja ajokorttimaksut. |
| [src/data/vehicles.ts](src/data/vehicles.ts) | Automallit ja käyttövoimakohtaiset oletukset. |
| [src/data/hardware.ts](src/data/hardware.ts) | Komponentit, hinnat, tehot ja arvokertoimet. |
| [src/data/power.ts](src/data/power.ts) | Laiteprofiilit, tariffit ja sähkövero. |
| [src/data/editorial.ts](src/data/editorial.ts) | Kaavojen kuvaukset, lähteet ja usein kysytyt kysymykset. |
| [src/data/partners.ts](src/data/partners.ts) | Mainospaikkojen osoitteet sekä palautteen kohde. Tyhjä kumppaniosoite piilottaa linkin. |
| [src/catalog.ts](src/catalog.ts) | Reitit, esiasetukset ja laskurien rekisteri. |
| [src/state.ts](src/state.ts) ja [src/update.ts](src/update.ts) | Syötteiden rajat, linkkien käsittely ja toisiinsa vaikuttavien kenttien päivitykset. |
| [src/ui](src/ui/), [src/client.ts](src/client.ts) ja [public/site.css](public/site.css) | Sivupohjat, omat SVG-piirrokset, selainlogiikka ja tyylit. |
| [build.mjs](build.mjs) ja [tests](tests/) | Staattinen sivugeneraattori sekä Node-testit. |

### Lukujen tulkinta

Lähtökohtana on **joulukuu 2026**. Vuokrat, autokoulupaketit, palkkahaarukat, laitteiden tehot ja käytettyjen osien hinnat ovat muokattavia esimerkkejä. Sivusto ei nouda ilmoituksia tai pörssihintoja reaaliajassa. Nettopalkka on arvio tavalliselle Manner-Suomen palkansaajalle. Tarkista henkilökohtainen verotus OmaVerosta.

Verojen ja maksujen päivittämisessä käytettäviä lähteitä ovat [valtion tuloveroasteikko](https://www.finlex.fi/fi/lainsaadanto/2025/1140), [kunta- ja kirkollisverot](https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2025/1012), [sosiaalivakuutusmaksut](https://www.vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/yritys_tyonantajana/sosiaalivakuutusmaksut/), [Traficomin hinnasto](https://www.traficom.fi/fi/hinnat/tieliikenteen-tutkinto-ja-lupapalvelujen-asiakashinnat) ja [sähkön verotaulukko](https://www.vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/valmisteverotus/sahkovero/verotaulukot). Päivitä samalla päiväys, menetelmät ja vastaavat testit. Säilytä esiasetusten järjestys, sillä jakolinkit käyttävät niiden indeksejä.

## Hakukoneet ja mainokset

[XML-sivukartta](https://zcvrdm77fr-dotcom.github.io/laskin/sitemap.xml) sisältää kaikkien sivujen ensisijaiset osoitteet. Sama luettelo on saatavana myös [tekstitiedostona](https://zcvrdm77fr-dotcom.github.io/laskin/sitemap.txt). [src/search.ts](src/search.ts) tuottaa hakukuvaukset samoista oletuksista kuin laskuri. Laskelmien jakolinkit viittaavat hakukoneille aina laskurin pysyvään osoitteeseen. Säilytä Googlen omistajuusvahvistus, kun päivität sivustoa.

GitHub Pages ‑julkaisussa etusivun ja laskurien alla on yksi mukautuva AdSense-paikka. [public/adsense.js](public/adsense.js) ohittaa kyselyparametreja sisältävät osoitteet ja upotukset. Mainospyyntö odottaa Googlen suostumusrajapinnan vastausta. Oma budjetti ja tietosivut eivät lataa mainosskriptiä.

Mainosten näyttäminen edellyttää Googlelta hyväksyttyä sivustoa ja toimivaa suostumusviestiä. Julkaise [public/ads.txt](public/ads.txt) myös isäntänimen juuressa osoitteessa `https://zcvrdm77fr-dotcom.github.io/ads.txt`. Projektipolku `/laskin/ads.txt` ei yksin riitä. Vastaavasti hakurobotit lukevat `robots.txt`-tiedoston juuresta. Muille osoitteille tehdyt koontiversiot eivät käytä tämän julkaisun mainostiliä tai omistajuusvahvistusta.

### GitHub Pagesin juurihakemisto

[pages-root/](pages-root/) on erillisen `zcvrdm77fr-dotcom.github.io`-käyttäjäsivuston julkaisuvalmis pohja. Se sisältää budjettioppaan, AdSensen vahvistustagin, `ads.txt`-tiedoston ja viittauksen laskurien sivukarttaan. `gh-pages`-haaran päivitys tässä repossa julkaisee vain `/laskin/`-polun. Jos juurisivustolla on jo sisältöä, yhdistä tiedostot sen omiin asetuksiin ennen julkaisua. Älä korvaa muiden julkaisijoiden `ads.txt`-rivejä tai muiden projektien hakurobottisääntöjä.

## Tietosuoja ja palaute

Budjetti tallentuu selaimen `localStorage`-muistiin. Jokaisesta laskurista voi tallentaa yhden ajankohtaisen laskelman. Jaettu osoite sisältää vertailuun tarvittavat muutetut arvot ja voi näkyä selaushistoriassa tai palvelimen lokeissa. Tarkista, mitä jaat.

Voit ilmoittaa virheestä [GitHub Issuesissa](https://github.com/zcvrdm77fr-dotcom/laskin/issues). Käytä esimerkkilukuja ja jätä henkilötiedot pois. Sivuston palautelomake avaa luonnoksen käyttäjän tarkistettavaksi.

Inter-kirjasin jaellaan paikallisesti [SIL Open Font License 1.1 -lisenssillä](public/OFL.txt).
