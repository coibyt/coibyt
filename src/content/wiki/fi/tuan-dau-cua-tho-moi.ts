import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tuan-dau-cua-tho-moi/${name}.webp`;
const shot = (name: string) => `/wiki/tuan-dau-cua-tho-moi/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "uuden-tyontekijan-perehdytys-salongissa",
  lesson: "tuan-dau-cua-tho-moi",
  category: "salon",
  title: "Uuden työntekijän perehdytys salongissa: viisi päivää, yksi pääasia päivässä",
  metaTitle: "Uuden työntekijän perehdytys salongissa: 5 päivää",
  metaDescription:
    "Uuden työntekijän perehdytys mahtuu yhdelle sivulle: viisi päivää, yksi pääasia päivässä. Mukana ensimmäisen päivän muistilista ja esimerkki aikataulusta.",
  keyword: "uuden työntekijän perehdytys",
  keywords: ["perehdytyssuunnitelma salonkiin", "kynsiteknikon ensimmäinen viikko", "perehdytys muistilista", "ensimmäinen työpäivä salongissa", "uusi tekijä salongissa"],
  excerpt: "”Istu siihen ja katso muita” ei ole hyvä ensimmäinen työpäivä. Kun joka päivällä on yksi pääasia, uusi tekijä tietää aamulla, mitä hän tekee.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-tuan-dau-cua-tho-moi"),
    alt: "Piirroskuva: vasemmalla uusi tekijä keltaisessa hiuspannassa pitää kansiota, oikealla salongin omistaja viininpunaisessa paidassa esittelee työkaverin",
  },
  takeaways: [
    "Kirjoita suunnitelma **ennen** ensimmäistä aamua. Yksi pääasia päivässä riittää.",
    "Ensimmäisenä päivänä opetellaan paikat: pyyhkeet, välineiden pesu, ruokatauko.",
    "Nimeä **yksi ihminen**, jolta uusi tekijä kysyy. ”Kysy keneltä vain” ei toimi.",
    "Kun hän saa omia asiakkaita, varaa jokaiselle **30 minuuttia lisää**.",
    "Päätä viikko 15 minuutin juttutuokioon: mikä oli helppoa, mikä vaikeaa, mitä seuraavaksi.",
  ],
  intro: [
    "Uuden työntekijän perehdytys siirtyy helposti huomiseen, koska tänään on kiire. Mutta kiireen takiahan hänet palkattiin. Niinpä uusi tekijä istuu tuolilla kädet sylissä ja yrittää näyttää hyödylliseltä.",
    "Tämä artikkeli kuuluu videoon ”Uuden tekijän ensimmäinen viikko: 5 päivän suunnitelma” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna, Lina ja Ella ovat keksittyjä hahmoja ja kellonajat ovat esimerkkejä. Muistilista ja neljännen päivän aikataulu on lisätty tähän käyttöösi.",
  ],
  sections: [
    {
      id: "pieleen-mennyt-aamu",
      title: "Näin ensimmäinen aamu menee pieleen",
      blocks: [
        { p: "On tiistaiaamu, Ellan ensimmäinen työpäivä. Salongissa on kiire, ja Hanna ehtii vain sanoa: ”Istu siihen ja katso, miten muut tekevät.” Puoliltapäivin Ella ei vieläkään tiedä, missä puhtaat pyyhkeet ovat. Kukaan ei ollut ilkeä. Neuvominen ei vain ollut kenenkään tehtävä." },
        { p: "Sitten Lina sanoo Hannalle: ”Kun minä aloitin, melkein lopetin ensimmäisen viikon takia.” Hanna ei ollut kuullut siitä aiemmin. Uusi tekijä valittaa harvoin. Hän menee kotiin, miettii, oliko hänestä mitään hyötyä, ja alkaa katsella muita ilmoituksia." },
        { p: "Olet jo nähnyt paljon vaivaa: kirjoittanut ilmoituksen, vastannut viesteihin ja pitänyt [haastattelun ja koetyön](lesson:phong-van-tho-nail). Jos tekijä lähtee ensimmäisellä viikolla, kaikki alkaa alusta. Siihen verrattuna yksi illalla kirjoitettu sivu on pieni työ." },
      ],
    },
    {
      id: "viiden-paivan-suunnitelma",
      title: "Viiden päivän suunnitelma",
      blocks: [
        { p: "Hanna kirjoittaa suunnitelman samana iltana. Salonki on kiinni sunnuntaina ja maanantaina, joten viisi työpäivää ovat tiistaista lauantaihin." },
        { img: { src: shot("lich-nam-ngay"), w: 900, h: 980, alt: "Videon kuva suunnitelmasta: päivä 1 tutustuminen, päivä 2 Linan vieressä, päivä 3 helpot kynnet, päivä 4 kolme omaa asiakasta, päivä 5 viisitoista minuuttia juttelua", caption: "Koko viikko viidellä rivillä." } },
        {
          table: {
            head: ["Päivä", "Pääasia", "Kuka auttaa", "Illalla uusi tekijä osaa"],
            rows: [
              ["1, tiistai", "Tutustuminen", "Hanna, ensimmäiset 20 minuuttia", "Löytää tavarat ja pestä välineet"],
              ["2, keskiviikko", "Linan vieressä", "Lina", "Tervehtiä ja kysyä asiakkaalta oikeat asiat"],
              ["3, torstai", "Helpot kynnet", "Lina tarkistaa", "Tehdä yhdet kynnet ja tietää, mitä parantaa"],
              ["4, perjantai", "Kolme omaa asiakasta", "Lina on lähellä", "Viedä päivän läpi ilman hätää"],
              ["5, lauantai", "15 minuuttia juttelua", "Hanna", "Kertoa, mitä ensi viikolla tehdään"],
            ],
          },
        },
        { p: "Viimeinen sarake on meidän lisäyksemme. Jos kolmantena päivänä ei synny yhtään hyvää työtä, toista päivä kolme. Siirry kolmeen asiakkaaseen vasta sen jälkeen." },
      ],
    },
    {
      id: "paivat-yksi-ja-kaksi",
      title: "Päivät 1 ja 2: ensin paikat, sitten ihmiset",
      blocks: [
        { p: "Ensimmäisenä päivänä Ella oppii, missä tavarat ovat, miten välineet pestään ja milloin on ruokatauko. Juuri näitä asioita uusi ei kehtaa kysyä, kun kaikilla on asiakas tuolissa." },
        { img: { src: shot("ngay-mot-lam-quen"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä päivästä, Tutustuminen: tavaroiden paikat, välineiden pesu ja ruokatauko", caption: "Ensimmäisenä päivänä ei tarvitse tehdä kynsiä." } },
        { p: "Kiertäkää salonki yhdessä. Aikaa menee noin 20 minuuttia:" },
        { ul: [
          "Puhtaat pyyhkeet, käytetyt pyyhkeet, käsineet, laput ja paperit.",
          "Mihin käytetyt välineet laitetaan, miten ne pestään ja desinfioidaan ja kuka vie ne takaisin.",
          "WC, naulakko, ruokapaikka ja taukojen ajat.",
          "Wifi, kalenterin lukeminen ja se, kuka vastaa puhelimeen.",
          "Ensiapulaukku ja se, kenet haetaan, jos asiakkaaseen sattuu tai hän on tyytymätön.",
          "Kaikkien nimet sekä se, keneltä tällä viikolla kysytään.",
        ] },
        { p: "Toisena päivänä Ella katselee taas, mutta nyt hänellä on tehtävä: miten Lina tervehtii asiakasta, ja mitä hän kysyy. Pyydä uutta tekijää kirjoittamaan muistiin kolme kysymystä, jotka Lina esittää aina. Käykää ne läpi päivän lopuksi. Esittele hänet asiakkaille nimeltä: ”Tässä on Ella, uusi tekijämme.”" },
      ],
    },
    {
      id: "paivat-kolme-ja-nelja",
      title: "Päivät 3 ja 4: yhdet kynnet, sitten kolme asiakasta",
      blocks: [
        { p: "Kolmantena päivänä Ella tekee helpot kynnet, ja Lina tarkistaa ne ennen kuin asiakas lähtee. Palaute tulee silloin, kun työ on vielä molempien edessä. Valitse rento asiakas ja kerro hänelle etukäteen, että Lina vilkaisee kynnet lopuksi." },
        { p: "Neljäntenä päivänä Ellalla on kolme omaa asiakasta, ja jokaiselle on varattu puoli tuntia lisää. Yhteensä se on 90 minuuttia. Jos työ kestää salongissasi yleensä 90 minuuttia, varaa uudelle tekijälle 120:" },
        { img: { src: shot("ngay-bon-ba-khach"), w: 900, h: 980, alt: "Videon kuva neljännestä päivästä: 3 omaa asiakasta, jokaiselle 30 min lisää", caption: "Kolme asiakasta, ja jokaiselle riittää aikaa." } },
        {
          table: {
            head: ["Aika (esimerkki)", "Mitä tehdään"],
            rows: [
              ["9.00–11.00", "Asiakas 1"],
              ["11.00–12.00", "Siivous ja ruokatauko"],
              ["12.00–14.00", "Asiakas 2"],
              ["14.00–14.30", "Tauko ja seuraavan tarjottimen valmistelu"],
              ["14.30–16.30", "Asiakas 3"],
              ["16.30–17.00", "Siivous ja kysymykset Linalle"],
            ],
          },
        },
        { p: "Menetät päivästä noin yhden varauksen. Vastineeksi kukaan ei odota, eikä Ellan tarvitse hosua. VaraaAissa jokaisella tekijällä on oma sarake [ajanvarauskalenterissa](lesson:lich-hen). Voit siis lisätä Ellalle pidemmät ajat itse, eivätkä muiden päivät muutu." },
        { note: "Perehdytysviikko on työtä. Palkka, koeaika ja työsopimus perustuvat sääntöihin, jotka vaihtelevat maittain. Suomessa vähimmäispalkat tulevat työehtosopimuksista. Sopikaa asiat kirjallisesti ennen ensimmäistä päivää ja kysy tarvittaessa kirjanpitäjältä.", kind: "info", title: "Ensimmäisen viikon palkka" },
      ],
    },
    {
      id: "paiva-viisi",
      title: "Päivä 5: istutaan vartiksi alas",
      blocks: [
        { p: "Kysy kolme asiaa: mikä oli helppoa, mikä vaikeaa ja mitä ensi viikolla tehdään. Odota sitten rauhassa. Ensimmäinen vastaus on usein ”ihan hyvin meni”. Varsinainen asia tulee vähän myöhemmin." },
        { img: { src: shot("ngay-nam-ngoi-lai"), w: 900, h: 980, alt: "Videon kuva viidennestä päivästä, 15 minuuttia juttelua: mikä oli helppoa, mikä vaikeaa, mitä ensi viikolla?", caption: "Kolme kysymystä ja viisitoista minuuttia." } },
        { p: "Jos vastaukset jäävät lyhyiksi, kysy tarkemmin: ”Missä kohdassa eilinen toinen asiakas jännitti eniten?” Kerro myös yksi asia, josta pidit: ”Kysyit pituudesta ennen viilausta. Tee niin jatkossakin.”" },
        { p: "Viikon lopussa Ella kysyy: ”Voinko ensi viikolla ottaa neljä asiakasta?” Sinun uusi tekijäsi voi tarvita vielä toisen viikon kolmella asiakkaalla. Sekin on hyvä, kun molemmat tietävät määrän ja sen, milloin se kasvaa. Sen jälkeen [asiakkaat jaetaan samoilla säännöillä](lesson:chia-khach-cho-tho) kuin muillekin." },
      ],
    },
  ],
  howTo: {
    title: "Valmistele viikko yhdessä illassa",
    id: "valmistele-viikko",
    after: "paiva-viisi",
    lead: "Tee nämä ennen kuin uusi tekijä tulee ovesta sisään.",
    steps: [
      { name: "Kirjoita viisi riviä", text: "Yksi pääasia joka päivälle. Kopioi taulukko ja sovita päivät omiin aukioloaikoihisi." },
      { name: "Pyydä joku neuvojaksi", text: "Kysy, älä määrää. Anna hänelle päivinä 2 ja 3 yksi asiakas vähemmän ja sovi mahdollisesta lisästä selvästi." },
      { name: "Varaa ajat kalenterista", text: "Laita helpot kynnet kolmannelle päivälle ja kolme pitkää aikaa neljännelle." },
      { name: "Kerro muille", text: "”Ella aloittaa tiistaina. Lina neuvoo häntä tämän viikon, ja auttakaa tekin, kun ehditte.”" },
      { name: "Tulosta suunnitelma hänelle", text: "Anna paperi heti ensimmäisenä aamuna. Kirjoita siihen oma numerosi ja neuvojan numero." },
    ],
  },
  faq: [
    { q: "Mitä uusi kynsiteknikko tekee ensimmäisellä viikolla?", a: "Ensin hän tutustuu salonkiin ja istuu sitten kokeneen tekijän vieressä. Kolmantena päivänä hän tekee helpot kynnet, jotka tarkistetaan. Neljäntenä hänellä on kolme asiakasta, ja jokaiselle on 30 minuuttia lisää. Viidentenä jutellaan 15 minuuttia." },
    { q: "Tarvitseeko kokenut tekijä perehdytystä?", a: "Tarvitsee, mutta lyhyemmän. Pidä ensimmäinen ja viides päivä ennallaan, koska jokaisella salongilla on omat tapansa. Kollegan vieressä riittää puoli päivää." },
    { q: "Kuka perehdyttää, jos salongissa on vain kaksi ihmistä?", a: "Sinä itse. Ota silloin vähemmän asiakkaita toisena ja kolmantena päivänä. Jos se ei onnistu, aloittakaa hiljaisemmalla viikolla." },
    { q: "Milloin uudelta tekijältä voi varata ajan netissä?", a: "Valitse ensimmäisen viikon asiakkaat itse. Avaa sen jälkeen palvelut yksi kerrallaan [henkilökunnan tiedoissa](lesson:nhan-vien) ja aloita helpoista." },
  ],
  related: ["phong-van-tho-nail", "tho-lam-dep-ma-cham", "chia-khach-cho-tho", "nhan-vien"],
};

export default article;
