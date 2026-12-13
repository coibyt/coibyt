import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dang-tin-tuyen-tho-nail/${name}.webp`;
const shot = (name: string) => `/wiki/dang-tin-tuyen-tho-nail/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsiteknikon-tyopaikkailmoitus",
  lesson: "dang-tin-tuyen-tho-nail",
  category: "salon",
  title: "Kynsiteknikon työpaikkailmoitus: neljä asiaa, jotka hakija haluaa tietää",
  metaTitle: "Kynsiteknikon työpaikkailmoitus: 4 asiaa ja malli",
  metaDescription:
    "Eikö kukaan vastaa? Kynsiteknikon työpaikkailmoitus toimii, kun siinä on palkka, työajat, työtehtävät ja oikea kuva salongista. Mukana valmis malli.",
  keyword: "kynsiteknikon työpaikkailmoitus",
  keywords: ["haetaan kynsiteknikkoa", "työpaikkailmoitus malli", "kynsiteknikon rekrytointi", "kynsiteknikon palkka ilmoituksessa", "mistä löytää kynsiteknikko"],
  excerpt: "”Hyvä palkka, soita” ei tuonut viikossa yhtään soittoa. Kun ilmoituksessa oli palkka, työajat, työ ja oikea kuva, kolme ihmistä otti yhteyttä.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-dang-tin-tuyen-tho-nail"),
    alt: "Piirroskuva: vasemmalla salongin omistaja viininpunaisessa paidassa katsoo huolestuneena puhelinta, oikealla nuori hakija keltaisessa hiuspannassa pitää kansiota",
  },
  takeaways: [
    "Älä kirjoita ”hyvä palkka”. Kirjoita, **mistä mihin** palkka on ja mistä se koostuu.",
    "Kerro, milloin työ alkaa ja loppuu ja mitkä päivät ovat vapaita.",
    "Luettele työt ja kerro, voiko vastavalmistunut hakea.",
    "Lisää **yksi oikea kuva** salongista ja nimi, jolle soittaa.",
    "Lähetä ilmoitus ensin omille tekijöille. Heillä on kavereita samalla alalla.",
  ],
  intro: [
    "Kynsiteknikon työpaikkailmoitus kirjoitetaan usein silloin, kun kiire on pahin. Kalenteri on täynnä, puhelin soi, ja yhden rivin pitää riittää. Muutaman päivän päästä ilmoitusta on katsottu, mutta kukaan ei ole kirjoittanut.",
    "Tämä artikkeli kuuluu videoon ”Kynsiteknikon työpaikkailmoitus: 4 asiaa, jotka hakija haluaa tietää” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna, Lina ja Ella ovat keksittyjä hahmoja ja palkat ovat esimerkkejä. Ilmoituksen malli ja valmiit viestit on lisätty tähän käyttöösi.",
  ],
  sections: [
    {
      id: "miksi-kukaan-ei-soita",
      title: "Miksi ”hyvä palkka” ei tuo soittoja",
      blocks: [
        { p: "Hannan kalenteri on täynnä, mutta tekijöitä puuttuu. Hän laittaa ilmoituksen: ”Haetaan kynsiteknikkoa, hyvä palkka. Soita, jos kiinnostaa.” Viikko kuluu, eikä kukaan soita. Lina, joka on Hannalla töissä, lukee ilmoituksen ja kysyy: ”Hyvä palkka, paljonko se on?”" },
        { img: { src: shot("tin-tuyen-cu"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä ilmoituksesta: ”Haetaan kynsiteknikkoa, hyvä palkka. Soita, jos kiinnostaa.”", caption: "Ensimmäinen ilmoitus jättää kaiken auki." } },
        { p: "Samaa miettii jokainen lukija. Moni heistä on jo töissä ja selaa ilmoituksia ruokatunnilla. Saadakseen palkan selville hänen pitäisi soittaa tuntemattomalle, ehkä nykyisen pomon kuullen. Helpompaa on selata ohi. Sinä et koskaan saa tietää, että hän kävi katsomassa." },
      ],
    },
    {
      id: "nelja-asiaa",
      title: "Neljä asiaa, jotka hakija haluaa tietää",
      blocks: [
        { h3: "1. Palkka: mistä mihin ja mistä se koostuu" },
        { p: "Hanna kirjoittaa: 2 300–2 700 euroa kuussa, kuukausipalkka ja provisio. Haarukasta hakija näkee, mihin hän suunnilleen sijoittuu. Laskutavasta hän näkee, millä palkka nousee." },
        { img: { src: shot("muc-luong-trong-tin"), w: 900, h: 980, alt: "Videon kuva palkasta: 2 300-2 700 € kuussa, kuukausipalkka ja provisio, merkitty esimerkiksi", caption: "Haarukka ja laskutapa mahtuvat yhdelle riville." } },
        { p: "Tarkista ensin, että haarukka pitää paikkansa. Oletetaan, että kuukausipalkka on 2 100 euroa ja provisio 10 prosenttia tekijän omasta myynnistä. Kun myynti on 2 000 euroa, palkka on 2 100 + 200 = 2 300 euroa. Kun myynti on 6 000 euroa, palkka on 2 100 + 600 = 2 700 euroa. Jos uusi tekijä tuskin pääsee ylärajalle ensimmäisenä vuonna, sano se haastattelussa. Jos palkkamalli on vielä auki, lue [kuukausipalkasta, provisiosta ja vuokratuolista](lesson:luong-an-chia-thue-ghe)." },
        { note: "Luvut ovat esimerkkejä. Suomessa ei ole lakisääteistä minimipalkkaa, vaan vähimmäispalkat tulevat alan työehtosopimuksesta. Tarkista oman salonkisi taso ennen kuin julkaiset haarukan, ja kysy tarvittaessa kirjanpitäjältä.", kind: "info", title: "Tarkista palkka työehtosopimuksesta" },
        { h3: "2. Työajat ja vapaapäivät" },
        { p: "”Klo 9–17, sunnuntai ja maanantai vapaat.” Pienen lapsen vanhempi näkee tästä heti, sopiiko työ hänelle. Jos ennen juhlapyhiä tehdään pidempää päivää, kerro sekin." },
        { h3: "3. Itse työ" },
        { p: "Geelilakkausta, rakennekynsiä vai jalkoja? Mainitse kaksi tai kolme tärkeintä. Jos sinulla on aikaa opettaa, kirjoita ”vastavalmistunutkin voi hakea”. Jos ilmoitus ei sano asiasta mitään, aloittelija olettaa helposti, ettei häntä haeta." },
        { img: { src: shot("cong-viec-trong-tin"), w: 900, h: 980, alt: "Videon kuva työstä: geelit, rakennekynnet, jalat; vastavalmistunutkin voi hakea", caption: "Viimeinen rivi rohkaisee vastavalmistunutta." } },
        { h3: "4. Salonki: oikea kuva ja nimi" },
        { p: "Puhelimella otettu kuva riittää, kun pöydät ovat siistit ja valot päällä. Älä käytä kuvapankin kuvaa, sillä hakija näkee oikean salongin kuitenkin. ”Soita Hannalle” on ystävällisempi kuin pelkkä numero." },
      ],
    },
    {
      id: "ilmoituksen-malli",
      title: "Valmis malli työpaikkailmoitukseen",
      blocks: [
        { p: "Tässä ovat vanha ja uusi ilmoitus rinnakkain:" },
        {
          table: {
            head: ["Hakija haluaa tietää", "Vanha ilmoitus", "Uusi ilmoitus"],
            rows: [
              ["Palkka", "Hyvä palkka", "2 300–2 700 € kuussa, kuukausipalkka ja provisio"],
              ["Työajat", "Ei mainittu", "Klo 9–17, sunnuntai ja maanantai vapaat"],
              ["Työ", "Kynsiteknikko", "Geelit ja jalkahoidot, vastavalmistunutkin voi hakea"],
              ["Salonki", "Ei mainittu", "5 tuolia, oikea kuva, soita Hannalle"],
            ],
          },
        },
        { img: { src: shot("tin-tuyen-viet-lai"), w: 900, h: 980, alt: "Videon kuva uudesta ilmoituksesta: 2 300-2 700 € kuussa, kuukausipalkka ja provisio, klo 9-17, sunnuntai ja maanantai vapaat, geelit ja jalkahoidot, vastavalmistunutkin voi hakea, 5 tuolia, soita Hannalle", caption: "Uusi ilmoitus vastaa kaikkiin neljään kysymykseen." } },
        { note: "”Viiden tuolin salonkimme hakee kynsiteknikkoa tekemään geelejä ja jalkahoitoja. Palkka on 2 300–2 700 € kuussa: kuukausipalkka ja provisio omasta myynnistä. Työaika on klo 9–17, sunnuntai ja maanantai ovat vapaita. Vastavalmistunutkin voi hakea, ja ensimmäisellä viikolla saat kokeneen tekijän viereesi. Kuva on omasta salongistamme. Soita tai laita viesti Hannalle, p. …, myös iltaisin.”", kind: "tip", title: "Malli" },
        { note: "Kysy taitoja, kokemusta ja sopivia työaikoja. Älä rajaa hakijoita iän, sukupuolen tai alkuperän perusteella. Yhdenvertaisuuslain 17 § kieltää syrjivän työpaikkailmoittelun.", kind: "warn", title: "Mitä ilmoitukseen ei kirjoiteta" },
      ],
    },
    {
      id: "mihin-ilmoitus",
      title: "Lähetä ilmoitus ensin omille tekijöille",
      blocks: [
        { p: "Hanna lähettää ilmoituksen ensin oman salonkinsa tekijöille. Heillä on tuttuja koulusta ja aiemmista työpaikoista. Kaveri osaa kertoa sen, mitä ilmoitus ei kerro: onko omistaja reilu ja tuleeko palkka ajallaan." },
        { p: "Tee jakamisesta helppoa, äläkä painosta:" },
        { ul: [
          "”Tarvitsemme yhden tekijän lisää, ilmoitus on alla. Jos joku tuttusi etsii töitä, laitatko tämän hänelle?”",
          "”Pyydä kaveriasi mainitsemaan nimesi, niin vastaan samana päivänä.”",
          "Jos maksat vinkistä palkkion, kerro summa ja se, milloin sen saa, esimerkiksi uuden tekijän ensimmäisen kuukauden jälkeen.",
        ] },
        { p: "Seuraavaksi tulevat alan ryhmät, alan oppilaitokset ja omat sivusi. Hakija katsoo salonkisi netistä ennen kuin kirjoittaa, joten laita linkki mukaan. VaraaAin ilmaisella [salonkisivulla](lesson:ho-so-salon) kuvat ja palvelut ovat samassa paikassa." },
      ],
    },
    {
      id: "vastaa-samana-paivana",
      title: "Vastaa samana päivänä",
      blocks: [
        { p: "Sillä viikolla kolme ihmistä ottaa Hannaan yhteyttä, ja yksi heistä on Ella. Tarina on esimerkki, joten sinä voit saada enemmän tai vähemmän viestejä. Hakija on luultavasti kirjoittanut muillekin, joten vastaa nopeasti." },
        { p: "Ensimmäiseen vastaukseen riittää kiitos, yksi kysymys ja kaksi aikaa: ”Kiitos viestistäsi! Mitä töitä teet mieluiten? Pääsisitkö käymään keskiviikkona kello 10 tai torstaina kello 17? Aikaa menee noin puoli tuntia.”" },
        { p: "Vastaa myös niille, joita et valitse: ”Valitsimme tällä kertaa toisen hakijan. Kiitos, että kävit. Saanko säilyttää numerosi ensi kertaa varten?” Ala on pieni, ja tapaatte varmasti uudelleen. Seuraavaksi on vuorossa [haastattelu ja yhdet koekynnet](lesson:phong-van-tho-nail)." },
      ],
    },
  ],
  howTo: {
    title: "Kirjoita ilmoitus uusiksi 20 minuutissa",
    id: "ilmoitus-uusiksi",
    after: "ilmoituksen-malli",
    steps: [
      { name: "Yliviivaa epämääräiset sanat", text: "”Hyvä palkka”, ”mukava porukka”, ”soita ja kysy”. Jos asia selviää vasta soittamalla, se ei auta lukijaa." },
      { name: "Täytä neljä asiaa", text: "Palkka, työajat, työ ja salonki. Yksi rivi kustakin, oikeat luvut mukaan." },
      { name: "Ota yksi kuva", text: "Siisti pöydät, laita valot päälle ja kuvaa silmien korkeudelta. Pyydä lupa kaikilta, jotka näkyvät kuvassa." },
      { name: "Anna tekijän lukea se", text: "Kysy: ”Mitä haluaisit vielä tietää?” Vastaus on puuttuva rivi." },
      { name: "Jaa ensin omille, sitten muille", text: "Lähetä ilmoitus salongin sisällä ja vasta sitten alan ryhmiin. Kysy hakijoilta, mistä he löysivät sen." },
    ],
  },
  faq: [
    { q: "Mitä kynsiteknikon työpaikkailmoituksessa pitää olla?", a: "Palkkahaarukka ja sen laskutapa, työajat ja vapaapäivät, työtehtävät sekä kuvaus salongista. Lisää oikea kuva ja nimi, jolle soittaa." },
    { q: "Kannattaako palkka kirjoittaa ilmoitukseen?", a: "Kannattaa, sillä se on ensimmäinen asia, jota lukija miettii. Jos uusi haarukka on korkeampi kuin nykyisten tekijöiden palkka, puhu heidän kanssaan ennen julkaisua." },
    { q: "Voiko vastavalmistuneen kynsiteknikon palkata?", a: "Voi, jos joku ehtii tarkistaa hänen työnsä ja salongissa on helppoja töitä. Kerro siitä ilmoituksessa, koska aloittelija ei aina uskalla kysyä." },
    { q: "Mistä löydän kynsiteknikon?", a: "Aloita omien tekijöidesi tutuista. Jatka alan ryhmiin, oppilaitoksiin ja salongin omille sivuille. Kysy jokaiselta hakijalta, mistä hän kuuli paikasta." },
  ],
  related: ["phong-van-tho-nail", "luong-an-chia-thue-ghe", "tho-gioi-muon-nghi", "ho-so-salon"],
};

export default article;
