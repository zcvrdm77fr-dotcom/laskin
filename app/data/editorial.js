const fees = [
    'Traficomin hinnasto',
    'https://www.traficom.fi/fi/hinnat/tieliikenteen-tutkinto-ja-lupapalvelujen-asiakashinnat'
];
const stats = [
    'Tilastokeskus',
    'https://stat.fi/'
];
export const notes = [
    {
        intro: 'Ostohinta ei kerro, paljonko auto maksaa kuukaudessa. Laske mukaan myös arvonalenema, huollot ja rahoitus.',
        formula: 'Jäännösarvo saadaan kertomalla ostohinta vuosittain jäljelle jäävällä osuudella. Jaamme arvonaleneman omistuskuukausille. Lisäämme ajomäärästä riippuvat energiakulut ja kiinteät kulut. Rahoituksessa mukaan lasketaan korot ja maksut vain omistusajalta. Mahdollista loppuvelkaa pitää silti lyhentää.',
        source: 'Autojen hinnat, kulutus, verot ja vakuutukset ovat malliesimerkkejä. Tarkista vero rekisteritiedoista. Arvioitu huoltotarve kasvaa auton iän mukana.',
        links: [
            [
                'Traficom',
                'https://www.traficom.fi/fi/autoilijat/ajoneuvon-verotus'
            ]
        ],
        faq: [
            [
                'Miksi lainanlyhennys puuttuu kuluista?',
                'Lyhennys pienentää velkaa. Auton arvon menetys näkyy jo arvonalenemassa. Tarkista erikseen, riittääkö kuukausibudjetti maksuerään.'
            ],
            [
                'Milloin sähköauto tulee halvemmaksi?',
                'Korkeampi kiinteä kulu voi tasoittua, kun kilometrejä kertyy. Vertailu laskee rajan kahden auton kiinteistä kuluista ja kilometrikohtaisesta energian hinnasta.'
            ]
        ]
    },
    {
        intro: 'Arvioi osien arvo, vertaa myyntitapoja ja tee kokoonpanosta valmis myynti-ilmoitus.',
        formula: 'Laskemme osien hinnat yhteen ja korjaamme summaa iän, kunnon, pakkausten ja takuun mukaan. Yli kahden vuoden iästä vähennämme 1,7 % lisävuotta kohti. Kokonaisesta koneesta annetaan oletuksena 8 % pakettialennus. Nopea myynti on 10 % alle arvion ja pyynti 10 % sen yli.',
        source: 'Osahinnat ja niiden ±12 %:n vaihteluvälit ovat laskentaesimerkkejä. Ne eivät perustu reaaliaikaisiin ilmoituksiin. Vertaa saman kuntoisia osia ennen hinnoittelua.',
        links: [
            [
                'Tori',
                'https://www.tori.fi/'
            ],
            [
                'TechBBS',
                'https://bbs.io-tech.fi/'
            ]
        ],
        faq: [
            [
                'Miksi koneesta voi saada enemmän osina?',
                'Yksittäiselle osalle löytyy usein enemmän ostajia. Osina myynti vaatii kuitenkin useita kauppoja ja mahdollisesti useita lähetyksiä.'
            ],
            [
                'Mitä ilmoitukseen kannattaa kirjoittaa?',
                'Kerro osien tarkat mallit, havaitut viat ja jäljellä oleva takuu. Mainitse myös, voiko koneen testata ennen kauppoja.'
            ]
        ]
    },
    {
        intro: 'Vertaa yhden hengen arkea eri kaupungeissa. Säädä vuokraa, ruokamenoja ja liikkumista omaan arkeesi sopiviksi.',
        formula: 'Kuukauden menot ovat asunnon, ruoan, liikkumisen ja muiden arjen kulujen summa. Lisäämme puskurin viimeisenä. Vuokra skaalautuu pinta-alasuhteen potenssilla 0,64 ja aluekertoimella. Käänteinen palkkalaskelma etsii riittävän kuukausibruton valitun kaupungin verotuksella ilman kirkollisveroa.',
        source: 'Vuokrat ovat arvioita 30 m²:n yksiöstä ja 50 m²:n kaksiosta. Lippuhinnat ovat budjetointia varten. Tarkista sopimuksen erillismaksut ja oman alueesi vyöhykkeet.',
        links: [
            [
                'Tilastokeskus, asuntojen vuokrat',
                'https://stat.fi/tilasto/asvu'
            ]
        ],
        faq: [
            [
                'Paljonko yksin muuttava tarvitsee rahaa etukäteen?',
                'Varaa rahaa ensimmäiseen vuokraan, vuokravakuuteen, muuttoon ja kalusteisiin. Ne eivät sisälly jatkuviin kuukausimenoihin.'
            ],
            [
                'Mitä omistusasujan menoihin lasketaan?',
                'Laske lainan maksuerään sekä korko että lyhennys. Lisää mahdollinen rahoitusvastike hoitovastikkeeseen. Lyhennys kasvattaa omistusosuuttasi, mutta vie rahaa kuukausibudjetista.'
            ]
        ]
    },
    {
        intro: 'Vertaa autokoulua ja opetuslupaa. Lisää myös koulutukset, viranomaismaksut ja mahdolliset uusintakokeet.',
        formula: 'Lisäämme opetuspakettiin tai omien harjoitusten kuluihin erilliset koulutukset, lupamaksut ja kokeet yrityskertojen mukaan. Jos jokin koulutus sisältyy pakettiin, aseta sen erillinen hinta nollaan.',
        source: 'Luvat on hinnoiteltu sähköisen asioinnin mukaan. Koulutuspaketit, lisätunnit ja varusteet ovat alueellisia esimerkkejä. Tarkista oman korttiluokkasi ehdot ennen varausta.',
        links: [
            fees,
            [
                'Traficom, opetuslupa',
                'https://www.traficom.fi/fi/autoilijat/ajokortit/hae-opetuslupaa-ajokorttia-varten'
            ]
        ],
        faq: [
            [
                'Mitä B-kortin opetusluvalla pitää ostaa erikseen?',
                'Huomioi opetuslupa, opetuspoljin, peili ja harjoittelun kulut. Riskientunnistamiskoulutus ja tarvittaessa ensimmäisen ajokortin koulutus hankitaan hyväksytyltä kouluttajalta.'
            ],
            [
                'Pitääkö auto katsastaa opetuspolkimen asentamisen jälkeen?',
                'Pelkkä polkimen asennus ei vaadi muutoskatsastusta. Asennuksen on oltava turvallinen, ja poljin tarkistetaan ennen ajokoetta.'
            ]
        ]
    },
    {
        intro: 'Selvitä, paljonko palkasta jää käteen verojen, eläkemaksun ja muiden maksujen jälkeen.',
        formula: 'Laskemme vuosipalkan ja vähennämme hyväksyttävät kulut, työntekijämaksut ja perusvähennyksen. Sovellamme valtion asteikkoa sekä kunta- ja kirkollisveroa. Työtulovähennys pienentää ensisijaisesti valtionveroa. Lisäämme Yle-veron ja vakuutusmaksut. Jaamme vuosinettotulon kahdellatoista.',
        source: 'Vuoden 2026 malli koskee Manner-Suomen palkansaajaa. Se ei sisällä muita tulolajeja, lapsikorotuksia tai kaikkia erityisvähennyksiä. Ikäryhmät ovat yksinkertaistus. Ammattien palkkahaarukat ovat esimerkkitasoja, eivät tilastohavaintoja. Tarkista verokortti OmaVerossa.',
        links: [
            [
                'Valtion tuloveroasteikko',
                'https://www.finlex.fi/fi/lainsaadanto/2025/1140'
            ],
            [
                'Kunnat ja seurakunnat',
                'https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2025/1012'
            ],
            [
                'Verohallinto, vakuutusmaksut',
                'https://www.vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/yritys_tyonantajana/sosiaalivakuutusmaksut/'
            ],
            [
                'Verohallinto, vähennykset',
                'https://www.vero.fi/henkiloasiakkaat/vahennykset/mita-voi-vahentaa/verohallinto-laskee-nama-vahennykset-automaattisesti/'
            ],
            stats
        ],
        faq: [
            [
                'Miksi käteen jää vähemmän kuin verokortin prosentista päättelisi?',
                'Työeläke- ja työttömyysvakuutusmaksut peritään palkasta ennakonpidätyksen lisäksi. Myös liiton tai kassan maksu voi vähentää käyttörahaa.'
            ],
            [
                'Mitä rajaveroaste kertoo?',
                'Se kertoo, kuinka suuri osa seuraavasta sadan euron palkankorotuksesta menee veroihin ja maksuihin. Laskuri vertaa kahta palkkaa samoilla muilla tiedoilla.'
            ]
        ]
    },
    {
        intro: 'Laske yhden laitteen tai koko kodin sähkölasku. Mukana ovat myös siirto, sähkövero ja halutessasi perusmaksut.',
        formula: 'Jaamme wattimäärän tuhannella ja kerromme sen käyttötunneilla. Koneellisen kulutus kerrotaan käyttökerroilla. Vuodessa on laskurissa 365 päivää. Vuosihinta on kulutus kertaa verollinen kokonaishinta sekä erikseen valitut perusmaksut.',
        source: 'Hinnat ovat kuluttajahintoja arvonlisäveroineen. Veroluokan I vero ja huoltovarmuusmaksu ovat 1.4.2026 alkaen yhteensä 2,325 snt/kWh ennen arvonlisäveroa. Käyttöprofiilit ja sopimushinnat ovat esimerkkejä. Pörssihinta on oma arviosi kulutuksella painotetusta keskihinnasta.',
        links: [
            [
                'Verohallinto, sähkövero',
                'https://www.vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/valmisteverotus/sahkovero/verotaulukot'
            ],
            [
                'Energiaviraston hintavertailu',
                'https://www.sahkonhinta.fi/'
            ],
            [
                'Nord Pool',
                'https://data.nordpoolgroup.com/'
            ]
        ],
        faq: [
            [
                'Kuluttaako 750 watin virtalähde jatkuvasti 750 wattia?',
                'Ei. Virtalähteen nimellisteho kertoo sen kapasiteetin. Käytä mieluiten pistorasiasta mitattua keskitehoa.'
            ],
            [
                'Kannattaako perusmaksu laskea yhdelle laitteelle?',
                'Jos sopimus on jo voimassa, laitteen lisääminen ei yleensä muuta perusmaksua. Koko kodin vuosikuluissa se kannattaa huomioida kerran.'
            ]
        ]
    }
];
