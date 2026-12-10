import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-nail/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsistudion-verkkosivut-ajanvarauksella",
  lesson: "web-nail",
  category: "website",
  title: "Kynsistudion verkkosivut ajanvarauksella: hinnasto, kuvat kynsistä, työntekijän valinta ja lisäpalvelut",
  metaTitle: "Kynsistudion verkkosivut ajanvarauksella, ilmaiseksi",
  metaDescription:
    "Näin teet kynsistudion verkkosivut Pearl Nail Studio -pohjasta: geelilakkauksen ja rakennekynsien hinnasto, kuvat, työntekijän valinta ja ajanvaraus verkossa.",
  keyword: "kynsistudion verkkosivut",
  keywords: [
    "verkkosivut kynsistudiolle",
    "kynsistudion hinnasto verkossa",
    "kynsien ajanvaraus verkossa",
    "kynsistudion kotisivupohja",
    "verkkosivut työntekijän valinnalla",
    "kynsistudion ajanvarausten hallinta",
  ],
  excerpt: "Pearl Nail Studio -pohjasta: järjestä hinnasto ryhmiin, lisää oikeita kuvia kynsistä, aseta jokaiselle palvelulle kesto, jotta varaukset eivät mene päällekkäin, ja anna asiakkaan valita tekijä ja lisätä kynsitaide varaukseen.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-tiem-nail-pearl-nail-studio", 1200, 675),
    alt: "Pearl Nail Studio -kynsistudion verkkosivujen etusivu tietokoneella: vaaleanpunainen värimaailma, kuva kynsityöstä ja ajanvarauspainike",
  },
  takeaways: [
    "**Pearl Nail Studio** -pohjassa on valmiina 12 palvelua kolmessa ryhmässä: **Käsien kynnet**, **Rakennekynnet & kynsitaide** ja **Jalat & spa**. Vaihdat vain hinnat ja kuvat.",
    "Merkitse jokaiselle palvelulle **oikea kesto** (geelilakkaus 60 min, rakennekynnet 120 min), niin sivusto näyttää vain todella vapaat ajat.",
    "Asiakas varaa **pääpalvelun ja lisäpalvelun**, kuten kynsitaiteen, samalla kertaa ja näkee kokonaishinnan heti.",
    "Asiakas **valitsee tutun tekijän** tai valinnan **”Kuka tahansa vapaana oleva”**, jolloin vapaita aikoja on enemmän.",
    "Oikeat kuvat omista kynsitöistäsi auttavat asiakasta päättämään nopeimmin. Vaihda pohjan kuvat omiin mahdollisimman pian.",
  ],
  intro: [
    "Kynsiin tuleva asiakas katsoo yleensä ensin kuvia ja valitsee vasta sitten paikan. Hän haluaa tietää puhelimellaan, paljonko geelilakkaus ja rakennekynnet maksavat, keitä tekijöitä studiossa on ja onko vapaita aikoja. Hyvät kynsistudion verkkosivut vastaavat kaikkiin näihin kysymyksiin ja antavat asiakkaan varata ajan itse ilman viestien vaihtoa edestakaisin.",
    "Tässä artikkelissa käytämme VaraaAin mallisivustojen kirjastosta pohjaa [Pearl Nail Studio](/website), joka esittää Saigonissa toimivaa kynsistudiota, ja käymme läpi jokaisen asian, joka sinun kannattaa tehdä omalle studiollesi. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "trang-chu-tiem-nail",
      title: "Etusivu: kerro yhdellä lauseella, mitä studio tekee",
      blocks: [
        { p: "Pohjan etusivun yläosassa on pieni rivi, jossa luetellaan pääpalvelut (geelilakkaus, rakennekynnet, kynsitaide, jalkahoito), iso otsikko, yksi esittelylause ja kaksi painiketta: **”Varaa aika”** ja **”Näytä kaikki palvelut”**. Niiden alla ovat aukioloajat ja linkit sosiaaliseen mediaan." },
        { img: { ...img("trang-chu-website-tiem-nail"), alt: "Pearl Nail Studio -kynsistudion etusivu puhelimessa: iso otsikko, ajanvarauspainike ja aukioloajat", caption: "Pohjan etusivu puhelimessa. Kuvassa vietnaminkielinen näkymä." } },
        { p: "Muokkaa esittelylausetta niin, että siinä on **alueen nimi** ja studion **vahvuus**, esimerkiksi ”Kynsistudio Kalliossa, erikoisalana rakennekynnet ja hääkynnet”. Asiakas näkee heti, sopiiko paikka hänelle, ja myös Google ymmärtää, missä studio on ja mitä se tekee." },
        { p: "Alempana etusivulla on vaakasuunnassa vieritettävä palveluryhmien rivi ja lyhennetty **hinnasto**. Jokaisella rivillä on pieni kuva, nimi, kesto ja hinta. Painamalla **”Näytä kaikki palvelut”** asiakas avaa koko hinnaston." },
        { img: { ...img("anh-mau-mong-tren-trang-chu"), alt: "Kynsistudion etusivun hinnasto: Käsien kynnet -ryhmä, geelilakkaus 250 000 VND ja venäläinen manikyyri 320 000 VND", caption: "Lyhennetty hinnasto etusivulla." } },
      ],
    },
    {
      id: "bang-gia-nail",
      title: "Kynsistudion hinnasto: ryhmät, hinnat ja kestot",
      blocks: [
        { p: "Pohja jakaa palvelut kolmeen ryhmään. Juuri näin kynsiasiakkaat ovat tottuneet etsimään, joten kannattaa pitää jako ennallaan ja vaihtaa vain nimet ja hinnat:" },
        {
          table: {
            head: ["Ryhmä", "Palvelut pohjassa", "Kesto"],
            rows: [
              ["Käsien kynnet", "Geelilakkaus käsiin, venäläinen manikyyri, ranskalainen lakkaus, peilikynnet", "60–75 min"],
              ["Rakennekynnet & kynsitaide", "Geelirakennekynnet, ombre-rakennekynnet, minimalistinen kynsitaide, 3D-hääkynnet", "30–150 min"],
              ["Jalat & spa", "Spa-jalkahoito, geelilakkaus jalkoihin, syväjalkahoito, parafiinihoito käsille", "20–75 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-dich-vu-nail"), alt: "Kynsistudion Palvelut-sivu: venäläinen manikyyri 320 000 VND, ranskalainen lakkaus 280 000 VND ja peilikynnet 350 000 VND, jokaisella kuva ja Varaa-painike", caption: "Palvelut-sivu: kuva, kuvaus, kesto, hinta ja Varaa-painike." } },
        { p: "Avaa hallintapaneelin kohta **Palvelut** ja napauta palvelua, niin voit muuttaa nimen, kuvauksen, hinnan, **keston** ja kuvat. Kuvauksen kannattaa vastata siihen, mitä asiakkaat usein kysyvät: hoidetaanko kynsinauhat, viilataanko muoto ja kauanko lakkaus kestää. Pohjassa lukee esimerkiksi ”Muotoilu, kynsinauhojen hoito ja geelilakkaus valitsemallasi värillä. Kestää 3 viikkoa.”" },
        { note: "Kesto ratkaisee, mitkä ajat sivustolla näkyvät vapaina. Jos rakennekynnet vievät oikeasti 2 tuntia mutta merkitset 60 minuuttia, sivusto ottaa seuraavan asiakkaan vastaan, kun tekijä on vielä kesken. Merkitse kesto studion hitaimman tekijän mukaan.", kind: "warn", title: "Merkitse todellinen kesto" },
        { p: "Jos haluat jättää asiakkaiden väliin muutaman minuutin pöydän siivoamiseen, aseta palvelulle **tauko palvelun jälkeen**. Ohje on artikkelissa [palveluiden hallinta](lesson:dich-vu)." },
      ],
    },
    {
      id: "anh-mau-mong",
      title: "Kuvat kynsistä: vaihda pohjan kuvat omiin töihisi",
      blocks: [
        { p: "Jokaisella palvelulla on 2–5 kuvaa. Kun asiakas napauttaa palvelua, hän näkee isot kuvat vaakasuunnassa selattavina. Pohjan kuvat ovat kauniita, mutta ne eivät näytä sinun studiosi käsialaa. Jos asiakas tulee paikalle ja lopputulos ei näytä kuvalta, pettymys on helppo ymmärtää." },
        { img: { ...img("nhom-dich-vu-noi-mong-ve-mong"), alt: "Verkkosivujen palveluryhmä 02, Rakennekynnet ja kynsitaide: geelirakennekynnet 550 000 VND, kesto 120 minuuttia", caption: "Rakennekynnet & kynsitaide -ryhmä: täällä oikeista kuvista on eniten hyötyä." } },
        {
          ul: [
            "Kuvaa heti työn valmistuttua päivänvalossa tai valkoisessa valossa, yksivärisellä taustalla.",
            "Kuvaa kynnet läheltä, niin että muoto ja kynsinauhojen raja näkyvät selvästi.",
            "Valitse jokaiselle palvelulle selkein kuva ensimmäiseksi.",
            "Kysy asiakkaalta lupa ennen kuin julkaiset kuvan hänen käsistään.",
          ],
        },
        { p: "Vaihda ensimmäiseksi **Rakennekynnet & kynsitaide** -ryhmän kuvat. Näitä palveluita asiakkaat valitsevat useimmin mallikuvan perusteella, ja niiden hinnat ovat korkeimmat." },
      ],
    },
    {
      id: "dat-lich-nail",
      title: "Näin asiakas varaa kynsiajan verkkosivuilla",
      blocks: [
        { p: "**Ajanvaraus**-sivulla asiakas hakee palvelua tai selaa ryhmiä ja valitsee palvelun napauttamalla. Palveluita voi valita useita kerralla: näytön alareunan violetissa palkissa lukee esimerkiksi **”2 palvelua valittu”** ja kokonaishinta, ja vieressä on painike **”Jatka”**." },
        { img: { ...img("chon-dich-vu-dat-lich-nail"), alt: "Kynsistudion ajanvaraussivu: geelilakkaus käsiin valittuna ja alareunan palkissa kaksi valittua palvelua, 350 000 VND ja jatkopainike", caption: "Vaihe 1: valitse yksi tai useampi palvelu." } },
        { p: "Seuraavassa vaiheessa pääpalvelu näkyy ylimpänä ja lisäpalvelut kohdassa **”Varaat myös”**. Esimerkiksi geelilakkaus käsiin 250 000 VND ja minimalistinen kynsitaide 100 000 VND, yhteensä 350 000 VND. Molempien kestot lasketaan yhteen, jotta tekijälle varataan riittävästi aikaa." },
        { img: { ...img("dich-vu-kem-them-khi-dat-lich"), alt: "Palvelusi-vaihe: geelilakkaus käsiin 250 000 VND ja 60 minuuttia sekä lisäpalveluna minimalistinen kynsitaide 30 minuuttia ja 100 000 VND", caption: "Pääpalvelu ja lisäpalvelu samassa varauksessa." } },
        { p: "Sitten asiakas **valitsee tekijän**: hän napauttaa tutun tekijän kuvaa tai valitsee **”Kuka tahansa vapaana oleva”**, jolloin vapaita aikoja näkyy enemmän. Sen jälkeen hän valitsee päivän kuukausikalenterista ja vapaan kellonajan, antaa nimensä ja puhelinnumeronsa ja painaa **”Vahvista varaus”**." },
        { img: { ...img("chon-ngay-gio-dat-lich-nail"), alt: "Valitse työntekijä -vaihe, jossa vaihtoehdot kuka tahansa vapaana oleva, Linh ja Mai, sekä päivän valinta joulukuun 2026 kalenterista", caption: "Ensin tekijä, sitten päivä. Vapaat ajat näkyvät heti alapuolella." } },
        { p: "Jos asiakkaan toivoma päivä on jo täynnä, hän voi painaa **”Liity jonoon”**. Kun joku peruu, studio näkee heti, kuka odottaa vapautuvaa aikaa. Asiakas voi myös syöttää alennuskoodin ja painaa **”Käytä”**, jos studiolla on tarjous käynnissä." },
      ],
    },
    {
      id: "tho-va-gio-lam",
      title: "Kynsiteknikot ja työajat",
      blocks: [
        { p: "Jokaisella tekijällä on kuva, nimi ja luettelo palveluista, joita hän tekee. Jos tekijä tekee vain geelilakkauksia, hän ei näy, kun asiakas valitsee rakennekynnet. Jokaisen tekijän työajat määräävät sivuston vapaat ajat, joten syötä vapaapäivät ja vuorot ennen kuin lähetät linkin asiakkaille." },
        { p: "Tekijän lisääminen, palveluiden liittäminen ja vuorojen asettaminen neuvotaan artikkeleissa [työntekijät](lesson:nhan-vien) ja [aukioloajat](lesson:gio-mo-cua). Kanta-asiakkaat varaavat yleensä uudelleen saman tekijän, joten selkeä ja hymyilevä kasvokuva auttaa tunnistamaan hänet heti." },
        { note: "Pitkissä palveluissa, kuten 3D-hääkynsissä (150 minuuttia), voit pyytää **käsirahan**, jotta varattu aika ei mene hukkaan, jos asiakas jää tulematta. Käsiraha asetetaan erikseen jokaiselle palvelulle.", kind: "tip", title: "Käsiraha pitkiin palveluihin" },
      ],
    },
    {
      id: "ban-them-cho-tiem-nail",
      title: "Lisämyynti: tuotteet, lahjakortit ja tarjoukset",
      blocks: [
        {
          ul: [
            "**Kauppa**: kynsiöljyt, käsivoiteet ja kotiin vietävät viilasarjat. Asiakas tilaa verkossa ja noutaa tuotteen kynsiajan yhteydessä. Lue artikkeli [tuotteet ja tilaukset](lesson:san-pham-don-hang).",
            "**Lahjakortit**: asiakkaat ostavat niitä ystävilleen syntymäpäiviksi, naistenpäiväksi ja muihin juhliin. Lue artikkeli [lahjakortit salongille](lesson:the-qua-tang-salon).",
            "**Tarjoukset**: esimerkiksi 15 % alennus jalkojen geelilakkauksesta arkipäivisin. Tarjouksessa on lähtölaskenta, ja se piiloutuu itsestään, kun se päättyy.",
            "**Kanta-asiakaskortti**: viisi käyntiä, ja kuudes geelilakkaus on lahja. Lue artikkeli [kanta-asiakaskortti](lesson:the-tich-diem).",
          ],
        },
        { p: "Kaikki nämä ovat valmiina pohjassa. Jos studio ei myy tuotteita, piilota kaikki tuotteet, niin Kauppa-sivu katoaa valikosta itsestään." },
      ],
    },
  ],
  howTo: {
    title: "Näin Pearl Nail Studio -pohjasta tulee oman studiosi sivut",
    lead: "Onnistuu puhelimella, ja aikaa kuluu noin 30 minuuttia.",
    supplies: ["Studion nykyinen hinnasto", "5–10 oikeaa kuvaa kynsitöistä", "Kuva jokaisesta tekijästä", "Jokaisen tekijän työajat"],
    steps: [
      { name: "Luo sivut pohjasta", text: "Valitse verkkosivupohjien kirjastosta Pearl Nail Studio, paina ”Käytä tätä pohjaa” ja anna studion nimi." },
      { name: "Muokkaa etusivua", text: "Paina ”Muokkaa sivuja”, kirjoita esittelylauseeseen alueen nimi ja vaihda puhelinnumero ja osoite." },
      { name: "Muokkaa hinnastoa", text: "Vaihda Palvelut-kohdassa jokaisen palvelun hinta ja kesto ja poista palvelut, joita studio ei tee." },
      { name: "Vaihda kuvat", text: "Vaihda ensin Rakennekynnet & kynsitaide -ryhmän kuvat ja sitten muiden ryhmien kuvat." },
      { name: "Lisää tekijät ja työajat", text: "Lisää jokainen tekijä, liitä hänen tekemänsä palvelut ja syötä vuorot ja vapaapäivät." },
      { name: "Tee testivaraus", text: "Varaa toisella puhelimella geelilakkaus ja kynsitaide ja tarkista, että varaus näkyy hallintapaneelissa." },
    ],
  },
  faq: [
    { q: "Maksavatko kynsistudion verkkosivut jotain?", a: "Eivät. Sivut, ajanvaraus, kauppa ja lahjakortit ovat ilmaisia. Uudet sivut saavat 30 päivän Pro-kokeilun." },
    { q: "Voiko asiakas valita tekijän?", a: "Voi. Asiakas napauttaa tekijän kuvaa tai valitsee ”Kuka tahansa vapaana oleva”, jolloin vapaita aikoja on enemmän." },
    { q: "Miten asiakas varaa sekä käsien että jalkojen hoidon?", a: "Asiakas valitsee useita palveluita samalla varauksella. Sivusto laskee hinnat ja kestot yhteen ja varaa tekijälle riittävästi aikaa." },
    { q: "Pitääkö minun käyttää pohjan kuvia?", a: "Ei. Pohjan kuvat ovat vain siksi, että sivut näyttävät hyviltä heti alusta. Vaihda ne omiin kynsitöihisi mahdollisimman pian." },
    { q: "Entä jos sivujen hinta on eri kuin studiossa?", a: "Asiakas ihmettelee maksaessaan. Aina kun muutat hintaa studiossa, päivitä se myös Palvelut-kohtaan, niin sivusto päivittyy heti." },
    { q: "Onko sivuilla myös englanti ulkomaisille asiakkaille?", a: "On. Asiakas painaa ylhäällä olevaa kielipainiketta ja lukee sivut englanniksi tai suomeksi." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "dat-lich-online"],
};

export default article;
