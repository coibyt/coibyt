import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mo-tiem-thu-hai/${name}.webp`;
const shot = (name: string) => `/wiki/mo-tiem-thu-hai/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "toisen-salongin-avaaminen",
  lesson: "mo-tiem-thu-hai",
  category: "salon",
  title: "Toisen salongin avaaminen: neljä kysymystä ennen kuin etsit liiketilaa",
  metaTitle: "Toisen salongin avaaminen: oletko valmis?",
  metaDescription:
    "Toisen salongin avaaminen houkuttaa, kun kalenteri on täynnä. Neljä kysymystä vetäjästä, vararahoista ja asiakkaista sekä laskelma ja vuoden suunnitelma.",
  keyword: "toisen salongin avaaminen",
  keywords: ["toinen toimipiste salongille", "salongin laajentaminen", "salongin vararahasto", "milloin avata toinen salonki", "kahden salongin johtaminen"],
  excerpt: "Kalenteri on täynnä, ja ystävä kehottaa avaamaan toisen salongin. Hanna kysyy itseltään neljä asiaa ja vastaa: ei vielä. Mukana säästölaskelma ja vuoden suunnitelma.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-mo-tiem-thu-hai"),
    alt: "Piirroskuva: vasemmalla salonkiyrittäjä katsoo ylös salongin julkisivua, oikealla sama yrittäjä miettii",
  },
  takeaways: [
    "Täysi kalenteri on hyvä uutinen, mutta se ei kerro, **pyöriikö salonki ilman sinua**.",
    "Ennen liiketilan etsimistä sinulla pitää olla **vetäjän nimi** ja hänen suostumuksensa.",
    "Laske vararahat kuukausille, jolloin uusi salonki **ei vielä tuota voittoa**. Tarinan kuusi kuukautta on esimerkki.",
    "Laske, moniko tulee salonkiin ja moniko juuri sinun käsiisi.",
    "Jos vastaus on ”ei vielä”, tee vuoden suunnitelma: ensin ihminen, sitten raha.",
  ],
  intro: [
    "Toisen salongin avaaminen tulee puheeksi, kun kalenteri on täynnä koko kuun ja tuttu sanoo: ”Avaa toinen salonki!” Hanna ilahtuu ja pelästyy. Kaksi salonkia tarkoittaa kahta vuokraa, kahta tiimiä ja kaksi kertaa enemmän huolta.",
    "Tämä artikkeli kuuluu videoon ”Toinen salonki: oletko valmis?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Säästölaskelma, kahden viikon koe ja suunnitelma on lisätty tähän artikkeliin. Vuokrasopimuksen, verojen ja työsuhteiden säännöt riippuvat maasta, joten kysy niistä kirjanpitäjältä tai viranomaiselta.",
  ],
  sections: [
    {
      id: "kaksi-viikkoa-poissa",
      title: "Kysymys 1: pyöriikö salonki kaksi viikkoa ilman sinua?",
      blocks: [
        { img: { src: shot("vang-chu-hai-tuan"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä kysymyksestä: ”2 viikkoa poissa. Pyöriikö salonki?”", caption: "Jos ensimmäinen salonki tarvitsee sinua joka päivä, toinenkin kärsii." } },
        { p: "Ensimmäiset kuukaudet olet lähes koko ajan uudessa paikassa, joten vanhan salongin on pärjättävä ilman sinua. Varmimmin sen näkee kokeilemalla. Pidä ensin viikko vapaata, kuten artikkelissa [viikko lomaa](lesson:nghi-mot-tuan-tiem-van-chay), ja kokeile muutaman kuukauden päästä kahta viikkoa." },
        { p: "Pyydä tiimiä kirjaamaan jokainen kerta, kun sinulle piti soittaa, ja soiton syy. Jokainen soitto paljastaa asian, josta puuttuu ohje: ennakkomaksu, loppunut väri, aikaisin lähtevä tekijä, rikkoutunut maksupääte. Kirjoita jokaisesta muutama rivi, niin seuraava koe on rauhallisempi." },
      ],
    },
    {
      id: "kuka-johtaa",
      title: "Kysymys 2: kuka johtaa uutta salonkia?",
      blocks: [
        { p: "”Palkataan sitten joku” ei vielä riitä vastaukseksi. Sinulla pitää olla nimi mielessä, ja kyseisen ihmisen pitää olla jo suostunut tehtävään. Ulkopuolinen ei tunne tapojanne, ja uudessa salongissa riittää yllätyksiä. Jos vetäjä on nykyinen tekijäsi, mieti myös, kuka ottaa hänen asiakkaansa." },
        { p: "Hannalla ei ole vielä ketään. Lina pärjää kaksi viikkoa, mutta kokonainen vuosi on eri asia. Valinnasta ja töiden siirtämisestä kerrotaan artikkelissa [salongin vetäjän valinta](lesson:chon-nguoi-quan-ly)." },
      ],
    },
    {
      id: "vararahasto",
      title: "Kysymys 3: riittävätkö rahat kuudeksi kuukaudeksi ilman voittoa?",
      blocks: [
        { img: { src: shot("tien-du-phong-sau-thang"), w: 900, h: 980, alt: "Videon kuva kolmannesta kysymyksestä: ”Vararahasto. Riittääkö 6 kuukautta?”", caption: "Kuusi kuukautta on Hannan oma raja." } },
        { p: "Uusi salonki on harvoin täynnä heti, mutta vuokra ja palkat maksetaan ajallaan. Vararahastolla katat ne, kunnes asiakkaita on tarpeeksi. Remontti, vuokravakuus ja kalusteet lasketaan erikseen. Kuusi kuukautta on tarinan esimerkki, ei sääntö. Oma tarpeesi riippuu vuokrasta, tiimistä ja alueesta." },
        { p: "Näin lasket, kun kiinteät kulut ovat esimerkiksi 5 000 euroa kuussa:" },
        {
          table: {
            head: ["Asia", "Lasku", "Summa"],
            rows: [
              ["Tarve kuudeksi kuukaudeksi", "5 000 × 6", "30 000 €"],
              ["Säästössä neljä kuukautta", "5 000 × 4", "20 000 €"],
              ["Puuttuu kaksi kuukautta", "30 000 − 20 000", "10 000 €"],
              ["Säästettävä vuoden aikana", "10 000 / 12", "Noin 835 € kuussa"],
            ],
          },
        },
        { p: "Viimeinen rivi kertoo, onko vuosi realistinen. Jos salongista jää säästöön vain 400 euroa kuussa, tarvitset lisää aikaa tai pienemmän tilan. Oikean summan näet, kun [erotat salongin rahat omistasi](lesson:tach-tien-tiem-tien-nha). Jätä vanhan salongin puskuri [hiljaisia kuukausia](lesson:thang-dong-thang-vang) varten rauhaan." },
      ],
    },
    {
      id: "kenen-takia-tullaan",
      title: "Kysymys 4: tullaanko salonkiin vai sinun käsiisi?",
      blocks: [
        { p: "Puolet asiakkaista tulee Hannan takia. Jos hän siirtyy uuteen salonkiin, osa voi seurata mukana, osa jäädä Linalle ja osa lähteä muualle." },
        { p: "Riskin suuruuden voi silti laskea. Oletetaan, että käyntejä on 100 kuussa ja niistä 50 on Hannan. Hän tekee töitä viisi päivää viikossa ja antaisi kaksi päivää uudelle salongille. Silloin noin 20 käyntiä kuussa tarvitsee toisen tekijän tai toisen päivän. Jos yhdestä käynnistä jää 17 euroa materiaalien ja palkan jälkeen, vaarassa on enintään 340 euroa kuussa. Lisää se laskelmaasi." },
        { p: "Voit pienentää osuutta jo nyt: esittele tekijät vakioasiakkaille ja istu ensimmäisellä kerralla vieressä. Vaiheet ovat artikkelissa [kaikki haluavat omistajan tuoliin](lesson:khach-chi-chon-chu-tiem). VaraaAissa näet myynnin tekijöittäin, joten sinun ei tarvitse arvailla." },
      ],
    },
    {
      id: "ei-viela",
      title: "Rehelliset vastaukset: ”ei vielä” ei ole sama kuin ”ei”",
      blocks: [
        { img: { src: shot("tra-loi-that-long"), w: 900, h: 980, alt: "Videon kuva ”Rehelliset vastaukset”: pyörii itsestään, Lina pärjää 2 viikkoa: kyllä; vetäjää ei ole vielä valittu: ei; vararahasto vasta 4 kuukautta: ei; asiakkaista puolet tulee Hannalle: puolet; merkitty esimerkiksi", caption: "Yksi kyllä, kaksi keskeneräistä ja yksi puolikas." } },
        { p: "Hannan vastaus on ”ei vielä”. Nyt hän tietää tarkalleen, mitä puuttuu: yksi ihminen ja kahden kuukauden rahat. Kun ystävä kysyy uudestaan, vastaus on valmiina:" },
        { note: "”Haluaisin kovasti. Minulta puuttuu vielä vetäjä ja vähän säästöjä. Annan itselleni vuoden ja katson sitten uudestaan.”", kind: "tip", title: "Kun kaikki kehottavat laajentamaan" },
        { p: "Sama lause auttaa, kun joku tarjoaa hienoa liiketilaa ja vastaus pitäisi antaa tänään. Uusia tiloja tulee vielä. Allekirjoitetusta sopimuksesta on vaikea päästä irti, joten lue ensin, mitä [liiketilan vuokrasopimuksesta](lesson:hop-dong-thue-mat-bang) kannattaa tarkistaa." },
      ],
    },
    {
      id: "vuoden-suunnitelma",
      title: "Vuoden suunnitelma: ensin ihminen, sitten raha",
      blocks: [
        { img: { src: shot("ke-hoach-mot-nam"), w: 900, h: 980, alt: "Videon kuva: ”1 vuoden suunnitelma. Ensin ihminen, sitten raha”", caption: "Valitse vetäjä ja säästä kaksi kuukautta lisää." } },
        { p: "Hanna kirjaa vuodelle kaksi tehtävää: valitse vetäjä ja säästä kaksi kuukautta lisää. Taulukossa ne on jaettu neljään osaan. Muokkaa sitä omaan tilanteeseesi." },
        {
          table: {
            head: ["Neljännes", "Ihminen", "Raha ja salonki"],
            rows: [
              ["1", "Juttele ehdokkaan kanssa ja kysy, haluaako hän tehtävän", "Erota omat rahat ja salongin rahat, avaa säästötili"],
              ["2", "Anna töitä osissa: ensin työvuorot, sitten tilaukset", "Kirjoita ohjeet asioista, joista sinulle soitetaan"],
              ["3", "Hän vetää salonkia kaksi viikkoa, kun olet poissa", "Laske uudestaan, kuka tulee sinulle ja kuka salonkiin"],
              ["4", "Sopikaa tehtävästä ja palkasta kirjallisesti", "Vastaa neljään kysymykseen uudestaan. Etsi tilaa vasta sitten"],
            ],
          },
        },
        { p: "Kun toinen salonki avataan, pidä kalenterit, tekijät ja hinnastot erillään. VaraaAissa on sitä varten [toimipisteet](lesson:chi-nhanh): yksi tili ja jokaiselle salongille oma varaussivu." },
      ],
    },
  ],
  howTo: {
    title: "Vastaa neljään kysymykseen puolessa tunnissa",
    id: "vastaa-tana-iltana",
    after: "vuoden-suunnitelma",
    lead: "Ota kynä ja paperia.",
    steps: [
      { name: "Muista viime vapaasi", text: "Montako päivää olit poissa ja montako kertaa sinulle soitettiin? Jos et ole ollut poissa, vastaus on ”ei vielä”." },
      { name: "Kirjoita yksi nimi", text: "Kuka johtaisi uutta salonkia, ja oletko kysynyt häneltä? Jätä rivi tyhjäksi, jos nimeä ei ole." },
      { name: "Jaa säästöt", text: "Jaa vararahat uuden salongin kuukauden kiinteillä kuluilla. Tulos on kuukausien määrä." },
      { name: "Laske omat asiakkaasi", text: "Käy läpi neljä viime viikkoa ja laske, moniko varasi ajan nimenomaan sinulle." },
      { name: "Merkitse päivä", text: "Kirjoita jokaisen ”ei vielä” -vastauksen viereen yksi tehtävä ja päivä, jolloin vastaat uudestaan." },
    ],
  },
  faq: [
    { q: "Milloin kannattaa avata toinen salonki?", a: "Silloin, kun ensimmäinen pyörii ilman sinua, vetäjä on suostunut ja rahat riittävät kuukausiin ilman voittoa. Pelkkä täysi kalenteri ei vielä riitä perusteeksi." },
    { q: "Paljonko rahaa toiseen salonkiin tarvitaan?", a: "Kerro kuukauden kiinteät kulut niiden kuukausien määrällä, joihin haluat varautua. Lisää remontti, vuokravakuus ja kalusteet. Hannan kuusi kuukautta on esimerkki. Käy omat lukusi läpi kirjanpitäjän kanssa." },
    { q: "Kalenteri on täynnä. Mitä muuta voin tehdä?", a: "Katso ensin hintoja, aukioloaikoja ja tekijöiden vapaita tunteja. Yksi uusi tekijä tai pieni hinnankorotus voi helpottaa kiirettä paljon pienemmällä riskillä." },
    { q: "Entä jos asiakkaat seuraavat minua uuteen salonkiin?", a: "Osa varmasti seuraa. Esittele tekijät ajoissa ja kerro selvästi, minä päivinä olet missäkin, jotta asiakas voi valita." },
  ],
  related: ["chon-nguoi-quan-ly", "nghi-mot-tuan-tiem-van-chay", "tach-tien-tiem-tien-nha", "hop-dong-thue-mat-bang"],
};

export default article;
