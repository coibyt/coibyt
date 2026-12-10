import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-du-an-quan-ly/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "kiinteistoprojektin-perustaminen-ja-myyntitiimi",
  lesson: "web-du-an-quan-ly",
  category: "website",
  title: "Kiinteistöprojektin perustaminen VaraaAi Estatessa: hinnasto Excelistä, tonttikartan piirtäminen, myyntiehdot ja myyntitiimin kutsuminen",
  metaTitle: "Kiinteistöprojektin perustaminen: tontit, kartta ja myyntitiimi",
  metaDescription:
    "Rakennuttajan opas VaraaAi Estateen: luo hanke, liitä hinnasto Excelistä, piirrä tontit karttakuvaan, aseta varausmaksut ja alennukset ja kutsu myyjät mukaan.",
  keyword: "kiinteistöprojektin perustaminen",
  keywords: [
    "hinnaston tuonti Excelistä",
    "tonttikartan piirtäminen",
    "myyntitiimin hallinta",
    "tonttien pidättäminen myynnistä",
    "rakennuttajan myyntiehdot",
  ],
  excerpt: "Vaihe vaiheelta oikeaan hankkeeseen: luo hanke, täytä tiedot ja myyntiehdot, liitä hinnasto Excelistä, piirrä tonttirivit karttakuvaan, lähetä kutsulinkit myyjille ja kirjanpidolle ja avaa myynti alueittain.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("varaaai-estate-tao-du-an-mo-ban", 1200, 675),
    alt: "VaraaAi Estaten esittelysivu tietokoneella vietnaminkielisenä: otsikko koko myyntipäivän järjestelmästä ja ilmaisen kokeilun painike",
  },
  takeaways: [
    "Hankkeen nimi riittää alkuun. Jokainen uusi hanke saa **14 päivää Prota** ilmaiseksi ja jatkaa sen jälkeen ilmaisella paketilla tietoja menettämättä.",
    "Hallintasivulla on viisi välilehteä: **Tiedot**, **Hinnasto**, **Kartta**, **Tiimi**, **Paketti**.",
    "Hinnasto liitetään suoraan Excelistä 8 sarakkeena: tunnus, alue, pinta-ala, julkisivu, syvyys, suunta, hinta, kulmatontti.",
    "Kartta piirretään omaan karttakuvaasi: vedä koko rivin yli, ja rivi jaetaan tasan tontteihin tunnusten järjestyksessä.",
    "Myyjät ja kirjanpitäjät liittyvät **kutsulinkillä**. Tonttien pidätys, alueiden avaus ja hinnanmuutokset tehdään myyntisivulla Rakennuttaja-roolissa.",
  ],
  intro: [
    "Tämä opas on rakennuttajille ja myyntiyhtiöille, jotka haluavat perustaa kiinteistöprojektin VaraaAi Estateen, jotta ostajat, myyjät ja kirjanpito käyttävät samaa reaaliaikaista myyntinäkymää. Kaikki onnistuu tietokoneella ja suurin osa puhelimellakin. Oppaan hinnat ovat Vietnamin dongeina (VND); käytä omiasi.",
    "Jos et ole vielä nähnyt myyntinäkymää, lue ensin [kiinteistöprojektin myyntikartta](lesson:web-du-an) ja kokeile Marlowe Riverside -esimerkkiä. Välitystoimistoille sopii [välitystoimiston verkkosivut](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "luo-hanke",
      title: "Kirjaudu ja luo hanke",
      blocks: [
        { p: "Avaa [VaraaAi Estate](/estate) ja napauta **Kokeile 14 päivää ilmaiseksi**. Päädyt sivulle **Omat hankkeet**. Kirjautumattomana siinä on vain **Kirjaudu** ja **Luo tili**. Tili on tavallinen VaraaAi-tilisi." },
        { img: { ...img("trang-gioi-thieu-varaaai-estate"), alt: "VaraaAi Estaten sivu puhelimessa vietnaminkielisenä: otsikko, ilmaisen kokeilun painike ja Marlowe Riverside -esimerkin painike", caption: "VaraaAi Estaten esittelysivu." } },
        { img: { ...img("dang-nhap-du-an-cua-toi"), alt: "Omat hankkeet -sivu kirjautumattomana vietnaminkielisenä: kehotus kirjautua VaraaAi-tilille sekä kirjautumis- ja tilinluontipainikkeet", caption: "Kirjaudu VaraaAi-tilillä." } },
        { p: "Kirjautuneena **Uusi hanke** -laatikko kysyy vain **Hankkeen nimi**. Napauta **Luo hanke**, ja siirryt suoraan hallintasivulle. Uudessa hankkeessa on yksi alue, 30 minuutin varausaika ja 14 päivän **Pro-kokeilu**." },
        { p: "**Omat hankkeet** näyttää jokaisen hankkeen paketin, jäljellä olevat kokeilupäivät, roolisi ja tonttien määrän. Rakennuttajana saat myös painikkeen **Hallitse**. Yhdellä tilillä voi olla enintään 3 maksamatonta hanketta kerrallaan." },
      ],
    },
    {
      id: "tiedot",
      title: "Tiedot-välilehti: esittely, alueet ja myyntiehdot",
      blocks: [
        { p: "**Tiedot** on yksi pitkä lomake, jonka lopussa on **Tallenna**. Alkuosa on se, mitä ostajat näkevät: nimi, iskulause, esittely, sijainti, rakennuttaja, koko, luovutus ja kaavatilanne. Kirjoitat tekstin kerran, ja hankesivu näyttää sen kaikilla kielillä." },
        { p: "Valinta, joka näyttää hankkeen ostajille, ratkaisee kuka sivun voi avata. Pois päältä vain hankkeen jäsenet näkevät sen. Pidä se pois päältä tuonnin ja piirtämisen ajan." },
        { h3: "Alueet" },
        { p: "Jokaisella alueella on nimi, tyyppi (huvila, rivitalo tai tontti, liiketalo) ja myynnissä-valinta. Alueita voi olla enintään 12. Alue, joka ei ole myynnissä, on kartalla harmaa, eikä sen tontteja voi varata." },
        { h3: "Myynti" },
        {
          table: {
            head: ["Kenttä", "Merkitys", "Oletus"],
            rows: [
              ["Varausaika (min)", "Kauanko myyjä saa pitää tonttia ennen kuittia, 5–240", "30"],
              ["Pikamaksun alennus (%)", "Kun ostaja maksaa 95 % kerralla, 0–30", "0"],
              ["Usean tontin alennus (%)", "Kun ostaja ostaa 2 tai useamman, 0–30", "0"],
              ["Varausmaksu (VND)", "Erikseen rivitalolle, huvilalle ja liiketalolle", "100, 200 ja 150 milj."],
            ],
          },
        },
        { p: "Käsirahatili (VietQR): valitse pankki 20 suuren vietnamilaisen pankin listasta ja syötä tilinumero ja tilinhaltija. Myyntinäkymän QR-koodi ohjaa varausmaksun suoraan tälle tilille viestinä tontin tunnus ja ostajan puhelinnumero." },
        { p: "Ostajien yhteystiedoiksi syötetään puhelinnumero ja vapaaehtoinen Zalo-linkki. Vapaata tonttia napauttava ostaja näkee soittopainikkeen ja Zalo-painikkeen." },
        { note: "Uuden hankkeen maksuaikataulu: 30 % 15 päivää allekirjoituksesta, 30 % 90 päivän ja 35 % 180 päivän kohdalla, 5 % lainhuudon yhteydessä, varausmaksu vähennetään 1. erästä. Pikamaksaja maksaa 95 % ja 5 %. Aikataulua ei vielä voi muuttaa hallintasivulla.", kind: "info", title: "Maksuaikataulu" },
      ],
    },
    {
      id: "hinnasto",
      title: "Hinnasto-välilehti: tontit Excelistä",
      blocks: [
        { p: "Kohdassa **Tuo hinnasto Excelistä** näkyy sarakkeiden järjestys:" },
        {
          table: {
            head: ["Sarake", "Esimerkki", "Huom."],
            rows: [
              ["Tunnus", "A01", "Pakollinen, muutetaan isoiksi kirjaimiksi"],
              ["Alue", "Alue A", "Alueen nimi tai avain; muuten ensimmäinen alue"],
              ["Pinta-ala (m²)", "100", "Pakollinen"],
              ["Julkisivu (m)", "5", "Lasketaan, jos tyhjä"],
              ["Syvyys (m)", "20", "Lasketaan pinta-alasta ja julkisivusta"],
              ["Suunta", "South East", "Pelkistetään neljään ilmansuuntaan"],
              ["Hinta", "3.2 bn", "Pakollinen"],
              ["Kulmatontti", "no", "yes, kyllä, x tai 1 kulmatontille"],
            ],
          },
        },
        { p: "Valitse Excelissä sarakkeet tässä järjestyksessä (otsikkorivi ohitetaan), kopioi ja liitä laatikkoon. Voit myös valita CSV-tiedoston tai ladata mallitiedoston, jossa on kaksi esimerkkiriviä." },
        {
          ul: [
            "Hinnan voi kirjoittaa muodossa \"3.2 bn\", \"3200 m\" tai koko lukuna. Alle 1000 oleva luku tulkitaan miljardeiksi.",
            "Esikatselu näyttää rivit ja tuotavien tonttien määrän. Sen jälkeen napauta **Tuo**.",
            "Rivit ilman pinta-alaa tai hintaa ohitetaan ja niiden tunnukset näytetään.",
            "Saman tunnuksen tuominen uudelleen päivittää tontin eikä tee kopiota. Näin muutat monta hintaa kerralla ennen avausta.",
            "Myymättömät ja pidätetyt tontit voi poistaa listasta. Ilmaisessa paketissa tontteja voi olla 60.",
          ],
        },
      ],
    },
    {
      id: "kartta",
      title: "Kartta-välilehti: piirrä tonttirivit karttakuvaan",
      blocks: [
        { p: "Tuo hinnasto ensin. Valitse sitten välilehdellä **Kartta** **Lataa karttakuva** ja JPG-, PNG- tai WebP-kuva: valokuva piirustuksesta tai PDF- tai CAD-tiedoston vienti. Suuret kuvat pienennetään ennen latausta." },
        {
          ol: [
            "Valitse oikealta rivin ensimmäinen tontti, esimerkiksi A01.",
            "Syötä rivin tonttien määrä, esimerkiksi 12.",
            "Valitse suunta vaaka tai pysty. Vinolle riville syötä kallistus asteina.",
            "Vedä kuvan päällä koko rivin yli kulmasta kulmaan. Rivi jaetaan tasan 12 tonttiin tunnusten järjestyksessä.",
            "Väärin meni? Peru viimeisin rivi. Yksittäisen tontin voi napauttaa ja poistaa kartalta.",
          ],
        },
        { p: "Lista kartalta puuttuvista tonteista kertoo, mitä on vielä piirtämättä. Piirtämättömiäkin tontteja voi myydä: myyntinäkymässä ne näkyvät tunnuspainikkeina kartan alla. Välilehden lopussa ladataan hankesivun kansikuva." },
        { note: "VaraaAi tarjoaa myös hankkeen käyttöönottopalvelun (alkaen 2 000 000 VND): piirrämme kartan ja tuomme hinnaston puolestasi.", kind: "tip" },
      ],
    },
    {
      id: "tiimi",
      title: "Tiimi-välilehti: kutsu myyjät ja kirjanpito",
      blocks: [
        { p: "**Tiimi**-välilehdellä on kolme kutsulinkkiä: **Myyjä**, **Kirjanpitäjä** ja **Rakennuttaja**. Luo linkki, kopioi se ja lähetä Zalossa tai sähköpostilla." },
        { p: "Vastaanottaja avaa linkin, näkee kutsun ja roolin, kirjautuu VaraaAi-tilille (tai luo tilin) ja napauttaa **Liity hankkeeseen**. Sen jälkeen hankesivun painike **Tiimin kirjautuminen** avaa myyntinäkymän hänen omilla oikeuksillaan." },
        {
          ul: [
            "Linkki levisi liian laajalle? Luo uusi linkki, jolloin vanha lakkaa toimimasta.",
            "Myyjä lähtee: poista hänet listasta **Hankkeen tiimi** roskakorikuvakkeella.",
            "Ilmaisessa paketissa myyjiä voi olla 3, Prossa rajattomasti.",
          ],
        },
      ],
    },
    {
      id: "pidatys-ja-hinnat",
      title: "Tonttien pidätys, alueiden avaus ja hinnanmuutokset",
      blocks: [
        { p: "Nämä tehdään myyntinäkymässä roolissa **Rakennuttaja**. Kokeile ensin Marlowe Riverside -esimerkissä." },
        { p: "**Pidätä tontti** esimerkiksi VIP-ostajalle: napauta vapaata tonttia, vieritä loppuun ja valitse **Pidätä tontti**. Tontti muuttuu harmaaksi, **Ei myynnissä**, eikä myyjä voi varata sitä. Myöhemmin valitse **Vapauta myyntiin**." },
        { img: { ...img("khoa-lo-ngoai-giao-chu-dau-tu"), alt: "Tonttipaneeli rakennuttajan roolissa vietnaminkielisenä: maksuaikataulu, varauslomake ja pidätyspainike lopussa", caption: "Pidätyspainike paneelin lopussa." } },
        { p: "**Myynti alueittain**: jokaisella alueella on **Avaa myynti** tai **Sulje myynti**. Suljettu alue muuttuu harmaaksi, myydyt pysyvät punaisina." },
        { p: "**Muuta myymättömien hintaa**: syötä prosentti väliltä miinus 20 ja plus 30 ja napauta **Käytä**. Muutos koskee alueen vapaita ja pidätettyjä tontteja, pyöristettynä 10 miljoonaan dongiin. Varatut ja myydyt pitävät hintansa. Jokainen muutos näkyy tapahtumissa." },
        { img: { ...img("mo-khoa-phan-khu-dieu-chinh-gia"), alt: "Myynti alueittain -osio vietnaminkielisenä: The Oakwood, Willow Park ja Harbor Lane, avaus- ja sulkupainikkeet ja prosenttikentät", caption: "Alueiden avaus ja hinnanmuutos." } },
      ],
    },
    {
      id: "paketit",
      title: "Paketti-välilehti: Ilmainen ja Pro",
      blocks: [
        {
          table: {
            head: ["", "Ilmainen", "Pro"],
            rows: [
              ["Hinta", "0 VND", "1 990 000 VND kuukaudessa per hanke tai 19 104 000 VND vuodessa"],
              ["Tontit", "Enintään 60", "Rajattomasti"],
              ["Myyjät", "Enintään 3", "Rajattomasti"],
              ["Kartta, varaukset, käsirahan hyväksyntä", "Kyllä", "Kyllä"],
              ["VietQR, PDF-lomake, LED-näyttö", "Ei", "Kyllä"],
              ["VaraaAi-merkintä", "Kyllä", "Ei"],
            ],
          },
        },
        { img: { ...img("bang-gia-goi-mien-phi-va-pro"), alt: "VaraaAi Estaten hinnasto puhelimessa vietnaminkielisenä: ilmainen paketti 0 VND, yksi hanke, enintään 60 tonttia ja 3 myyjää", caption: "Hinnasto VaraaAi Estaten sivulla." } },
        { p: "Päivitys tehdään välilehdellä **Paketti**: valitse kuukausi tai vuosi ja skannaa QR-koodi. Viestissä on valmiina hankkeen koodi, ja VaraaAi kytkee Pron päälle työaikana. Lisäksi on avauspäivän paketti (4 990 000 VND): tuki paikan päällä, LED-näytön asennus ja myyntinäkymän tarkistus ennen avausta." },
      ],
    },
  ],
  howTo: {
    title: "Perusta hanke alusta",
    lead: "Noin 1–2 tuntia muutaman sadan tontin hankkeelle.",
    supplies: ["VaraaAi-tili", "Hinnasto Excelissä", "Kuva tonttikartasta", "Kansikuva", "Käsirahan pankkitili"],
    steps: [
      { name: "Luo hanke", text: "Kirjoita sivulla Omat hankkeet hankkeen nimi ja napauta Luo hanke." },
      { name: "Täytä tiedot", text: "Lisää Tiedot-välilehdelle esittely, alueet, varausaika, varausmaksut, alennukset, pankkitili ja puhelinnumero. Pidä hanke piilossa ja tallenna." },
      { name: "Tuo tontit", text: "Liitä Hinnasto-välilehdelle 8 saraketta Excelistä, esikatsele ja tuo." },
      { name: "Piirrä kartta", text: "Lataa Kartta-välilehdelle karttakuva, piirrä rivit ja lataa kansikuva." },
      { name: "Kutsu tiimi", text: "Luo Tiimi-välilehdellä kutsulinkit myyjille ja kirjanpitäjälle." },
      { name: "Pidätä tontit", text: "Pidätä hankesivulla VIP-ostajille varatut tontit." },
      { name: "Avaa ostajille", text: "Näytä hanke ostajille ja jaa hankkeen linkki." },
    ],
  },
  faq: [
    { q: "Maksaako hankkeen luominen?", a: "Ei. Uusi hanke saa 14 päivää Prota ilmaiseksi, ja sen jälkeen se jatkaa ilmaisella paketilla tiedot tallessa." },
    { q: "Hinnastossani on ylimääräisiä sarakkeita.", a: "Valitse vain 8 saraketta oikeassa järjestyksessä ennen kopiointia tai järjestä CSV-tiedosto ensin." },
    { q: "Miten muutan muutaman tontin hintaa?", a: "Muuta hinnat Excelissä ja liitä rivit uudelleen. Sama tunnus päivittää tontin." },
    { q: "Minulla ei ole CAD-tiedostoa.", a: "Ota selkeä kuva paperipiirustuksesta tai kuvakaappaus PDF:stä ja piirrä rivit sen päälle." },
    { q: "Pääseekö entinen myyjä yhä sisään?", a: "Poista hänet tiimistä ja luo uusi kutsulinkki, jolloin vanha lakkaa toimimasta." },
    { q: "Näkevätkö ostajat pidätetyt tontit?", a: "Kyllä, harmaina tilassa Ei myynnissä. Niitä ei voi varata ennen vapautusta." },
  ],
  related: ["web-du-an", "web-moi-gioi", "web-moi-gioi-nhap-can"],
};

export default article;
