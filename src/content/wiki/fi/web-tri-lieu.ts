import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-tri-lieu/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "terapian-akupunktion-ja-ravitsemuksen-verkkosivut",
  lesson: "web-tri-lieu",
  category: "website",
  title: "Verkkosivut akupunktiolle, terapialle, ravitsemusneuvonnalle, kotilaboratoriolle ja äitien ja vauvojen hoidolle: ajanvaraus, joka suojaa yksityisyyttä",
  metaTitle: "Akupunktion, terapian ja ravitsemuksen verkkosivut",
  metaDescription:
    "Näin teet akupunktion, terapian tai ravitsemusneuvonnan verkkosivut valmiista pohjasta: selkeät hinnat, ajanvaraus, kotikäynnit ja terveystiedot pois sivuilta.",
  keyword: "akupunktion verkkosivut",
  keywords: [
    "terapeutin verkkosivut ajanvarauksella",
    "akupunktio ajanvaraus netissä",
    "ravitsemusterapeutin verkkosivut",
    "laboratoriokokeet kotona varaus",
    "äitien ja vauvojen hoito verkkosivut",
  ],
  excerpt: "Viisi pohjaa terveys- ja hyvinvointialalle: Harmony Acupuncture, Calm Mind Therapy, Green Plate Nutrition, VitaCheck Home Lab ja Little Bloom Mom & Baby. Miten hinnoittelet ensikäynnin, otat vastaan kotikäyntejä ja miksi terveyskysymykset eivät kuulu varauksen viestikenttään.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-cham-cuu-harmony", 1200, 675),
    alt: "Harmony Acupuncture -klinikan etusivu tietokoneella sammaleenvihreänä, puinen yrttilääkekaappi ja ajanvarausnappi",
  },
  takeaways: [
    "Pohjat löytyvät **akupunktiolle ja perinteiselle lääketieteelle**, **terapialle**, **ravitsemusneuvonnalle**, **kotilaboratoriolle** sekä **äitien ja vauvojen hoidolle**.",
    "Tee ensikäynnistä oma palvelu omalla hinnalla ja pidemmällä kestolla, esimerkiksi 60 minuutin ensikonsultaatio.",
    "Kun työ tehdään asiakkaan luona, ota palvelulle käyttöön **Kotona**. Asiakas antaa silloin kohdan **Osoitteesi**, päivän ja **Saapumisaika**.",
    "Verkkosivut ottavat vastaan vain ajanvarauksia. Älä kysy oireita, sairaushistoriaa tai koetuloksia varauksen viestikentässä.",
    "Potilastiedot, käyntimuistiinpanot ja laboratoriotulokset kuuluvat vastaanoton omaan järjestelmään, eivät verkkosivuille.",
  ],
  intro: [
    "Akupunktiota, terapeuttia tai ravitsemusneuvojaa etsivä ihminen on usein miettinyt asiaa pitkään. Hän haluaa nähdä hinnan, tietää kenet tapaa ja varata ajan soittamatta vieraalle ja kertomatta henkilökohtaisia asioita puhelimessa. Akupunktion, terapian tai ravitsemuksen verkkosivut, joilla on selkeät hinnat, oikeat kuvat hoitajista ja ajanvaraus, tekevät ensimmäisestä askeleesta helpon.",
    "Tässä artikkelissa käytämme VaraaAin [mallisivustojen](/website) kirjaston pohjia: Hanoissa toimivia Harmony Acupuncturea ja Calm Mind Therapya, Ho Chi Minh Cityssä toimivia Green Plate Nutritionia ja VitaCheck Home Labia sekä Hai Phongissa toimivaa Little Bloom Mom & Babya. Pohjien hinnat ovat esimerkkejä Vietnamin dongeina (VND), joten vaihda tilalle omat hintasi. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-tri-lieu",
      title: "Valitse pohja työtapasi mukaan",
      blocks: [
        { p: "Kaikissa viidessä pohjassa on etusivu, palvelusivu, tiimiosio ja puhelimen näytön alareunassa pysyvä varausnappi. Ero on valmiissa palveluryhmissä ja siinä, missä asiakas tavataan:" },
        {
          table: {
            head: ["Pohja", "Sopii", "Valmiit palveluryhmät", "Missä tavataan"],
            rows: [
              ["Harmony Acupuncture", "Akupunktio, perinteinen lääketiede, kiropraktiikka", "Akupunktio ja perinteinen lääketiede, Kiropraktiikka", "Vastaanotolla"],
              ["Calm Mind Therapy", "Terapeutit, psykologit, valmentajat", "Yksilötapaamiset, Pariterapia ja etätapaamiset", "Vastaanotolla tai videolla"],
              ["Green Plate Nutrition", "Ravitsemusneuvojat", "Neuvonta, Ruokavalio ja seuranta", "Vastaanotolla tai etänä"],
              ["VitaCheck Home Lab", "Näytteenotto ja hoitotyö kotona", "Laboratoriokokeet kotona, Terveystarkastukset kotona", "Asiakkaan kotona"],
              ["Little Bloom Mom & Baby", "Raskaus, synnytyksen jälkeinen hoito, vauvat", "Äideille, Vauvoille sekä kauppa", "Omissa tiloissa"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-cham-cuu"), alt: "Harmony Acupuncture -pohjan etusivu puhelimessa, kuvassa yrttilääkekaappi ja otsikko lempeästä liikkeestä", caption: "Harmony-pohja akupunktiolle ja perinteiselle lääketieteelle." } },
        { p: "Minkä tahansa pohjan tekstit, värit, kuvat ja palvelut voi vaihtaa, joten Harmony sopii myös fysioterapeutille ja Calm Mind elämäntaitovalmentajalle. Valitse tunnelma: Harmony on lämmin ja luonnollinen, Calm Mind pehmeä ja liila, Green Plate raikas, VitaCheck selkeä kuin laboratorio." },
      ],
    },
    {
      id: "bang-gia-cham-cuu-tam-ly",
      title: "Akupunktion ja terapian hinnat: ensikäynti omaksi palvelukseen",
      blocks: [
        { p: "Ensikäynti kestää aina pidempään: kyselet, tunnustelet pulssin ja ryhdin ja kerrot hoitosuunnitelmasta. Jos sillä on sama hinta ja kesto kuin tavallisella käynnillä, koko päivä myöhästyy. Harmony jakaa palvelut näin:" },
        {
          table: {
            head: ["Palvelu", "Hinta", "Kesto"],
            rows: [
              ["Ensikonsultaatio ja pulssidiagnoosi", "400 000 VND", "60 min"],
              ["Akupunktio", "300 000 VND", "45 min"],
              ["Kuppaus", "200 000 VND", "30 min"],
              ["Akupainanta ja hieronta", "350 000 VND", "60 min"],
              ["Kiropraktiikan ensikäynti", "700 000 VND", "60 min"],
              ["Selkärangan käsittely", "500 000 VND", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-cham-cuu-nan-chinh-xuong-khop"), alt: "Akupunktion hinnasto puhelimessa: ensikonsultaatio 400 000 dongia, akupunktio 300 000 dongia ja kuppaus 200 000 dongia", caption: "Jokaisella palvelulla on oma hinta, kesto ja varausnappi." } },
        { img: { ...img("trang-chu-website-tham-van-tam-ly"), alt: "Calm Mind Therapy -pohjan etusivu vaalean liilana, otsikko rauhallisesta paikasta puhua ja nappi ilmaisen tapaamisen varaamiseen", caption: "Calm Mind -pohja terapeuteille." } },
        { p: "Calm Mindissa ensimmäinen 30 minuutin keskustelu on ilmainen, jotta asiakas voi tutustua sinuun ennen maksamista. Sen jälkeen tulevat tapaaminen vastaanotolla 700 000 VND, stressi- ja uupumusvalmennus sekä videotapaaminen 600 000 VND (kaikki 45 min) ja pariterapia 1 000 000 VND 60 minuutissa." },
        { img: { ...img("bang-gia-tham-van-tam-ly-online"), alt: "Terapian hinnasto: ilmainen ensikeskustelu, tapaaminen vastaanotolla 700 000 dongia ja stressivalmennus 600 000 dongia", caption: "Ilmainen ensitapaaminen madaltaa kynnystä." } },
        {
          ul: [
            "Laske kestoon mukaan siivous ja pieni tauko asiakkaiden välissä.",
            "Jokaisella hoitajalla on kuva ja omat vuorot. Asiakas valitsee tutun hoitajan tai vaihtoehdon **Kuka tahansa vapaana oleva**.",
            "Etätapaaminen varataan samalla tavalla kuin tapaaminen paikan päällä. Lähetä videolinkki omasta sähköpostistasi tai viestisovelluksestasi ennen aikaa.",
            "Pidä palvelukuvaukset lyhyinä: mitä tehdään, kauanko kestää, mitä pukea tai ottaa mukaan.",
          ],
        },
        { p: "Lääkäreille, hammaslääkäreille ja monialaisille klinikoille sopii artikkeli [klinikan verkkosivuista](lesson:web-phong-kham)." },
      ],
    },
    {
      id: "tu-van-dinh-duong",
      title: "Ravitsemusneuvonta: konsultaatio, ruokavalio ja seuranta",
      blocks: [
        { p: "Ravitsemusneuvoja työskentelee yleensä vaiheittain: ensitapaaminen, ruokavalio ja seuranta muutaman viikon välein. Green Platessa on konsultaatio 600 000 VND (60 min), etäkonsultaatio 450 000 VND (45 min), urheiluravitsemus 650 000 VND (60 min), henkilökohtainen 4 viikon ruokavalio 1 200 000 VND ja seurantakäynti 300 000 VND (molemmat 30 min)." },
        { img: { ...img("trang-chu-website-tu-van-dinh-duong"), alt: "Green Plate Nutrition -pohjan etusivu, otsikko hyvästä ruoasta ja terveestä elämästä sekä vihreä nappi konsultaation varaamiseen", caption: "Green Plate -pohja ravitsemusneuvojille." } },
        { p: "Ruokavalion kesto on 30 minuuttia, koska se on tapaaminen, jossa luovutat ja selität suunnitelman. Itse kirjoittaminen tehdään varatun ajan ulkopuolella. Näin asiakkaat palaavat:" },
        {
          ul: [
            "**Kanta-asiakaskortti**: tietyn seurantamäärän jälkeen seuraava on ilmainen.",
            "**Lahjakortti** yhteen palveluun, prosenttialennuksella, voimassaoloajalla ja käyttökerroilla. Kortissa on QR-koodi, jonka tarkistat vastaanotolla.",
            "Muistutusviestit lähtevät sähköpostiin 24 tuntia ja 2 tuntia ennen aikaa.",
          ],
        },
        { p: "Kanta-asiakaskortit, lahjakortit, ajastetut tarjoukset ja alennuskoodit neuvotaan artikkelissa [mallisivuston toiminnot](lesson:web-tinh-nang)." },
      ],
    },
    {
      id: "xet-nghiem-tai-nha",
      title: "Laboratoriokokeet ja hoitotyö kotona: asiakas antaa osoitteen",
      blocks: [
        { p: "VitaCheck eroaa muista: kaikki palvelut tehdään asiakkaan kotona. Valikoimassa on peruslaboratorio (450 000 VND), vitamiini- ja rautapaketti (650 000 VND), kilpirauhaskoe (350 000 VND), laaja terveyspaketti (1 890 000 VND), verenpaine ja EKG kotona (400 000 VND) sekä kotisairaanhoito (300 000 VND)." },
        { img: { ...img("trang-chu-website-xet-nghiem-tai-nha"), alt: "VitaCheck Home Lab -pohjan etusivu, otsikko laboratoriokokeista ilman jonotusta ja nappi näytteenoton varaamiseen", caption: "VitaCheck: hoitaja tulee asiakkaan luo ottamaan näytteet." } },
        { p: "Kun asiakas avaa kotipalvelun, varausvaihe kysyy kohdan **Osoitteesi**, sitten **Päivä** ja **Saapumisaika**. Työntekijää ei valita, vaan vapaat ajat tulevat tiimin aikataulusta tavalliseen tapaan. Lopussa on kenttä **Lisätiedot (vapaaehtoinen)**, ja summan kohdalla lukee **Yhteensä · maksu työn jälkeen**. Asiakas painaa **Varaa kotikäynti**." },
        { img: { ...img("nhap-dia-chi-xet-nghiem-tai-nha"), alt: "Peruslaboratorion varaus kotiin 450 000 dongilla: osoitekenttä, päivän valinta ja saapumisajat", caption: "Asiakas antaa osoitteen, päivän ja saapumisajan." } },
        {
          ol: [
            "Mene kohtaan **Asetukset**, avaa **Varaukset ja ehdot**, etsi **Lisätoiminnot** ja ota käyttöön **Kotikäynnit**.",
            "Avaa hallintavalikosta **Kotikäynnit** ja kytke **Kotona** päälle jokaiselle palvelulle, joka tehdään asiakkaan luona.",
            "Kohta **Kotikäynnit (seuraavat 14 päivää)** näyttää tulevat käynnit osoitteineen ja napin **Reittiohjeet**.",
          ],
        },
        { note: "Palvelun kesto kattaa käynnin, ei ajomatkaa. Jos kotien välillä on pitkä matka, pidennä kestoa hieman tai kerro kuvauksessa, mitä alueita palvelet.", kind: "tip", title: "Matka-aika" },
        { p: "Siivous, korjaukset ja kauneuspalvelut kotona käyttävät samaa toimintoa, katso artikkeli [kotipalvelun verkkosivuista](lesson:web-tai-nha)." },
      ],
    },
    {
      id: "me-va-be",
      title: "Äidit ja vauvat: palvelut omissa tiloissa ja kauppa",
      blocks: [
        { p: "Hai Phongissa toimiva Little Bloom Mom & Baby palvelee omissa tiloissaan, ei kotona. Äideille on raskaushieronta (450 000 VND, 60 min) ja synnytyksen jälkeinen hoito (650 000 VND, 90 min). Vauvoille on vastasyntyneen kylvetys (200 000 VND, 45 min), vauvahierontakurssi (250 000 VND, 60 min) ja neuvonta vauvatarvikkeiden valintaan (100 000 VND, 30 min)." },
        { img: { ...img("trang-chu-website-me-va-be"), alt: "Little Bloom Mom & Baby -pohjan etusivu, äiti sylissään vauva, kauppanappi ja nappi äidin ja vauvan hoidon varaamiseen", caption: "Little Bloom ottaa varauksia ja myy vauvatuotteita." } },
        {
          ul: [
            "Pohjassa on 12 tuotetta, joten etusivulla näkyy kauppanappi ja kauppaosio. Kauppa näkyy vasta, kun olet lisännyt tuotteita.",
            "Jos käyt perheiden luona kylvettämässä vauvoja tai hoitamassa äitejä, kytke **Kotona** päälle vain niille palveluille.",
            "Kerro kuvauksessa, mistä raskauskuukaudesta hieronta sopii ja mitä vauvalle otetaan mukaan.",
          ],
        },
      ],
    },
    {
      id: "rieng-tu-suc-khoe",
      title: "Yksityisyys: sivut ottavat varauksia, eivät säilytä terveystietoja",
      blocks: [
        { p: "Tämä on artikkelin tärkein osa. VaraaAin verkkosivuilla asiakas valitsee palvelun ja ajan ja jättää nimensä, sähköpostinsa ja puhelinnumeronsa. Sivut eivät ole potilaskertomus, terapiamuistiinpanot eivätkä paikka laboratoriotulosten toimittamiseen." },
        { note: "Älä kirjoita palvelukuvaukseen esimerkiksi \"kerro oireesi viestikentässä\", äläkä koskaan kysy sairaushistoriaa, lääkitystä, diagnooseja tai koetuloksia varauksen viestikentässä. Kysy ne tapaamisessa ja tallenna vastaukset vastaanoton omaan järjestelmään, jossa vain oikeat ihmiset näkevät ne.", kind: "warn", title: "Ei terveyskysymyksiä varauksen viestikenttään" },
        {
          ul: [
            "Käytä viestikenttää vain käytännön asioihin: kerros, ovikoodi, kieli, pysäköinti.",
            "Jos asiakas kirjoittaa terveystietoja viestikenttään, älä kopioi niitä minnekään. Kysy asia uudelleen tapaamisessa ja kirjaa se omiin tietoihisi.",
            "Toimita laboratoriotulokset laboratoriosi tavallista reittiä, ei varaussivun kautta.",
            "Anna terapiapalveluille neutraalit nimet, kuten Yksilötapaaminen, koska palvelun nimi näkyy vahvistus- ja muistutusviesteissä.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Avaa ajanvaraus vastaanotollesi",
    lead: "Aikaa kuluu noin 30 minuuttia.",
    supplies: ["Hinnat ja käyntien kestot", "Oikeat kuvat hoitajista", "Lista kotona tehtävistä palveluista, jos niitä on"],
    steps: [
      { name: "Luo sivut pohjasta", text: "Valitse lähin pohja: akupunktio, terapia, ravitsemus, kotilaboratorio tai äidit ja vauvat, ja paina Käytä tätä pohjaa." },
      { name: "Muokkaa hinnastoa", text: "Tee ensikäynnistä oma palvelu oikealla hinnalla ja kestolla." },
      { name: "Lisää tiimi", text: "Lisää hoitajat kuvineen ja vuoroineen." },
      { name: "Ota kotikäynnit käyttöön tarvittaessa", text: "Asetukset, Varaukset ja ehdot, Lisätoiminnot, Kotikäynnit. Kytke sitten Kotona päälle jokaiselle palvelulle." },
      { name: "Tarkista kuvaukset", text: "Poista kaikki kohdat, joissa asiakasta pyydetään kertomaan oireita tai sairaushistoriaa varatessa." },
      { name: "Kokeile", text: "Varaa yksi käynti vastaanotolle ja yksi kotikäynti toisella puhelimella." },
    ],
  },
  faq: [
    { q: "Ovatko akupunktion tai terapian verkkosivut ilmaiset?", a: "Ovat. Verkkosivut ja ajanvaraus ovat ilmaisia. Uudet sivut saavat 30 päivän Pro-kokeilun." },
    { q: "Voiko asiakas varata videotapaamisen?", a: "Voi. Tee siitä oma palvelu, esimerkiksi Etätapaaminen (video). Asiakas varaa sen kuten muutkin, ja sinä lähetät videolinkin ennen aikaa." },
    { q: "Voinko tarjota ilmaisen ensitapaamisen?", a: "Voit. Calm Mindissa on 30 minuutin ensikeskustelu hintaan 0." },
    { q: "Mistä hoitaja tietää, minne mennä kotilaboratoriokäynnille?", a: "Asiakas antaa osoitteen varatessaan. Näet käynnit osoitteineen ja Reittiohjeet-napin kohdassa Kotikäynnit." },
    { q: "Pitäisikö asiakkaan kertoa sairaushistoriansa varatessa?", a: "Ei. Sivut ottavat vastaan vain varauksia. Kysy terveydestä tapaamisessa ja säilytä tiedot vastaanoton omassa järjestelmässä." },
    { q: "Tekeekö Little Bloom kotikäyntejä?", a: "Little Bloom -pohja palvelee omissa tiloissa. Jos käyt perheiden luona, kytke Kotona päälle vain niille palveluille." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham", "web-tai-nha"],
};

export default article;
