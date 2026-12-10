import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-san-the-thao/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "urheilukenttien-varaussivusto",
  lesson: "web-san-the-thao",
  category: "website",
  title: "Urheilukenttien varaussivusto sulkapallolle, pickleballille, padelille ja golfsimulaattorille: pelaaja valitsee ajan, kentän ja monta tuntia peräkkäin",
  metaTitle: "Sulkapallo-, pickleball- ja padelkenttien varaussivusto",
  metaDescription:
    "Näin teet sulkapallo-, pickleball- tai padelkenttien varaussivuston valmiista pohjasta: lisää kentät, ja pelaaja valitsee keston, ajan ja vapaan kentän.",
  keyword: "urheilukenttien varaussivusto",
  keywords: [
    "sulkapallokentän varaus verkossa",
    "pickleball-kentän varaus",
    "sulkapallohallin varausjärjestelmä",
    "padelhallin verkkosivut",
    "golfsimulaattorin varaus",
    "vapaat vuorot kalenterissa",
  ],
  excerpt: "Smash Point Courts -pohja sulkapallolle, pickleballille ja padelille sekä Fairway Golf & Padel golfsimulaattoreille. Näin lisäät kentät, otat käyttöön Varaus kentän/tilan mukaan -toiminnon ja annat pelaajien varata 1–4 tuntia peräkkäin juuri haluamaltaan kentältä.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-san-the-thao-smash-point", 1200, 675),
    alt: "Smash Point Courts -sivujen etusivu tietokoneella: tumma tausta, kuva sisähallin kentästä ja limetinvihreä varauspainike",
  },
  takeaways: [
    "**Smash Point Courts** -pohja sopii sulkapallolle, pickleballille ja padelille, **Fairway Golf & Padel** golfsimulaattoreille ja golftunneille.",
    "Jokainen kenttä on oma paikkansa kohdassa **Kentät & tilat**, esimerkiksi Sulkapallo 1 ja Sulkapallo 2. Kentällä voi olla **vain yksi varaus kerrallaan**.",
    "Pelaaja valitsee **Kesto** (1–4 jaksoa peräkkäin), **Päivä**, **Alkuaika** ja lopuksi **kenttä**. Jokaisen alkuajan kohdalla näkyy, montako kenttää on vapaana.",
    "Sivuilla näkyvä hinta on **yhden jakson hinta**. Pelaaja näkee kokonaishinnan heti, kun hän valitsee 2, 3 tai 4 tuntia.",
    "Juhlatilat, kokoushuoneet ja golfsimulaattorit vuokrataan tunneittain samalla tavalla kuin kentät.",
  ],
  intro: [
    "Sulkapallon ja pickleballin pelaajat sopivat pelistä yleensä ensin ryhmächatissa ja etsivät kentän vasta sen jälkeen. Jos heidän pitää soittaa ja kysyä, onko lauantai-illaksi vielä vuoroja, moni valitsee mieluummin paikan, jolla on urheilukenttien varaussivusto. Kun sivuilla näkyy kalenteri vapaista kentistä, pelaajat valitsevat ajan ja kentän itse, eikä sinun tarvitse pitää paperikirjaa tai selvitellä päällekkäisiä varauksia.",
    "Tässä artikkelissa käytämme VaraaAin [mallisivustojen](/website) kirjaston kahta pohjaa: Ho Chi Minh Cityssä toimivaa Smash Point Courtsia ja Hanoissa toimivaa Fairway Golf & Padelia. Pohjien hinnat ovat esimerkkejä Vietnamin dongeina (VND), joten vaihda tilalle omat hintasi. Jos sinulla ei vielä ole sivuja, lue ensin artikkeli [ilmaisen verkkosivupohjan valinnasta](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-san",
      title: "Valitse pohja kentillesi",
      blocks: [
        { p: "**Smash Point Courts** -pohjassa on tumma tausta, limetinvihreät korostukset, iso otsikko siitä, että kenttäsi odottaa, ja näkyvä varauspainike. Se sopii sulkapallolle, pickleballille, padelille, tennikselle, pöytätennikselle ja pienpelikentille." },
        { img: { ...img("trang-chu-website-san-cau-long-pickleball"), alt: "Smash Point Courts -sivujen etusivu puhelimessa: lajit sulkapallo, pickleball ja padel, otsikko valmiina odottavasta kentästä sekä varauspainike", caption: "Smash Point Courts -pohja. Kuvassa vietnaminkielinen näkymä." } },
        { p: "**Fairway Golf & Padel** on vaaleampi ja rauhallisempi. Se sopii golfsimulaattoreille, golfvalmennukseen ja padelseuroille, joilla on myös valmentajan tunteja." },
        { img: { ...img("trang-chu-website-golf-padel"), alt: "Fairway Golf & Padel -sivujen etusivu: otsikko parhaasta pelistä säästä riippumatta ja kuva golfsimulaattorin tilasta", caption: "Fairway Golf & Padel -pohja." } },
      ],
    },
    {
      id: "them-san",
      title: "Lisää kentät ja ota käyttöön Varaus kentän/tilan mukaan",
      blocks: [
        { p: "Smash Point -pohjassa on 6 kenttää ja 1 juhlatila. Hinnasto on jaettu kahteen ryhmään:" },
        {
          table: {
            head: ["Palvelu", "Hinta per jakso", "Yksi jakso", "Varattavissa"],
            rows: [
              ["Sulkapallokenttä · 1 tunti", "120 000 VND", "60 min", "Sulkapallo 1, 2, 3"],
              ["Pickleball-kenttä · 1 tunti", "180 000 VND", "60 min", "Pickleball 1, 2"],
              ["Padelkenttä · 90 minuuttia", "400 000 VND", "90 min", "Padel 1"],
              ["Juhlatila · 2 tuntia", "500 000 VND", "120 min", "Juhlatila"],
            ],
          },
        },
        { img: { ...img("chon-loai-san-dat-online"), alt: "Smash Point Courts -sivujen varaussivu: kenttien ryhmässä sulkapallokenttä 120 000 VND, pickleball-kenttä 180 000 VND ja padelkenttä 400 000 VND", caption: "Pelaaja valitsee ensin kentän tyypin." } },
        {
          ol: [
            "Mene kohtaan **Asetukset**, avaa **Varaukset ja ehdot**, etsi **Lisätoiminnot** ja ota käyttöön **Kentät & tilat**.",
            "Avaa hallintavalikosta **Kentät & tilat**. Kirjoita kohdassa **Kenttäsi / tilasi** jokaisen kentän nimi, esimerkiksi ”Kenttä 1”, valitse **Kenttä** tai **Tila** ja paina **”Lisää”**.",
            "Ota kohdassa **Palvelut** käyttöön **Varaus kentän/tilan mukaan** jokaiselle kentänvuokrauspalvelulle.",
            "Tarkista **Yksi jakso** (esimerkiksi 60 minuuttia) ja valitse kentät kohdassa **Varattavissa:**. Paina lopuksi **”Tallenna”**.",
          ],
        },
        { note: "Jos kenttää korjataan tai se on hetken suljettuna, paina **”Piilota”**. Pelaajat eivät voi varata sitä ennen kuin painat **”Näytä”**.", kind: "tip", title: "Yhden kentän sulkeminen hetkeksi" },
      ],
    },
    {
      id: "khach-dat-san",
      title: "Näin pelaaja varaa kentän",
      blocks: [
        {
          ol: [
            "**Kesto**: 1 h, 2 h, 3 h tai 4 h. Jokaisessa painikkeessa näkyy kokonaishinta, esimerkiksi pickleballissa 2 tuntia maksaa 360 000 VND.",
            "**Päivä**: **Tänään**, **Huomenna** tai jokin myöhempi päivä.",
            "**Alkuaika**: ajat puolen tunnin välein. Jokaisessa näkyy, montako kenttää on vapaana, esimerkiksi **”2 vapaana”**.",
            "**Valitse kenttä / tila**: tietty kenttä tai **”Mikä tahansa vapaa”**.",
            "Pelaaja antaa nimensä, sähköpostinsa ja puhelinnumeronsa ja painaa **”Varaa nyt”**. Summan kohdalla lukee **”Yhteensä · maksu paikan päällä”**.",
          ],
        },
        { img: { ...img("chon-thoi-luong-gio-va-san"), alt: "Pickleball-kentän varausvaihe: kestona 1 tunti 180 000 VND, päivänä lauantai 12. joulukuuta ja alkuajat kello 5.30 alkaen, jokaisessa 2 kenttää vapaana", caption: "Valitse kesto, päivä ja sitten alkuaika." } },
        { p: "Varaus menee läpi vain, jos kenttä on vapaana **koko** valitun ajan. Jos kaksi pelaajaa painaa samaa kenttää samaan aikaan, jälkimmäistä pyydetään valitsemaan toinen aika tai kenttä, joten päällekkäisiä varauksia ei synny." },
        { p: "Varauksen jälkeen pelaaja saa vahvistuksen sähköpostiin, ja samalla hänelle luodaan VaraaAi-tili, jolla hän näkee varauksen ja voi perua sen. Porukat muuttavat suunnitelmia usein viime hetkellä, joten aseta peruutusaika ja peruutusehdot kohdassa **Asetukset**, **Varaukset ja ehdot**, esimerkiksi ”peru viimeistään 6 tuntia ennen, sen jälkeen soita meille”. Ehdot näkyvät sivujesi Palvelut-sivulla." },
        { p: "Kerro jokaisen kenttätyypin kuvauksessa asiat, joita pelaajat aina kysyvät: puulattia vai urheilumatto, voiko mailoja ja palloja vuokrata, onko pukuhuoneita ja pysäköintiä. Oma kuva kentistä iltavalaistuksessa herättää enemmän luottamusta kuin kuvapankin kuva." },
        { p: "**Kentät & tilat** -sivun **Aikataulu kentittäin** näyttää jokaisen kentän päivän: mitkä tunnit on varattu, kuka ne varasi ja mitkä kentät ovat **Vapaana koko päivän**." },
      ],
    },
    {
      id: "golf-lop-hoc",
      title: "Golfsimulaattorit, tunnit ja pelaajien paluu",
      blocks: [
        { p: "Fairway-pohjassa on **golfsimulaattori** 600 000 VND tunnilta enintään 4 hengelle, **golftunti PGA-valmentajan kanssa** 900 000 VND ja **golfkurssi aloittelijoille** 1 200 000 VND. Simulaattori vuokrataan tunneittain kuin kenttä. Valmentajan tunnit varataan valmentajalta tavallisen ajanvarauksen tapaan." },
        { img: { ...img("bang-gia-golf-3d-padel"), alt: "Fairway Golfin hinnasto: golfsimulaattori 600 000 VND, golftunti PGA-valmentajan kanssa 900 000 VND ja golfkurssi aloittelijoille 1 200 000 VND", caption: "Simulaattorin vuokraus ja valmennus samoilla sivuilla." } },
        {
          ul: [
            "Kiinteän aikataulun padel- tai sulkapalloryhmille kannattaa ottaa käyttöön **Ryhmätunnit**, jolloin paikkamäärä on rajattu. Lue artikkeli [kuntosalin ja joogastudion verkkosivuista](lesson:web-gym-yoga).",
            "Myy **10 tunnin kenttäpaketti** monta kertaa käytettävänä lahjakorttina porukoille, jotka pelaavat joka viikko.",
            "Tee **hiljaisten tuntien tarjous**, esimerkiksi arkipäivien lounasaikaan kentät 30 % alennuksella, lähtölaskennan kanssa.",
          ],
        },
        { p: "Lahjakorttien ja tarjousten asetukset neuvotaan artikkelissa [mallisivuston toiminnot](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Avaa kenttien verkkovaraus",
    lead: "Tähän menee noin 20 minuuttia.",
    supplies: ["Kenttien nimet ja määrä", "Tuntihinta", "Aukioloajat"],
    steps: [
      { name: "Tee sivut pohjasta", text: "Valitse Smash Point Courts tai Fairway Golf & Padel ja paina Käytä tätä pohjaa." },
      { name: "Ota Kentät & tilat käyttöön", text: "Mene kohtaan Asetukset, Varaukset ja ehdot, Lisätoiminnot ja ota käyttöön Kentät & tilat." },
      { name: "Lisää kentät", text: "Lisää Kentät & tilat -sivulla Kenttä 1, Kenttä 2 ja niin edelleen sekä mahdolliset vuokrattavat tilat." },
      { name: "Liitä palvelut kenttiin", text: "Ota kentänvuokrauspalvelulle käyttöön Varaus kentän/tilan mukaan, tarkista yhden jakson pituus ja valitse kentät." },
      { name: "Anna aukioloajat", text: "Alkuajat näkyvät vain aukioloaikojen sisällä." },
      { name: "Kokeile varausta", text: "Varaa kenttä 2 tunniksi toisella puhelimella ja tarkista varaus kohdasta Aikataulu kentittäin." },
    ],
  },
  faq: [
    { q: "Onko urheilukenttien varaussivusto ilmainen?", a: "Kyllä. Verkkosivut ja kenttien verkkovaraus ovat molemmat ilmaisia. Uusilla sivuilla on 30 päivän Pro-kokeilu." },
    { q: "Voivatko kaksi pelaajaa varata saman kentän samaan aikaan?", a: "Eivät. Kentällä voi olla vain yksi varaus kerrallaan. Jälkimmäistä pyydetään valitsemaan toinen aika tai kenttä." },
    { q: "Voiko pelaaja varata 2 tuntia peräkkäin?", a: "Kyllä. Pelaaja voi varata 1–4 jaksoa peräkkäin ja näkee kokonaishinnan heti." },
    { q: "Pitääkö pelaajan maksaa etukäteen?", a: "Ei. Kokonaishinta maksetaan paikan päällä." },
    { q: "Mitä teen, kun kenttää korjataan?", a: "Paina kentän kohdalla Piilota Kentät & tilat -sivulla. Pelaajat eivät voi varata sitä ennen kuin painat Näytä." },
    { q: "Voinko vuokrata kokoushuonetta tai juhlatilaa?", a: "Kyllä. Lisää se tyypillä Tila ja liitä se tilanvuokrauspalveluun samaan tapaan kuin kenttä." },
  ],
  related: ["web-chon-mau", "web-gym-yoga", "web-tinh-nang"],
};

export default article;
