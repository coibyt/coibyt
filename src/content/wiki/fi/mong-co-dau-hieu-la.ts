import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mong-co-dau-hieu-la/${name}.webp`;
const shot = (name: string) => `/wiki/mong-co-dau-hieu-la/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "milloin-kynsia-ei-tehda",
  lesson: "mong-co-dau-hieu-la",
  category: "salon",
  title: "Milloin kynsiä ei tehdä: kolme merkkiä, joista lopetat, ja miten kerrot sen asiakkaalle",
  metaTitle: "Milloin kynsiä ei tehdä? 3 merkkiä, joista lopetat",
  metaDescription:
    "Milloin kynsiä ei tehdä: punoittava tai turvonnut iho, haava, irtoava tai outo kynsi. Näin sanot sen ystävällisesti, mitä vältät ja miten siivoat lopuksi.",
  keyword: "milloin kynsiä ei tehdä",
  keywords: ["turvonnut sormi ja kynsihoito", "tumma juova kynnen alla", "kynsi irtoaa alustastaan", "miten kieltäytyä asiakkaasta", "välineiden desinfiointi kynsisalongissa"],
  excerpt: "Yksi sormi on punainen ja turvonnut, ja asiakas pyytää peittämään sen lakalla. Tekijän ei tarvitse tietää syytä. Riittää, että hän tietää, milloin lopettaa ja mitä sanoa.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-mong-co-dau-hieu-la"),
    alt: "Piirroskuva kynsisalongista: vasemmalla tekijä katsoo tarkasti asiakkaan sormea, oikealla omistaja seisoo tekijänsä vieressä",
  },
  takeaways: [
    "Tekijä **ei nimeä sairautta, ei hoida eikä neuvo lääkettä**. Hän huomaa ja lopettaa.",
    "Lopeta, jos kynttä ympäröivä iho on punainen, turvonnut tai kipeä tai siinä on märkää, jos iho on rikki tai jos kynsi irtoaa tai sen väri on outo.",
    "Kynnen alla on **tumma juova**, eikä asiakas muista lyöneensä sormea: neuvo käymään lääkärissä pian.",
    "Älä peitä. Lakan alta ei näe, jos tilanne pahenee, ja välineistä se voi tarttua muihin.",
    "Puhu hiljaa. Pese lopuksi kädet, pyyhi pöytä ja desinfioi välineet.",
  ],
  intro: [
    "Milloin kynsiä ei tehdä? Kysymys tulee eteen yllättäen. Asiakas ojentaa kätensä, yksi sormi on punainen ja turvonnut, ja hän sanoo: ”Ei se mitään, peitä se vain lakalla.” Tekijä epäröi, koska kieltäytyminen tuntuu tylyltä.",
    "Tämä artikkeli kuuluu videoon ”Kynnessä on jotain outoa: tehdäänkö vai ei?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna, Lina ja asiakas ovat keksittyjä hahmoja. **Artikkeli ei ole lääketieteellinen neuvo** eikä korvaa lääkäriä. Se kertoo, milloin työ kannattaa lopettaa ja miten asian voi sanoa.",
  ],
  sections: [
    {
      id: "emme-arvaile-sairauksia",
      title: "Teemme kynsiä, emme arvaile sairauksia",
      blocks: [
        { p: "Lina kysyy Hannalta, mitä tehdään. Hanna vastaa: ”Me teemme kynsiä, emme ole lääkäreitä. Me emme arvaile sairauksia.” Kukaan salongissa ei voi tietää varmasti, mistä on kyse." },
        { p: "Väärä arvaus voi pelästyttää asiakkaan turhaan. Se voi myös rauhoittaa häntä niin, ettei hän käy näyttämässä sormea kenellekään. **Kerro, mitä näet**, sillä se pitää aina paikkansa: ”Tämä sormi näyttää punaiselta ja turvonneelta.” Tekijän tarvitsee vastata vain yhteen kysymykseen: näyttääkö tämä normaalilta? Jos hän epäröi, työtä ei tehdä." },
        { p: "Sano tekijöille etukäteen, että jokainen saa lopettaa työn, myös uusin. Lupaa ei tarvitse kysyä, eikä kukaan moiti menetetystä ajasta." },
      ],
    },
    {
      id: "kolme-merkkia",
      title: "Kolme merkkiä, joista lopetat",
      blocks: [
        { p: "Katso kaikki kymmenen sormea hyvässä valossa, kun vanha lakka on poistettu. Tee se ennen kuin viilaat tai kosket kynsinauhoihin." },
        { img: { src: shot("ba-dau-hieu-dung-lai"), w: 900, h: 980, alt: "Videon kuva ”Älä tee, jos näet”: punoitus, turvotus, kipu tai märkä kynnen ympärillä; iho rikki tai verta, pienikin haava; kynsi irtoaa tai outo väri, eikä asiakas tiedä syytä; ei korvaa lääkärin arviota", caption: "Kolme merkkiä. Ei korvaa lääkärin arviota." } },
        {
          table: {
            head: ["Mitä näet", "Mitä teet", "Mitä et tee"],
            rows: [
              ["Iho kynnen ympärillä on punainen, turvonnut tai kipeä, tai siinä on märkää", "Lopeta ja neuvo näyttämään se terveysasemalla", "Älä painele, puhkaise tai liota"],
              ["Iho on rikki tai vuotaa verta, pienikin haava", "Lopeta ja varaa uusi aika, kun iho on parantunut", "Älä levitä tuotteita haavaan"],
              ["Kynsi irtoaa tai sen väri on outo, eikä asiakas tiedä syytä", "Jätä kynsi paljaaksi ja neuvo lääkäriin", "Älä viilaa ohueksi äläkä peitä geelillä"],
              ["Kynnen alla on tumma juova, eikä asiakas muista lyöneensä sormea", "Neuvo käymään lääkärissä pian", "Älä arvaile äläkä sano ”ei se varmaan mitään ole”"],
            ],
          },
        },
        { p: "Viimeisestä rivistä vielä rauhallinen lisäys. Jos kynnen alla on tumma juova eikä asiakas muista mitään iskua, hänen kannattaa käydä lääkärissä pian, koska lääkärit haluavat sulkea pois vakavat syyt. Kerro se ja jätä asia siihen." },
        { note: "Jos asiakkaalla on kuumetta, punoitus leviää nopeasti tai sormi on hyvin kipeä, älä neuvo odottamaan. Suomessa Päivystysapu vastaa numerossa 116117 ja neuvoo, minne pitää lähteä. Hätätilanteessa soitetaan numeroon 112.", kind: "warn", title: "Jos asiakas voi huonosti" },
      ],
    },
    {
      id: "miksi-ei-peiteta",
      title: "Miksi sitä ei vain peitetä?",
      blocks: [
        { p: "Asiakas pyytää peittämistä, koska häntä nolottaa tai illalla on juhlat. Syitä kieltäytyä on kaksi. Lakan alta ei näe, jos tilanne pahenee, ehkä viikkoihin. Lisäksi viila, pihdit tai sivellin, joka koski sormeen, voi tartuttaa seuraavan asiakkaan." },
        { p: "Entä muut yhdeksän kynttä? Video puhuu vain siitä kynnestä, jossa on jotain outoa. Oppitunnin [milloin asiakasta ei hoideta](lesson:khi-nao-khong-lam) mukaan terveet kynnet voi tehdä, kunhan välineet puhdistetaan sen jälkeen erityisen huolellisesti. Jos epäröit yhtään, siirrä koko aika." },
      ],
    },
    {
      id: "mita-sanot",
      title: "Mitä sanot ja mitä jätät sanomatta",
      blocks: [
        { p: "Lina sanoo ystävällisesti: ”Tätä kynttä en voi nyt tehdä. Näyttäisitkö sen lääkärille?” Sana ”nyt” kertoo, että asiakas on tervetullut takaisin." },
        { img: { src: shot("linh-noi-nhe-nhang"), w: 900, h: 980, alt: "Videon kuva, jossa Lina sanoo asiakkaalle: Tätä kynttä en voi nyt tehdä. Näyttäisitkö sen lääkärille?", caption: "Kaksi lyhyttä lausetta riittää." } },
        { img: { src: shot("ba-dieu-dung-lam"), w: 900, h: 980, alt: "Videon kuva ”3 asiaa, joita ei tehdä”: sairauden nimeäminen, se on lääkärin työ; lääkkeen neuvominen, me emme määrää lääkkeitä; kovaan ääneen puhuminen, se on asiakkaan oma asia", caption: "Ei sairauden nimeä, ei lääkettä, ei yleisöä." } },
        { ul: [
          "**Älä nimeä sairautta**, vaikka olisit nähnyt samannäköistä ennenkin.",
          "**Älä neuvo lääkettä.** Se koskee myös apteekin voiteita ja kotikonsteja.",
          "**Älä puhu niin, että muut kuulevat.** Kumarru lähemmäs ja laske ääntäsi tai siirtykää sivummalle.",
        ] },
        {
          table: {
            head: ["Asiakas sanoo", "Voit vastata"],
            rows: [
              ["”Mikä siinä sinusta on?”", "”En osaa sanoa. Näen vain, että se on punainen ja turvonnut. Lääkäri osaa kertoa enemmän.”"],
              ["”Mutta minulla on illalla juhlat.”", "”Ymmärrän, ja olen pahoillani. En silti haluaisi peittää sitä. Kun sormi on kunnossa, etsin sinulle pian ajan.”"],
              ["”Toisessa salongissa tämä tehtiin.”", "”Minä en silti tee tätä nyt. Näytä se ensin lääkärille.”"],
              ["”Mitä siihen pitäisi laittaa?”", "”Kysy sitä lääkäriltä tai apteekista.”"],
            ],
          },
        },
        { p: "Päättäkää etukäteen, mitä ennakkomaksulle tapahtuu. Se voi esimerkiksi siirtyä seuraavaan kertaan tai palautua asiakkaalle. Silloin kukaan ei vaadi kynsiä rahan takia. Säännöt vaihtelevat maittain, joten tarkista ne." },
      ],
    },
    {
      id: "kun-asiakas-on-lahtenyt",
      title: "Kun asiakas on lähtenyt: pese, pyyhi, desinfioi",
      blocks: [
        { p: "Tee tämä, vaikka olisit vain pitänyt asiakasta kädestä. Pese kädet, pyyhi pöytä ja desinfioi kaikki välineet, jotka koskivat sormeen. Heitä kertakäyttöiset tarvikkeet, kuten paperiviilat, pois. Välineet harjataan puhtaiksi ennen liuosta, ja liuoksessa ne pidetään pakkauksessa mainitun ajan. Koko järjestys on artikkelissa [välinehuolto jokaisen asiakkaan jälkeen](lesson:ve-sinh-dung-cu)." },
        { img: { src: shot("rua-tay-khu-trung"), w: 900, h: 980, alt: "Videon kuva siivouksesta asiakkaan lähdettyä: pese kädet, pyyhi pöytä, desinfioi välineet", caption: "Ennen kuin seuraava asiakas istuutuu." } },
        { p: "Kirjoita sitten yksi rivi siitä, mitä näit: ”5.5. oikea etusormi punainen ja turvonnut, ei tehty, neuvottu lääkäriin.” Älä kirjoita sairauden nimeä. VaraaAissa [asiakasrekisterin](lesson:khach-hang) muistiinpanon näkee vain salonki. Kyse on terveystiedosta, joten kirjaa vain se, mitä seuraava käynti vaatii, ja tarkista tietosuojaohjeet." },
        { p: "Tarinassa asiakas palaa muutaman viikon päästä: ”Lääkärin mukaan kaikki on kunnossa. Hyvä, että sanoit.” Aina ei käy näin hyvin. Kun asiakas tulee takaisin, katso sormi uudelleen ja tee kynnet vasta, kun iho ja kynsi näyttävät normaaleilta." },
        { note: "Yksi kysymys riittää: ”Sanoiko lääkäri mitään kynsien tekemisestä?” Sinun ei tarvitse tietää, mistä oli kyse.", kind: "tip", title: "Kun asiakas palaa" },
      ],
    },
  ],
  howTo: {
    title: "Kuusi askelta, kun kynsi näyttää oudolta",
    id: "kuusi-askelta",
    after: "kun-asiakas-on-lahtenyt",
    lead: "Laita ohje taukohuoneen seinälle, ei asiakkaiden nähtäville.",
    steps: [
      { name: "Katso ensin", text: "Tarkista kaikki kymmenen sormea hyvässä valossa ilman lakkaa." },
      { name: "Lopeta", text: "Laske välineet pöydälle. Älä kokeile viilata vielä vähän." },
      { name: "Kerro, mitä näet", text: "”Tämä näyttää punaiselta ja turvonneelta.” Älä nimeä sairautta." },
      { name: "Neuvo lääkäriin hiljaisella äänellä", text: "”Tätä kynttä en voi nyt tehdä. Näyttäisitkö sen lääkärille?”" },
      { name: "Siivoa", text: "Pese kädet, pyyhi pöytä, desinfioi välineet ja heitä kertakäyttöiset pois." },
      { name: "Kirjoita yksi rivi", text: "Päivä, sormi, mitä näit ja mitä neuvoit." },
    ],
  },
  faq: [
    { q: "Voiko kynnet tehdä, jos sormi on punainen ja turvonnut?", a: "Sitä sormea ei tehdä. Kun iho kynnen ympärillä on punainen, turvonnut tai kipeä tai siinä on märkää, työ lopetetaan. Neuvo asiakasta ottamaan yhteyttä terveysasemaan ja varaa uusi aika, kun sormi on kunnossa." },
    { q: "Voiko värjäytyneen kynnen peittää geelillä?", a: "Ei, jos asiakas ei tiedä, mistä väri johtuu. Peitettynä muutosta ei näe. Jätä kynsi paljaaksi ja neuvo näyttämään se lääkärille." },
    { q: "Mitä sanon tummasta juovasta kynnen alla?", a: "Kysy, muistaako asiakas lyöneensä sormea. Jos ei muista, neuvo rauhallisesti ja muiden kuulematta käymään lääkärissä pian. Älä arvaile syytä." },
    { q: "Entä jos asiakas suuttuu, kun kieltäydyn?", a: "Kerro, että olet huolissasi hänestä, äläkä vetoa sääntöihin. Tarjoa uutta aikaa, kun sormi on kunnossa. Jos hän on silti vihainen, voit pitää kiinni päätöksestäsi." },
  ],
  related: ["khi-nao-khong-lam", "ve-sinh-dung-cu", "khach-hang", "khach-noi-lam-tu-nhien"],
};

export default article;
