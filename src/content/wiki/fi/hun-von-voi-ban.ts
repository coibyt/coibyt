import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hun-von-voi-ban/${name}.webp`;
const shot = (name: string) => `/wiki/hun-von-voi-ban/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "yritys-ystavan-kanssa-mita-paperille",
  lesson: "hun-von-voi-ban",
  category: "salon",
  title: "Yritys ystävän kanssa: viisi asiaa paperille ennen kuin rahaa siirretään",
  metaTitle: "Yritys ystävän kanssa: 5 asiaa paperille ensin",
  metaDescription:
    "Yritys ystävän kanssa onnistuu paremmin, kun viisi asiaa on paperilla: panokset, voitto ja tappio, päätökset, palkat ja lähteminen. Mukana laskuesimerkit.",
  keyword: "yritys ystävän kanssa",
  keywords: ["salonki yhdessä ystävän kanssa", "yhtiökumppani salonkiin", "osakassopimus salongille", "voiton jakaminen yrityksessä", "yhtiökumppani haluaa lähteä"],
  excerpt: "Nina on ollut Hannan ystävä viisitoista vuotta ja haluaa mukaan salonkiin. He kirjoittavat viisi asiaa paperille, ja neljännessä kohdassa selviää, että he ajattelivat eri tavalla.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-hun-von-voi-ban"),
    alt: "Piirroskuva: vasemmalla salonkiyrittäjä ja hänen paras ystävänsä oranssissa jakussa lukevat yhdessä paperia, oikealla yrittäjä ja tekijä juttelevat pöydän ääressä",
  },
  takeaways: [
    "Kirjoittakaa viisi asiaa: **kuka antaa mitä, voitto ja tappio, kuka päättää, palkat ja mitä tapahtuu, kun toinen lähtee**.",
    "Salongissa tehdystä työstä saa palkan. **Ensin palkat, sitten vasta voitto.**",
    "Puhukaa tappiosta heti alussa. Voiton jakaminen on se helppo osa.",
    "Sopikaa jo nyt, miten lähtijän rahat maksetaan takaisin ja missä ajassa.",
    "Antakaa asiantuntijan lukea sopimus **ennen allekirjoitusta ja rahojen siirtoa**.",
  ],
  intro: [
    "Yritys ystävän kanssa alkaa usein iloisesta puhelusta. Hannan paras ystävä Nina soittaa: ”Ota minut mukaan!” He ovat tunteneet toisensa viisitoista vuotta, joten mihin papereita tarvitaan? Hanna on jo suostumassa. Sitten hän muistaa erään salongin. Kaksi ystävää perusti sen yhdessä, ja nyt he eivät edes tervehdi.",
    "Tämä artikkeli kuuluu videoon ”Yritys ystävän kanssa: mitä kirjoitetaan paperille?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot ovat keksittyjä ja luvut esimerkkejä. Teksti on yleistä tietoa eikä oikeudellista neuvontaa. Yritysmuodot, vastuu veloista ja verotus vaihtelevat maittain, joten antakaa asiantuntijan lukea sopimuksenne ennen allekirjoitusta.",
  ],
  sections: [
    {
      id: "kuka-antaa-mita",
      title: "1. Kuka antaa rahaa ja kuka työtä?",
      blocks: [
        { img: { src: shot("ai-gop-gi"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä kohdasta: ”Kuka antaa mitä? Rahaa vai työtä”", caption: "Jokaiselle riville nimi ja luku." } },
        { p: "Kirjoittakaa, paljonko kumpikin maksaa, minä päivänä ja mille tilille. Jos toinen tuo tuoleja tai laitteita, sopikaa niiden arvosta ja kirjatkaa sekin. Kirjatkaa työ yhtä tarkasti: montako päivää viikossa, mitä ja mistä alkaen." },
        { p: "Selvittäkää yksi asia heti: onko raha **sijoitus** vai **laina**? Laina maksetaan takaisin, meni salongilla miten tahansa. Sijoittaja jakaa sekä voitot että tappiot. Joku puhuu yhteisestä yrityksestä, mutta odottaa mielessään saavansa koko summan takaisin ensi vuonna. Jos ystäväsi haluaa rahansa varmasti takaisin, tehkää siitä [laina](lesson:vay-tien-mo-tiem)." },
      ],
    },
    {
      id: "voitto-ja-tappio",
      title: "2. Miten voitto jaetaan, ja kuka kantaa tappion?",
      blocks: [
        { img: { src: shot("loi-va-lo"), w: 900, h: 980, alt: "Videon kuva toisesta kohdasta: ”Voitto ja tappio. Kuka kantaa tappion?”", caption: "Jälkimmäinen kysymys jää usein kysymättä." } },
        { p: "Oletetaan, että Hannan osuus on 60 prosenttia ja Ninan 40, ja kaikki jaetaan samassa suhteessa. Jos voittoa on 1 000 euroa, Hanna saa 600 ja Nina 400. Jos tappiota on 1 000 euroa, Hanna maksaa 600 ja Nina 400. Se tuntuu reilulta. Kysykää silti, mitä tehdään kolmen tappiollisen kuukauden jälkeen ja paljonko kumpikin suostuu enintään lisäämään, ennen kuin istutte alas puhumaan." },
        { p: "Kirjatkaa myös, kuinka usein voittoa jaetaan ja paljonko salonkiin jätetään ensin. Jos tili tyhjennetään joka kuukausi, [hiljaiselle kaudelle](lesson:thang-dong-thang-vang) ei jää mitään. Salonki tarvitsee myös oman tilin, jotta yhteiset rahat eivät kulje [toisen lompakon kautta](lesson:tach-tien-tiem-tien-nha)." },
      ],
    },
    {
      id: "kuka-paattaa",
      title: "3. Kuka päättää mistäkin?",
      blocks: [
        { p: "Kaikesta yhdessä päättäminen väsyttää, ja yksin päättävä saa pian vihaisen ystävän. Jakakaa päätökset aiheittain. Taulukko on malli, ja summat ovat esimerkkejä:" },
        {
          table: {
            head: ["Asia", "Kuka päättää", "Milloin kysytään toiselta"],
            rows: [
              ["Palkkaus ja työvuorot", "Hanna", "Ennen irtisanomista tai koko tiimin palkankorotusta"],
              ["Hinnat", "Hanna ehdottaa", "Aina, kun hinnasto muuttuu"],
              ["Hankinnat alle 500 €", "Se, joka on salongissa", "Ei tarvitse, kuitti riittää"],
              ["Hankinnat yli 500 €", "Molemmat", "Aina ennen maksamista"],
              ["Lainat ja vuokrasopimukset", "Molemmat", "Aina, ja molemmat lukevat paperit"],
            ],
          },
        },
        { p: "Lisätkää rivi erimielisyyksiä varten. Esimerkiksi: nukutaan kaksi yötä ja kysytään sitten ihmiseltä, johon molemmat luottavat. Kirjoittakaa hänen nimensä jo nyt, kun kukaan ei ole vihainen." },
      ],
    },
    {
      id: "ensin-palkat",
      title: "4. Työstä saa palkan: ensin palkat, sitten voitto",
      blocks: [
        { img: { src: shot("luong-truoc-loi-sau"), w: 900, h: 980, alt: "Videon kuva neljännestä kohdasta: ”Työstä saa palkan. Ensin palkat, sitten voitto”", caption: "Palkka ja voitto-osuus ovat kaksi eri asiaa." } },
        { p: "Tässä ystävyys joutuu usein koetukselle. Toinen seisoo salongissa koko viikon, toinen on antanut vain rahaa, ja kuun lopussa loput jaetaan. Otetaan esimerkiksi kuukausi, josta jää 3 000 euroa ennen Hannan palkkaa. Hannan sovittu palkka on 2 000 euroa, ja voitto jaetaan 60/40." },
        {
          table: {
            head: ["Jakotapa", "Hanna saa", "Nina saa"],
            rows: [
              ["Kaikki jaetaan, ei palkkaa", "3 000 × 60 % = 1 800 €", "3 000 × 40 % = 1 200 €"],
              ["Ensin palkka, sitten jaetaan loput 1 000", "2 000 + 600 = 2 600 €", "400 €"],
            ],
          },
        },
        { p: "Ensimmäisessä tavassa Hanna tekee kuukauden töitä 200 euroa alle sovitun palkan, eikä hänen sijoituksensa tuota mitään. Toinen tapa näyttää, mikä on palkkaa ja mikä voittoa. Todelliseen palkkaan kuuluvat myös verot ja työnantajan maksut, joten kysy niistä kirjanpitäjältä." },
        { p: "Tässä kohdassa Nina sanoo: ”Annan vain rahaa. En tule salonkiin töihin.” Hanna oli kuvitellut, että Nina auttaisi vastaanotossa. Onneksi asia selvisi kahvipöydässä. Muuten se olisi selvinnyt vasta silloin, kun ensimmäinen tekijä sairastuu." },
      ],
    },
    {
      id: "kun-toinen-lahtee",
      title: "5. Mitä tapahtuu, kun toinen haluaa lähteä?",
      blocks: [
        { img: { src: shot("khi-mot-nguoi-rut"), w: 900, h: 980, alt: "Videon kuva viidennestä kohdasta: ”Kun toinen lähtee. Takaisin missä ajassa?”", caption: "Sopikaa tavasta ja aikataulusta." } },
        { p: "Syitä lähteä on monta: muutto, lapsi, sairaus tai äkillinen rahantarve. Silloin rahat ovat jo tuoleissa ja seinissä. Oletetaan, että Nina on sijoittanut 4 000 euroa. Jos koko summa maksetaan kerralla, palkkarahat voivat loppua. Kymmenen 400 euron erää salonki kestää paremmin." },
        { p: "Paperista pitää löytyä vastaus neljään kysymykseen:" },
        {
          ul: [
            "Montako kuukautta etukäteen lähtemisestä ilmoitetaan?",
            "Maksetaanko takaisin sijoitettu summa vai osuus salongin sen hetkisestä arvosta? Kuka arvon määrittää?",
            "Maksetaanko kerralla vai erissä, ja montako kuukautta?",
            "Mitä osuudelle tapahtuu kuoleman, vakavan sairauden tai avioeron jälkeen?",
          ],
        },
        { p: "Viimeisestä on vaikea puhua, ja juuri siinä asiantuntijasta on eniten apua. Kysykää häneltä myös, miten kumpikin vastaa salongin veloista. Vastaus riippuu yritysmuodosta ja maasta." },
      ],
    },
    {
      id: "miten-otat-puheeksi",
      title: "Miten otat asian puheeksi?",
      blocks: [
        { p: "Moni pelkää, että paperi näyttää epäluottamukselta. Kerro ystävällesi, miksi haluat sen:" },
        { note: "”Olet minulle tärkeämpi kuin mikään salonki. Siksi haluan, että kirjoitetaan nämä asiat nyt. Jos myöhemmin tulee ongelmia, ne koskevat vain salonkia eivätkä meitä.”", kind: "tip", title: "Valmis lause" },
        { p: "Jos vastaus on ”höh, mehän luotamme toisiimme”, älä ota rahaa vielä vastaan. Jos taas paperilta huomaatte, että haluatte eri asioita, olet pelastanut ystävyyden, eikä se ole maksanut mitään." },
        { p: "Kun salonki on auki, näytä luvut kumppanillesi säännöllisesti. VaraaAissa omistaja voi avata [myynnin tekijöittäin](lesson:doanh-thu-nhan-vien), ja voitte käydä kuukauden läpi yhdessä. Ota viereen oma listasi menoista." },
      ],
    },
  ],
  howTo: {
    title: "Ensimmäinen luonnos yhdessä iltapäivässä",
    id: "kirjoita-luonnos",
    after: "kun-toinen-lahtee",
    lead: "Valitkaa rauhallinen paikka, ottakaa kumpikin oma paperi ja kääntäkää puhelimet ylösalaisin.",
    steps: [
      { name: "Kirjoittakaa ensin yksin", text: "Kumpikin vastaa viiteen kohtaan puhumatta toiselle. Mukaan summat ja työpäivät." },
      { name: "Vaihtakaa paperit", text: "Ympyröikää kohdat, joissa vastaukset eroavat. Niistä puhutaan." },
      { name: "Kokeilkaa kolmea tilannetta", text: "Kuukausi, jossa on 1 000 euroa voittoa, kuukausi, jossa on 1 000 euroa tappiota, ja toisen lähtö. Löytyykö paperista vastaus?" },
      { name: "Tehkää yhteinen versio", text: "Muutama lyhyt lause jokaisesta kohdasta, lukuineen ja päivämäärineen." },
      { name: "Näyttäkää se asiantuntijalle", text: "Korjatkaa, allekirjoittakaa ja ottakaa kumpikin oma kappale. Siirtäkää rahat vasta sitten." },
    ],
  },
  faq: [
    { q: "Kannattaako salonki perustaa ystävän kanssa?", a: "Se voi toimia, jos pystytte puhumaan rahasta suoraan. Kirjoittakaa ensin viisi kohtaa. Jos olette sen jälkeen yhä hyvällä tuulella, se on hyvä merkki." },
    { q: "Miten voitto jaetaan reilusti?", a: "Ensin maksetaan palkka sille, joka tekee työn. Loput jaetaan sovituilla prosenteilla, usein sijoitusten mukaan. Voitte sopia muustakin, kunhan se on paperilla ja ymmärrätte sen samalla tavalla." },
    { q: "Riittääkö käsin kirjoitettu sopimus?", a: "Se on parempi kuin ei mitään, mutta sen pätevyys riippuu maasta ja yritysmuodosta. Käyttäkää sitä luonnoksena ja antakaa asiantuntijan laatia varsinainen sopimus." },
    { q: "Meillä on jo yhteinen salonki ilman sopimusta. Mitä nyt?", a: "Tehkää sopimus nyt, kun kaikki on hyvin. Kirjoittakaa, miten oikeasti toimitte, sopikaa epäselvistä kohdista ja pyytäkää asiantuntijaa tarkistamaan teksti." },
  ],
  related: ["vay-tien-mo-tiem", "mo-tiem-can-bao-nhieu-tien", "tach-tien-tiem-tien-nha", "chon-nguoi-quan-ly"],
};

export default article;
