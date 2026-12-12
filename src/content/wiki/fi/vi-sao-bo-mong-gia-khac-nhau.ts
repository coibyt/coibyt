import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/vi-sao-bo-mong-gia-khac-nhau/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "miksi-kynsien-hinnat-eroavat",
  lesson: "vi-sao-bo-mong-gia-khac-nhau",
  category: "salon",
  title: "Miksi kynsien hinnat eroavat ja miten selität sen asiakkaalle",
  metaTitle: "Kynsien hinnat: miksi ne eroavat ja mitä sanot asiakkaalle",
  metaDescription:
    "Miksi kynsien hinnat eroavat, kun yhdet maksavat 50 ja toiset 120 euroa? Aika, materiaalit ja taito, lasku työtuntia kohti ja valmiit vastaukset asiakkaalle.",
  keyword: "kynsien hinnat",
  keywords: ["miksi geelikynnet maksavat", "kynsihoitolan hinnasto", "kynsikoristelun hinnoittelu", "palvelun hinnoittelu salongissa", "rakennekynnet hinta", "hinnan perusteleminen asiakkaalle"],
  excerpt: "Yhdet kynnet maksavat 50 euroa ja toiset 120. Tässä on kolme syytä, lasku työtuntia kohti ja lauseet, joilla koko tiimi osaa vastata.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/vi-sao-bo-mong-gia-khac-nhau/minh-hoa-vi-sao-bo-mong-gia-khac-nhau.webp",
    alt: "Piirroskuva: vasemmalla mietteliäs asiakas, oikealla viininpunaiseen paitaan ja kullanväriseen esiliinaan pukeutunut omistaja tekee kynsiä pöydän ääressä",
  },
  takeaways: [
    "Hintaero syntyy kolmesta asiasta: **ajasta, materiaaleista ja taidosta**. Kerro ne, älä sano vain ”ne ovat hienommat”.",
    "Laske tuntia kohti: **(hinta − materiaalit) : työtunnit**. Esimerkissä 50 euron kynsistä jää 45 euroa ja 120 euron kynsistä 44 euroa.",
    "Kun tuntisummat ovat lähellä toisiaan, hinnasto on tasapuolinen ja hinnan voi sanoa rauhassa ääneen.",
    "Kysy lopuksi: **”Juhliin vai arkeen?”** Asiakas valitsee itse.",
  ],
  intro: [
    "Kynsien hinnat näyttävät asiakkaasta joskus oudoilta: samassa hinnastossa on kynnet 50 eurolla ja toiset 120 eurolla. Kun asiakas kysyy ”miksi?”, hän odottaa selkeää vastausta. Jos tekijä menee hämilleen, hinta tuntuu hatusta vedetyltä.",
    "Artikkeli kuuluu videoon ”Miksi kynsien hinnat eroavat? Näin vastaat asiakkaalle”, joka on osa VaraaAi Academyn kurssia ”Salonkiyrittäjän muistikirja”. Hanna, Lina ja asiakas ovat kuvitteellisia hahmoja, ja luvut ovat esimerkkejä. Vaihda tilalle oman salonkisi luvut.",
  ],
  sections: [
    {
      id: "hienommat-ei-riita",
      title: "Miksi ”ne ovat hienommat” ei riitä vastaukseksi",
      blocks: [
        { p: "Videolla Lina yllättyy kysymyksestä ja vastaa: ”No, ne ovat hienommat.” Asiakas ei voi tarkistaa sitä mistään, sillä kauneus on makuasia. Hänen mieleensä jää vain 70 euron ero." },
        { p: "Useimmat kysyjät eivät yritä tinkiä. He haluavat tietää, mitä lisähinnalla saa. Hanna laittaa mallikynnet vierekkäin pöydälle ja näyttää kolme asiaa, jotka voi nähdä tai laskea. Pidä sinäkin pöydällä pari oikeaa mallia, jotka löytyvät hinnastosta. Silloin selitykseksi riittää muutama sana." },
      ],
    },
    {
      id: "kolme-eroa",
      title: "Kolme asiaa, joista hinta muodostuu",
      blocks: [
        { h3: "1. Aika" },
        { p: "50 euron kynnet vievät tunnin, 120 euron kynnet kaksi ja puoli tuntia. Sinä aikana samaan tuoliin ei voi ottaa ketään muuta. Yhden asiakkaan hinnan on siis katettava koko aika." },
        { img: { src: img("thoi-gian-lam-hai-bo"), alt: "Kaksi palkkia vertaa työaikaa: 50 euron kynnet 1 tunti ja 120 euron kynnet 2,5 tuntia, merkitty esimerkiksi", w: 900, h: 980, caption: "Suurin ero on työajassa." } },
        { h3: "2. Materiaalit" },
        { p: "Yksiväriseen geelilakkaukseen kuluu materiaaleja noin 5 euron edestä. Rakennegeeli, kivet ja kimalle maksavat noin 10 euroa. Osuus hinnasta on pieni, joten älä perustele hintaa pelkillä materiaaleilla. Jos sanot vain ”kivet ovat kalliita”, asiakas ihmettelee, miten viidestä eurosta tuli 70." },
        { img: { src: img("vat-lieu-hai-bo"), alt: "Materiaalien vertailu: 50 euron kynsissä yksivärinen geelilakka 5 euroa, 120 euron kynsissä rakennegeeli, kivet ja kimalle 10 euroa", w: 900, h: 980 } },
        { h3: "3. Taito" },
        { p: "Kalliimmissa kynsissä jokainen kynsi maalataan käsin. Linalta sen oppimiseen meni kaksi vuotta. Asiakas ei näe harjoittelua, joten kerro siitä yhdellä lauseella: ”Maalaan nämä vapaalla kädellä. Harjoittelin kaksi vuotta, ennen kuin kaikista kymmenestä tuli tasaiset.”" },
      ],
    },
    {
      id: "hinta-tuntia-kohti",
      title: "Lasku työtuntia kohti: onko 120 euroa ylihintaa?",
      blocks: [
        { p: "Tee tämä lasku itse, ennen kuin opetat vastausta tiimille. Vähennä hinnasta materiaalit ja jaa tulos työtunneilla." },
        {
          table: {
            head: ["", "50 euron kynnet", "120 euron kynnet"],
            rows: [
              ["Materiaalit", "5 €", "10 €"],
              ["Jää materiaalien jälkeen", "45 €", "110 €"],
              ["Työaika", "1 h", "2,5 h"],
              ["Jää tuntia kohti", "**45 €**", "**44 €**"],
            ],
          },
        },
        { img: { src: img("tien-con-lai-moi-gio"), alt: "Yhtä työtuntia kohti: (50 - 5) : 1 h on 45 euroa ja (120 - 10) : 2,5 h on 44 euroa", w: 900, h: 980, caption: "Eroa on yksi euro tunnissa." } },
        { p: "Summat ovat lähes samat. Kalliimmat kynnet vievät enemmän aikaa, ja siitä ero pääosin tulee. Muista, että 45 euroa ei ole vielä voittoa: siitä maksetaan palkka, vuokra ja sähkö. Niistä kertoo artikkeli [paljonko yksistä kynsistä jää käteen](lesson:loi-nhuan-mot-bo-mong)." },
        { note: "Esimerkissä arvonlisäveroa ei ole laskettu mukaan. Jos hinnaston hinnat sisältävät veron, vähennä se ensin. Yleinen verokanta on 25,5 % vuonna 2026 (vero.fi), joten 50 euroa on verottomana 39,84 € ja 120 euroa 95,62 €. Tuntia kohti jää silloin noin 34,84 € ja 34,25 €. Kynnet ovat siis edelleen samalla tasolla.", kind: "info", title: "Sisältääkö hintasi arvonlisäveron?" },
        { h3: "Hinnoittele uusi malli samalla laskulla" },
        { p: "Oletetaan, että haluat pitää tason 45 euroa tunnissa. Uusi malli vie puolitoista tuntia, ja materiaaleihin kuluu 7 euroa. Hinta on 45 × 1,5 + 7 = 74,50 eli noin 75 euroa. Jos hinta olisi 55 euroa, tunnille jäisi vain (55 − 7) : 1,5 = 32 euroa. Silloin joko hinta nousee tai mallia yksinkertaistetaan." },
      ],
    },
    {
      id: "mita-sanot",
      title: "Mitä sanot, kun asiakas kysyy ”miksi näin kallis?”",
      blocks: [
        { p: "Seuraavalla kerralla Lina sanoo: ”Maalaan nämä käsin, aikaa menee kaksi ja puoli tuntia, ja kivet kiinnitän yksitellen.” Lause on lyhyt ja tosi, eikä siinä pyydellä anteeksi. Sitten hän kysyy: ”Juhliin vai arkeen?”" },
        { img: { src: img("cau-gioi-thieu-bo-mong"), alt: "Linan kaksi puhekuplaa: Maalaan nämä käsin, 2,5 tuntia, ja Kivet kiinnitän yksitellen", w: 900, h: 980 } },
        { p: "Arkeen 50 euron kynnet riittävät hyvin, ja Lina sanoo sen suoraan. Asiakas valitsee itse ja on tyytyväinen. Nämä lauseet voit antaa tiimille valmiina:" },
        {
          ul: [
            "Erosta: ”Nämä ovat yksiväriset ja vievät tunnin. Noihin menee kaksi ja puoli tuntia, koska teen rakenteen ja maalaan kuviot käsin.”",
            "Hinnasta: ”Ymmärrän. Arkeen nämä yksiväriset ovat siistit ja helpot. Haluatko katsoa niitä?”",
            "Budjetista: ”Voidaan maalata kaksi kynttä ja jättää muut yksivärisiksi. Kerron hinnan ennen kuin aloitetaan.”",
            "Toisen salongin hinnasta: ”En osaa arvioida heidän työtään. Meillä hintaan kuuluvat rakennegeeli, maalaus ja kivet, ja tässä on oikea malli.”",
          ],
        },
        { note: "Älä moiti edullisempia kynsiä myydäksesi kalliimpia. 50 euron asiakas voi olla juuri se, joka käy joka kuukausi.", kind: "warn" },
      ],
    },
    {
      id: "hinnastoon-nakyviin",
      title: "Kirjoita syy hinnastoon",
      blocks: [
        { p: "Jos hinnastossa on vain nimi ja summa, asiakkaan täytyy kysyä. Lisää kesto ja lyhyt kuvaus: ”Geelilakkaus, yksi väri, 1 h, 50 €” ja ”Rakennegeeli, käsin maalatut kuviot ja kivet, 2,5 h, 120 €”." },
        { p: "VaraaAissa annat jokaiselle [palvelulle](lesson:dich-vu) keston ja hinnan, ja asiakas näkee molemmat varatessaan. Maksuttomalla [hinnastotyökalulla](lesson:bang-gia) teet tiskille tulostettavan hinnaston. Jos lasku paljastaa, että hintasi ovat liian matalat, lue ensin [miten nostat kynsien hintoja](lesson:tang-gia-lam-nail)." },
      ],
    },
  ],
  howTo: {
    title: "Näin koko tiimi perustelee hinnat samalla tavalla",
    id: "hinnan-perustelu",
    after: "mita-sanot",
    lead: "Yksi hiljainen aamupäivä riittää.",
    steps: [
      { name: "Valitse kahdet kynnet", text: "Ota hinnaston yksinkertaisimmat ja ne, joista kysytään eniten. Tee molemmista oikeat mallit." },
      { name: "Mittaa aika", text: "Laske keskiarvo kolmesta viiteen oikeasta käynnistä, siitä kun asiakas istuutuu siihen kun hän nousee." },
      { name: "Laske tuntisumma", text: "Hinta miinus materiaalit, jaettuna tunneilla. Jos jokin palvelu poikkeaa paljon muista, tarkista sen hinta." },
      { name: "Kirjoita yksi lause", text: "Lauseessa kerrotaan aika, materiaalit ja käsin tehtävä osuus." },
      { name: "Harjoitelkaa pareittain", text: "Toinen esittää asiakasta. Vastaus päättyy aina kysymykseen: juhliin vai arkeen?" },
    ],
  },
  faq: [
    { q: "Miten perustelen kynsien hinnan asiakkaalle?", a: "Kerro kolme asiaa, jotka voi tarkistaa: kuinka kauan työ kestää, mitä materiaaleja siihen kuluu ja mikä tehdään käsin. Kysy sitten, mihin tilaisuuteen kynnet tulevat, ja ehdota sopivia." },
    { q: "Miten hinnoittelen käsin maalatut kuviot?", a: "Kerro tavoittelemasi tuntisumma työtunneilla ja lisää materiaalit. Jos taso on esimerkiksi 45 euroa tunnissa, työ kestää 1,5 tuntia ja materiaaleihin kuluu 7 euroa, hinta on noin 75 euroa." },
    { q: "Kannattaako asiakkaalle suositella edullisempaa vaihtoehtoa?", a: "Kyllä, jos se sopii hänen tarpeeseensa. Videolla 50 euron kynnet riittävät arkeen hyvin. Asiakas tekee päätöksen itse ja on tyytyväinen." },
    { q: "Jääkö kalliimmista kynsistä enemmän voittoa?", a: "Tässä esimerkissä ei. Materiaalien jälkeen niistä jää 44 euroa tunnilta ja edullisemmista 45. Palkka ja vuokra maksetaan vielä molemmista." },
    { q: "Voiko kahdella tekijällä olla eri hinta samasta palvelusta?", a: "Voi, jos taidoissa on selvä ero ja asiakas näkee hinnan ennen varausta. Näytä hinta tekijän nimen kohdalla, niin kassalla ei tule yllätyksiä." },
  ],
  related: ["tang-gia-lam-nail", "loi-nhuan-mot-bo-mong", "bang-gia", "giam-gia-50-co-loi"],
};

export default article;
