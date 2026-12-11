import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/den-uv-da-tay/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "geelilamppu-uv-sateily",
  lesson: "den-uv-da-tay",
  category: "tips",
  title: "Geelilamppu ja UV-säteily: neljä väitettä käsien ihosta, totta vai tarua",
  metaTitle: "Geelilamppu ja UV-säteily: säteileekö LED-lamppu UVA:ta?",
  metaDescription:
    "LED-geelilamppukin säteilee UVA-valoa. Kuinka kauan geeli kovetetaan, miten aurinkovoide tai sormettomat hanskat suojaavat kättä ja miten iho pysyy pehmeänä.",
  keyword: "geelilamppu UV-säteily",
  keywords: ["säteileekö LED-lamppu UV-valoa", "aurinkovoide ennen geelilakkausta", "sormettomat UV-hanskat", "geelin kovetusaika", "pidempi kovetus kestävämpi geeli", "kädet kuivuvat geelilakkauksesta"],
  excerpt: "Neljä väitettä geelilampusta ja käsien ihosta: onko LED-lampussa UV-valoa, onko aurinkovoide turhaa, kestääkö geeli pidempään pidemmällä kovetuksella ja auttaako kosteutus.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("hai-ban-tay-son-gel-do-trong-den-led"),
    alt: "Kaksi kättä punertavine geelikynsineen hehkuvan valkoisen LED-geelilampun sisällä kynsipöydällä",
  },
  takeaways: [
    "Myös LED-kynsilamppu **säteilee UVA-valoa**, se vain kovettaa nopeammin kuin vanhemmat UV-lamput.",
    "Jos haluat suojata kätesi, **laajakirjoinen aurinkovoide** kämmenselkiin tai **sormettomat hanskat** ovat helppo tapa.",
    "**Valmistajan ohjeaika** riittää; pidempi kovetus ei tee geelistä kestävämpää.",
    "Käsivoide ja kynsinauhaöljy joka päivä pitävät ihon pehmeämpänä, kun teet kynnet usein.",
    "Jos huomaat iholla oudon läiskän, kysy **ihotautilääkäriltä**. Kynsiteknikko ei voi arvioida ihomuutoksia.",
  ],
  intro: [
    "Geelilamppu ja UV-säteily puhuttavat monia, jotka käyvät geelilakkauksessa säännöllisesti. Kysymyksiä tulee yleensä useampi: onko LED-lampussa UV-valoa, kannattaako aurinkovoidetta käyttää ja kestäisikö geeli pidempään, jos lampussa pitäisi kättä hetken kauemmin? Puolitotuuksia on liikkeellä paljon, joten käymme väitteet läpi yksi kerrallaan.",
    "Artikkeli perustuu VaraaAi Academyn kurssin ”Moja Beauty: tyylin valinta, turvallisuus sekä käsien ja jalkojen hoito” oppituntiin ”Geelilamppu ja käsien iho: totta vai tarua?”. Kurssi on lyhyitä asiakasvideoita helsinkiläiseltä Moja Beauty -salongilta. Artikkeli ei ole lääketieteellinen neuvo; omaa ihoasi koskevissa kysymyksissä oikea taho on ihotautilääkäri.",
  ],
  sections: [
    {
      id: "led-lamppu-ja-uv",
      title: "Väite 1: ”LED-geelilampussa ei ole UV-valoa”: tarua",
      blocks: [
        { p: "Moni olettaa, että LED tarkoittaa, ettei UV-valoa ole. LED kertoo kuitenkin vain valonlähteestä. Kynsien LED-lamppukin säteilee UVA-valoa, koska juuri sitä geeli tarvitsee kovettuakseen. Ero on siinä, että LED-lamppu kohdistaa valon niille aallonpituuksille, joihin geeli reagoi, joten jokainen kerros kovettuu nopeammin." },
        { img: { src: img("den-led-ho-gel-phat-anh-sang-tim-xanh"), alt: "Käsi vaaleanpunaisine geelikynsineen valkoisen LED-lampun sisällä, joka hehkuu sinivioletisti siistillä kynsipöydällä", caption: "Kynsien LED-lampun valossa on UVA-säteilyä." } },
        {
          table: {
            head: ["", "LED-lamppu", "Vanhempi UV-lamppu"],
            rows: [
              ["Säteilee UVA-valoa", "Kyllä", "Kyllä"],
              ["Tyypillinen kovetusaika", "Noin 30–60 sekuntia kerrokselta", "Noin 2 minuuttia kerrokselta"],
              ["Sopii", "LED-lampuille tehdyille geeleille", "UV-lampuille tehdyille geeleille"],
            ],
          },
        },
        { note: "Taulukon ajat ovat vain suuntaa antavia. Oikea aika on se, jonka geelin valmistaja ilmoittaa omalle lampputyypilleen.", kind: "info" },
      ],
    },
    {
      id: "aurinkovoide-ja-hanskat",
      title: "Väite 2: ”Aurinkovoide käsiin ennen kynsihoitoa on turhaa”: tarua",
      blocks: [
        { p: "Jos haluat suojata käsiesi ihoa lampussa olon ajaksi, siihen on kaksi helppoa tapaa. Kumpi tahansa käy." },
        { img: { src: img("thoa-kem-chong-nang-len-mu-ban-tay"), alt: "Käsi levittää valkoista aurinkovoidetta toisen käden selkään, ja pöydällä on valkoinen voideputkilo", caption: "Laajakirjoinen aurinkovoide kämmenselkiin ja sormiin." } },
        {
          ul: [
            "**Laajakirjoinen aurinkovoide:** pakkauksessa mainitaan suoja sekä UVA- että UVB-säteilyltä. Levitä sitä kämmenselkiin ja sormiin ennen kuin tulet salonkiin, jotta se ehtii imeytyä.",
            "**Sormettomat hanskat:** UV-suojaavat hanskat, joista jäävät näkyviin vain kynnet. Jos sinulla on sellaiset, ota ne mukaan; kynsiteknikko työskentelee normaalisti.",
          ],
        },
        { note: "Voide kynnen pinnalla heikentää geelin tarttumista. Siitä ei ole haittaa, koska kynsiteknikko puhdistaa kynnet esikäsittelyssä, mutta vältä paksua kerrosta itse kynsillä.", kind: "tip", title: "Voide pois kynsiltä" },
      ],
    },
    {
      id: "kovetusaika",
      title: "Väite 3: ”Mitä pidempään kovetat, sitä kestävämpi geeli”: tarua",
      blocks: [
        { p: "Geeli kovettuu, kun se on saanut riittävästi valoa valmistajan testaaman ajan. Tuo aika riittää. Käden pitäminen lampussa pidempään ei saa geeliä tarttumaan paremmin eikä kiiltämään kauemmin." },
        { img: { src: img("bam-nut-hen-gio-tren-den-ho-gel"), alt: "Sormi painaa valkoisen geelilampun ajastinnappia, ja toinen käsi nudeine geelikynsineen odottaa vieressä", caption: "Kovetusaika valmistajan ohjeen mukaan." } },
        { p: "Geelin kestävyys syntyy muualla: huolellisesta esikäsittelystä, ohuista kerroksista ja suljetusta kärjestä. [Geelikynsien kerrokset](lesson:giai-phau-mong-gel) käy vaiheet läpi." },
        { p: "Liian lyhyt kovetus on se oikea ongelma: kovettumaton geeli irtoaa helposti, ja iholle joutunut kovettumaton geeli voi ärsyttää ihoa. Oireista ja ennaltaehkäisystä kerrotaan artikkelissa [geeliallergia](lesson:di-ung-hoa-chat)." },
        { note: "Jotkin geelit lämpenevät kovettuessaan, joten voit tuntea polttelua muutaman sekunnin ajan. Kerro kynsiteknikolle: hän voi antaa sinun ottaa käden hetkeksi pois ja jatkaa sitten kovetusta tai käyttää lampun hidasta käynnistystä, jos sellainen on.", kind: "tip", title: "Jos lampussa kuumottaa" },
      ],
    },
    {
      id: "kosteutus",
      title: "Väite 4: ”Käsien ja kynsinauhojen kosteutus vähentää kuivumista”: totta",
      blocks: [
        { p: "Säännölliset kynsihoidot tarkoittavat paljon käsienpesua, alkoholipyyhkeitä ja geelin poistossa asetonia. Kynsien ympäryksen iho kuivuu ja kynsinauhat repeilevät helpommin. Käsivoide ja kynsinauhaöljy joka päivä pitävät ihon pehmeämpänä." },
        { img: { src: img("xoa-dau-duong-vien-mong-va-kem-tay"), alt: "Kaksi kättä kiiltävine nudeine geelikynsineen hieroo öljyä sormiin, vieressä ruskea lasipullo ja pipetti pellavaliinalla", caption: "Kynsinauhaöljy ja käsivoide joka päivä." } },
        {
          ul: [
            "Tiputa pisara kynsinauhaöljyä jokaisen kynnen ympärille ja hiero se ihoon, mieluiten illalla.",
            "Käytä käsivoidetta käsienpesun jälkeen, etenkin talvella, kun ilma on kuivaa.",
            "Käytä hanskoja tiskatessa ja siivotessa.",
          ],
        },
        { p: "Suomen talvi kuivattaa käsiä tavallista nopeammin. [Kynsien ja ripsien talvihoito](lesson:mi-mong-mua-dong) antaa lisää pieniä vinkkejä." },
      ],
    },
    {
      id: "milloin-ihotautilaakariin",
      title: "Milloin kysyä ihotautilääkäriltä",
      blocks: [
        { p: "Kynsiteknikko näkee kätesi jokaisella käynnillä, mutta hän ei ole lääkäri eikä voi arvioida ihomuutoksia. Jos huomaat käsissäsi oudon läiskän, väriä tai muotoa muuttavan luomen tai jotain muuta, mikä mietityttää, kysy ihotautilääkäriltä." },
        { note: "Jos käsien iho on rikki, tulehtunut tai hoidossa, kerro siitä kynsiteknikolle ennen käyntiä. Joskus on parempi odottaa, että iho paranee.", kind: "warn", title: "Kun iho tarvitsee taukoa" },
        { p: "Muuten geelilakkaus voi olla rento hetki: valitse väri ja muoto ja ota aurinkovoide tai sormettomat hanskat mukaan, jos haluat. Voit [varata ajan Moja Beautyyn](/b/moja-beauty) VaraaAissa ja kysyä kynsiteknikolta salongin käyttämän geelin kovetusaikaa." },
      ],
    },
  ],
  faq: [
    {
      q: "Säteileekö LED-geelilamppu UV-valoa?",
      a: "Kyllä. Kynsien LED-lamppukin säteilee UVA-valoa, koska geeli tarvitsee sitä kovettuakseen. LED-lamppu vain kovettaa nopeammin kuin vanhemmat UV-lamput.",
    },
    {
      q: "Kannattaako aurinkovoidetta käyttää ennen geelilakkausta?",
      a: "Jos haluat suojata kätesi, laajakirjoinen aurinkovoide kämmenselkiin ja sormiin on helppo tapa. Vältä paksua kerrosta kynsillä; kynsiteknikko puhdistaa ne ennen geeliä.",
    },
    {
      q: "Mitä ovat sormettomat UV-hanskat?",
      a: "UV-suojaavat hanskat, jotka peittävät kämmenselän ja sormet mutta jättävät kynnet näkyviin. Voit tuoda omat hanskat salonkiin, ja kynsiteknikko levittää ja kovettaa geelin normaalisti.",
    },
    {
      q: "Kuinka kauan geelilakkaa kovetetaan?",
      a: "Sen ajan, jonka valmistaja ilmoittaa omalle lampputyypilleen, LED-lampussa usein noin 30–60 sekuntia kerrokselta. Pidempi kovetus ei tee geelistä kestävämpää, mutta liian lyhyt saa sen irtoamaan.",
    },
    {
      q: "Onko geelilamppu haitallinen iholle?",
      a: "Geelilamput, myös LED-lamput, säteilevät UVA-valoa. Jos haluat suojata kätesi, laajakirjoinen aurinkovoide tai sormettomat hanskat ovat helppoja keinoja. Omaa ihoasi koskevissa kysymyksissä tai jos huomaat oudon läiskän, kysy ihotautilääkäriltä.",
    },
    {
      q: "Kädet kuivuvat säännöllisistä geelilakkauksista. Mikä auttaa?",
      a: "Käsivoide käsienpesun jälkeen ja kynsinauhaöljy joka päivä. Myös hanskat tiskatessa ja siivotessa auttavat.",
    },
  ],
  related: ["giai-phau-mong-gel", "son-gel", "di-ung-hoa-chat", "mi-mong-mua-dong", "mong-co-can-tho"],
};

export default article;
