import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-chi-chon-chu-tiem/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "lisaa-asiakkaita-kynsisalonkiin-koko-tiimille",
  lesson: "khach-chi-chon-chu-tiem",
  category: "salon",
  title: "Lisää asiakkaita kynsisalonkiin, kun kaikki haluavat omistajan tuoliin",
  metaTitle: "Lisää asiakkaita kynsisalonkiin koko tiimille: 3 muutosta",
  metaDescription:
    "Lisää asiakkaita kynsisalonkiin koko tiimille: esittele tekijät nimellä ja kuvilla, hinnoittele tekijän mukaan ja näytä netissä jokaisen tekijän vapaat ajat.",
  keyword: "lisää asiakkaita kynsisalonkiin",
  keywords: ["asiakkaat haluavat vain omistajan", "asiakkaita uudelle kynsiteknikolle", "hinta tekijän mukaan kynsisalonki", "kynsiteknikon esittely", "kynsisalongin ajanvaraus netissä", "omistajan kalenteri täynnä"],
  excerpt: "Viisi tuolia, mutta asiakkaat haluavat vain yhteen. Kolme muutosta, joilla asiakkaat oppivat tuntemaan muutkin tekijät: omat kuvat, hinta tekijän mukaan ja oma kalenteri jokaiselle.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/khach-chi-chon-chu-tiem/minh-hoa-khach-chi-chon-chu-tiem.webp",
    alt: "Piirros: viininpunaiseen paitaan ja kullanväriseen esiliinaan pukeutunut omistaja miettii vasemmalla, neljä tekijää istuu jakkaroilla ilman asiakkaita oikealla",
  },
  takeaways: [
    "Asiakas valitsee sen, jonka tuntee. Jos muita tekijöitä ei ole esitelty, kaikki pyytävät omistajaa.",
    "**Esittele tekijät nimellä ja osaamisella** ja lisää jokaiselle omat mallikuvat salongin sivulle.",
    "**Hinnoittele tekijän mukaan**: omistajan aika maksaa enemmän, muiden aika vähemmän.",
    "**Avaa ajanvaraus netissä**, niin asiakas näkee jokaisen tekijän vapaat ajat ja viestejä tulee vähemmän.",
    "Laske joka viikko, montako asiakasta kullakin tekijällä oli. Siitä näet, toimiiko muutos.",
  ],
  intro: [
    "Moni yrittäjä haluaa lisää asiakkaita kynsisalonkiin, vaikka oma kalenteri on täynnä aamusta iltaan. Ongelma on muualla: muiden tekijöiden tuolit ovat tyhjinä, koska jokainen asiakas pyytää omistajaa.",
    "Artikkeli liittyy videoon ”Kaikki haluavat omistajan tuoliin: 3 muutosta”, joka on osa VaraaAi Academyn kurssia ”Salonkiyrittäjän muistikirja”. Hanna ja muut hahmot ovat keksittyjä, ja luvut ovat esimerkkejä. Vaihda tilalle oman salonkisi luvut.",
  ],
  sections: [
    {
      id: "viisi-tuolia-yksi-kaytossa",
      title: "Miksi viiden tuolin salonki toimii kuin yhden tuolin salonki",
      blocks: [
        { p: "Hanna on tehnyt kynsiä kymmenen vuotta. Hän avasi oman salongin ja palkkasi neljä tekijää. Ensimmäisestä päivästä alkaen viesteissä kysyttiin samaa: ”Teethän sinä mun kynnet?”, ”Voin kyllä odottaa sinua”, ”En tunne muita tekijöitä”. Hannan päivä on täynnä aamuyhdeksästä iltayhdeksään. Muut istuvat ja odottavat." },
        { img: { src: img("lich-hom-nay-chu-kin-tho-trong"), alt: "Kalenteri tänään: Hannan sarake on täynnä, Tekijä 1, Tekijä 2, Tekijä 3 ja Tekijä 4 ovat vailla varauksia", caption: "Yksi täysi sarake ja neljä tyhjää. Näyttääkö oma kalenterisi samalta?", w: 900, h: 980 } },
        { p: "Vika ei ole asiakkaissa. He valitsevat sen, jonka tuntevat, eikä kukaan ole esitellyt muita. Jos asiakas ei ole kuullut tekijän nimeä eikä nähnyt yhtään hänen tekemiään kynsiä, hän odottaa mieluummin sinua." },
        { note: "Kysy viideltä seuraavalta vakioasiakkaalta: ”Muistatko, keitä muita meillä on töissä?” Jos useimmat muistavat vain sinut, tiedät, mistä aloittaa.", kind: "tip", title: "Nopea testi" },
      ],
    },
    {
      id: "mita-tyhjat-tuolit-maksavat",
      title: "Mitä tyhjät tuolit maksavat: esimerkkilaskelma",
      blocks: [
        { p: "Videon esimerkissä yksi nopea tekijä ehtii ottaa 8 asiakasta päivässä. Viidellä tuolilla heitä voisi olla 30. Jos vain omistajalla on asiakkaita, salonki käyttää 8 paikkaa 30:stä eli noin 27 prosenttia." },
        { img: { src: img("tinh-thu-8-va-30-khach"), alt: "Pylväskaavio Lasketaan: 1 nopea tekijä 8 asiakasta, 5 tuolin mahdollisuus 30 asiakasta päivässä, merkitty esimerkiksi", caption: "Asiakkaita päivässä, videon esimerkkiluvut.", w: 900, h: 980 } },
        { p: "Lisätään hinnat. Videossa omistajan työ maksaa 65 € ja tekijän 45 €. Taulukossa on yhden päivän myynti ennen palkkoja, vuokraa, arvonlisäveroa ja tarvikkeita." },
        {
          table: {
            head: ["Millainen päivä", "Laskutoimitus", "Myynti"],
            rows: [
              ["Vain omistajalla on asiakkaita, kaikilla sama hinta 45 €", "8 × 45 €", "360 €"],
              ["Omistaja ottaa 6 asiakasta hintaan 65 €, muilla tyhjää", "6 × 65 €", "390 €"],
              ["Omistajalla 6, neljällä tekijällä 3 asiakasta kullakin", "6 × 65 € + 12 × 45 €", "930 €"],
              ["Omistajalla 6, neljällä tekijällä 6 asiakasta kullakin", "6 × 65 € + 24 × 45 €", "1 470 €"],
            ],
          },
        },
        { p: "Katso toista riviä. Omistaja tekee kahdet kynnet vähemmän, ja myynti on silti hieman suurempi. Juuri ne kaksi asiakasta kannattaa esitellä ensimmäisinä toiselle tekijälle. Mitä kulujen jälkeen jää, selviää artikkelista [mitä yksistä kynsistä jää omistajalle](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
    {
      id: "esittele-tekijat",
      title: "Muutos 1: esittele tekijät nimellä ja osaamisella",
      blocks: [
        { p: "”Ammattitaitoinen ja ystävällinen tiimi” ei auta ketään valitsemaan. Hanna esittelee Linan geelilakkauksen ja koristelun tekijänä, Mian rakennekynsien tekijänä ja Leon jalkahoitojen tekijänä. Jokaisella on salongin sivulla omat kuvat." },
        { img: { src: img("gioi-thieu-ba-tho"), alt: "Esittele tekijät: Lina geelilakkaus ja koristelu, Mia rakennekynnet, Leo jalkahoidot, jokaisella omat kuvat", caption: "Nimi, yksi vahvuus ja omat kuvat.", w: 900, h: 980 } },
        {
          ul: [
            "**Etunimi ja selkeä kasvokuva.**",
            "**Yksi vahvuus**, se työ, jonka tekijä hallitsee varmimmin.",
            "**6–10 kuvaa tekijän omista töistä.** Älä lainaa kuvia netistä äläkä omasta portfoliostasi.",
            "**Yksi lause, joka kuulostaa ihmiseltä:** ”Lina rakastaa pieniä kukkia ja vaaleita sävyjä ja tekee kaiken rauhassa.”",
          ],
        },
        { p: "VaraaAissa jokaisella tekijällä on oma profiili ja kalenteri. Ohje löytyy oppitunnilta [lisää työntekijät](lesson:nhan-vien). Käytä nimiä myös ääneen. Kun asiakas ihailee koristelua, sano: ”Tuon teki Lina.”" },
      ],
    },
    {
      id: "hinta-tekijan-mukaan",
      title: "Muutos 2: hinta tekijän mukaan",
      blocks: [
        { p: "Jos omistajan ja uusimman tekijän hinta on sama, kukaan ei kokeile uusinta tekijää. Kun hinta riippuu tekijästä, asiakas saa valita. Omistajan ajasta maksetaan enemmän. Muilla hinta on edullisempi ja jälki siisti." },
        { img: { src: img("gia-theo-nguoi-lam"), alt: "Hinta tekijän mukaan: Hanna omistaja 65 €, kokenut tekijä geelilakkaus 55 €, tekijä geelilakkaus 45 €, merkitty esimerkkihinnoiksi", caption: "Kolme esimerkkihintaa samalle geelilakkaukselle.", w: 900, h: 980 } },
        { p: "Perustele hinta ajalla: omistaja ottaa vähemmän asiakkaita, joten hänen tuntinsa maksavat enemmän. Älä sano, että toinen on halvempi, koska hän on huonompi. Kerro hinnoista ensin tiimille ja sano selvästi, milloin tekijä nousee seuraavalle hintatasolle. VaraaAissa voit antaa samalle palvelulle eri hinnan tekijöittäin, katso [palvelut ja hinnat](lesson:dich-vu)." },
      ],
    },
    {
      id: "vapaat-ajat-nakyviin",
      title: "Muutos 3: jokaisen tekijän vapaat ajat näkyviin",
      blocks: [
        { p: "Kysymykseen ”Milloin Hannalla on aikaa?” voi vastata vain Hannan ajoilla. Varaussivulla sama asiakas näkee, että Hannalla on seuraava aika torstaina, mutta Lina on vapaa tänään kello 14. Se, jolla on kiire, valitsee usein Linan itse." },
        { note: "”Näet kaikki vapaat aikamme täältä: [linkki]. Minulla on seuraava aika torstaina, mutta Linalla on paikka tänään kello 14. Hän on meillä koristelun osaaja, käy katsomassa hänen kuviaan.”", kind: "tip", title: "Valmis vastaus puhelimeen" },
        { p: "Laita [ajanvarauslinkki](lesson:chia-se-link) automaattiseen vastaukseen ja some-profiileihin. Tarinassa jokaisessa tuolissa on asiakas kolmen kuukauden päästä, ja Hanna pitää ensimmäisen vapaan lauantainsa. Sinun salongissasi voi mennä vähemmän tai enemmän aikaa. Siksi kannattaa laskea asiakkaat tekijöittäin joka viikko." },
      ],
    },
  ],
  howTo: {
    title: "Neljän viikon suunnitelma tyhjille tuoleille",
    id: "neljan-viikon-suunnitelma",
    after: "vapaat-ajat-nakyviin",
    lead: "Yksi tehtävä viikossa, niin ehdit tehdä sen asiakkaiden välissä.",
    steps: [
      { name: "Viikko 1: laske ja kuvaa", text: "Kirjaa, montako asiakasta kullakin tekijällä oli. Pyydä jokaista kuvaamaan parhaat työnsä ikkunan lähellä ja siistillä taustalla." },
      { name: "Viikko 2: tee esittelyt", text: "Valitse jokaiselle yksi vahvuus, 6–10 kuvaa ja yksi lause. Lisää ne salongin sivulle." },
      { name: "Viikko 3: päätä hinnat tekijöittäin", text: "Sovi hintatasot tiimin kanssa ja kerro vakioasiakkaille etukäteen, milloin uudet hinnat alkavat." },
      { name: "Viikko 4: avaa ajanvaraus ja esittele itse", text: "Lähetä varauslinkki kaikille, jotka kysyvät aikaa. Esittele joka päivä vähintään yksi asiakas yhdelle tekijälle." },
      { name: "Kuun lopussa: laske uudelleen", text: "Vertaa ensimmäiseen viikkoon. Jos jollakin on yhä tyhjää, tarkista hänen kuvansa, vahvuutensa ja työaikansa." },
    ],
  },
  faq: [
    { q: "Miksi asiakkaat haluavat vain omistajan?", a: "Useimmiten siksi, että omistaja on ainoa, jonka he tuntevat. He eivät ole nähneet muiden tekijöiden nimiä, kuvia tai vahvuuksia, joten omistajan odottaminen tuntuu varmalta valinnalta." },
    { q: "Paljonko korkeampi omistajan hinnan pitäisi olla?", a: "Videossa omistajan hinta on 65 €, kokeneen tekijän 55 € ja tekijän 45 €. Ne ovat esimerkkejä. Valitse ero, joka saa asiakkaan miettimään, ja katso kuukauden päästä, onko oma kalenterisi väljempi." },
    { q: "Loukkaantuvatko tekijät, jos hinnat ovat erilaiset?", a: "Voivat loukkaantua, jos he kuulevat asiasta hinnastosta. Kerro heille ensin. Selitä, että taso perustuu kokemukseen ja kysyntään, ja sano, millä pääsee seuraavalle tasolle." },
    { q: "Mitä sanon vakioasiakkaalle, joka ei halua muita?", a: "Älä sano, että sinulla on kiire. Esittele yksi tekijä nimeltä ja pysy itse lähellä, tai anna valita oman päiväsi ja toisen tekijän päivän välillä. Valmiit lauseet ovat kurssin seuraavassa osassa." },
    { q: "Kannattaako tämä, jos minulla on vain yksi työntekijä?", a: "Kyllä, ja silloin se on helpompaa. Tee hänelle esittely, kuvat ja oma kalenteri, ja tarjoa häntä niille, jotka tarvitsevat ajan nopeammin kuin sinä ehdit." },
  ],
  related: ["khach-chi-tin-chu-tiem", "chia-khach-cho-tho", "nhan-vien", "dich-vu"],
};

export default article;
