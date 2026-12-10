import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-du-an/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "kiinteistoprojektin-myyntikartta-ja-varaukset",
  lesson: "web-du-an",
  category: "website",
  title: "Kiinteistöprojektin myyntikartta: reaaliaikainen tonttikartta, varaukset, käsirahan hyväksyntä ja LED-näyttö myynnin avaukseen",
  metaTitle: "Kiinteistöprojektin myyntikartta ja tonttien varaukset",
  metaDescription:
    "Näin VaraaAi Estaten hankesivu toimii: reaaliaikainen tonttikartta, hintalaskuri, ajastetut varaukset, VietQR-käsiraha, kirjanpidon hyväksyntä ja LED-näyttö.",
  keyword: "kiinteistöprojektin myyntikartta",
  keywords: [
    "tonttien varausjärjestelmä",
    "rakennuttajan myyntijärjestelmä",
    "reaaliaikainen tonttikartta",
    "myynnin avaus LED-näyttö",
    "asunnon hintalaskuri",
  ],
  excerpt: "Kierros Marlowe Riverside -esimerkkihankkeessa: tonttien värit tilan mukaan, suodattimet, alennus- ja maksulaskuri, ajastetut varaukset, VietQR-käsiraha, kirjanpidon hyväksyntä, varauslomake ja LED-näyttö.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("gio-hang-du-an-bat-dong-san-truc-tuyen", 1200, 675),
    alt: "Marlowe Riversiden myyntinäkymä tietokoneella: roolipalkki, suodattimet ja tonttikartta vihreine, keltaisine, punaisine ja harmaine tontteineen",
  },
  takeaways: [
    "Jokaisella tontilla on väri: vihreä **Vapaa**, keltainen **Varattu**, oranssi **Käsiraha tarkistettavana**, punainen **Myyty**, harmaa **Ei myynnissä**.",
    "Napauta tonttia ja näet koon, hinnan, hintalaskurin (**Hintalaskuri**) alennuksineen, varausmaksun ja maksuaikataulun (**Maksuaikataulu**).",
    "Neljä roolia: **Ostaja**, **Myyjä**, **Kirjanpitäjä**, **Rakennuttaja**. Ostaja ei koskaan näe, kuka tontin osti.",
    "Myyjä varaa tontin ajastimella. Jos kuittia ei tule ajoissa, tontti vapautuu itsestään. Jos kaksi painaa yhtä aikaa, vain toinen saa tontin.",
    "Kirjanpitäjä tarkistaa kuitin ja painaa **Vahvista käsiraha saatu**. Tontti muuttuu punaiseksi kaikilla näytöillä, myös salin LED-näytöllä.",
  ],
  intro: [
    "Myynnin avauspäivänä moni rakennuttaja hallitsee yhä myytäviä kohteita taulukolla, jota jaetaan viestiryhmissä. Myyjät soittavat kysyäkseen, onko tontti vapaa, ja kaksi myyjää voi myydä saman tontin. Kiinteistöprojektin myyntikartta kokoaa kaiken yhdelle reaaliaikaiselle tonttikartalle: kaikki näkevät sekunneissa, mikä on vapaa, varattu tai myyty.",
    "Tässä oppaassa käytetään [VaraaAi Estaten](/estate) Marlowe Riverside -esimerkkihanketta. Hanke on keksitty ja sen tiedot palautuvat 6 tunnin välein, joten kokeile kaikkia rooleja. Esimerkin hinnat ovat Vietnamin dongeina (VND); käytä omiasi. Oman hankkeen perustamisesta kerrotaan oppaassa [hankkeen perustaminen ja myyntitiimi](lesson:web-du-an-quan-ly). Jos olet välitystoimisto, katso [välitystoimiston verkkosivut](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "esimerkkihanke",
      title: "Marlowe Riverside -esimerkki",
      blocks: [
        { p: "Avaa VaraaAi Estaten sivu ja napauta **Katso Marlowe Riverside -esimerkki**, tai mene osoitteeseen varaaai.com/estate/marlowe-riverside. Hankesivulla on havainnekuva, nimi, iskulause, painikkeet **Katso myytävät** ja **LED-näyttö** sekä tärkeimmät luvut: 86 hehtaaria, 304 kohdetta, 3 aluetta, luovutus Q4/2027, rakennuttaja Marlowe Land." },
        { img: { ...img("trang-du-an-marlowe-riverside-dien-thoai"), alt: "Marlowe Riversiden hankesivu puhelimessa vietnaminkielisenä: havainnekuva, esimerkkihankkeen merkki ja myynti- ja LED-painikkeet", caption: "Esimerkkihanke puhelimessa." } },
        {
          table: {
            head: ["Alue", "Tyyppi", "Koko", "Varausmaksu"],
            rows: [
              ["The Oakwood", "Puutarhahuvila", "240–280 m²", "500 milj. VND"],
              ["Willow Park", "Rivitalo", "120–160 m²", "200 milj. VND"],
              ["Harbor Lane", "Liiketalo", "154–198 m²", "300 milj. VND"],
            ],
          },
        },
        { p: "Harbor Lane on tilassa **Ei myynnissä**: koko alue on harmaa ja viivoitettu, eikä kukaan voi varata ennen kuin rakennuttaja avaa sen. Näin myynti avataan vaiheittain." },
      ],
    },
    {
      id: "tonttikartta",
      title: "Tonttikartta ja viisi tilaa",
      blocks: [
        { p: "**Katso myytävät** vie kohtaan **Reaaliaikainen tonttikartta**. Kartan yllä on selite, jossa näkyy jokaisen tilan tonttien määrä:" },
        {
          table: {
            head: ["Väri", "Tila", "Merkitys"],
            rows: [
              ["Vihreä", "Vapaa", "Voidaan varata heti"],
              ["Keltainen", "Varattu", "Myyjä on varannut, ajastin käy"],
              ["Oranssi", "Käsiraha tarkistettavana", "Kuitti ladattu, odottaa kirjanpitoa"],
              ["Punainen", "Myyty", "Kirjanpito vahvisti käsirahan"],
              ["Harmaa", "Ei myynnissä", "Pidätetty tai alue ei ole auki"],
            ],
          },
        },
        { img: { ...img("so-do-phan-lo-mau-trang-thai"), alt: "Tonttikartta puhelimessa vietnaminkielisenä: selite 102 vapaata, 8 varattua, 2 tarkistettavana, 68 myytyä, 124 ei myynnissä sekä suodattimet", caption: "Selite, suodattimet ja kartta." } },
        { p: "Kartta toimii kuin karttasovellus: nipistä lähentääksesi, vedä siirtääksesi tai käytä painikkeita **Lähennä**, **Loitonna** ja **Koko kartta**. Lähellä tonttien tunnukset näkyvät. Sivu päivittää tilat itse muutaman sekunnin välein." },
        { h3: "Suodattimet" },
        {
          ul: [
            "**Vain vapaat** himmentää tontit, joita ei voi myydä.",
            "**Kaikki alueet**: valitse yksi alue.",
            "**Hinta**: alle 5 mrd, 5–8 mrd, 8–12 mrd, yli 12 mrd VND.",
            "**Pinta-ala**: alle 130 m², 130–200 m², yli 200 m².",
            "**Suunta**: pohjoinen tai etelä.",
          ],
        },
      ],
    },
    {
      id: "hintalaskuri",
      title: "Tontin tiedot ja hintalaskuri",
      blocks: [
        { p: "Napauta tonttia, ja puhelimessa alhaalta nousee paneeli: alue, tyyppi, tunnus, tila, **Kulmatontti**-merkki, pinta-ala, julkisivu, suunta, **Listahinta** ja **Neliöhinta**." },
        { p: "Kohdassa **Hintalaskuri** on kaksi valintaa: **95 % kerralla** (esimerkissä 8 % alennus) ja **2 tai useampi tontti** (2 %). Valinta päivittää heti kohdan **Hinta alennuksen jälkeen** ja aikataulun." },
        { img: { ...img("bang-tinh-gia-chiet-khau-lich-thanh-toan"), alt: "Hintalaskuri 3,86 miljardin dongin rivitalotontille: kaksi alennusvalintaa, 200 miljoonan varausmaksu ja viiden erän maksuaikataulu", caption: "Rivitalotontin hintalaskuri." } },
        { p: "Esimerkki: 120 m² rivitalotontti, listahinta 3,86 mrd VND, ei alennusta. **Varausmaksu** on 200 milj. Ensimmäinen erä on 30 % 15 päivää allekirjoituksesta, josta vähennetään varausmaksu. Sitten 20 % 90 päivän, 20 % 180 päivän ja 25 % 360 päivän kohdalla, ja viimeiset 5 % lainhuudon yhteydessä. Valinnalla **95 % kerralla** eriä on vain kaksi." },
        { note: "Ostaja näkee listahinnat, laskurin ja tilat. Varaajien ja ostajien nimiä tai puhelinnumeroita ei näytetä hänelle koskaan.", kind: "info", title: "Mitä ostaja näkee" },
      ],
    },
    {
      id: "roolit",
      title: "Neljä roolia",
      blocks: [
        { p: "Esimerkissä palkista **Katselet roolissa** voi vaihtaa roolia. Oikeassa hankkeessa rooli tulee tilistä: vierailija on ostaja, myyjät ja kirjanpitäjät liittyvät kutsulinkillä." },
        {
          table: {
            head: ["Rooli", "Näkee", "Voi tehdä"],
            rows: [
              ["Ostaja", "Hinnat ja tilat", "Suodattaa, katsoa tontteja, laskea hinnan, soittaa hankkeen numeroon tai Zaloon"],
              ["Myyjä", "Omien kauppojen ostajat", "Varata, ladata kuitin, perua varauksen, tulostaa lomakkeen"],
              ["Kirjanpitäjä", "Kaikki kaupat ja kuitit", "Hyväksyä tai palauttaa käsirahan, perua varauksen"],
              ["Rakennuttaja", "Kaiken", "Avata ja sulkea alueita, pidättää tontteja, muuttaa hintoja ja kaikki kirjanpitäjän tehtävät"],
            ],
          },
        },
        { p: "Myyjällä on lista **Omat kaupat** ajastimineen, kirjanpitäjällä ja rakennuttajalla **Tarkistettavat käsirahat**. Kaikki näkevät kohdan **Viimeisimmät tapahtumat**." },
      ],
    },
    {
      id: "varaus",
      title: "Varaus, ajastin ja automaattinen vapautus",
      blocks: [
        { p: "Myyjä napauttaa vihreää tonttia ja täyttää **Ostajan nimi**, **Puhelinnumero** sekä valinnaiset henkilökortin numeron ja osoitteen. Sitten hän rastittaa henkilötietojen tallennussuostumuksen, kun ostaja on sen hyväksynyt. Ilman rastia painike **Varaa tämä tontti** ei toimi." },
        { img: { ...img("sales-giu-cho-lo-nhap-thong-tin-khach"), alt: "Myyjän varauslomake vietnaminkielisenä: nimi, puhelin, henkilökortti, osoite, suostumusruutu ja varauspainike", caption: "Ostajan tiedot ja suostumus ennen varausta." } },
        { p: "Varauksen jälkeen tontti muuttuu keltaiseksi ja ajastin käynnistyy: esimerkissä 15 minuuttia, omassa hankkeessa oma asetuksesi. Ilman kuittia tontti vapautuu itsestään. Alle 2 minuutin kohdalla ajastin muuttuu punaiseksi." },
        {
          ul: [
            "**Kaksi samassa sekunnissa**: vain toinen saa tontin, toinen näkee viestin, että joku ehti ensin.",
            "**Sama ostaja kahdesti**: jos toinen myyjä on jo rekisteröinyt saman puhelin- tai henkilökorttinumeron, varaus estetään ja myyjän nimi näytetään.",
            "**Raja**: myyjä voi varata enintään 3 tonttia kerrallaan.",
            "**Suljettu alue**: ei varauksia.",
          ],
        },
        { note: "Esimerkki on merkitty testidataksi. Älä syötä oikeiden ostajien tietoja kokeillessasi.", kind: "warn", title: "Demon kokeilu" },
      ],
    },
    {
      id: "kasiraha",
      title: "Käsiraha VietQR-koodilla",
      blocks: [
        { p: "Varatulla tontilla myyjä näkee kohdan **Maksa varausmaksu**. VietQR-koodissa on valmiina summa ja viesti, jossa on tontin tunnus ja ostajan puhelinnumero. Kaikki vietnamilaiset pankkisovellukset lukevat sen." },
        { img: { ...img("ma-vietqr-chuyen-khoan-tien-coc"), alt: "Käsirahan maksulaatikko vietnaminkielisenä: DEMO-merkitty VietQR-koodi, 500 000 000 VND, Vietcombank ja kuitin latauspainike", caption: "VietQR-koodissa summa ja viesti valmiina." } },
        { p: "Kun ostaja on maksanut, myyjä painaa **Lataa maksukuitti**. Tontti muuttuu oranssiksi ja ajastin pysähtyy; se ei enää vapaudu itsestään." },
        { note: "Esimerkin QR-koodi on DEMO-tili. Älä lähetä oikeaa rahaa. Oikeassa hankkeessa raha menee suoraan rakennuttajan tilille; VaraaAi ei käsittele sitä.", kind: "warn" },
      ],
    },
    {
      id: "hyvaksynta",
      title: "Kirjanpidon hyväksyntä ja varauslomake",
      blocks: [
        { p: "Kirjanpitäjä avaa listan **Tarkistettavat käsirahat**, napauttaa tonttia ja näkee kuitin. Tiliotteen tarkistuksen jälkeen:" },
        {
          ul: [
            "**Vahvista käsiraha saatu**: tontti muuttuu punaiseksi kaikilla näytöillä.",
            "**Rahaa ei näy, palauta**: tontti palaa keltaiseksi uudella ajastimella.",
            "**Peru varaus**: tontti vapautuu ja ostajan tiedot poistetaan siitä.",
          ],
        },
        { img: { ...img("ke-toan-duyet-bien-lai-coc"), alt: "Kirjanpitäjän näkymä vietnaminkielisenä: esimerkkikuitti 200 000 000 VND, hyväksyntä- ja palautuspainikkeet ja varauslomakkeen painike", caption: "Kirjanpitäjä tarkistaa kuitin." } },
        { p: "Kaupan myyjä, kirjanpitäjä ja rakennuttaja voivat avata painikkeella **Varauslomake (PDF)** lomakkeen: ostaja, tontti, koko, suunta, listahinta, varausmaksu, myyjä, maksuaikataulu, kolme ehtoa ja kolme allekirjoitusta. **Tulosta / PDF** tulostaa tai tallentaa sen." },
        { img: { ...img("phieu-dat-cho-pdf"), alt: "Varauslomake tontille WP-C27 Willow Park vietnaminkielisenä: ostajan tiedot, 120 m², listahinta ja tulostuspainike", caption: "Lomake valmiina allekirjoitettavaksi." } },
      ],
    },
    {
      id: "led-naytto",
      title: "LED-näyttö myynnin avaukseen",
      blocks: [
        { p: "**LED-näyttö** avaa sivun salin isolle näytölle: tonttikartta, luvut **Myyty**, **Vapaana** ja **Varattu**, myydyn osuuden palkki ja viimeisimmät kaupat. **Koko näyttö** piilottaa selaimen palkit." },
        { img: { ...img("man-hinh-led-le-mo-ban", 1200, 675), alt: "Marlowe Riversiden LED-näyttö: tonttikartta, 68 myytyä, 102 vapaata, 10 varattua ja 22 prosenttia myyty", caption: "LED-näyttö päivittyy kauppojen myötä." } },
        { p: "Aina kun kirjanpito vahvistaa tontin, näytöllä näkyy hetken juhlaefekti ja teksti **Onnittelut** tontin tunnuksen kanssa. Ostajan nimi lyhennetään, joten koko nimeä ei näytetä yleisölle." },
      ],
    },
    {
      id: "henkilotiedot",
      title: "Ostajien henkilötiedot",
      blocks: [
        { p: "Ostajan tiedot tallennetaan vasta, kun myyjä on rastittanut suostumuksen. Jokainen myyjä näkee vain omat ostajansa, kirjanpito ja rakennuttaja kaikki. Kun varaus päättyy tai perutaan, ostajan nimi, puhelin, henkilökortin numero ja osoite poistetaan tontilta." },
      ],
    },
  ],
  howTo: {
    title: "Kokeile koko kauppaa esimerkkihankkeessa",
    lead: "Noin 10 minuuttia, ei kirjautumista.",
    supplies: ["Puhelin tai tietokone", "Keksitty nimi ja puhelinnumero"],
    steps: [
      { name: "Avaa esimerkki", text: "Avaa VaraaAi Estate, napauta Katso Marlowe Riverside -esimerkki ja sitten Katso myytävät." },
      { name: "Suodata", text: "Valitse Vain vapaat, alue Willow Park ja hintaluokka." },
      { name: "Laske hinta", text: "Napauta vihreää tonttia ja valitse 95 % kerralla." },
      { name: "Varaa", text: "Vaihda Myyjä-rooliin, syötä keksitty nimi ja numero, rastita suostumus ja varaa." },
      { name: "Lataa kuitti", text: "Lataa mikä tahansa kuva testikuitiksi." },
      { name: "Hyväksy", text: "Vaihda Kirjanpitäjä-rooliin ja vahvista käsiraha." },
      { name: "Katso LED-näyttö", text: "Avaa LED-näyttö toiseen välilehteen." },
    ],
  },
  faq: [
    { q: "Mitä jos kaksi myyjää varaa saman tontin yhtä aikaa?", a: "Vain toinen onnistuu. Toinen saa viestin, että joku ehti ensin." },
    { q: "Mitä jos varausaika loppuu ennen maksua?", a: "Tontti palaa vapaaksi ja ostajan tiedot poistetaan. Myyjän pitää varata uudelleen, jos tontti on yhä vapaa." },
    { q: "Näkeekö ostaja, kuka osti naapuritontin?", a: "Ei. Ostaja näkee vain tilat ja hinnat. LED-näyttö näyttää vain lyhennetyt nimet." },
    { q: "Mihin käsiraha maksetaan?", a: "Rakennuttajan pankkitilille, joka syötetään hankkeen asetuksiin. VietQR-koodissa on summa ja viesti valmiina." },
    { q: "Mitä jos kirjanpitäjä palauttaa kaupan vahingossa?", a: "Tontti palaa varatuksi uudella ajastimella. Myyjä lataa kuitin uudelleen." },
    { q: "Kuuluvatko LED-näyttö ja varauslomake ilmaispakettiin?", a: "Eivät. LED-näyttö, VietQR ja varauslomake ovat Pro-ominaisuuksia. Jokainen uusi hanke saa 14 päivän Pro-kokeilun." },
  ],
  related: ["web-du-an-quan-ly", "web-moi-gioi", "web-moi-gioi-hoa-hong"],
};

export default article;
