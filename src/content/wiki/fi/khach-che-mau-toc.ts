import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-che-mau-toc/${name}.webp`;
const shot = (name: string) => `/wiki/khach-che-mau-toc/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "hiusvari-epaonnistui-korjaus-vai-rahat-takaisin",
  lesson: "khach-che-mau-toc",
  category: "salon",
  title: "Hiusväri epäonnistui: korjaus, alennus vai rahat takaisin?",
  metaTitle: "Hiusväri epäonnistui: korjaus vai rahat takaisin?",
  metaDescription:
    "Hiusväri epäonnistui ja asiakas on pettynyt. Pyydä ensin anteeksi, kysy kolme asiaa ja valitse sitten: ilmainen korjaus, alennus vai rahat takaisin.",
  keyword: "hiusväri epäonnistui",
  keywords: ["reklamaatio kampaamossa", "hiusvärin korjaus ilmaiseksi", "väärä hiusväri kampaajalta", "kampaamo rahat takaisin", "värikartta ja kuva asiakkaasta"],
  excerpt: "Asiakas pyysi savunruskeaa ja sai punaista. Mia palauttaisi rahat heti. Hanna pyytää ensin anteeksi, kysyy kolme asiaa ja päättää vasta sitten.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-khach-che-mau-toc"),
    alt: "Piirroskuva: vasemmalla pettynyt asiakas, jolla on kuparinpunaiset hiukset ja käsipeili, sekä nolostunut kampaaja, oikealla omistaja pyytää asiakkaalta anteeksi",
  },
  takeaways: [
    "**Pyydä ensin anteeksi.** Kysy sitten, mistä sovittiin, ovatko hiukset kunnossa ja mitä asiakas haluaa eniten.",
    "Salongin virhe **korjataan ilmaiseksi**. Jos väri on oikea mutta mieli muuttui, annetaan alennus. Jos väriä ei voi korjata, rahat palautetaan.",
    "**Hauraita hiuksia ei värjätä heti uudelleen**, vaikka asiakas pyytäisi.",
    "Ennen värin sekoittamista asiakas **osoittaa sävyn kartasta, ja siitä otetaan kuva**.",
    "Seitsemän päivää on tarinan salongin oma sääntö. Asiakkaan lakisääteiset oikeudet riippuvat maasta.",
  ],
  intro: [
    "Hiusväri epäonnistui, ja koko salonki hiljenee. Asiakas katsoo peiliin: ”Pyysin savunruskeaa. Miksi tämä on punainen?” Leo punastuu. Mia kuiskaa: ”Annetaanko vain rahat takaisin?” Hanna ei vastaa heti. Hän pyytää anteeksi ja kysyy kolme asiaa.",
    "Tämä artikkeli kuuluu videoon ”Asiakas ei pidä hiusväristä: korjaus vai rahat takaisin?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty ja luvut ovat esimerkkejä. Kulujen vertailu, mallilauseet ja värimuistiinpano on lisätty tähän artikkeliin. Tämä ei ole oikeudellista neuvontaa.",
  ],
  sections: [
    {
      id: "miksi-ei-heti-rahoja",
      title: "Miksi rahoja ei kannata palauttaa heti?",
      blocks: [
        { p: "Palautus on nopea, mutta asiakas lähtee silti kotiin punaisissa hiuksissa. Hän näkee ne illalla peilistä ja mainitsee salonkisi nimen, kun ystävät kysyvät. Joku haluaa oikean värin enemmän kuin rahat. Joku toinen haluaa rahat ja uuden kampaajan. Et tiedä sitä ennen kuin kysyt." },
        { p: "Anteeksipyyntö ei vielä ratkaise, kenen virhe oli. Olet pahoillasi siitä, että asiakas on salongissasi pettynyt. Sano se lyhyesti, äläkä ala selittää värikemiaa." },
        { note: "”Olen todella pahoillani, ymmärrän, että harmittaa. Istu hetkeksi, niin avataan kuva ja katsotaan sitä yhdessä.”", kind: "tip", title: "Ensimmäinen lause" },
        { p: "Älä kysele kampaajalta selityksiä asiakkaan kuullen. Leoa nolottaa jo valmiiksi. Puhukaa asiasta myöhemmin kahden kesken." },
      ],
    },
    {
      id: "kolme-kysymysta",
      title: "Kolme kysymystä ennen päätöstä",
      blocks: [
        { h3: "Mistä väristä sovittiin?" },
        { img: { src: shot("mo-hinh-xem-lai"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä kysymyksestä: ”Mistä sovittiin? Katsokaa kuvaa yhdessä”", caption: "Kun kuva on olemassa, muistista ei tarvitse kiistellä." } },
        { p: "Asiakkaan savunruskea ja Leon savunruskea voivat olla kaksi eri väriä. Pidä kuvaa hiusten vieressä, mieluiten päivänvalossa. Salongin lämpimät lamput saavat kaikki sävyt näyttämään lämpimämmiltä." },
        { p: "Entä jos kuvaa ei ole? Silloin salonki ei ole sopinut väristä tarpeeksi selvästi. Meistä salongin pitäisi siinä tapauksessa kantaa kulut ja ottaa jatkossa aina kuva." },
        { h3: "Ovatko hiukset kunnossa?" },
        { img: { src: shot("toc-con-khoe-khong"), w: 900, h: 980, alt: "Videon kuva toisesta kysymyksestä: ”Ovatko hiukset kunnossa? Hauraat hiukset: odota”", caption: "Tähän voi vastata vain kampaaja." } },
        { p: "Tästä päättää kampaaja, ei omistaja eikä asiakas. Jos hiukset ovat kuivat ja katkeilevat tai päänahka kirvelee tai punoittaa, uutta väriä ei laiteta nyt. Jos päänahka on turvonnut tai kipeä, kehota asiakasta käymään lääkärissä." },
        { h3: "Mitä asiakas haluaa eniten?" },
        { p: "Kysy suoraan ja anna kaksi vaihtoehtoa: ”Haluatko, että korjaamme värin, vai haluatko mieluummin rahat takaisin?” Vastaus voi yllättää. Ehkä asiakkaalle riittää hieman tummempi sävy ennen lauantain häitä." },
      ],
    },
    {
      id: "kolme-tapaa-vastata",
      title: "Kolme tapaa vastata, valmiiksi kirjoitettuna",
      blocks: [
        { img: { src: shot("ba-cach-tra-loi"), w: 900, h: 980, alt: "Videon kuva ”3 tapaa vastata”: salongin virhe, 7 päivän sisällä, ilmainen korjaus; väri oikein mutta mieli muuttui, asiakas maksaa osan, alennus; ei voi korjata, pahoittele ja kerro suoraan, rahat takaisin", caption: "Pidä nämä kolme riviä tiskillä koko tiimin nähtävillä." } },
        {
          table: {
            head: ["Mitä tapahtui", "Mitä salonki tekee", "Mitä sanot"],
            rows: [
              ["Väri ei vastaa kuvaa", "Ilmainen korjaus, kun asiakas ilmoittaa 7 päivän sisällä", "”Virhe on meidän. Korjaamme värin, etkä maksa mitään.”"],
              ["Väri on oikea, mieli muuttui", "Alennus muutoksesta", "”Väri on kuvan mukainen. Jos haluat toisen, teen sen halvemmalla.”"],
              ["Väriä ei voi korjata", "Syy kerrotaan ja rahat palautetaan", "”Hiuksesi ovat nyt liian hauraat uudelle värille. Palautan rahasi.”"],
            ],
          },
        },
        { p: "Seitsemän päivää on Hannan oma sääntö, ja sinun sääntösi voi olla toinen. Salongin sääntö ei kuitenkaan korvaa lakia. Se, mitä asiakas voi vaatia virheellisestä palvelusta, riippuu maasta. Suomessa neuvoa saa kuluttajaneuvonnasta, kkv.fi. Ja jos joku palaa vasta kahdeksantena päivänä, kuuntele hänetkin loppuun." },
        { p: "Laita säännöt salongin sivulle ja mainitse ne, kun värjäys varataan. Kynsien vastaavasta tilanteesta kertoo artikkeli [kun geeli irtoaa kolmessa päivässä](lesson:mong-bong-loi-tai-ai)." },
      ],
    },
    {
      id: "mita-korjaus-maksaa",
      title: "Mitä korjaus maksaa palautukseen verrattuna?",
      blocks: [
        { p: "Lasketaan yksi tapaus omilla esimerkkiluvuillamme: asiakas maksoi 90 euroa, korjaus kestää puolitoista tuntia, kampaajan työ maksaa 24 euroa tunnissa ja väri 12 euroa." },
        {
          table: {
            head: ["Vaihtoehto", "Lisäkulu salongille", "Mitä asiakas saa"],
            rows: [
              ["Ilmainen korjaus", "Työ 36 € + väri 12 € = 48 €", "Pyytämänsä värin"],
              ["Rahat takaisin", "90 €", "Rahansa, mutta hiukset jäävät ennalleen"],
              ["Mieli muuttui, asiakas maksaa puolet korjauksesta", "48 € − 24 € = 24 €", "Uuden värin halvemmalla"],
            ],
          },
        },
        { p: "Tässä korjaus on halvempi. Älä silti painosta asiakasta siihen. Jos hän ei enää luota salonkiin, toiset puolitoista tuntia tuolissa eivät auta. Hauraissa hiuksissa halpa korjaus voi muuttaa pienen harmin katkenneiksi hiuksiksi." },
      ],
    },
    {
      id: "mita-hanna-teki",
      title: "Mitä Hanna teki tällä kertaa?",
      blocks: [
        { p: "Kuvassa on savunruskea, joten virhe on salongin. Leo tarkistaa hiukset, ja ne ovat hyvässä kunnossa. Asiakas haluaa oikean värin. Kolmen vastauksen jälkeen päätös on helppo: asiakas tulee torstaiaamuna takaisin, ja Leo korjaa värin ilmaiseksi." },
        { p: "Ennen kuin asiakas lähtee, Hanna varaa uuden ajan hänen nähtensä. Hän kirjoittaa myös [asiakastietoihin](lesson:khach-hang), mitä väriä käytettiin, miltä se näytti ja mitä asiakas toivoi. Seuraava tekijä löytää tiedot sieltä." },
        { note: "”Hei, täällä Hanna salongista. Varasimme sinulle ajan torstaiaamuksi, ja Leo korjaa värin savunruskeaksi. Sinun ei tarvitse maksaa mitään. Sopiiko aika? Pahoittelut vielä kerran.”", kind: "tip", title: "Vahvistusviesti" },
      ],
    },
    {
      id: "ehkaise-ennalta",
      title: "Ensi kerralla: osoita sävy, ota kuva",
      blocks: [
        { img: { src: shot("chi-bang-mau-chup-lai"), w: 900, h: 980, alt: "Videon kuva: ”Ennen värin sekoitusta. Osoita sävy, ota kuva”", caption: "Yksi kuva ennen kuin väriputki avataan." } },
        { p: "Nykyään asiakas osoittaa sävyn kartasta ennen kuin Leo sekoittaa mitään, ja siitä otetaan kuva. Jos asiakkaan kasvot näkyvät kuvassa, kysy ensin lupa. Lisää neljä lyhyttä muistiinpanoa:" },
        {
          ul: [
            "Sävyn numero ja asiakkaan oma mallikuva, jos sellainen on.",
            "Aiemmat värjäykset ja vaalennukset sekä se, milloin ne suunnilleen tehtiin.",
            "Mitä kampaaja kertoi siitä, miltä väri voi näyttää juuri näissä hiuksissa.",
            "Onko hiusväri aiheuttanut asiakkaalle joskus kutinaa tai ihottumaa.",
          ],
        },
        { p: "Kolmas kohta unohtuu useimmin. Sama väri näyttää erilaisissa hiuksissa erilaiselta. Siitä kertoo artikkeli [sävyn valinta oman pohjavärin mukaan](lesson:mau-nhuom-may-theo-toc). Jos Leo epäilee, ettei kuvan sävy onnistu, hän sanoo sen ennen aloittamista. Sanamuotoihin saat apua artikkelista [kun asiakas näyttää mallikuvan](lesson:khach-dua-hinh-mau)." },
      ],
    },
  ],
  howTo: {
    title: "Kun asiakas ei pidä väristä, etene tässä järjestyksessä",
    id: "toimi-nain",
    after: "ehkaise-ennalta",
    steps: [
      { name: "Pyydä anteeksi ja pyydä istumaan", text: "Yksi rauhallinen lause. Älä puhu vielä rahasta äläkä selittele." },
      { name: "Katsokaa kuvaa yhdessä", text: "Verratkaa sitä hiuksiin, mieluiten päivänvalossa." },
      { name: "Anna kampaajan tarkistaa hiukset", text: "Jos hiukset tai päänahka ovat huonossa kunnossa, uutta väriä ei laiteta nyt." },
      { name: "Kysy, mitä asiakas haluaa eniten", text: "Oikean värin vai rahat takaisin. Kuuntele loppuun ennen kuin vastaat." },
      { name: "Valitse yksi kolmesta tavasta", text: "Ilmainen korjaus, alennus tai rahat takaisin. Sovi päivä ja kellonaika ja kirjaa ne asiakastietoihin." },
    ],
  },
  faq: [
    { q: "Pitääkö kampaamon palauttaa rahat, jos hiusväri epäonnistui?", a: "Esimerkin salonki palauttaa rahat, kun väriä ei voi korjata. Jos virhe on salongin ja hiukset ovat kunnossa, se tarjoaa ensin ilmaista korjausta. Asiakkaan oikeuksista saat Suomessa neuvoja kuluttajaneuvonnasta, kkv.fi." },
    { q: "Voiko hiukset värjätä heti uudelleen?", a: "Vain, jos kampaaja on tarkistanut hiukset ja päänahan ja arvioi niiden kestävän sen. Jos hiukset katkeilevat tai päänahka on arka, odotetaan." },
    { q: "Entä jos asiakas vain muutti mielensä?", a: "Jos väri vastaa sovittua kuvaa, Hanna tekee muutoksen alennettuun hintaan. Reilua se on vain silloin, kun kuva on otettu ennen palvelua." },
    { q: "Maksaako kampaaja virheen itse?", a: "Älä vähennä mitään palkasta omin päin. Palkasta määräävät laki ja sopimukset, ja säännöt riippuvat maasta. Katsokaa yhdessä, missä väärinkäsitys syntyi, ja muuttakaa sitä, miten asiakkaalta kysytään." },
  ],
  related: ["mong-bong-loi-tai-ai", "tra-loi-danh-gia-1-sao", "khach-dua-hinh-mau", "chu-nail-quan-tho-toc"],
};

export default article;
