import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dat-coc-giu-lich/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "ennakkomaksu-kynsistudiossa-viime-hetken-peruutus",
  lesson: "dat-coc-giu-lich",
  category: "salon",
  title: "Ennakkomaksu kynsistudiossa: keneltä, paljonko ja miten siitä kerrotaan",
  metaTitle: "Ennakkomaksu kynsistudiossa: keneltä ja paljonko?",
  metaDescription:
    "Ennakkomaksu kynsistudiossa varaa paikan, se ei ole rangaistus. Lue, milloin ennakko kannattaa pyytää, miksi 20 % riittää ja miten kerrot säännöt ajoissa.",
  keyword: "ennakkomaksu kynsistudiossa",
  keywords: ["viime hetken peruutus salonki", "peruutusehdot kauneushoitola", "varausmaksu kynnet", "asiakas ei saapunut paikalle", "ajan peruuttaminen kynsistudio", "ennakkomaksu ajanvaraus"],
  excerpt: "Jos ennakko peritään kaikilta, eniten harmistuvat ne, jotka eivät ole koskaan peruneet. Pyydä se vain kolmessa tapauksessa.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-dat-coc-giu-lich"),
    alt: "Piirroskuva: vasemmalla järkyttynyt salongin omistaja, oikealla sama omistaja pitelee tyhjää kylttiä",
  },
  takeaways: [
    "Pyydä ennakko **kolmessa tapauksessa**: uusi asiakas ja pitkä käynti, usein viime hetkellä peruva asiakas ja juhlapyhien alla.",
    "Noin **20 prosenttia** riittää: 75 euron kynsistä 15 euroa.",
    "Kerro **kolme asiaa etukäteen**: ennakko vähennetään laskusta, se säilyy päivää ennen tehdyssä siirrossa, ja viime hetken peruutuksessa sitä ei palauteta.",
    "Älä pyydä ennakkoa uskolliselta vakioasiakkaalta.",
    "Jousta, kun syy on oikeasti vakava.",
  ],
  intro: [
    "Ennakkomaksu kynsistudiossa tuntuu selvältä ratkaisulta, kun tuoli on seissyt tyhjänä koko lauantai-iltapäivän. Sitten ajattelet, miltä tuntuisi pyytää rahaa etukäteen vanhalta vakioasiakkaalta, ja mieli muuttuu. Kumpikin tunne on ymmärrettävä, ja ne saa sovitettua yhteen.",
    "Artikkeli liittyy videotuntiin ”Viime hetken peruutus: pyydätkö ennakkomaksun?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat kuvitteellisia hahmoja, ja luvut ovat esimerkkejä. Saat tästä ohjeet siihen, keneltä ennakko pyydetään ja paljonko, sekä valmiit viestit.",
  ],
  sections: [
    {
      id: "tyhja-tuoli",
      title: "Mitä viime hetken peruutus maksaa",
      blocks: [
        { p: "Lauantai, kello 14. Hanna on varannut tuolin kahden tunnin käyntiä varten. Kello 13.50 asiakas kirjoittaa: ”En pääsekään, tulen joskus toiste.” Samana aamuna Hanna oli käännyttänyt kaksi muuta, koska oli täyttä." },
        { img: { src: img("fi/tien-mat-vi-huy-sat-gio"), alt: "Laskelma 3 kertaa, 4 viikkoa ja 50 euroa on miinus 600 euroa joka kuukausi, merkitty esimerkiksi", caption: "Kolme myöhäistä peruutusta viikossa vie 600 euroa kuussa.", w: 900, h: 980 } },
        { p: "Näin käy kolme kertaa viikossa, ja joka kerta menee 50 euroa: 3 × 4 viikkoa × 50 € = 600 € kuussa. Vuokra ja palkat juoksevat, vaikka tuoli on tyhjä." },
        { p: "Hanna suuttuu: ”Huomisesta alkaen jokainen varaaja maksaa ennakon!” Lina kysyy: ”Kymmenen vuoden vakioasiakkaalta, häneltäkin?” Hanna miettii uudestaan. Kaikkia koskeva sääntö osuisi pahiten niihin, jotka ovat aina tulleet ajallaan." },
      ],
    },
    {
      id: "kolme-tapausta",
      title: "Kolme tapausta, joissa ennakko on paikallaan",
      blocks: [
        { img: { src: img("fi/ba-truong-hop-lay-coc"), alt: "Ennakko 3 tapauksessa: uusi asiakas ja pitkä käynti, asiakas joka peruu usein myöhään, ja juhlapyhien alla", caption: "Kolme tapausta. Muut varaavat kuten ennenkin.", w: 900, h: 980 } },
        {
          table: {
            head: ["Kuka", "Miksi", "Keneltä ei tarvita"],
            rows: [
              ["Uusi asiakas, pitkä käynti", "Ette tunne vielä, ja tuoli on varattu tunneiksi", "Uusi asiakas, joka tulee nopeaan lakkaukseen"],
              ["Peruu usein viime hetkellä", "Peruutuksia on useita, ja ne on kirjattu", "Asiakas, joka perui kerran lapsen sairauden takia"],
              ["Juhlapyhien alla", "Jokaiselle ajalle on jonoa", "Rauhallinen tiistai, jolloin aikoja on vapaana"],
            ],
          },
        },
        { p: "Sana ”usein” tarvitsee luvun, muuten päätät asian suutuspäissäsi. Valitse raja, esimerkiksi kolme myöhäistä peruutusta, ja käytä samaa rajaa kaikille." },
        { note: "Ennakko ei ole rangaistus, vaan sillä varataan paikka. ”Pidän sinulle kaksi tuntia vapaana” kuulostaa aivan muulta kuin ”meillä kaikki maksavat nyt etukäteen”.", kind: "tip", title: "Sävy ratkaisee" },
      ],
    },
    {
      id: "paljonko",
      title: "Paljonko ennakkoa kynsistä kannattaa pyytää",
      blocks: [
        { img: { src: img("fi/coc-hai-muoi-phan-tram"), alt: "Ennakko noin 20 %: kynsien koko hinta 75 euroa, paikan varaava ennakko 15 euroa, merkitty esimerkiksi", caption: "Hinta 75 €, ennakko 15 €.", w: 900, h: 980 } },
        { p: "Videossa ennakko on noin 20 prosenttia. 15 euroa riittää siihen, että asiakas katsoo kalenteristaan, pääseekö hän varmasti. Summa on silti niin pieni, ettei se pelota uutta asiakasta pois." },
        {
          table: {
            head: ["Kynsien hinta", "Ennakko 20 %", "Salongissa maksettavaa"],
            rows: [
              ["50 €", "10 €", "40 €"],
              ["75 €", "15 €", "60 €"],
              ["120 €", "24 €", "96 €"],
            ],
          },
        },
        { p: "Ennakko ei korvaa koko menetystä. Jos 75 euron käynti peruuntuu ja pidät 15 euroa, jäät silti 60 euroa vajaaksi. Suurempi hyöty on se, että este kerrotaan aikaisemmin ja ehdit tarjota aikaa toiselle." },
      ],
    },
    {
      id: "kolme-asiaa-etukateen",
      title: "Kerro kolme asiaa ennen maksua",
      blocks: [
        { img: { src: img("fi/noi-ro-ba-dieu"), alt: "Kerro 3 asiaa ennen: ennakko vähennetään laskusta, siirrossa päivää ennen ennakko säilyy, viime hetken peruutuksessa sitä ei palauteta", caption: "Nämä kolme riviä asiakas lukee ennen maksamista.", w: 900, h: 980 } },
        {
          ol: [
            "**Ennakko vähennetään loppusummasta.** Lisämaksua ei tule.",
            "**Jos siirrät aikaa päivää ennen, ennakko säilyy.** Raha siirtyy uudelle käynnille.",
            "**Jos perut viime hetkellä, ennakkoa ei palauteta.** Sano se suoraan ja ajoissa.",
          ],
        },
        { note: "”Pidän sinulle lauantain klo 14, kaksi tuntia. Paikan varaan 15 euron ennakolla, joka vähennetään laskusta. Jos päivä ei sovikaan, kerro edellisenä päivänä, niin ennakko siirtyy uuteen aikaan. Viime hetken peruutuksessa en voi palauttaa sitä. Sopiiko näin? Sitten merkitsen ajan sinulle.”", kind: "tip", title: "Valmis viesti" },
        { note: "Ennakkomaksuja, peruutuksia ja palautuksia koskevat säännöt vaihtelevat maittain, ja kuluttajansuoja voi rajata, mitä saat pitää. Tarkista asia kuluttajaviranomaiselta tai kirjanpitäjältä, ennen kuin kirjoitat ehdon sivuillesi. Kysy samalla, miten ennakko kirjataan ja verotetaan.", kind: "warn", title: "Tarkista säännöt ensin" },
        { p: "Maksuttomassa VaraaAissa asetat ennakkomaksun [palvelukohtaisesti](lesson:dich-vu) ja kirjoitat [peruutuskäytännön](lesson:thanh-toan-chinh-sach) asiakkaan luettavaksi. Ennakko kuuluu siis palveluun, mikä sopii pitkille käynneille. Usein peruvan asiakkaan kanssa sovit asiasta erikseen ja kirjoitat itsellesi rivin [asiakkaan muistiinpanoihin](lesson:khach-hang), jotka näkyvät vain salongille." },
      ],
    },
    {
      id: "milloin-joustaa",
      title: "Milloin kannattaa joustaa",
      blocks: [
        { p: "Lapsella on kuumetta, auto ei käynnisty, suvussa on hautajaiset. Kun syy on vakava, Hanna siirtää ennakon seuraavaan käyntiin. Olisi huono kauppa pitää 15 euroa ja menettää asiakas, joka käy joka kuukausi." },
        { p: "Yksi kysymys auttaa: tuleeko tämä asiakas yleensä ajallaan? Jos tulee, luota häneen. Jos kerta on kolmas kahden kuukauden sisällä, pidä kiinni siitä, mitä sovitte." },
        { note: "”Ei hätää, hoida ensin pienokainen kuntoon. Siirrän ennakon seuraavaan kertaan. Kirjoita, kun sinulle sopii.”", kind: "info", title: "Viesti, kun syy on vakava" },
        { p: "Esimerkissä myöhäiset peruutukset vähenevät kuukaudessa kolmesta yhteen viikossa. Silloin menetys on 1 × 4 × 50 € = 200 € eikä 600 euroa, eli 400 euroa vähemmän. Sinun tuloksesi voi olla toinen, joten laske peruutukset ennen ja jälkeen. Moni myös vain unohtaa aikansa, ja siihen auttaa muistutus päivää ennen. Siitä lisää artikkelissa [ajanvaraus viesteillä](lesson:mat-khach-vi-dat-lich-tin-nhan)." },
      ],
    },
  ],
  howTo: {
    title: "Näin otat ennakkomaksun käyttöön",
    id: "ennakko-kayttoon",
    after: "kolme-asiaa-etukateen",
    lead: "Valmisteluun riittää yksi ilta.",
    steps: [
      { name: "Laske myöhäiset peruutukset kahden viikon ajalta", text: "Kirjoita ylös, kuka perui, mikä palvelu oli ja paljonko ennen. Voi olla, että suurin osa tulee muutamalta asiakkaalta." },
      { name: "Valitse palvelut ja päivät", text: "Pitkät käynnit ja juhlapyhien alusta. Pidä lista lyhyenä, niin koko tiimi puhuu samalla tavalla." },
      { name: "Kirjoita kolme riviä", text: "Vähennetään laskusta, säilyy siirrossa, ei palauteta viime hetkellä. Laita ne varaussivulle ja tiskille." },
      { name: "Harjoitelkaa yhdessä", text: "Lukekaa viesti ääneen pari kertaa. Jos tekijä epäröi, asiakaskin epäröi." },
      { name: "Laske uudelleen kuukauden päästä", text: "Vähenivätkö peruutukset? Jättikö joku varaamatta ennakon takia? Muuta tapaa tarvittaessa." },
    ],
  },
  faq: [
    { q: "Pitääkö vakioasiakkaan maksaa ennakko?", a: "Yleensä ei. Kymmenen vuotta ajallaan käynyt asiakas kokee sen epäluottamuksena. Harkitse ennakkoa vain juhlapyhien ruuhkassa, jolloin sama koskee kaikkia." },
    { q: "Kuinka suuri ennakkomaksu kynsistä on sopiva?", a: "Videossa se on noin 20 prosenttia, esimerkiksi 75 euron kynsistä 15 euroa. Asiakas muistaa aikansa, eikä uusi asiakas säikähdä." },
    { q: "Saanko pitää ennakon, jos asiakas peruu viime hetkellä?", a: "Se riippuu maan säännöistä ja siitä, mitä kerroit ennen maksua. Kirjaa ehdot selvästi ja tarkista ne kuluttajaviranomaiselta tai kirjanpitäjältä." },
    { q: "Mitä teen, jos asiakas ei halua maksaa ennakkoa?", a: "Rauhallisena arkipäivänä voit ottaa varauksen ilman ennakkoa ja lähettää muistutuksen. Ruuhkaisen lauantain sijaan voit tarjota hiljaisempaa päivää, jolloin ennakkoa ei tarvita." },
    { q: "Loppuvatko peruutukset ennakkomaksulla kokonaan?", a: "Eivät. Esimerkissä jää yksi myöhäinen peruutus viikossa. Ennakko toimii parhaiten yhdessä muistutuksen ja selkeiden sääntöjen kanssa." },
  ],
  related: ["mat-khach-vi-dat-lich-tin-nhan", "thanh-toan-chinh-sach", "dich-vu", "khach-hang"],
};

export default article;
