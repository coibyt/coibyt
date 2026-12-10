import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-dao-tao/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "koulutuskeskuksen-ja-kielikoulun-verkkosivut",
  lesson: "web-dao-tao",
  category: "website",
  title: "Verkkosivut kauneusalan koululle, ammattikurssien järjestäjälle tai kielikoululle: kokeilutunnit, tasotestit, ryhmätunnit ja kurssipaketit",
  metaTitle: "Koulutuskeskuksen ja kielikoulun verkkosivut ajanvarauksella",
  metaDescription:
    "Näin teet koulutuskeskuksen tai kielikoulun verkkosivut pohjasta: kokeilutunti, ilmainen tasotesti, ryhmätunnit paikkarajalla, yksityistunnit ja sarjakortit.",
  keyword: "koulutuskeskuksen verkkosivut",
  keywords: [
    "kielikoulun verkkosivut",
    "kauneusalan koulutus verkkosivut",
    "kurssin varaus verkossa",
    "kynsikurssi verkkosivut",
    "kokeilutunnin varaus",
    "ryhmätuntien varausjärjestelmä",
  ],
  excerpt: "Kaksi pohjaa opetusalalle: Bella Beauty Academy (kynsi-, ripsi- ja ihonhoitokurssit) Ho Chi Minh Cityssä ja Lingo Bridge Language Center Hanoissa. Näin teet kurssihinnaston, tarjoat kokeilutunnin tai ilmaisen tasotestin, rajaat ryhmätuntien paikat ja myyt sarjakortteja.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-hoc-vien-lam-dep-bella", 1200, 675),
    alt: "Bella Beauty Academy -sivujen etusivu tietokoneella: iso otsikko kauneusalan ammatin oppimisesta ja painike kurssille ilmoittautumiseen",
  },
  takeaways: [
    "Pohjat löytyvät **kauneusalan ja ammattikurssien kouluille** (Bella Beauty Academy) sekä **kielikouluille ja yksityisopettajille** (Lingo Bridge).",
    "Nosta pieni ensimmäinen askel esiin: edullinen **kokeilutunti** tai **ilmainen tasotesti**. Sen varaaminen on paljon helpompaa kuin koko kurssin.",
    "Molemmissa pohjissa varaus toimii tavalliseen tapaan: opiskelija **valitsee kurssin, opettajan ja sitten päivän ja ajan**. Tämä sopii yksityistunneille.",
    "Kiinteän aikataulun tunneille ota käyttöön **Ryhmätunnit**: jokaisella tunnilla on **paikkamäärä** ja täynnä olevalla tunnilla **jono**.",
    "Myy sarjakortit **monta kertaa käytettävänä lahjakorttina**, jonka QR-koodin luet joka tunnilla.",
  ],
  intro: [
    "Kun joku haluaa oppia kynsienrakennusta tai parantaa englantiaan, hän vertailee yleensä muutamaa paikkaa ennen maksamista. Hyvät koulutuskeskuksen verkkosivut vastaavat heti kolmeen kysymykseen: mitä opin, kauanko se kestää ja paljonko se maksaa. Sen jälkeen sivu tarjoaa pienen ensimmäisen askeleen, kuten kokeilutunnin tai tasotestin, jonka voi varata puhelimella.",
    "Tässä artikkelissa käytämme kahta VaraaAin [mallisivustojen](/website) kirjaston pohjaa: Bella Beauty Academy Ho Chi Minh Cityssä ja Lingo Bridge Language Center Hanoissa. Pohjien hinnat ovat esimerkkejä Vietnamin dongeina (VND), joten vaihda tilalle omat hintasi. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-dao-tao",
      title: "Valitse pohja koulusi tyypin mukaan",
      blocks: [
        {
          table: {
            head: ["Pohja", "Sopii", "Etusivun tyyli"],
            rows: [
              ["Bella Beauty Academy", "Kauneusalan koulut, kynsi-, ripsi- ja hoitolakurssit, lyhyet työpajat", "Tumma luumu, isot kirjaimet, kultainen ilmoittautumispainike"],
              ["Lingo Bridge Language Center", "Kielikoulut, yksityisopettajat, lasten ryhmät, keskusteluklubit", "Vaalea, oranssit painikkeet, kutsu ilmaiseen tasotestiin"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-hoc-vien-lam-dep"), alt: "Bella Beauty Academy -sivujen etusivu puhelimessa: otsikko kauneusalan ammatin oppimisesta ja painike kurssille ilmoittautumiseen", caption: "Bella Beauty Academy -pohja." } },
        { p: "Bellan etusivu kertoo, mitä opiskelija saa: pienet ryhmät, harjoittelu oikeilla malleilla, todistus ja kutsu aloittaa kokeilutunnilla. Pääpainike vie kurssille ilmoittautumiseen ja toinen painike näyttää kaikki palvelut." },
        { img: { ...img("trang-chu-website-trung-tam-ngoai-ngu"), alt: "Lingo Bridge -sivujen etusivu puhelimessa: otsikko vieraan kielen puhumisesta varmasti ja painike ilmaisen tasotestin varaamiseen", caption: "Lingo Bridge Language Center -pohja." } },
        { p: "Lingo Bridge sijoittaa ilmaisen tasotestin varauspainikkeen heti otsikon alle. Kielikoululle tämä on helpoin tapa saada yhteys ihmisiin, jotka etsivät kurssia. Muuta otsikko omille opiskelijoillesi sopivaksi, esimerkiksi ”IELTS 6.5 kolmessa kuukaudessa” tai ”Opi kynsienrakennus viidessä kerrassa”." },
      ],
    },
    {
      id: "bang-gia-khoa-hoc",
      title: "Kurssihinnasto: kerrat, kesto ja mitä opitaan",
      blocks: [
        { p: "Bella jakaa kurssit kolmeen ryhmään: kynsikurssit, ripsikurssit sekä ihonhoito ja yrittäjyys." },
        {
          table: {
            head: ["Kurssi", "Hinta", "Kesto"],
            rows: [
              ["Kynsien peruskurssi (5 kertaa)", "6 500 000 VND", "360 min"],
              ["Kynsitaiteen jatkokurssi", "3 500 000 VND", "300 min"],
              ["Geelirakennekurssi", "5 000 000 VND", "360 min"],
              ["Klassiset ripsienpidennykset", "5 500 000 VND", "360 min"],
              ["Volyymiripsien jatkokurssi", "4 500 000 VND", "300 min"],
              ["Kasvohoitokurssi", "5 000 000 VND", "360 min"],
              ["Perusta oma salonki", "2 000 000 VND", "180 min"],
              ["Kokeilutunti", "100 000 VND", "120 min"],
            ],
          },
        },
        { img: { ...img("khoa-hoc-nail-noi-mi-va-gia"), alt: "Bella Beauty Academyn kynsikurssit: peruskurssi viidellä kerralla hintaan 6 500 000 VND, kynsitaiteen jatkokurssi ja geelikurssi", caption: "Kynsikurssien ryhmä." } },
        {
          ul: [
            "Kirjoita **kertojen määrä** kurssin nimeen, kuten ”Kynsien peruskurssi (5 kertaa)”. Palvelun kesto on yhden opetuskerran pituus kalenterissa.",
            "Kerro lyhyessä kuvauksessa, **mitä opiskelija osaa** kurssin jälkeen.",
            "Kerro jatkokursseista, **kenelle ne sopivat**, esimerkiksi niille, jotka jo tekevät klassisia ripsiä.",
            "Lyhyt yrittäjyyskurssi, kuten ”Perusta oma salonki”, näyttää opiskelijalle, mihin koulutus johtaa.",
          ],
        },
        { img: { ...img("buoi-hoc-thu-va-khoa-kinh-doanh"), alt: "Bellan kurssilista: yrittäjyyskurssi 2 000 000 VND, kokeilutunti 100 000 VND ja peruutusehdot omassa laatikossaan", caption: "Kokeilutunti 100 000 VND ja peruutusehdot." } },
        { p: "Hinnaston alla on laatikko peruutusehdoille. Bellassa opiskelija voi vaihtaa toiseen kurssiin maksutta, jos hän ilmoittaa kolme päivää etukäteen. Kirjoita siihen oma sääntösi, sillä opiskelijat kysyvät tätä usein ennen maksamista." },
      ],
    },
    {
      id: "hoc-thu-kiem-tra-trinh-do",
      title: "Kokeilutunti ja tasotesti: opiskelijan ensimmäinen askel",
      blocks: [
        { p: "Harva maksaa kuuden miljoonan dongin kurssia tapaamatta opettajaa. Siksi molemmissa pohjissa on pieni palvelu, josta on helppo aloittaa:" },
        {
          ul: [
            "Bellassa on **kokeilutunti** hintaan 100 000 VND: kaksi tuntia harjoittelua, jotta näet, sopiiko ala sinulle.",
            "Lingo Bridgessä on neuvonnan ja testauksen ryhmä, jossa on **tasotesti** (kirjoitus ja puhe) ja **opintopolun neuvonta**, molemmat ilmaisia ja 30 minuutin mittaisia.",
          ],
        },
        { img: { ...img("kiem-tra-trinh-do-mien-phi"), alt: "Lingo Bridgen neuvonta ja testaus: ilmainen tasotesti ja ilmainen opintopolun neuvonta, kumpikin 30 minuuttia", caption: "Ilmainen tasotesti ja neuvonta." } },
        { p: "Nämä varataan kuin kampaamoaika: opiskelija valitsee palvelun, painaa **”Jatka”**, valitsee henkilön tai valinnan **”Kuka tahansa vapaana oleva”**, valitsee päivän ja ajan ja painaa **”Vahvista varaus”**. Saat varauksen puhelinnumeron ja sähköpostin kanssa. Testin jälkeen tiedät opiskelijan tason ja voit kutsua hänet oikeaan ryhmään." },
        { note: "Anna ilmaisillekin kerroille kiinteä kesto ja nimetty henkilö, kuten Lingo Bridgen opintoneuvoja Thu Ha. Kun opiskelija tietää, kenet hän tapaa, käynti jää harvemmin väliin. Muistutussähköpostit 24 ja 2 tuntia ennen auttavat myös.", kind: "tip", title: "Ota ilmaiset kerrat vakavasti" },
      ],
    },
    {
      id: "lop-nhom-va-1-kem-1",
      title: "Pienryhmät ja yksityistunnit",
      blocks: [
        { p: "Lingo Bridge hinnoittelee tunnit kerta kerrallaan:" },
        {
          table: {
            head: ["Tunti", "Hinta", "Kesto"],
            rows: [
              ["Pienryhmä (enintään 8 opiskelijaa)", "250 000 VND", "90 min"],
              ["Yksityistunti", "450 000 VND", "60 min"],
              ["Lasten englanti (5–10 v)", "200 000 VND", "60 min"],
              ["Verkkotunti", "350 000 VND", "60 min"],
              ["Keskusteluklubi", "100 000 VND", "60 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-lop-nhom-va-hoc-1-kem-1"), alt: "Lingo Bridgen hinnasto: pienryhmä 250 000 VND ja 90 minuuttia, yksityistunti 450 000 VND sekä lasten englanti", caption: "Pienryhmät ja yksityistunnit." } },
        { p: "Pidä yksityis- ja verkkotunnit opettajalta varattavina. Opiskelija valitsee Mai Anhin (IELTS 8.5) tai Jamesin (natiivi) ja sitten vapaan ajan tämän kalenterista. Lisää opettajat kohdassa **Henkilökunta**: kuva, nimi, titteli ja opetusvuorot." },
        { img: { ...img("chon-giang-vien-dat-khoa-hoc"), alt: "Kynsien peruskurssin varausvaihe hintaan 6 500 000 VND: valittavana kuka tahansa vapaana oleva tai opettaja Le Ha Na", caption: "Valitse opettaja ja sitten päivä." } },
        { p: "Bellassa jokainen kurssi on liitetty sen opettajiin. Kynsikurssilla näkyy vain kynsiopettaja ja ripsikursseilla ripsiopettaja, joten opiskelija ei voi valita väärää henkilöä." },
        { p: "Huomaa, että molemmissa pohjissa pienryhmä varataan vielä tavalliseen tapaan. ”Enintään 8 opiskelijaa” on pelkkä kuvaus, eikä järjestelmä laske paikkoja. Jos haluat todellisen rajan, ota Ryhmätunnit käyttöön alla kuvatulla tavalla." },
      ],
    },
    {
      id: "bat-lop-nhom",
      title: "Aikataulun mukaiset tunnit: rajaa paikat Ryhmätunnit-toiminnolla",
      blocks: [
        { p: "Tiistain ja torstain iltakeskusteluryhmä kahdeksalle tai lauantain kynsikurssi kuudelle kannattaa hoitaa **Ryhmätunnit**-toiminnolla:" },
        {
          ol: [
            "Mene kohtaan **Asetukset**, avaa **Varaukset ja ehdot**, etsi **Lisätoiminnot** ja ota käyttöön **Ryhmätunnit**.",
            "Avaa hallintavalikosta **Ryhmätunnit**. Valitse **Ryhmätunti** jokaiselle palvelulle, jota opetat ryhmässä.",
            "Anna **Paikkoja per tunti**, esimerkiksi 8.",
            "Kohdassa **Viikkoaikataulu** paina **”Lisää tuntiaika”** jokaiselle tunnille: viikonpäivä, kellonaika ja opettaja. Paina lopuksi **”Tallenna”**.",
          ],
        },
        { p: "Opiskelija näkee kohdan **”Valitse tunti”** ja seuraavan kahden viikon tunnit, ja jokaisessa lukee vapaiden paikkojen määrä, esimerkiksi **”5 paikkaa jäljellä”**. Hän valitsee **Paikat**, antaa tietonsa ja painaa **”Varaa paikka”**. Tunnilla voi myös lukea **”Maksu paikan päällä”**." },
        { p: "Täynnä olevassa tunnissa lukee **”Täynnä · Jono”**, ja opiskelija painaa **”Liity jonoon”**. Kun joku peruu, kaikki jonossa olevat saavat heti sähköpostin, ja paikka menee nopeimmalle varaajalle. Ryhmätunnit-sivulla näet, montako varausta kullakin tunnilla on ja ketkä odottavat." },
        { note: "Tasotestit, neuvonta ja yksityistunnit varataan edelleen opettajalta. Ryhmätunnit on tarkoitettu tunneille, joilla on kiinteä aika ja monta opiskelijaa. Molemmat toimivat rinnakkain samoilla sivuilla.", kind: "tip", title: "Ryhmätunteja ei tarvita kaikkeen" },
        { p: "Ryhmätuntien varaus toimii samoin kuin joogastudiossa. Lisää esimerkkejä on artikkelissa [kuntosalin ja joogastudion verkkosivut](lesson:web-gym-yoga)." },
      ],
    },
    {
      id: "goi-khoa-hoc-cua-hang",
      title: "Sarjakortit, tarjoukset ja oppimateriaalien myynti",
      blocks: [
        { p: "Kielikoulut myyvät usein paketteja, esimerkiksi kymmenen yksityistuntia. Verkkosivuilla teet **monta kertaa käytettävän lahjakortin**: liitä se yksityistuntiin, anna prosenttialennus, aseta käyttökerroiksi 10 ja voimassaoloajaksi 90 päivää. Opiskelija ostaa kortin verkosta ja saa QR-koodin, jonka luet kerran joka tunnilla. Vanhempi voi ostaa kortin myös lapselleen." },
        {
          ul: [
            "**Tarjous** lähtölaskennalla uuden kurssin alkuun, esimerkiksi 10 % alennus ajoissa ilmoittautuville.",
            "**Alennuskoodi** opiskelijoille, jotka tuovat ystävän, tai yhdessä ilmoittautuville ryhmille.",
            "**Kanta-asiakaskortti** keskusteluklubiin: tietyn käyntimäärän jälkeen yksi kerta on ilmainen.",
          ],
        },
        { p: "Molemmissa pohjissa on pieni verkkokauppa. Lingo Bridge myy oppimateriaalia, kuten kirjoja ja sanakortteja, ja kauneusalan koulu voi myydä aloituspakkauksia. Kaupan valikko näkyy vain, kun sinulla on tuotteita." },
        { img: { ...img("cua-hang-sach-hoc-tieng-anh"), alt: "Lingo Bridge -sivujen verkkokauppa: oppimateriaalien luokka sekä kirjoja ja sanakortteja asiantuntijan valinnoissa", caption: "Myy kirjat ja oppimateriaalit samoilla sivuilla." } },
        { p: "Lahjakortit, tarjoukset, alennuskoodit ja kauppa neuvotaan artikkelissa [mallisivuston toiminnot](lesson:web-tinh-nang). Jos pidät lyhyitä työpajoja tai kuvauksia, lue myös [valokuvastudion, työpajan ja konsultin verkkosivut](lesson:web-studio)." },
      ],
    },
  ],
  howTo: {
    title: "Avaa koulullesi ilmoittautuminen verkossa",
    lead: "Vie noin 30–45 minuuttia.",
    supplies: ["Kurssit, kertojen määrä ja hinnat", "Opettajien nimet, kuvat ja aineet", "Kurssien alkamispäivät tai viikoittainen tuntiaikataulu"],
    steps: [
      { name: "Luo sivut pohjasta", text: "Valitse ammattikursseille Bella Beauty Academy tai kielille Lingo Bridge ja ota pohja käyttöön." },
      { name: "Muokkaa hinnastoa", text: "Nimeä kurssit uudelleen ja lisää kertojen määrä, hinta, yhden kerran kesto ja mitä opitaan." },
      { name: "Lisää ensimmäinen askel", text: "Tee edullinen kokeilutunti tai ilmainen tasotesti ja ohjaa pääpainike siihen." },
      { name: "Lisää opettajat", text: "Lisää kohdassa Henkilökunta kuva, nimi, titteli ja opetusvuorot, ja liitä opettaja hänen kursseihinsa." },
      { name: "Ota Ryhmätunnit käyttöön", text: "Mene kohtaan Asetukset, Varaukset ja ehdot, Lisätoiminnot ja ota Ryhmätunnit käyttöön. Anna paikat ja viikkoaikataulu." },
      { name: "Tee sarjakortti", text: "Tee palvelulle monta kertaa käytettävä lahjakortti, jossa on alennus ja voimassaoloaika." },
    ],
  },
  faq: [
    { q: "Ovatko koulutuskeskuksen verkkosivut ilmaiset?", a: "Kyllä. Verkkosivut, ajanvaraus ja ryhmätunnit ovat ilmaisia. Uusilla sivuilla on 30 päivän Pro-kokeilu." },
    { q: "Miten useamman kerran kurssi varataan?", a: "Molemmissa pohjissa opiskelija varaa ensimmäisen kerran kalenterista, ja palvelun kesto on yksi opetuskerta. Muut kerrat sovitte yhdessä, tai käytät Ryhmätunteja viikkoaikataululla, jolloin opiskelija varaa jokaisen kerran itse." },
    { q: "Mitä tapahtuu, kun ryhmä on täynnä?", a: "Kun Ryhmätunnit on käytössä, tunti näkyy täytenä ja opiskelija voi liittyä jonoon. Kun joku peruu, jonossa olevat saavat heti sähköpostin." },
    { q: "Miten myyn 10 kerran paketin?", a: "Tee palvelulle 10 kertaa käytettävä lahjakortti, jossa on prosenttialennus ja voimassaoloaika. Lue kortin QR-koodi joka tunnilla." },
    { q: "Voiko tasotesti olla ilmainen?", a: "Voi. Lingo Bridgessä tasotesti ja opintopolun neuvonta ovat ilmaisia. Opiskelija valitsee silti ajan ja jättää puhelinnumeron ja sähköpostin." },
    { q: "Voinko myydä kirjoja tai välineitä sivuilla?", a: "Voit. Lisää tuotteet varastoon, niin kaupan valikko ilmestyy sivuille." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-gym-yoga", "web-studio"],
};

export default article;
