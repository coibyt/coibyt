import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tiem-moi-mo-ben-canh/${name}.webp`;
const shot = (name: string) => `/wiki/tiem-moi-mo-ben-canh/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kilpaileva-salonki-avautuu-viereen",
  lesson: "tiem-moi-mo-ben-canh",
  category: "salon",
  title: "Kilpaileva salonki avautuu viereen ja myy puoleen hintaan: mitä teet?",
  metaTitle: "Kilpaileva salonki puoleen hintaan: mitä teet?",
  metaDescription:
    "Kilpaileva salonki avautui viereen ja myy puoleen hintaan? Laske ensin, mitä alennus maksaisi sinulle. Kolme parempaa keinoa, valmis viesti ja vastauksia.",
  keyword: "kilpaileva salonki",
  keywords: ["uusi kynsistudio viereen", "kilpailijan alennus salongissa", "vakioasiakkaiden pitäminen", "kannattaako hintoja laskea", "asiakas vaihtaa salonkia"],
  excerpt: "Kadun toiselle puolelle avautuu salonki, jossa kaikki on puoleen hintaan. Hanna ei laske hintojaan vaan tekee kolme muuta asiaa. Mukana laskelma ja valmiit lauseet.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-tiem-moi-mo-ben-canh"),
    alt: "Piirroskuva: vasemmalla huolestunut salonkiyrittäjä uuden vaaleanpunaisen, ilmapalloin koristellun salongin edessä, oikealla yrittäjä vilkuttaa",
  },
  takeaways: [
    "Älä laske hintoja heti. Vähennä ensin puolikkaasta hinnasta **materiaalit ja palkka**.",
    "Hoida **vakioasiakkaat ensin**: kirjoita jokaiselle ja varaa seuraava aika.",
    "Kerro, missä olette hyviä, niin että asiakas myös näkee sen.",
    "Käy tervehtimässä naapuria äläkä puhu hänestä pahaa.",
    "Kun asiakas kokeilee toista paikkaa, pidä ovi auki äläkä kysele syitä.",
  ],
  intro: [
    "Kilpaileva salonki tulee usein yllätyksenä: kadun toisella puolella on ilmapalloja ja ikkunassa lukee −50 %. Tekijä juoksee kertomaan, että omat asiakkaat ovat menossa sinne, ja tekisi mieli korjata hinnastoa saman tien. Juuri silloin hintoja ei kannata muuttaa.",
    "Tämä artikkeli kuuluu videoon ”Uusi salonki vieressä puoleen hintaan: mitä teet?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Mia ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Kuukausilaskelma, viesti ja vastaustaulukko on lisätty tähän, jotta voit käyttää niitä omassa salongissasi.",
  ],
  sections: [
    {
      id: "laske-ensin",
      title: "Laske ensin, mitä puoli hintaa tarkoittaa",
      blocks: [
        { p: "Hannankin ensimmäinen ajatus on laskea hintoja. Sitten hän ottaa laskimen esiin ja huomaa, ettei puoleen hintaan täysi päiväkään tuota mitään." },
        { img: { src: shot("giam-nua-het-loi"), w: 900, h: 980, alt: "Videon kuva: Hanna laskee, tekstinä ”Puoleen hintaan: ei mitään voittoa”", caption: "Hinta puolittuu, kulut eivät." } },
        { p: "Esimerkkiluvut ovat artikkelista [kannattaako 50 prosentin alennus](lesson:giam-gia-50-co-loi): kynnet maksavat 40 euroa ilman veroa, materiaalit 3 euroa, palkka ja sivukulut 20 euroa." },
        {
          table: {
            head: ["Päivässä 8 asiakasta", "Normaalihinta", "Puoli hintaa"],
            rows: [
              ["Myynti ilman veroa", "320 €", "160 €"],
              ["Materiaalit ja palkka", "184 €", "184 €"],
              ["Jäljelle jää", "136 €", "−24 €"],
            ],
          },
        },
        { p: "Tästä pitäisi vielä maksaa vuokra ja sähkö. Uusi salonki voi ajatella avajaistarjouksen kertakuluna. Jos sinä teet saman, vakioasiakkaasi tottuvat uuteen hintaan, ja sen nostaminen takaisin on vaikeaa." },
        { p: "Katso sitten kahta kuukautta. Oletetaan, että käyntejä on 100 kuussa ja jokaisesta jää 17 euroa eli yhteensä 1 700 euroa. Puoleen hintaan tappiota tulee 3 euroa käynniltä eli 300 euroa kuussa. Kahdessa kuukaudessa ero on 4 000 euroa. Jos pidät hintasi ja kahdeksan asiakasta käy molempina kuukausina muualla, menetät 16 käyntiä eli 272 euroa. Sekin harmittaa, mutta se on paljon halvempaa kuin alennus kaikille, jotka jäivät." },
      ],
    },
    {
      id: "vakioasiakkaat-ensin",
      title: "Yksi: vakioasiakkaat ensin",
      blocks: [
        { p: "Vakioasiakas luottaa jo sinuun. Hanna kirjoittaa jokaiselle ja varaa seuraavan ajan valmiiksi. Kun aika on kalenterissa, muualle ei tule poikettua yhtä helposti." },
        { img: { src: shot("giu-khach-quen-hen-san"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä keinosta: ”Vakioasiakkaat ensin. Varaa seuraava aika”", caption: "Oma viesti jokaiselle ja tarkka aika." } },
        { p: "Mainitse nimi, viime kerran kynnet ja tuttu tekijä. Kirjoita vain niille, jotka ovat antaneet luvan viesteihin, ja lopeta, jos asiakas niin toivoo." },
        { note: "”Hei Sari! Maitoroosasta taitaa olla jo kolme viikkoa. Pidänkö sinulle lauantain kello 10 Linalla, kuten yleensä? Jos se ei käy, ehdota toista aikaa.”", kind: "tip", title: "Viesti, jota voit muokata" },
        { p: "Viestissä ei puhuta naapurista eikä alennuksesta. VaraaAin [asiakaskortista](lesson:khach-hang) näet käynnit ja muistiinpanot, joten oikea väri ja tekijä löytyvät nopeasti. Pidempään poissa olleille on oma artikkeli: [asiakas ei ole käynyt kolmeen kuukauteen](lesson:khach-3-thang-khong-toi)." },
      ],
    },
    {
      id: "missa-olette-hyvia",
      title: "Kaksi: kerro, missä olette hyviä",
      blocks: [
        { p: "Hanna valitsee kolme asiaa: puhdasta, kestävää, ja jokaisen toiveet muistetaan. Näin sanovat monet. Asiakas uskoo sen, kun hän näkee jotain, joten muuta jokainen sana teoksi." },
        {
          table: {
            head: ["Sanot", "Asiakas näkee"],
            rows: [
              ["Puhdasta", "Puhdistetut välineet otetaan esiin hänen edessään, ja pöytä on pyyhitty ennen kuin hän istuu"],
              ["Kestävää", "Korjauslupaus, jossa on selvä määrä päiviä"],
              ["Muistamme toiveesi", "Tekijä tietää viime kerran värin ja mieluisan pituuden"],
              ["Olemme ajoissa", "Aika alkaa silloin kuin luvattiin, tai myöhästymisestä kerrotaan etukäteen"],
            ],
          },
        },
        { p: "Valitse kaksi tai kolme, jotka pitävät paikkansa jo nyt. Jos et keksi mitään, kysy vakioasiakkaalta: ”Matkallasi on muitakin salonkeja. Miksi tulet juuri meille?” Vastaus on luultavasti parempi kuin yksikään iskulause." },
      ],
    },
    {
      id: "kay-tervehtimassa",
      title: "Kolme: käy sanomassa hei",
      blocks: [
        { p: "Naapuri ei ole vihollinen. Hanna käy esittäytymässä ja toivottaa onnea avajaisiin. Joskus teillä on täyttä, tai naapuri ei tee jalkahoitoja, ja silloin voitte ohjata asiakkaita toisillenne." },
        { p: "Jos asiakas kysyy, onko naapuri hyvä, voit vastata: ”En ole käynyt siellä, joten en osaa sanoa. Meidän työmme sinä tunnet.” Jos moitit muita, asiakas alkaa miettiä, mitä hänestä puhutaan. Hinnoista ei kannata naapurin kanssa sopia mitään. Jokainen päättää omansa, ja kilpailijoiden keskinäinen hinnoista sopiminen on monessa maassa kiellettyä." },
      ],
    },
    {
      id: "ovi-on-auki",
      title: "Asiakas kokeilee naapuria: ovi on yhä auki",
      blocks: [
        { p: "Ensimmäisessä kuussa kahdeksan asiakasta kokeilee naapuria. Hanna ei suutu, vaan sanoo: ”Tervetuloa takaisin milloin vain.”" },
        { img: { src: shot("tam-khach-di-thu"), w: 900, h: 980, alt: "Videon kuva: ”8 asiakasta kokeilee. Ovi on yhä auki”, merkitty esimerkiksi", caption: "Kahdeksan käy katsomassa, eikä ketään moitita." } },
        { p: "Kahden kuukauden päästä alennus loppuu ja viisi palaa. Kolme jää naapuriin, ja sekin on tavallista. Luvut ovat tarinasta, ja sinulla ne voivat olla toiset." },
        { img: { src: shot("nam-khach-quay-lai"), w: 900, h: 980, alt: "Videon kuva: ”Alennus loppuu, 5 palaa takaisin”, merkitty esimerkiksi", caption: "Tarjous loppui, ja viisi palasi." } },
        {
          table: {
            head: ["Tilanne", "Voit sanoa"],
            rows: [
              ["Asiakas kertoo kokeilevansa naapuria", "”Käy ihmeessä katsomassa. Tervetuloa takaisin milloin vain.”"],
              ["Hän kysyy, miksi te ette laske hintoja", "”Tällä hinnalla voin maksaa tekijöille kunnolla ja tehdä kyntesi rauhassa. Puoleen hintaan joutuisin kiirehtimään.”"],
              ["Hän palaa kahden kuukauden päästä", "”Kiva nähdä! Tehdäänkö taas lyhyet ja luonnolliset?”"],
              ["Toisen salongin kynnet pitää poistaa", "”Katson kynnet ensin ja kerron sitten ajan ja hinnan.”"],
            ],
          },
        },
        { p: "Jos asiakkaita lähtee vielä kolmen kuukauden päästä, syy voi olla muualla kuin naapurin hinnassa. Tarkista odotusajat, vastaamatta jääneet puhelut ja irtoilevat kynnet. [Viisi lukua joka viikko](lesson:nam-con-so-moi-tuan) näyttää, mikä on muuttunut." },
      ],
    },
  ],
  howTo: {
    title: "Ensimmäinen viikko, kun viereen avautuu uusi salonki",
    id: "ensimmainen-viikko",
    after: "ovi-on-auki",
    lead: "Etene järjestyksessä ja jätä hinnasto rauhaan.",
    steps: [
      { name: "Laske yhdet kynnet", text: "Ota suosituin työ ja vähennä hinnasta materiaalit ja palkka. Tee sama puolikkaalla hinnalla." },
      { name: "Puhu tiimille", text: "Kerro, ettette lähde alennukseen mukaan, ja perustele se. Sopikaa, ettei naapuria moitita." },
      { name: "Kirjoita vakioasiakkaille", text: "Valitse kaksikymmentä, jotka käyvät useimmin. Jokaiselle oma viesti ja tarkka aika." },
      { name: "Kirjaa kolme vahvuutta", text: "Lisää jokaiseen jotain, minkä asiakas näkee. Laita ne salongin sivulle ja tiskille." },
      { name: "Käy tervehtimässä", text: "Mene hiljaiseen aikaan. Muutama ystävällinen lause riittää." },
      { name: "Kirjaa luvut", text: "Laske käynnit ja seuraavat varaukset nyt ja uudestaan neljän viikon päästä. Päätä vasta sitten, pitääkö jotain muuttaa." },
    ],
  },
  faq: [
    { q: "Pitääkö kilpailijan alennukseen vastata alennuksella?", a: "Laske ensin. Esimerkissä 40 euron kynsistä tulee puoleen hintaan 3 euroa tappiota jo ennen vuokraa. Jos haluat tarjouksen, pieni alennus hiljaisina tunteina on turvallisempi kuin puolitettu hinnasto." },
    { q: "Miten pidän vakioasiakkaat, kun viereen tulee uusi salonki?", a: "Kirjoita heille henkilökohtaisesti, mainitse viime kerran kynnet ja ehdota tarkkaa aikaa. Kysy seuraavasta ajasta myös silloin, kun asiakas vielä istuu tuolissa." },
    { q: "Palaavatko asiakkaat, kun alennus loppuu?", a: "Osa voi palata. Tarinassa viisi kahdeksasta palaa kahden kuukauden päästä. Lupausta siitä ei voi antaa, mutta ystävällinen vastaanotto helpottaa paluuta." },
    { q: "Mitä sanon, jos asiakas kysyy naapurista?", a: "Sano, ettet tunne heidän työtään, ja jätä asia siihen. Älä moiti, vaikka asiakas aloittaisi." },
  ],
  related: ["giam-gia-50-co-loi", "khach-3-thang-khong-toi", "khach-moi-khong-quay-lai", "xin-khach-danh-gia"],
};

export default article;
