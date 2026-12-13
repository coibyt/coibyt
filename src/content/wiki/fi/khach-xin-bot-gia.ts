import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-xin-bot-gia/${name}.webp`;
const shot = (name: string) => `/wiki/khach-xin-bot-gia/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "asiakas-pyytaa-alennusta-salongissa",
  lesson: "khach-xin-bot-gia",
  category: "salon",
  title: "Asiakas pyytää alennusta: kolme ystävällistä vastausta kynsisalonkiin",
  metaTitle: "Asiakas pyytää alennusta: 3 ystävällistä vastausta",
  metaDescription:
    "Kun asiakas pyytää alennusta, viisi euroa tuntuu pieneltä. Katso, paljonko siitä kertyy kuukaudessa, mitä voit vastata ja milloin hintaa kannattaa laskea.",
  keyword: "asiakas pyytää alennusta",
  keywords: ["miten kieltäytyä alennuksesta", "hinnasta tinkiminen salongissa", "kanta-asiakaslahja alennuksen sijaan", "kynsisalongin hinnat", "alennuksen antaminen asiakkaalle"],
  excerpt: "Viisi euroa pois kolmelta asiakkaalta päivässä on 330 euroa kuukaudessa. Tässä on kolme ystävällistä vastausta tekijöille ja se yksi tilanne, jossa hintaa lasketaan.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-xin-bot-gia"),
    alt: "Piirroskuva kynsisalongista: vasemmalla asiakas pitelee kuittia ja pyytää leikkisästi alennusta, oikealla omistajalla on laskin kädessä",
  },
  takeaways: [
    "Viisi euroa pois kolmelta asiakkaalta päivässä, 22 päivää kuussa, on **330 euroa kuukaudessa** (esimerkki).",
    "Se, joka ei kysy, maksaa täyden hinnan. Vakioasiakas voi kuulla siitä.",
    "Kolme vastausta: **sano suoraan ja kiitä**, **vaihda työ kevyempään** tai **anna lahja uskollisuudesta**.",
    "Sano asia, hymyile ja lopeta siihen. Pitkiä selityksiä ei tarvita.",
    "Laske hintaa vain, jos salonki teki virheen. Se on korjaus, ei alennus.",
  ],
  intro: [
    "Kun asiakas pyytää alennusta, hän yleensä vain kokeilee onneaan. Kynnet ovat valmiit, hän katsoo kuittia ja hymyilee: ”Saisinko viisi euroa pois?” Tekijä ei halua kiusallista hetkeä ja vastaa tottuneesti: ”No, kai se käy.”",
    "Tämä artikkeli kuuluu videoon ”Asiakas pyytää alennusta: kolme ystävällistä vastausta” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Vastaustaulukko ja lahjan laskuesimerkki on lisätty tähän.",
  ],
  sections: [
    {
      id: "viisi-euroa-kuukaudessa",
      title: "Paljonko viidestä eurosta kertyy kuukaudessa?",
      blocks: [
        { p: "Hanna kuulee Linan vastauksen ja ottaa laskimen. Kolme asiakasta päivässä, viisi euroa kullekin, on 15 euroa. Kun työpäiviä on kuussa 22, summa on 330 euroa." },
        { img: { src: shot("mot-thang-mat-bao-nhieu"), w: 900, h: 980, alt: "Videon kuva: 15 euroa kertaa 22 päivää on miinus 330 euroa joka kuukausi, merkitty esimerkiksi", caption: "Yksi kerta on pieni, kuukausi ei enää ole." } },
        { p: "Vuodessa se on 3 960 euroa. Voit miettiä sitä myös töinä: jos kynnet maksavat 60 euroa (esimerkki), 330 euroa vastaa viittä ja puolta asiakasta. Heidän kyntensä tehdään vain, jotta annetut alennukset saadaan takaisin. Vuokra, geelit ja työtunnit maksetaan silti." },
        {
          table: {
            head: ["Alennuksia päivässä", "Päivässä", "Kuukaudessa (22 päivää)"],
            rows: [
              ["1 × 5 €", "5 €", "110 €"],
              ["2 × 5 €", "10 €", "220 €"],
              ["3 × 5 €", "15 €", "330 €"],
              ["5 × 5 €", "25 €", "550 €"],
            ],
          },
        },
        { p: "Jos hintoihin sisältyy yleinen arvonlisävero 25,5 prosenttia, osa summasta on veroa. Silloin 330 eurosta salongin osuus on noin 263 euroa (330 / 1,255). Sekin on rahaa, jota ei näy missään kululistassa." },
        { p: "Oman lukusi saat näin: pyydä tekijöitä kirjaamaan viikon ajan jokainen alennus ja sen syy." },
      ],
    },
    {
      id: "asiakas-joka-ei-kysy",
      title: "Entä asiakas, joka ei kysy?",
      blocks: [
        { p: "Hän maksaa täyden hinnan. Ajattele vakioasiakasta, joka käy joka kuukausi eikä ole koskaan tinkinyt. Eräänä päivänä hän kuulee, että viereisen tuolin asiakas sai viisi euroa pois. Mitä hän ajattelee?" },
        { p: "Kun hinta on kaikille sama, kenenkään ei tarvitse miettiä sitä, ja tekijän on helppo vastata. Hinnan pitää näkyä ennen kuin asiakas istuutuu. ”Alkaen 45 €” houkuttelee kysymään, selvä [hinnasto](lesson:bang-gia) ei. Jos joku pitää hintaa kalliina, lue myös [miksi kynsien hinnat eroavat](lesson:vi-sao-bo-mong-gia-khac-nhau)." },
      ],
    },
    {
      id: "kolme-vastausta",
      title: "Kolme ystävällistä vastausta ilman alennusta",
      blocks: [
        { h3: "1. Sano suoraan ja kiitä" },
        { p: "”Meillä on sama hinta kaikille. Kiitos, että ymmärrät.” Tämä sopii tiskille, kun työ on jo tehty. Lause on lyhyt, eikä se moiti asiakasta kysymisestä." },
        { img: { src: shot("cau-mot-gia-chung"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä vastauksesta ”Sano suoraan ja kiitä”, Lina sanoo: Meillä on sama hinta kaikille", caption: "Vastaus 1: sama hinta kaikille." } },
        { h3: "2. Vaihda työ, älä hintaa" },
        { p: "Käytä tätä **ennen aloitusta**: ”Ilman koristelua hinta on kymmenen euroa vähemmän. Tehdäänkö niin?” Asiakas maksaa vähemmän, koska työtäkin on vähemmän. Jos hänen pitää oikeasti katsoa menojaan, tämä auttaa häntä eniten." },
        { img: { src: shot("cau-hai-doi-bo"), w: 900, h: 980, alt: "Videon kuva toisesta vastauksesta ”Vaihda työ, älä hintaa”, Lina sanoo: Ilman koristelua 10 euroa vähemmän", caption: "Vastaus 2: vähemmän työtä, pienempi hinta." } },
        { p: "Tekijä voi sanoa näin vain, jos hinnastossa on portaat: yksi väri, koristelu, kivet. Merkitse niiden hintaero näkyviin, niin kenenkään ei tarvitse keksiä lukua asiakkaan edessä." },
        { h3: "3. Lahja alennuksen sijaan" },
        { p: "”Kun olet käynyt viisi kertaa, kuudennella saat käsihoidon.” Asiakas saa silti jotain mukavaa, ja se liittyy siihen, että hän tulee takaisin. Lahjan voi saada jokainen, myös se, joka ei koskaan kysy." },
        { img: { src: shot("cau-ba-tang-thay-vi-bot"), w: 900, h: 980, alt: "Videon kuva kolmannesta vastauksesta ”Lahja alennuksen sijaan”, Lina sanoo: 5 käyntiä, sitten käsihoito lahjaksi", caption: "Vastaus 3: kiitos siitä, että palaat." } },
        { p: "Vertaa kuutta käyntiä. Viiden euron alennus joka kerta maksaa 30 euroa. Yksi käsihoito maksaa voiteen ja muutaman minuutin työtä. Jos se on teillä esimerkiksi 8 euroa, säästät 22 euroa. Laske oma lukusi ennen kuin lupaat mitään." },
        { p: "VaraaAissa on ilmainen [digitaalinen leimakortti](lesson:the-khach-quen). Valitset leimojen määrän ja kirjoitat palkinnon itse, esimerkiksi ”Käsihoito lahjaksi”." },
      ],
    },
    {
      id: "hymyile-ja-lopeta",
      title: "Sano, hymyile ja lopeta siihen",
      blocks: [
        { p: "Älä ala selittää vuokraa tai geelien hintoja. Mitä pidempi selitys on, sitä enemmän hinta kuulostaa neuvoteltavalta. Videossa asiakaskin hymyilee, maksaa täyden hinnan ja varaa seuraavan ajan." },
        {
          table: {
            head: ["Asiakas sanoo", "Voit vastata"],
            rows: [
              ["”Mutta minähän olen vakioasiakas!”", "”Niin olet, ja se on kiva. Tehdään sinulle leimakortti, viiden käynnin jälkeen saat lahjan.”"],
              ["”Toisessa salongissa on viisi euroa halvempaa.”", "”Jokainen salonki tekee omalla tavallaan. Meillä hinta on sama kaikille, ja mukavaa, että tulit meille.”"],
              ["”Meitä on kaksi, saammeko alennusta?”", "”Hinta on sama kummallekin, mutta saatte istua vierekkäin.”"],
              ["”Viimeksi sain alennuksen.”", "”Muutimme käytäntöä, ja nyt kaikki maksavat saman verran.”"],
            ],
          },
        },
        { note: "Harjoitelkaa viisi minuuttia ennen avaamista. Yksi esittää asiakasta, toinen vastaa, ja sitten vaihdetaan. Kun lauseen on sanonut ääneen kolme kertaa, ”no, kai se käy” ei enää lipsahda.", kind: "tip", title: "Harjoittele ääneen" },
      ],
    },
    {
      id: "milloin-hintaa-lasketaan",
      title: "Milloin hintaa saa laskea?",
      blocks: [
        { p: "Hanna laskee hintaa vain, jos salonki teki virheen: väri oli väärä, lakka jäi epäsiistiksi tai asiakas joutui odottamaan kauan. Se on korjaus, ei alennus. Kerro siis syy: ”Jouduit tänään odottamaan, olen pahoillani. Vähensin siitä hintaa.”" },
        { p: "Sopikaa myös, kuka päättää. Tekijä voi esimerkiksi korjata kynnen maksutta, mutta hinnan laskemisesta kysytään omistajalta. ”Kysyn Hannalta” on ihan hyvä vastaus." },
        { p: "Suunniteltu kampanja on eri asia. Sillä on alku, loppu ja samat ehdot kaikille, ja se on laskettu etukäteen. Katso, [kannattaako 50 prosentin alennus](lesson:giam-gia-50-co-loi)." },
      ],
    },
  ],
  howTo: {
    title: "Näin alennustavasta pääsee eroon kuukaudessa",
    id: "eroon-alennustavasta",
    after: "milloin-hintaa-lasketaan",
    steps: [
      { name: "Kirjaa viikon alennukset", text: "Merkitse summa ja syy. Laske, paljonko siitä tulee kuukaudessa, ja näytä luku tekijöille." },
      { name: "Korjaa hinnasto", text: "Näytä hintaportaat ja niiden erot, jotta asiakkaalle voi aina ehdottaa kevyempää työtä." },
      { name: "Valitse lahja", text: "Laske ensin, mitä tuotteet ja työaika maksavat. Päätä sitten, monenko käynnin jälkeen lahjan saa." },
      { name: "Harjoitelkaa vastaukset", text: "Jokainen tekijä etsii omaan suuhunsa sopivan lauseen. Sen pitää olla lyhyt, eikä se saa luvata alennusta." },
      { name: "Laske uudelleen", text: "Vertaa kuukauden päästä ensimmäiseen viikkoon ja kysy, mikä vastaus on vaikein sanoa." },
    ],
  },
  faq: [
    { q: "Miten kieltäydyn alennuksesta kohteliaasti?", a: "Sano: ”Meillä on sama hinta kaikille. Kiitos, että ymmärrät.” Hymyile ja siirry seuraavan ajan varaamiseen. Yksi lause riittää." },
    { q: "Menetänkö asiakkaita, jos en anna alennusta?", a: "Joku voi vaihtaa salonkia, eikä kukaan voi luvata muuta. Kevyempi työ tai lahja antaa silti syyn jäädä. Seuraa kuukauden ajan, miten teillä käy." },
    { q: "Pitäisikö vakioasiakkaan maksaa vähemmän?", a: "Kiitä häntä tavalla, johon jokaisella on mahdollisuus, esimerkiksi käsihoidolla viiden käynnin jälkeen. Yksittäisiä sopimuksia on vaikea muistaa ja vielä vaikeampi lopettaa." },
    { q: "Entä jos asiakas kysyy alennusta ennen aloitusta?", a: "Se on paras hetki, koska työtä voi vielä muuttaa. Ehdota kynsiä ilman koristelua ja kerro hintaero." },
  ],
  related: ["vi-sao-bo-mong-gia-khac-nhau", "giam-gia-50-co-loi", "the-khach-quen", "bang-gia"],
};

export default article;
