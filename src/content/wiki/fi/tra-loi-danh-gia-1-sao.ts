import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tra-loi-danh-gia-1-sao/${name}.webp`;
const shot = (name: string) => `/wiki/tra-loi-danh-gia-1-sao/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "miten-vastata-huonoon-arvosteluun",
  lesson: "tra-loi-danh-gia-1-sao",
  category: "marketing",
  title: "Miten vastata huonoon arvosteluun? Kolme lausetta ja kuusi mallivastausta salongille",
  metaTitle: "Miten vastata huonoon arvosteluun? Mallit salongille",
  metaDescription:
    "Miten vastata huonoon arvosteluun? Odota tunti, kirjoita kolme lausetta ja vältä kolme virhettä. Mukana kuusi mallivastausta kynsi- ja kauneussalongille.",
  keyword: "miten vastata huonoon arvosteluun",
  keywords: ["yhden tähden arvostelu", "vastaus negatiiviseen palautteeseen", "Google-arvosteluun vastaaminen", "huono palaute kauneushoitola", "asiakaspalautteeseen vastaaminen malli"],
  excerpt: "Vastauksesi lukee moni muukin kuin arvostelun kirjoittaja. Odota tunti, kirjoita kolme rauhallista lausetta ja hoida loput kahden kesken.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-tra-loi-danh-gia-1-sao"),
    alt: "Piirroskuva: vasemmalla järkyttynyt salongin omistaja, oikealla tyytymätön asiakas puhelin kädessä",
  },
  takeaways: [
    "Älä vastaa suutuspäissäsi. **Odota tunti.**",
    "Kirjoita kolme lausetta: **pahoittele oikeaa asiaa, kerro, mitä muutit, ja jatka kahden kesken**.",
    "Älä riitele, älä kerro asiakkaan asioista äläkä pyydä tekaistuja arvosteluja.",
    "Joku muuttaa arvostelunsa, joku ei. Kumpikin on ihan ok.",
    "Kun asiakas on tyytyväinen, pyydä häntä kirjoittamaan pari aitoa riviä.",
  ],
  intro: [
    "Miten vastata huonoon arvosteluun, kun se osuu silmään heti aamulla ja kiukkuinen vastaus on jo puoliksi kirjoitettu? Laske puhelin hetkeksi pöydälle ja lue tämä ensin.",
    "Artikkeli kuuluu videoon ”Näin vastaat yhden tähden arvosteluun” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna, Lina ja asiakas ovat keksittyjä hahmoja, ja myös arvostelu on kirjoitettu videota varten. Mallivastaukset muihin tilanteisiin on lisätty tähän.",
  ],
  sections: [
    {
      id: "kuka-lukee",
      title: "Vastauksen lukee moni muukin",
      blocks: [
        { p: "Arvostelussa lukee: ”Odotin 40 minuuttia, jälki oli huolimatonta. En tule enää ikinä!” Hanna alkaa heti kirjoittaa: ”Itsehän tulit myöhässä. Ja nyt syytät meitä?” Lina pysäyttää hänet: ”Tämän lukee moni muukin kuin se asiakas.”" },
        { p: "Hanna voi olla oikeassa siitä, kuka myöhästyi. Seuraava lukija on kuitenkin uusi asiakas, joka vasta valitsee salonkia. Hän ei voi tarkistaa, mitä tapahtui. Hän näkee vain, miten puhut ihmisille, kun jokin menee pieleen." },
        { p: "Siksi Hanna odottaa tunnin ja rauhoittuu. Käytä tunti hyödyksi. Katso kalenterista, mihin aikaan varaus oli ja milloin asiakas pääsi pöytään. Kysy tekijältä, miten käynti meni. Etsi sitten arvostelusta se kohta, joka pitää paikkansa. Usein sellainen löytyy." },
        { note: "Jos sinun on pakko purkaa kiukkusi, kirjoita se puhelimen muistiinpanoihin, älä vastauskenttään. Yksi väärä napautus, ja teksti on kaikkien luettavana.", kind: "tip", title: "Luonnostele muualla" },
      ],
    },
    {
      id: "kolme-lausetta",
      title: "Kolme lausetta, joilla jokaisella on oma tehtävä",
      blocks: [
        { h3: "Lause 1: kiitä ja pahoittele oikeaa asiaa" },
        { p: "”Kiitos palautteesta. Anteeksi, että jouduit odottamaan.” Mainitse asia, joka oikeasti tapahtui. ”Pahoittelemme, jos jokin ei miellyttänyt” kuulostaa siltä, ettei arvostelua ole luettu." },
        { img: { src: shot("cau-mot-xin-loi-dung-chuyen"), w: 900, h: 980, alt: "Videon kuva ”Pahoittele oikeaa asiaa” ja salongin vastaus: ”Anteeksi, että jouduit odottamaan.”", caption: "Ensimmäinen lause sanoo, mistä on kyse." } },
        { h3: "Lause 2: kerro, mitä muutit" },
        { p: "”Jätämme nyt 15 minuuttia jokaisen ajan väliin.” Tämä lause on ennen kaikkea uusille asiakkaille, jotka miettivät, käykö heille samoin. Kirjoita vain se, minkä olet oikeasti tehnyt. Jos mikään ei ole vielä muuttunut, tee muutos ensin." },
        { img: { src: shot("cau-hai-noi-da-sua-gi"), w: 900, h: 980, alt: "Videon kuva ”Kerro, mitä muutit” ja salongin vastaus: ”Jätämme nyt 15 min aikojen väliin.”", caption: "Toinen lause kertoo yhden selvän muutoksen." } },
        { h3: "Lause 3: jatka kahden kesken" },
        { p: "”Laita meille viesti, niin korjaamme kynnet.” Kellonajat, rahat ja se, kuka sanoi mitä, kuuluvat yksityisviesteihin. Muille riittää, että he näkevät sinun haluavan hoitaa asian." },
        { img: { src: shot("cau-ba-moi-noi-chuyen-rieng"), w: 900, h: 980, alt: "Videon kuva ”Jatka kahden kesken” ja salongin vastaus: ”Laita viesti, niin korjaamme ne.”", caption: "Kolmas lause siirtää yksityiskohdat pois julkisuudesta." } },
        { p: "Koko vastaus näyttää tältä: **”Kiitos palautteesta, ja anteeksi, että jouduit odottamaan. Jätämme nyt 15 minuuttia jokaisen ajan väliin. Laita meille viesti, niin korjaamme kynnet.”**" },
      ],
    },
    {
      id: "kolme-virhetta",
      title: "Kolme asiaa, joita et tee",
      blocks: [
        { img: { src: shot("ba-dieu-dung-lam"), w: 900, h: 980, alt: "Videon kuva ”Älä tee näitä 3”: riitely, kaikki näkevät sen; asiakkaan asiat julki, vie luottamuksen; tekaistut 5 tähteä, epäreilua, ja ne voidaan poistaa", caption: "Näin pienestä valituksesta kasvaa iso." } },
        { ul: ["**Riitely.** Ei silloinkaan, kun olet oikeassa. Pitkä väittely saa vain useamman pysähtymään ja lukemaan.", "**Asiakkaan asiat julki.** Myöhästyminen, maksamaton lasku tai kynsivaiva ei kuulu muille. Muut asiakkaat alkavat miettiä, mitä kirjoittaisit heistä.", "**Tekaistut viiden tähden arvostelut.** Ne ovat epäreiluja, ja ne voidaan poistaa. Kymmenen samanlaista kehua samana päivänä herättää myös epäilyksiä."] },
      ],
    },
    {
      id: "mallivastaukset",
      title: "Mallivastaukset kuuteen tilanteeseen",
      blocks: [
        { p: "Muokkaa vastaukset sen mukaan, mitä todella tapahtui. Jos sama teksti on jokaisen arvostelun alla, lukija huomaa sen kyllä." },
        {
          table: {
            head: ["Arvostelu", "Vastauksesi"],
            rows: [
              ["Yksi tähti, ei tekstiä", "”Kiitos käynnistä. Harmi, ettet ollut tyytyväinen. Laita meille viesti ja kerro, mikä meni pieleen, niin korjaamme asian.”"],
              ["Lakka lohkesi kahdessa päivässä", "”Anteeksi, että lakka lohkesi näin pian. Kävimme kynsien pohjatyöt läpi koko tiimin kanssa. Laita viesti, niin korjaamme kynnet.”"],
              ["Hinta oli odotettua korkeampi", "”Anteeksi, ettei hinta ollut selvä ennen aloitusta. Nykyään vahvistamme sen aina ensin. Laita viesti, niin käydään kuitti läpi yhdessä.”"],
              ["Tekijä oli epäystävällinen", "”Anteeksi, että käynti oli ikävä. Olemme puhuneet asiasta koko tiimin kanssa. Haluaisin kuulla lisää, joten laitathan minulle viestin.”"],
              ["Kipua, kirvelyä tai turvotusta", "”Olemme todella pahoillamme. Jos oireet jatkuvat, hakeudu lääkäriin. Soita tai laita viesti jo tänään, niin tarkistamme, mitä tuotteita käytettiin.”"],
              ["Et löydä asiakasta", "”Emme löydä vielä tätä varausta. Laitatko meille viestillä päivän ja kellonajan, niin selvitämme asian?”"],
            ],
          },
        },
        { p: "Jos olet varma, että arvostelu on tekaistu tai tarkoitettu toiselle salongille, vastaa silti kerran kohteliaasti ja ilmoita arvostelusta palvelun omalla toiminnolla. Palvelu päättää omien sääntöjensä mukaan, poistetaanko se." },
      ],
    },
    {
      id: "korjaa-syy",
      title: "Korjaa syy ja pyydä aitoja arvosteluja",
      blocks: [
        { p: "Viisitoista minuuttia asiakkaiden välissä maksaa jotain. Jos tekijällä on viisi asiakasta päivässä, välejä on neljä, ja 4 × 15 = 60 minuuttia. Vastineeksi yksi kymmenen minuutin myöhästyminen ei enää pane neljää seuraavaa odottamaan. VaraaAissa [palvelun asetus](lesson:dich-vu) ”Siivousaika jälkeen” pitää tauon kalenterissa vapaana." },
        { p: "Joku muuttaa arvostelunsa hyvän vastauksen jälkeen, joku ei. Älä vaadi sitä. Pyydä mieluummin tyytyväisiä: ”Jos pidät kynsistäsi, kirjoittaisitko meistä pari aitoa riviä?” [Google-arvostelulinkki](lesson:danh-gia-google) vie asiakkaan suoraan oikeaan paikkaan." },
        { p: "Pieni lasku voi rauhoittaa. Jos sinulla on 20 viiden tähden arvostelua ja saat yhden tähden arvostelun, keskiarvo on (20 × 5 + 1) ÷ 21 = 4,81. Kun saat vielä kymmenen viiden tähden arvostelua, se on (30 × 5 + 1) ÷ 31 = 4,87. Luvut ovat esimerkki, mutta voit laskea saman omillasi." },
        { p: "Kirjaa palaute lopuksi [asiakaskirjan](lesson:khach-hang) sisäisiin muistiinpanoihin. Jos asiakas tulee korjattavaksi, tekijä tietää heti, mihin kiinnittää huomiota." },
      ],
    },
  ],
  howTo: {
    title: "Vaihe vaiheelta: yhdestä tähdestä valmiiseen vastaukseen",
    id: "vastauksen-vaiheet",
    after: "kolme-lausetta",
    steps: [
      { name: "Odota tunti", text: "Älä vastaa julkisesti, älä laita viestiä asiakkaalle äläkä jaa kuvakaappausta ryhmächatissa." },
      { name: "Selvitä, mitä tapahtui", text: "Katso varaus, kysy tekijältä ja etsi palautteesta se, mikä pitää paikkansa." },
      { name: "Kirjoita kolme lausetta", text: "Pahoittele oikeaa asiaa, kerro, mitä muutit, ja pyydä laittamaan viestiä." },
      { name: "Anna jonkun lukea vastaus", text: "Kysy: ”Miltä tämä kuulostaisi uudesta asiakkaasta?” Poista jokainen ”mutta” ja ”sinun olisi pitänyt”." },
      { name: "Lähetä ja pidä lupauksesi", text: "Kun asiakas ottaa yhteyttä, vastaa samana päivänä ja korjaa kynnet niin kuin lupasit." },
    ],
  },
  faq: [
    { q: "Kannattaako yhden tähden arvosteluun vastata?", a: "Kannattaa. Uudet asiakkaat lukevat arvosteluja ja katsovat, miten salonki vastaa. Kolme lausetta riittää: pahoittele oikeaa asiaa, kerro, mitä muutit, ja jatka kahden kesken." },
    { q: "Mitä teen, jos asiakas on väärässä?", a: "Älä väittele julkisesti. Voit pahoitella ikävää kokemusta ja kertoa, mitä olet parantanut. Kerro oma näkemyksesi yksityisviestissä, jos asiakas ottaa yhteyttä." },
    { q: "Voinko pyytää asiakasta poistamaan huonon arvostelun?", a: "Hoida ensin hänen ongelmansa äläkä painosta. Joku päivittää arvostelunsa itse, joku ei koskaan." },
    { q: "Kuinka nopeasti arvosteluun pitää vastata?", a: "Hanna odottaa tunnin ja rauhoittuu. Jos olet vielä harmissasi, vastaa illalla tai seuraavana aamuna. Pääasia on, ettei vastaus unohdu." },
  ],
  related: ["mong-bong-loi-tai-ai", "khach-moi-khong-quay-lai", "danh-gia-google", "dich-vu"],
};

export default article;
