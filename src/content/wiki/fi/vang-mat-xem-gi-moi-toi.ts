import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/vang-mat-xem-gi-moi-toi/${name}.webp`;
const shot = (name: string) => `/wiki/vang-mat-xem-gi-moi-toi/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-johtaminen-etana",
  lesson: "vang-mat-xem-gi-moi-toi",
  category: "salon",
  title: "Salongin johtaminen etänä: neljä asiaa ja kymmenen minuuttia joka ilta",
  metaTitle: "Salongin johtaminen etänä: 4 asiaa joka ilta",
  metaDescription:
    "Salongin johtaminen etänä ilman jatkuvia puheluita: huominen kalenteri, päivän kassa, tulematta jääneet ja yksi viesti. Mukana kassalaskelma ja viestipohja.",
  keyword: "salongin johtaminen etänä",
  keywords: ["kassan täsmäytys salongissa", "kassasta puuttuu rahaa", "kahden salongin johtaminen", "päivän raportti omistajalle", "asiakas jäi tulematta"],
  excerpt: "Kaksi salonkia, yksi Hanna ja kuusi puhelua päivässä. Lina ei ehdi tehdä töitään, joten he sopivat uuden tavan: päivällä ei soiteta, illalla riittää kymmenen minuuttia.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-vang-mat-xem-gi-moi-toi"),
    alt: "Piirroskuva: vasemmalla omistaja on illalla kotona tabletin ja teekupin kanssa, oikealla hän seisoo surullisen tekijän vieressä",
  },
  takeaways: [
    "**Älä soita päivällä**, ellei asia ole kiireellinen. Illalla riittää kymmenen minuuttia.",
    "Katso neljä asiaa: **huominen kalenteri, päivän rahat, tulematta jääneet ja yksi viesti** esihenkilöltä.",
    "Kun kassa ei täsmää, **kysy, älä syytä**.",
    "Lähetä tulematta jääneelle asiakkaalle viesti ja **kysy, onko kaikki hyvin**.",
    "Käy kummassakin salongissa kerran viikossa **kuuntelemassa**.",
  ],
  intro: [
    "Salongin johtaminen etänä tarkoittaa monelle omistajalle puhelimeen tarttumista. Hannalla on kaksi salonkia, mutta hän voi olla vain yhdessä. Siksi hän soittaa Linalle kuusi kertaa päivässä. Lina huokaa: ”Kun soitat koko ajan, en ehdi tehdä töitä.”",
    "Tämä artikkeli kuuluu videoon ”Kun et ole salongissa: neljä asiaa joka ilta” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty ja luvut ovat esimerkkejä. Kassalaskelma, kiireellisten asioiden lista, viestipohja ja kahden viikon katsaus on lisätty tähän artikkeliin.",
  ],
  sections: [
    {
      id: "kuusi-puhelua",
      title: "Mitä kuusi puhelua päivässä maksaa?",
      blocks: [
        { p: "Jos yksi puhelu kestää viisi minuuttia, kuudesta tulee puoli tuntia päivässä. Joka kerta Lina keskeyttää työnsä, ja asiakas odottaa. Hannakaan ei rauhoitu, sillä vastaus ”ihan hyvin menee” ei kerro hänelle mitään." },
        { img: { src: shot("ban-ngay-khong-goi"), w: 900, h: 980, alt: "Videon kuva: ”Päivällä ei puheluita, illalla 10 minuuttia”", caption: "Uusi sopimus." } },
        { p: "He sopivat, ettei päivällä enää soiteta ja että Hanna katsoo asiat illalla kymmenessä minuutissa. Tämä toimii vain, jos molemmat tietävät, mikä on kiireellistä. Tästä listasta voi aloittaa:" },
        {
          table: {
            head: ["Soita heti", "Voi odottaa iltaan"],
            rows: [
              ["Joku loukkaantuu, tulipalo, sähkökatko, vesivahinko", "Jokin sävy on loppu, hiustenkuivaaja pitää ääntä"],
              ["Asiakkaalla on käynnin jälkeen turvotusta, kipua tai huono olo", "Asiakas ei pitänyt sävystä, ja työ on jo korjattu"],
              ["Tiimi kokee tilanteen turvattomaksi", "Kaksi tekijää haluaa vaihtaa vuoroja ensi viikolla"],
              ["Salonkia ei saada auki", "Ideat hinnoista, paketeista ja sisustuksesta"],
            ],
          },
        },
        { p: "Hätätilanteessa tiimi soittaa ensin hätänumeroon 112 ja vasta sitten omistajalle. Kirjoita ylös myös se, mistä Lina saa päättää itse. Taulukko löytyy artikkelista [ensimmäistä kertaa esihenkilönä](lesson:lan-dau-lam-quan-ly)." },
      ],
    },
    {
      id: "nelja-asiaa-illalla",
      title: "Neljä asiaa joka ilta",
      blocks: [
        { h3: "1. Huominen kalenteri" },
        { img: { src: shot("lich-ngay-mai"), w: 900, h: 980, alt: "Videon kuva ”Huomisen kalenteri”: mitkä ajat ovat vapaana?", caption: "Aloita huomisesta, koska siihen voi vielä vaikuttaa." } },
        { p: "Mitkä ajat ovat vapaana, ja keneltä puuttuu asiakkaita? VaraaAissa jokaisella [toimipisteellä](lesson:chi-nhanh) on oma [kalenterinsa](lesson:lich-hen), jossa tekijöillä on omat sarakkeensa. Katso ensin toinen salonki ja vaihda sitten toiseen. Jos tyhjää on paljon, pyydä Linaa lähettämään viesti niille vakioasiakkaille, jotka ovat antaneet siihen luvan." },
        { h3: "2. Päivän rahat" },
        { p: "Täsmääkö kassa kirjanpidon kanssa? Rahat laskee se, joka sulkee salongin, ja sinä katsot tuloksen. Lasku on aina sama:" },
        {
          table: {
            head: ["Rivi", "Esimerkki"],
            rows: [
              ["Pohjakassa aamulla", "100 €"],
              ["Plus asiakkaiden käteismaksut kirjanpidosta", "+ 320 €"],
              ["Miinus kassasta maksetut ostot, joista on kuitti", "− 15 €"],
              ["Kassassa pitäisi olla", "405 €"],
              ["Laskettu summa", "400 €"],
              ["Ero", "5 € puuttuu"],
            ],
          },
        },
        { p: "Vertaa korttimaksuja erikseen maksupäätteen raporttiin." },
        { h3: "3. Kuka jäi tulematta?" },
        { p: "Kysy, onko kaikki hyvin, äläkä syyttele. ”Hei Julia, odotimme sinua tänään. Onhan kaikki hyvin? Kerro, milloin sinulle sopisi, niin etsin uuden ajan.” Jos sama asiakas jää usein tulematta, lue [ennakkomaksusta](lesson:dat-coc-giu-lich)." },
        { h3: "4. Yksi viesti Linalta" },
        { img: { src: shot("mot-tin-cua-linh"), w: 900, h: 980, alt: "Videon kuva ”Yksi viesti Linalta”: ”Kaikki hyvin. Huomenna yksi tilaus kuitattavaksi.”", caption: "Yksi viesti korvaa kuusi puhelua." } },
        { p: "Kysymys on joka ilta sama: ”Tapahtuiko tänään jotain, missä tarvitaan minua?” Rauhallisena päivänä vastaukseksi riittää ”kaikki hyvin”. Tärkeintä on, että viesti tulee." },
      ],
    },
    {
      id: "tiistai-ilta",
      title: "Hannan tiistai-ilta",
      blocks: [
        { img: { src: shot("bang-toi-thu-ba"), w: 900, h: 980, alt: "Videon kuva ”Tiistai-ilta”: huomisen kalenterissa 3 h vapaana, viesti vakioasiakkaille; kassasta puuttuu 5 €, vertaa kirjanpitoon; 1 asiakas jäi tulematta, kysy, onko kaikki hyvin; merkitty esimerkiksi", caption: "Koko ilta kolmella rivillä." } },
        { p: "Huomenna on kolme tuntia vapaana, kassasta puuttuu viisi euroa ja yksi asiakas jäi tulematta. Kymmenen minuuttia voisi mennä näin:" },
        {
          table: {
            head: ["Minuutit", "Mitä Hanna näkee", "Mitä hän tekee", "Mitä hän jättää tekemättä"],
            rows: [
              ["1–4", "Huomenna 3 tuntia vapaana", "Pyytää Linaa viestimään vakioasiakkaille", "Ei hätäistä alennusta"],
              ["5–7", "Kassasta puuttuu 5 €", "Pyytää Linaa ja Emmaa muistelemaan päivää", "Ei arvailuja siitä, kuka rahat otti"],
              ["8", "Yksi asiakas jäi tulematta", "Pyytää salonkia kysymään, onko kaikki hyvin", "Ei viestejä myöhään illalla"],
              ["9–10", "Tilaus odottaa kuittausta", "”Kuittaan sen ennen kymmentä”", "Ei pitkää kysymyslistaa"],
            ],
          },
        },
        { p: "Sitten tabletti laitetaan pois. Pidempää keskustelua vaativat asiat odottavat viikkokäyntiä." },
      ],
    },
    {
      id: "kassa-ei-tasmaa",
      title: "Kun kassa ei täsmää",
      blocks: [
        { p: "Hanna kysyy viidestä eurosta, mutta ei syytä ketään. Selviää, että Emma antoi vaihtorahaa väärin. Jos ensimmäinen kysymys olisi ollut ”kuka rahat otti?”, Emma ei ensi kerralla uskaltaisi kertoa." },
        { p: "Etsi virhettä tässä järjestyksessä: laske rahat uudelleen, tarkista aamun pohjakassa, etsi ostos, jota ei kirjattu, etsi korttimaksu, joka merkittiin käteiseksi, ja mieti vasta sitten vaihtorahoja." },
        { note: "”Kassasta puuttuu tänään viisi euroa. Muistatko, jäikö jotain kirjaamatta tai menikö vaihtoraha väärin? Ei haittaa, haluaisin vain löytää syyn.”", kind: "tip", title: "Näin voit kysyä" },
        { p: "Älä vähennä puuttuvaa summaa kenenkään palkasta omalla päätökselläsi. Työnantajan oikeudet vaihtelevat maittain, joten tarkista säännöt ensin. Kirjaa pieni yksittäinen ero ylös ja jatka eteenpäin. Jos eroja tulee usein, muuta tapaa: pohjakassan laskee kaksi ihmistä, jokainen vuoro täsmäyttää oman kassansa ja vaihtoraha lasketaan ääneen." },
        { p: "Virhe löytyy nopeammin, kun tekijä kirjaa maksun heti asiakkaan jälkeen. VaraaAin [myynnissä työntekijöittäin](lesson:doanh-thu-nhan-vien) näet jokaisesta varauksesta sekä perittävän että kirjatun summan." },
      ],
    },
    {
      id: "kerran-viikossa",
      title: "Käy paikalla kerran viikossa ja kuuntele",
      blocks: [
        { p: "Näytöltä näkee luvut, mutta ei ihmisten kasvoja. Hanna käy kummassakin salongissa kerran viikossa. Hän ei kierrä tarkastamassa nurkkia. Hän istuu alas ja kysyy: mikä väsytti tällä viikolla eniten, mistä asiakkaat valittavat, mitä tarvitsette minulta?" },
        { p: "Katso kahden viikon päästä kaikki neljätoista iltaa yhdessä. Yksi huono ilta ei vielä kerro paljon. Sama asia viisi kertaa kannattaa ottaa puheeksi:" },
        {
          table: {
            head: ["Mikä toistuu", "Mahdollinen syy", "Kokeile"],
            rows: [
              ["Joka keskiviikkoaamu on tyhjä", "Asiakkaat eivät ole tottuneet siihen aikaan", "Muuta vuoroja tai myy [hiljaisten aikojen pakettia](lesson:combo-van-co-loi)"],
              ["Kassa heittää aina samassa vuorossa", "Kassan sulkemisesta ei ole selvää ohjetta", "Kirjoittakaa [yhden sivun ohje](lesson:quy-trinh-mot-trang)"],
              ["Yhä useampi jää tulematta", "Aika unohtuu", "Tarkista muistutukset ja ennakkomaksut"],
              ["Lina tarvitsee joka ilta päätöksen", "Hän ei saa päättää tarpeeksi itse", "Anna yksi asia lisää hänen päätettäväkseen"],
            ],
          },
        },
        { p: "Viikon luvuille on oma hetkensä maanantaiaamuna: katso [viisi lukua joka viikko](lesson:nam-con-so-moi-tuan). Jos haluat olla poissa useita päiviä, lue [miten salonki pyörii viikon ilman sinua](lesson:nghi-mot-tuan-tiem-van-chay)." },
      ],
    },
  ],
  howTo: {
    title: "Vaihda puhelut kymmeneen minuuttiin",
    id: "aloita-talla-viikolla",
    after: "kerran-viikossa",
    steps: [
      { name: "Sovi esihenkilön kanssa", text: "Valitkaa kiinteä aika sulkemisen jälkeen ja kirjoittakaa, mikä on kiireellistä." },
      { name: "Sopikaa viestin muodosta", text: "Neljä riviä: täsmääkö kassa, kuka jäi tulematta, mitä hoidin itse, mitä tarvitsen sinulta." },
      { name: "Tarkista käyttöoikeudet", text: "Varmista, että näet puhelimellasi molempien salonkien kalenterit ja myynnin." },
      { name: "Pidä kiinni viikon ajan", text: "Kun tekisi mieli soittaa, kirjoita kysymys paperille. Iltaan mennessä moni niistä on jo ratkennut." },
      { name: "Kysy, miten meni", text: "Kysy viikon lopussa esihenkilöltä, mikä on nyt paremmin ja mitä vielä puuttuu." },
    ],
  },
  faq: [
    { q: "Mitä omistajan kannattaa katsoa joka ilta, kun hän ei ole paikalla?", a: "Huomisen vapaat ajat, täsmääkö kassa kirjanpidon kanssa, kuka jäi tulematta ja yksi viesti esihenkilöltä. Aikaa menee noin kymmenen minuuttia." },
    { q: "Mitä teen, kun kassasta puuttuu rahaa?", a: "Laske uudelleen ja tarkista pohjakassa, puuttuvat kuitit ja väärin merkityt maksut. Kysy rauhallisesti. Älä vähennä summaa palkasta omalla päätökselläsi, sillä säännöt vaihtelevat maittain." },
    { q: "Entä jos päivällä tapahtuu jotain vakavaa?", a: "Tehkää lista etukäteen. Heti soitetaan, jos joku loukkaantuu, syttyy tulipalo, asiakkaalla on turvotusta tai kipua tai salonkia ei saada auki. Hätätilanteessa soitetaan ensin 112." },
    { q: "Miten usein omistajan pitäisi käydä salongissa?", a: "Hanna käy kummassakin kerran viikossa. Uusi salonki voi tarvita enemmän. Kerro etukäteen, milloin tulet, jotta kaikilla on aikaa jutella." },
  ],
  related: ["lan-dau-lam-quan-ly", "nam-con-so-moi-tuan", "nghi-mot-tuan-tiem-van-chay", "doanh-thu-nhan-vien"],
};

export default article;
