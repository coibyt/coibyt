import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "kiinteistonvalitystoimiston-verkkosivut",
  lesson: "web-moi-gioi",
  category: "website",
  title: "Kiinteistönvälitystoimiston verkkosivut: ostajien sivut, kohdevarasto, liidien jako ja palkkiot samassa järjestelmässä",
  metaTitle: "Kiinteistönvälitystoimiston verkkosivut ilmaiseksi",
  metaDescription:
    "VaraaAin pohja välitystoimistolle: asiakas hakee taloja ja asuntoja ja varaa näytön, välittäjä lisää kohteet, jakaa liidit ja näkee palkkiot. Lue ohje tästä.",
  keyword: "kiinteistönvälitystoimiston verkkosivut",
  keywords: [
    "kiinteistönvälityksen hallintaohjelma",
    "verkkosivut kiinteistönvälittäjälle",
    "kohdevaraston hallinta",
    "liidien jako välittäjille",
    "välityspalkkion laskeminen",
    "ilmainen kiinteistöalan verkkosivupohja",
  ],
  excerpt: "Yhdet sivut ostajille ja vuokralaisille sekä työtila toimitusjohtajalle, tiimin vetäjälle ja myyjille. Käymme läpi molemmat puolet ja sen, miten luot oman toimistosi.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("chuyen-vien-moi-gioi-dan-khach-xem-can-ho", 1200, 675),
    alt: "Kiinteistönvälittäjä esittelee nuorelle pariskunnalle asuntoa, jonka suurista lasi-ikkunoista näkyy kaupunki",
  },
  takeaways: [
    "Välitystoimiston sivuilla on **kaksi puolta**: sivut, joilta asiakas etsii kotia, ja **henkilökunnan osio**, jossa hallitaan kohteita, liidejä ja rahaa.",
    "Asiakas suodattaa **oston tai vuokrauksen, talotyypin, alueen, hinnan ja makuuhuoneiden** mukaan, katsoo kuvat ja tiedot, laskee lainan ja jättää numeronsa **näytön varaamiseksi**.",
    "Tarkka katuosoite **ei näy julkisesti**. Asiakas näkee vain alueen, kunnes näyttö on sovittu.",
    "Rooleja on kolme: **toimitusjohtaja, tiimin vetäjä ja myyjä**, ja kukin näkee ja tekee eri asioita.",
    "Demossa **An Cu Realty** on 20 mallikohdetta, ja voit kokeilla kaikkia rooleja rekisteröitymättä.",
  ],
  intro: [
    "Kiinteistönvälitystoimiston verkkosivut ovat usein pelkkä ilmoitustaulu. Kohdelista on Excelissä, asiakkaat kunkin välittäjän viestisovelluksessa, ja palkkiot lasketaan vasta kuun lopussa. VaraaAin välitystoimiston pohja kokoaa nämä yhteen paikkaan: asiakkaat katsovat kohteita verkossa, ja henkilökunta lisää kohteita, soittaa omistajille, hoitaa liidejä ja näkee palkkionsa suoraan puhelimesta.",
    "Tässä artikkelissa esitellään koko järjestelmä demon An Cu Realty avulla. Se on kuviteltu välitystoimisto Ho Chi Minhin kaupungissa Vietnamissa, joten hinnat ovat dongeina. Kaksi seuraavaa artikkelia kertovat tarkemmin [kohteiden lisäämisestä ja kohdevarastosta](lesson:web-moi-gioi-nhap-can) sekä [liidien jakamisesta ja palkkioista](lesson:web-moi-gioi-hoa-hong).",
  ],
  sections: [
    {
      id: "xem-ban-demo",
      title: "Katso demo An Cu Realty",
      blocks: [
        { p: "Mene sivulle [Verkkosivut](/website), avaa ryhmä **Palvelut & koulutus** ja valitse **Kiinteistönvälitys**. An Cu Realty -pohjan kortissa on kolme painiketta: **”Katso sivu”** avaa asiakkaiden sivut, **”Kokeile hallintaa”** avaa henkilökunnan osion ja **”Käytä pohjaa”** luo oman toimistosi." },
        { img: { ...img("the-mau-moi-gioi"), alt: "An Cu Realty -pohjan kortti verkkosivukirjastossa: etusivun kuva ja painikkeet sivun katsomiseen, hallinnan kokeiluun ja pohjan käyttöön", caption: "Välitystoimiston pohjakortti verkkosivukirjastossa. Kuvassa vietnaminkielinen näkymä." } },
        { p: "Voit myös avata demon suoraan osoitteesta [varaaai.com/estate/agency/an-cu-realty](/estate/agency/an-cu-realty). Ylimpänä oleva kultainen palkki muistuttaa, että kyseessä on mallisivusto: nimet ja puhelinnumerot eivät ole oikeita, ja tiedot palautuvat 6 tunnin välein. Voit siis rauhassa kokeilla jokaista painiketta." },
      ],
    },
    {
      id: "trang-cho-khach",
      title: "Asiakkaan sivut: kaupunkitalojen ja asuntojen haku",
      blocks: [
        { p: "Etusivu alkaa isolla kuvalla, toimiston otsikolla ja hakukentällä. Asiakas valitsee **Ostaa** tai **Vuokrata** ja suodattaa sitten näiden mukaan:" },
        {
          ul: [
            "**Talotyyppi**: kaupunkitalo tai kerrostaloasunto.",
            "**Alue**: kaupunginosat, joissa toimistolla on kohteita.",
            "**Hinta**: myyntihinnan tai kuukausivuokran hintahaarukat.",
            "**Makuuhuoneiden määrä**.",
          ],
        },
        { img: { ...img("web-moi-gioi-trang-chu"), alt: "An Cu Realty -välitystoimiston etusivu: kaupunkikuva, otsikko tarkistetuin paperein myytävistä taloista ja asunnoista sekä haku ostoon tai vuokraukseen", caption: "Etusivulla hakukenttä on heti yläosassa." } },
        { p: "Kun asiakas painaa **”Hae”**, hän näkee sopivat kohteet. Jokaisessa kortissa on kuva, hinta, tila kuten **Myynnissä**, talotyyppi, alue, kohdekoodi, pinta-ala sekä makuu- ja kylpyhuoneiden ja kerrosten määrä. Hakukentän alla ovat **Nostot**, **Uusimmat** ja syyt ostaa toimiston kautta." },
        { img: { ...img("web-moi-gioi-tim-can"), alt: "Hakutulos, jossa kaksi sopivaa kohdetta: kaupunkitalot hintaan 9,8 mrd VND ja 23,5 mrd VND, kohdekoodi, pinta-ala ja huoneiden määrä", caption: "Hakutulokset: kuva, hinta, kohdekoodi ja tärkeimmät tiedot." } },
      ],
    },
    {
      id: "trang-tung-can",
      title: "Kohdesivu: kuvat, tiedot, lainalaskuri ja näytön varaus",
      blocks: [
        { p: "Kun asiakas avaa kohteen, hän näkee vaakasuunnassa selattavat kuvat, kohdekoodin, otsikon, kadun ja alueen, hinnan ja tietotaulukon: pinta-ala, kerrokset, makuuhuoneet, kylpyhuoneet, ilmansuunta, julkisivun leveys, katu tai kuja sekä **paperit** (oma lainhuuto, yhteinen lainhuuto, kauppasopimus tai kiinnitetty)." },
        { img: { ...img("web-moi-gioi-chi-tiet-can"), alt: "Kohteen AC101 tietosivu: nelikerroksinen kaupunkitalo autokujan varrella, kuvat, hinta 9,8 mrd VND, pinta-ala 72 neliömetriä ja painikkeet soittamiseen ja näytön varaamiseen", caption: "Kohdesivu: kuvat, hinta, tiedot ja kaksi painiketta, jotka pysyvät näytön alareunassa." } },
        { p: "Tarkkaa talonumeroa ei näytetä. Asiakas näkee vain kadun, kaupunginosan, alueen ja aluekartan. Näin asiakas ei voi etsiä omistajaa itse ja ohittaa toimistoa." },
        { p: "Alempana on **lainalaskuri**: asiakas säätää lainan osuutta, laina-aikaa ja korkoa ja näkee ensimmäisen kuukausierän. Sivun lopussa on **Varaa näyttö** -lomake: asiakas jättää nimensä ja puhelinnumeronsa, ja pyyntö menee suoraan välittäjälle yhdessä katsotun kohteen koodin kanssa." },
        { img: { ...img("web-moi-gioi-hen-xem-nha"), alt: "Lainalaskuri, joka näyttää ensimmäiseksi kuukausieräksi noin 82,9 milj. VND, ja näytön varauslomake, jossa nimi, puhelin, tarve ja lähetyspainike", caption: "Lainalaskuri ja näytön varauslomake." } },
        { note: "**”Soita”**-painike soittaa toimiston numeroon, ei omistajalle. Jokainen asiakas kulkee toimiston kautta.", kind: "info" },
      ],
    },
    {
      id: "khu-vuc-nhan-vien",
      title: "Henkilökunnan osio ja kolme roolia",
      blocks: [
        { p: "Etusivun alareunassa on linkki **Henkilökunnalle**. Demossa voit valita yhden kuudesta henkilöstä ja nähdä järjestelmän hänen silmin. Oikeassa toimistossa jokainen työntekijä kirjautuu omalla VaraaAi-tilillään." },
        { img: { ...img("web-moi-gioi-chon-vai-tro"), alt: "Kokeile roolina -näkymä, jossa toimitusjohtaja Tran Minh Quan, tiimin vetäjä Le Thu Ha sekä neljä myyjää, jotka joko hankkivat kohteita tai myyvät ostajille", caption: "Demo: valitse henkilö ja kokeile hänen rooliaan." } },
        {
          table: {
            head: ["Rooli", "Mitä voi tehdä"],
            rows: [
              ["Toimitusjohtaja", "Hyväksyy kohteet, päättää kaupat, maksaa palkkiot, muuttaa palkkion jakoa ja bonuksia, lisää ja poistaa henkilöitä"],
              ["Tiimin vetäjä", "Hyväksyy uudet kohteet, jakaa liidejä uudelleen, näkee tiimin koko kohdevaraston"],
              ["Myyjä", "Lisää uusia kohteita, soittaa omistajille, hoitaa saamansa liidit, näkee omat palkkionsa"],
            ],
          },
        },
        { p: "Henkilökunnan osiossa on välilehdet: **Tänään** (heti tehtävät asiat), **Kohteet**, **Lisää**, **Tarkista** (esihenkilöille), **Liidit**, **Palkkiot** ja **Asetukset** (toimitusjohtajalle)." },
      ],
    },
    {
      id: "tao-cong-ty",
      title: "Luo välitystoimistosi sivut",
      blocks: [
        {
          ol: [
            "Kirjaudu sisään tai luo VaraaAi-tili.",
            "Paina verkkosivukirjastossa An Cu Realty -kortin **”Käytä pohjaa”**.",
            "Anna **Toimiston nimi**, **Puhelin** ja **Kaupunki** ja paina **”Luo sivu”**.",
            "Siirryt henkilökunnan osioon **toimitusjohtajan** roolissa. Asiakkaiden sivuilla on jo oma osoite toimiston nimen mukaan.",
            "Avaa **Asetukset**, lisää henkilöstö ja lähetä kutsulinkki viestisovelluksella. Ohjeet ovat artikkelissa [liidien jako ja palkkiot](lesson:web-moi-gioi-hoa-hong).",
            "Henkilöstö alkaa [lisätä ensimmäisiä kohteita](lesson:web-moi-gioi-nhap-can) suoraan puhelimella.",
          ],
        },
        { p: "Sivut ovat ilmaiset. Uusi toimisto saa 30 päivän Pro-kokeilun, ja henkilökunnan osion yläosassa näkyy jäljellä olevien päivien määrä. Yhdellä tilillä voi luoda yhden toimiston." },
        { note: "Lisää muutama oikea kohde ja hyväksy ne ennen kuin lähetät sivujen linkin asiakkaille. Tyhjät sivut syövät asiakkaan luottamusta.", kind: "tip", title: "Ensin kohteet, sitten mainonta" },
      ],
    },
  ],
  howTo: {
    title: "Kokeile koko järjestelmää demossa 10 minuutissa",
    steps: [
      { name: "Avaa asiakkaan sivut", text: "Mene osoitteeseen varaaai.com/estate/agency/an-cu-realty, valitse Ostaa ja Kaupunkitalo ja paina Hae." },
      { name: "Varaa näyttö kohteeseen", text: "Avaa kohde AC101, vieritä Varaa näyttö -lomakkeeseen ja anna testinimi ja -puhelinnumero." },
      { name: "Siirry henkilökunnan osioon", text: "Paina sivun alareunasta Henkilökunnalle ja valitse myyjän rooli." },
      { name: "Katso juuri jätetty liidi", text: "Välilehdellä Tänään tai Liidit näet, että lähettämäsi pyyntö on jo jaettu myyjälle." },
      { name: "Vaihda toimitusjohtajaksi", text: "Paina Vaihda roolia, valitse toimitusjohtaja ja katso välilehdet Palkkiot ja Asetukset." },
    ],
  },
  faq: [
    { q: "Maksavatko välitystoimiston sivut jotain?", a: "Sivut ovat ilmaiset. Uusi toimisto saa 30 päivän Pro-kokeilun." },
    { q: "Näkeekö asiakas omistajan puhelinnumeron?", a: "Ei. Asiakas näkee vain toimiston numeron ja kohteen alueen, ei tarkkaa talonumeroa eikä omistajan numeroa." },
    { q: "Voiko sivuilla ilmoittaa vuokrakohteita?", a: "Voi. Jokaiselle kohteelle valitaan Ostaa tai Vuokrata. Vuokrakohteessa näkyy kuukausivuokra." },
    { q: "Montako työntekijää toimistossa voi olla?", a: "Toimitusjohtaja voi lisätä niin monta henkilöä kuin haluaa ja jakaa heidät tiimeihin, joilla on oma vetäjä." },
    { q: "Näkevätkö muut demon tiedot?", a: "Demo on yhteinen kuviteltu toimisto, jota kuka tahansa voi kokeilla, ja sen tiedot palautuvat 6 tunnin välein. Luomasi toimisto on vain sinun." },
    { q: "Ovatko sivut kolmella kielellä?", a: "Ovat. Asiakkaat ja henkilökunta vaihtavat vietnamin, englannin ja suomen välillä ylhäällä olevasta painikkeesta." },
  ],
  related: ["web-moi-gioi-nhap-can", "web-moi-gioi-hoa-hong", "web-chon-mau"],
};

export default article;
