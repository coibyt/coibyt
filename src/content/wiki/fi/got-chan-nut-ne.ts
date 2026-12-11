import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/got-chan-nut-ne/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "halkeilevat-kantapaat",
  lesson: "got-chan-nut-ne",
  category: "tips",
  title: "Halkeilevat kantapäät talvella: kotihoito joka ilta ja jalkahoito säännöllisesti",
  metaTitle: "Halkeilevat kantapäät: kotihoito ja jalkahoito salongissa",
  metaDescription:
    "Halkeilevat kantapäät talvella: voide ja puuvillasukat joka ilta, säännöllinen jalkahoito, miksi ei partaterää ja milloin kääntyä jalkahoitajan puoleen.",
  keyword: "halkeilevat kantapäät",
  keywords: ["kuivat kantapäät talvella", "kantapäiden hoito kotona", "jalkavoide ja sukat yöksi", "kantapäiden höylääminen partaterällä", "kuinka usein jalkahoitoon", "milloin jalkahoitajalle"],
  excerpt: "Kuivat, halkeilevat kantapäät pehmenevät nopeimmin, kun yhdistät kaksi asiaa: pienen iltahoidon kotona ja säännöllisen jalkahoidon salongissa. Lisäksi kaksi asiaa, joita kannattaa välttää.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("thoa-kem-duong-got-chan-o-nha-buoi-toi"),
    alt: "Neuleasuinen nainen istuu sohvalla ja levittää paksun kerroksen valkoista voidetta kantapäähänsä, taustalla käsinojalla valkoiset puuvillasukat",
  },
  takeaways: [
    "**Kotona joka ilta:** täyteläistä voidetta kantapäihin ja puuvillasukat jalkaan yöksi.",
    "**Salongissa säännöllisesti,** esimerkiksi kerran kuussa: paksu iho viilataan turvallisesti, sitten naamio ja hieronta.",
    "**Älä höylää kantapäitä partaterällä:** se voi aiheuttaa haavoja ja syvempiä halkeamia.",
    "**Älä unohda kosteutusta** hoidon jälkeen, muuten kantapäät kuivuvat nopeasti uudelleen.",
    "**Syvät, kipeät, verta vuotavat, turvonneet tai punoittavat** halkeamat: käänny jalkahoitajan tai lääkärin puoleen.",
  ],
  intro: [
    "Halkeilevat kantapäät ovat monelle tuttu talvivaiva: kantapään iho kovettuu ja kuivuu, reunoihin tulee pieniä halkeamia ja karhea iho tarttuu sukkiin. Usein valitaan vain toinen keino, joko kotihoito tai satunnainen käynti jalkahoidossa. Ne hoitavat kuitenkin eri asioita, ja yhdessä ne toimivat parhaiten.",
    "Artikkeli perustuu VaraaAi Academyn kurssin ”Moja Beauty: tyylin valinta, turvallisuus sekä käsien ja jalkojen hoito” oppituntiin ”Halkeilevat kantapäät: kotihoito ja jalkahoito salongissa”. Kurssi on lyhyitä videoita helsinkiläiseltä Moja Beauty -salongilta. Luettuasi tiedät, mitä tehdä joka ilta, mitä salongissa tehdään kantapäille, mitä kannattaa välttää ja mistä merkeistä tunnistaa, että on aika kääntyä ammattilaisen puoleen.",
  ],
  sections: [
    {
      id: "miksi-kantapaat-halkeilevat",
      title: "Miksi kantapäät halkeilevat talvella",
      blocks: [
        { p: "Kantapää kantaa koko kehon painon joka askeleella, joten sen iho on paksumpaa kuin missään muualla. Kun kosteutta on tarpeeksi, paksukin iho pysyy joustavana. Kuivuessaan se jäykistyy. Aina kun astut, kantapää levenee hieman, eikä jäykkä iho veny mukana, vaan halkeaa reunasta." },
        { p: "Talvi kuivattaa ihoa nopeammin: kengät ovat jalassa koko päivän ja lämmitetty sisäilma on kuivaa. Mitä paksumpi kuiva kerros on, sitä helpommin se halkeilee. Siksi kantapäiden hoidossa on kaksi osaa: päivittäinen kosteutus ja paksun kerroksen turvallinen ohentaminen aika ajoin." },
      ],
    },
    {
      id: "kotona-ja-salongissa",
      title: "Kotona ja salongissa: kummallakin oma tehtävänsä",
      blocks: [
        {
          table: {
            head: ["", "Kotona", "Salongissa"],
            rows: [
              ["Kuinka usein", "Joka ilta", "Säännöllisesti, esim. kerran kuussa"],
              ["Mitä tehdään", "Täyteläinen voide, puuvillasukat yöksi", "Paksu iho viilataan, naamio, hieronta"],
              ["Älä tee näin", "Höylää kantapäitä partaterällä", "Unohda kosteutus hoidon jälkeen"],
            ],
          },
        },
        { p: "Kotihoito on kosteutusta: pieni tehtävä joka päivä. Salongissa hoidetaan paksu iho, mihin tarvitaan oikeat välineet ja harjaantunut käsi, joten se tehdään muutaman viikon välein. Pelkkä voide ei pääse kunnolla paksun kovettuman läpi, eikä pelkkä salonkikäynti kanna pitkälle, jos kantapäät eivät saa voidetta sen jälkeen." },
        { img: { src: img("dua-lop-da-day-o-got-chan-tai-tiem"), alt: "Mustiin nitriilikäsineisiin pukeutunut hoitaja pitelee asiakkaan nilkkaa ja viilaa kantapäätä metallisella jalkaraspilla, jalka pyyhkeellä peitetyllä jalkatuella valoisassa salongissa", caption: "Salongissa kantapään paksu iho viilataan vähitellen ja turvallisesti." } },
      ],
    },
    {
      id: "mita-salongissa-tehdaan",
      title: "Mitä jalkahoidossa tehdään kantapäille",
      blocks: [
        { p: "Spa-jalkahoito alkaa yleensä jalkakylvyllä, joka pehmentää ihoa. Sen jälkeen hoitaja viilaa kantapäiden paksua ihoa jalkaraspilla vähän kerrallaan ja lopettaa, kun pinta on sileä. Tavoite ei ole vauvanpehmeä kantapää, vaan ylimääräisen kovettuman poistaminen, koska juuri se repii kantapään reunaa auki." },
        { p: "Seuraavaksi vuorossa ovat kosteuttava naamio ja hieronta. Naamio auttaa juuri silotettua ihoa pitämään kosteutensa, ja hieronta rentouttaa jalat. Tunnin hoidon vaiheet käydään läpi artikkelissa [jalkahoito talvella](lesson:pedicure-mua-dong)." },
        { img: { src: img("massage-kem-duong-vao-got-chan-mem"), alt: "Vaaleaan käsineeseen pukeutunut käsi hieroo voidetta asiakkaan pehmeään, kosteana hehkuvaan kantapäähän jalan levätessä valkoisella pyyhkeellä" } },
        { p: "Kuinka usein? Oppitunti ehdottaa säännöllisiä käyntejä, esimerkiksi kerran kuussa. Jos kantapäät ovat hyvin kuivat, hoitaja voi ehdottaa toista väliä nähtyään ne." },
      ],
    },
    {
      id: "ala-tee-nain",
      title: "Kaksi asiaa, joita kannattaa välttää",
      blocks: [
        { h3: "Kantapäiden höylääminen partaterällä" },
        { p: "Partaterä leikkaa nopeasti, eikä ole helppo tietää, kuinka syvälle on menty. Yksi lipsahdus, ja iho on rikki. Ohueksi tai rikki leikattu kohta voi halkeilla entistä syvemmin. Jos haluat hoitaa kantapäitä itse, käytä vain jalkaraspia kevyin ottein kuivalle iholle." },
        { h3: "Kosteutuksen unohtaminen hoidon jälkeen" },
        { p: "Viilauksen jälkeen esiin tullut iho on ohuempaa ja menettää kosteutta nopeasti. Ilman voidetta kantapäät ovat muutamassa päivässä taas karheat. Voide heti hoidon jälkeen ja sitten joka ilta pitää tuloksen." },
        { note: "Älä myöskään nypi tai revi irtoavia kuivan ihon palasia. Ne voivat repiä mukanaan tervettä ihoa ja jättää kohdan aristamaan.", kind: "tip" },
      ],
    },
    {
      id: "milloin-ammattilaiselle",
      title: "Milloin kääntyä ammattilaisen puoleen",
      blocks: [
        { p: "Kauneushoitolan jalkahoito on tarkoitettu kuiville, karheille tai lievästi halkeileville kantapäille, kun iho on muuten terve. Jotkin merkit kertovat, ettei kyse ole enää kauneudenhoidosta:" },
        {
          ul: [
            "Halkeamat ovat syviä tai kipeitä kävellessä.",
            "Halkeamat vuotavat verta.",
            "Halkeaman ympäristö turpoaa tai punoittaa.",
          ],
        },
        { note: "Jos huomaat jonkin näistä merkeistä, käänny jalkahoitajan tai lääkärin puoleen. Jalkahoitaja on nimikesuojattu terveydenhuollon ammattihenkilö. Jos sinulla on diabetes tai jalkojen verenkierto on heikko, kysy ammattilaiselta ennen kuin hoidat jalkojasi kotona, myös ennen kantapäiden viilaamista.", kind: "warn", title: "Ammattilaisen tehtävä" },
        { p: "Jos kantapäissä näkyy näitä merkkejä, kun tulet jalkahoitoon, kokenut hoitaja ehdottaa, että käyt ensin ammattilaisella sen sijaan, että hoitoa jatketaan. Se on oikea ratkaisu, sillä kauneushoitola ei hoida sairauksia." },
      ],
    },
    {
      id: "ajanvaraus",
      title: "Ajanvaraus jalkahoitoon",
      blocks: [
        { p: "Moja Beautyssa on tarjolla Spa-jalkahoito (60 min) Kampin, Hakaniemen ja Sörnäisten toimipisteissä Helsingissä. Voit [varata ajan Moja Beautyyn](/b/moja-beauty) VaraaAissa: valitse palvelu, valitse aika, valmis. Jos haluat pitää myös kädet ja kynnet kunnossa pakkasella, lue [kynnet ja ripset talvella](lesson:mi-mong-mua-dong)." },
      ],
    },
  ],
  howTo: {
    title: "Halkeilevien kantapäiden iltahoito kotona",
    id: "kantapaiden-iltahoito",
    lead: "Viisi minuuttia ennen nukkumaanmenoa, joka ilta.",
    supplies: ["Täyteläinen jalkavoide", "Puhtaat puuvillasukat", "Pyyhe"],
    steps: [
      { name: "Kuivaa jalat", text: "Suihkun tai jalkojen pesun jälkeen kuivaa jalat huolellisesti, myös varpaanvälit." },
      { name: "Levitä täyteläistä voidetta kantapäihin", text: "Ota voidetta niin paljon, että se peittää kantapäät ja erityisesti niiden reunat, joista halkeamat yleensä alkavat. Paksu voide pysyy iholla pidempään kuin kevyt emulsio." },
      { name: "Hiero voide ihoon", text: "Hiero kevyesti pienin pyörivin liikkein kantapäätä ja jalkapohjaa noin minuutin ajan. Hankaamista ei tarvita." },
      { name: "Puuvillasukat yöksi", text: "Vedä jalkaan puhtaat puuvillasukat ja mene nukkumaan. Sukat pitävät voiteen iholla eivätkä lakanoissa, ja jalat pysyvät lämpiminä koko yön.", image: { src: img("di-tat-cotton-qua-dem-sau-khi-thoa-kem"), alt: "Jalat valkoisissa ribbineulotuissa puuvillasukissa kermanvärisen neulepeiton päällä, vieressä jalkavoidetuubi lämpimässä yölampun valossa" } },
    ],
    after: "kotona-ja-salongissa",
  },
  faq: [
    {
      q: "Miksi kantapäät halkeilevat talvella?",
      a: "Kantapään iho on paksua ja kantaa kehon painon. Umpikengät ja kuiva, lämmitetty sisäilma kuivattavat sitä, paksu kerros jäykistyy, ja kun kantapää levenee askeleella, jäykkä iho halkeaa reunasta.",
    },
    {
      q: "Miten halkeilevia kantapäitä hoidetaan kotona?",
      a: "Kuivaa jalat joka ilta, levitä täyteläistä voidetta kantapäihin, hiero se ihoon ja vedä puuvillasukat jalkaan yöksi. Säännöllisyys on tärkeämpää kuin kallis voide.",
    },
    {
      q: "Voiko kantapäitä höylätä partaterällä?",
      a: "Ei kannata. Partaterä voi helposti haavoittaa ihoa ja syventää halkeamia. Kotona käytä vain jalkaraspia kevyin ottein ja jätä paksu kovettuma salongin hoitajalle.",
    },
    {
      q: "Kuinka usein jalkahoidossa kannattaa käydä kuivien kantapäiden takia?",
      a: "Säännöllisesti, esimerkiksi kerran kuussa, ja välillä iltahoito kotona. Hoitaja voi ehdottaa toista väliä kantapäidesi kunnon mukaan.",
    },
    {
      q: "Milloin halkeilevien kantapäiden kanssa pitää mennä jalkahoitajalle?",
      a: "Kun halkeamat ovat syviä, kipeitä, vuotavat verta, turpoavat tai punoittavat. Silloin käänny jalkahoitajan tai lääkärin puoleen kauneushoitolan sijaan.",
    },
    {
      q: "Minulla on diabetes. Miten hoidan kantapäitäni?",
      a: "Kysy jalkahoitajalta tai lääkäriltä ennen kuin hoidat jalkojasi kotona, myös ennen kantapäiden viilaamista, ja kerro diabeteksesta salongille ajanvarauksen yhteydessä.",
    },
  ],
  related: ["pedicure-mua-dong", "mi-mong-mua-dong", "dau-duong-vien-mong", "spa-tay-chan-hieu-dung"],
};

export default article;
