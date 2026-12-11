import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/russian-vs-classic/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "venalainen-manikyyri-vai-klassinen",
  lesson: "russian-vs-classic",
  category: "tips",
  title: "Venäläinen manikyyri vai klassinen manikyyri: mikä ero ja kumpi sopii sinulle",
  metaTitle: "Venäläinen manikyyri vai klassinen: mikä ero?",
  metaDescription:
    "Venäläinen ja klassinen manikyyri eroavat kynsinauhojen käsittelyssä, reunan tarkkuudessa ja kestossa. Molemmat ovat hygieenisiä, kun välineet steriloidaan.",
  keyword: "venäläinen manikyyri",
  keywords: ["Russian manicure", "kuivamanikyyri", "porakonemanikyyri", "klassinen manikyyri liotus", "sattuuko venäläinen manikyyri", "kynsinauhapihdit vai porakone"],
  excerpt: "Klassisessa manikyyrissä kädet liotetaan ja kynsinauhat leikataan pihdeillä, venäläinen tehdään kuivana porakoneella ja pienellä terällä. Tekniikka, reuna, aika ja hygienia vertailussa.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("lam-da-kieu-russian-bang-may-mai-dau-nho"),
    alt: "Mustiin hanskoihin pukeutunut kynsiteknikko pitelee valkoista porakoneen käsikappaletta, jonka pieni liekinmuotoinen terä käsittelee asiakkaan kuivan, lakkaamattoman kynnen kynsinauha-aluetta",
  },
  takeaways: [
    "**Klassisessa** manikyyrissä kädet liotetaan, jotta iho pehmenee, ja ylimääräinen kynsinauha leikataan pihdeillä. Reuna on siisti ja luonnollinen, ja hoito on nopeampi.",
    "**Venäläinen** manikyyri tehdään kuivana: pienellä porakoneen terällä poistetaan kuollut iho aivan kynnen reunasta. Työ on tarkkaa ja vie enemmän aikaa.",
    "Venäläisessä manikyyrissä lakka viedään **aivan kynsinauhan reunaan asti**, joten kasvu näyttää siistiltä pidempään.",
    "Hygienian osalta **molemmat ovat puhtaita**, kun välineet steriloidaan oikein jokaisen asiakkaan jälkeen.",
    "Ensimmäinen kerta tai haluat hellävaraista? Valitse klassinen. Teetkö geelilakkauksen säännöllisesti ja haluat tarkan reunan? Valitse venäläinen.",
  ],
  intro: [
    "Venäläinen manikyyri ja klassinen manikyyri eroavat siinä, miten kynsien ympäryksen iho siistitään ennen lakkausta. Molemmista saa siistit kynnet, mutta tie on eri: toisessa käytetään lämmintä vettä ja pihtejä, toisessa työskennellään kuivana porakoneella. Ero näkyy kynsinauhan reunassa, salongissa vietetyssä ajassa ja siinä, miltä kynnet näyttävät muutaman viikon kuluttua.",
    "Artikkeli perustuu VaraaAi Academyn kurssin ”Moja Beauty: tyylin valinta, turvallisuus sekä käsien ja jalkojen hoito” oppituntiin ”Russian vs. klassinen manikyyri: mikä ero?”. Kurssi on lyhyitä asiakasvideoita helsinkiläiseltä Moja Beauty -salongilta. Kumpikaan tapa ei sovi kaikille; luettuasi tiedät, kumpi sopii sinun kynsillesi ja tottumuksillesi.",
  ],
  sections: [
    {
      id: "vertailu",
      title: "Venäläinen ja klassinen manikyyri rinnakkain",
      blocks: [
        {
          table: {
            head: ["", "Klassinen", "Venäläinen"],
            rows: [
              ["Tekniikka", "Liotus, työntö, leikkaus pihdeillä", "Ei liotusta, porakone ja pieni terä"],
              ["Kynsinauhan reuna", "Siisti, luonnollinen", "Erittäin tarkka ja siisti"],
              ["Aika", "Nopeampi", "Hitaampi, tarkempi"],
              ["Hygienia", "Puhdas, kun välineet steriloidaan", "Puhdas, kun välineet steriloidaan"],
              ["Kenelle", "Ensikertalaisille, hellävarainen hoito", "Säännölliseen geelilakkaukseen, tarkka reuna"],
            ],
          },
        },
        { p: "Kynsinauhojen käsittely on vain yksi hoidon vaihe. Sen jälkeen kummassakin voidaan viilata muoto ja lakata tavallisella lakalla tai geelillä." },
      ],
    },
    {
      id: "klassinen-manikyyri",
      title: "Klassinen manikyyri: liotus ja pihdit",
      blocks: [
        { p: "Klassinen manikyyri on useimmille tutuin. Sormenpäitä liotetaan lämpimässä vedessä muutaman minuutin, jotta iho pehmenee. Sen jälkeen kynsiteknikko työntää kynsinauhan taakse appelsiinipuutikulla tai työntimellä ja leikkaa kuolleen ihon ja kynsinauhan repeämät pihdeillä." },
        { img: { src: img("lam-da-kieu-classic-ngam-nuoc-va-kim-cat-da"), alt: "Asiakkaan sormet lämmintä vettä ja ruusun terälehtiä sisältävän kulhon yllä, kun mustiin hanskoihin pukeutunut kynsiteknikko pitelee appelsiinipuutikkua ja kynsinauhapihtejä kynnen vieressä", caption: "Klassinen: liotus pehmentää, sitten työntö ja leikkaus." } },
        { p: "Tuloksena on siisti ja luonnollinen kynsinauhan reuna. Koska jokaisen kynnen ympäri ei tarvitse käydä tarkasti porakoneella, klassinen manikyyri on yleensä nopeampi. Moni myös yksinkertaisesti nauttii lämpimästä liotuksesta." },
        { note: "Kynsi imee vettä ja turpoaa hieman. Jos liotuksen jälkeen lakataan geelillä, kynsiteknikko antaa kynsien kuivua kunnolla, jotta geeli tarttuu hyvin. [Geelilakkaus vaihe vaiheelta](lesson:son-gel) kertoo miksi.", kind: "info", title: "Liotus ja geeli" },
      ],
    },
    {
      id: "venalainen-manikyyri",
      title: "Venäläinen manikyyri: kuivana porakoneella",
      blocks: [
        { p: "Venäläinen manikyyri, englanniksi Russian manicure, tehdään täysin kuivana ilman liotusta. Kynsiteknikko käyttää porakonetta, eli sähköistä käsikappaletta hyvin pienillä terillä, jotka ovat usein liekin- tai pallonmuotoisia. Niillä nostetaan ja poistetaan kuollut iho, joka on aivan kynnen reunassa. Moni kynsiteknikko poistaa nostetun ihon lopuksi pienillä pihdeillä." },
        { p: "Koska iho puhdistetaan aivan kynnen reunaan asti, lakka voidaan levittää hyvin lähelle kynsinauhaa. Työ vaatii taitoa ja kärsivällisyyttä, joten venäläinen manikyyri kestää yleensä pidempään kuin klassinen." },
        { note: "Porakoneen käydessä sormenpäässä voi tuntua kevyttä värinää tai lämpöä. Jos jokin kirvelee tai tuntuu epämukavalta, sano heti, niin kynsiteknikko säätää nopeutta tai painetta.", kind: "tip", title: "Miltä se tuntuu" },
      ],
    },
    {
      id: "kynsinauhan-reuna",
      title: "Kynsinauhan reuna hoitopäivänä ja muutaman viikon päästä",
      blocks: [
        { p: "Klassinen manikyyri jättää siistin ja luonnollisen reunan. Väri päättyy pienen matkan päähän ihosta, mikä näyttää pehmeältä ja sopii lyhyille kynsille, vaaleille sävyille ja läpikuultaville lakoille." },
        { img: { src: img("mong-tu-nhien-vien-da-gon-sau-manicure-classic"), alt: "Käsi valkoisen pyyhkeen päällä, lyhyissä pyöreissä kynsissä läpikuultava maidonvaaleanpunainen lakka ja siistit, luonnolliset kynsinauhat", caption: "Klassinen: siisti, luonnollinen reuna." } },
        { p: "Venäläisessä manikyyrissä väri viedään aivan kynsinauhaan asti. Kun kynsi kasvaa, tyveen jäävä rako näkyy hitaammin, joten kynnet näyttävät siisteiltä pidempään. Siksi moni säännöllisesti geelilakkauksessa käyvä, etenkin tummien sävyjen ystävä, valitsee sen." },
        { img: { src: img("mong-gel-do-son-sat-vien-da-sau-russian-manicure"), alt: "Lähikuva kiiltävistä kirsikanpunaisista geelikynsistä, joissa väri ulottuu aivan siistiin kynsinauhan reunaan, käsi valkoisen pyyhkeen päällä", caption: "Venäläinen: väri kynsinauhaan asti, kasvu pysyy siistinä." } },
      ],
    },
    {
      id: "kumpi-on-puhtaampi",
      title: "Kumpi on puhtaampi?",
      blocks: [
        { p: "Lyhyt vastaus: molemmat, kun välineet steriloidaan oikein jokaisen asiakkaan jälkeen. Käytettiinpä pihtejä tai porakonetta, ratkaisevaa on, miten salonki käsittelee välineensä asiakkaiden välillä." },
        {
          ul: [
            "Pihdit, työntimet ja metalliset terät puhdistetaan, desinfioidaan ja steriloidaan jokaisen asiakkaan jälkeen.",
            "Paperiviilat, hiomapalat sekä kertakäyttöiset terät ja hiomahatut ovat jokaiselle asiakkaalle uudet.",
            "Salongilta saa aina kysyä, miten välineet puhdistetaan; asiansa osaava salonki kertoo mielellään.",
          ],
        },
        { p: "Koko rutiini on kuvattu artikkelissa [kauneushoitolan välinehuolto](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "kumpi-sopii-sinulle",
      title: "Kumpi sopii sinulle",
      blocks: [
        {
          ul: [
            "**Valitse klassinen**, jos tämä on ensimmäinen manikyyrisi, pidät hellävaraisesta hoidosta tai haluat nopeamman käynnin.",
            "**Valitse venäläinen**, jos käyt geelilakkauksessa säännöllisesti, pidät tummista sävyistä ja haluat tarkan reunan, joka pysyy siistinä käyntien välillä.",
          ],
        },
        { p: "Valitsitpa kumman tahansa, kerro kynsiteknikolle etukäteen, jos kynsien ympäryksen iho on rikki, turvoksissa tai arka. Jos haluat tietää, mitä kynsinauhojen jälkeen tapahtuu, [geelikynsien kerrokset](lesson:giai-phau-mong-gel) käy jokaisen kerroksen läpi." },
        { p: "Etkö osaa valita? Moja Beauty neuvoo paikan päällä, kun kynsiteknikko on nähnyt kyntesi ja ihosi. Voit [varata ajan Moja Beautyyn](/b/moja-beauty) VaraaAissa: valitse palvelu, valitse aika, valmis." },
      ],
    },
  ],
  faq: [
    {
      q: "Mikä on venäläinen manikyyri?",
      a: "Venäläinen manikyyri (Russian manicure) on kuivamanikyyri ilman liotusta. Kynsiteknikko poistaa kuolleen ihon aivan kynnen reunasta porakoneella ja pienellä terällä, joten lakka voidaan viedä hyvin lähelle kynsinauhaa.",
    },
    {
      q: "Mikä ero on venäläisellä ja klassisella manikyyrillä?",
      a: "Klassisessa kädet liotetaan ja ylimääräinen kynsinauha leikataan pihdeillä, jolloin reuna on siisti ja luonnollinen ja hoito nopeampi. Venäläinen tehdään kuivana porakoneella, reuna on erittäin tarkka, ja hoito kestää pidempään.",
    },
    {
      q: "Kumpi on hygieenisempi, pihdit vai porakone?",
      a: "Molemmat ovat puhtaita, kun välineet steriloidaan oikein jokaisen asiakkaan jälkeen. Ratkaisevaa on, miten salonki käsittelee välineensä asiakkaiden välillä.",
    },
    {
      q: "Sattuuko venäläinen manikyyri?",
      a: "Sormenpäässä voi tuntua kevyttä värinää tai lämpöä porakoneen käydessä. Jos jokin kirvelee tai tuntuu epämukavalta, kerro heti, niin kynsiteknikko säätää.",
    },
    {
      q: "Kumpi kannattaa valita ensimmäiseksi manikyyriksi?",
      a: "Ensimmäiseen manikyyriin tai jos pidät hellävaraisesta hoidosta, klassinen on mukava valinta. Kun käyt geelilakkauksessa säännöllisesti ja haluat tarkan reunan, voit kokeilla venäläistä.",
    },
    {
      q: "Miksi venäläinen manikyyri näyttää siistiltä pidempään?",
      a: "Koska väri viedään aivan kynsinauhaan asti. Kun kynsi kasvaa, tyven rako näkyy hitaammin, ja kynnet näyttävät siisteiltä pidempään käyntien välillä.",
    },
  ],
  related: ["giai-phau-mong-gel", "cham-soc-mong-co-ban", "son-gel", "ve-sinh-dung-cu", "den-uv-da-tay"],
};

export default article;
