import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tho-gioi-muon-nghi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "miten-pitaa-hyva-tyontekija-kynsistudiossa",
  lesson: "tho-gioi-muon-nghi",
  category: "salon",
  title: "Miten pitää hyvä työntekijä, kun hän sanoo lähtevänsä?",
  metaTitle: "Miten pitää hyvä työntekijä salongissa? 3 kysymystä",
  metaDescription:
    "Miten pitää hyvä työntekijä, joka aikoo lähteä? Kolme kysymystä ennen palkkatarjousta, kolme kirjallista lupausta ja runko 20 minuutin keskusteluun.",
  keyword: "miten pitää hyvä työntekijä",
  keywords: ["työntekijä irtisanoutuu salonki", "työntekijöiden sitouttaminen kauneusala", "kynsiteknikko vaihtaa työpaikkaa", "kehityskeskustelu pienyritys", "työhyvinvointi kynsistudio", "esihenkilönä salongissa"],
  excerpt: "Moni omistaja vastaa irtisanoutumiseen palkkatarjouksella. Kysy ensin kolme kysymystä, niin tiedät, mitä tekijä oikeasti tarvitsee.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-tho-gioi-muon-nghi"),
    alt: "Piirroskuva: vasemmalla surullinen, poninhäntäpäinen tekijä omistajan vieressä, oikealla he keskustelevat pöydän ääressä",
  },
  takeaways: [
    "Kun tekijä sanoo lähtevänsä, **kysy ennen kuin tarjoat rahaa**.",
    "Kolme kysymystä: mikä sinua **väsyttää eniten**, mitä haluaisit **oppia** ja mitä haluat tehdä **vuoden päästä**?",
    "Palkankin pitää olla **kunnossa**. Jos muualla maksetaan paljon enemmän, kysymykset eivät riitä.",
    "Lupaa **vähän, kirjallisesti ja päivämäärän kanssa**, ja pidä jokainen lupaus.",
    "Kysy ajoissa. Aloita tällä viikolla ensimmäisestä kysymyksestä.",
  ],
  intro: [
    "Miten pitää hyvä työntekijä? Moni omistaja miettii sitä vasta, kun on melkein myöhäistä. Päivä on ohi, viimeinen asiakas lähtenyt, ja Lina sanoo hiljaa: ”Lopetan kuun lopussa.” Hanna ajattelee heti rahaa: ”Jos nostan palkkaasi?” Lina pudistaa päätään. ”Ei tämä ole rahasta kiinni.”",
    "Artikkeli liittyy videotuntiin ”Hyvä tekijä haluaa lähteä: miten saat hänet jäämään?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat kuvitteellisia hahmoja. Mikään keino ei saa kaikkia jäämään, mutta kolmen kysymyksen jälkeen sinun ei tarvitse enää arvailla.",
  ],
  sections: [
    {
      id: "kolme-kysymysta",
      title: "Kolme kysymystä, jotka Hanna esittää",
      blocks: [
        { p: "Hanna pyytää Linaa istumaan, tuo pöytään kaksi kahvikuppia ja kysyy yhden asian kerrallaan. Sitten hän on hiljaa. Se on vaikeinta, sillä omistajan tekee mieli alkaa selittää heti ensimmäisen moitteen jälkeen." },
        { h3: "1. Mikä sinua väsyttää eniten?" },
        { img: { src: img("fi/dieu-gi-lam-em-met"), alt: "Kysymys mikä väsyttää eniten ja Linan vastaus: joka lauantai töissä yli yhdeksään", caption: "Vastaus on usein yksi hyvin tarkka asia.", w: 900, h: 980 } },
        { p: "”Joka lauantai pääsen kotiin vasta yhdeksän jälkeen.” Hanna tiesi, että lauantait ovat kiireisiä. Hän ei ollut koskaan laskenut, kuka sulkee ovet. Hyvälle tekijälle annetaan helposti lisää töitä, koska hän on nopea eikä valita. Kun hän lopulta valittaa, hän on ollut väsynyt jo pitkään." },
        { h3: "2. Mitä haluaisit oppia?" },
        { img: { src: img("fi/em-muon-hoc-them-gi"), alt: "Kysymys mitä haluaisit oppia ja Linan vastaus: kynsikoristelua, en uskaltanut sanoa", caption: "Moni toive jää sanomatta, kun kukaan ei kysy.", w: 900, h: 980 } },
        { p: "”Kynsikoristelua, mutten uskaltanut sanoa.” Ehkä Lina pelkäsi kuulostavansa vaativalta. Taitava tekijä kyllästyy, jos hän tekee samoja palveluja vuodesta toiseen, ja alkaa etsiä paikkaa, jossa voi oppia uutta." },
        { h3: "3. Mitä haluat tehdä vuoden päästä?" },
        { img: { src: img("fi/mot-nam-nua-em-muon-gi"), alt: "Kysymys missä olet vuoden päästä ja Linan vastaus: haluan opettaa uusia tekijöitä", caption: "Vastaus kertoo, näkeekö hän tulevaisuutta sinun salongissasi.", w: 900, h: 980 } },
        { p: "”Haluan opettaa uusia tekijöitä.” Juuri sitä salonki tarvitsee. Joskus vastaus on ”oma salonki”. Kiitä silloin rehellisyydestä ja suunnitelkaa hyvä lopetus yhdessä." },
      ],
    },
    {
      id: "palkka-kunnossa",
      title: "Palkankin pitää olla kunnossa",
      blocks: [
        { p: "”Ei tämä ole rahasta kiinni” ei tarkoita, ettei palkalla olisi väliä. Jos naapurisalonki maksaa paljon enemmän, muutama ystävällinen kysymys ei riitä. Tarkista ennen keskustelua:" },
        {
          ul: [
            "Mitä lähialueen salongit tarjoavat samasta osaamisesta? Katso työpaikkailmoituksia ja kysy alan tutuilta.",
            "Täyttääkö palkka alan työehtosopimuksen, myös ilta- ja viikonlopputyön osalta?",
            "Milloin nostit tämän tekijän palkkaa viimeksi?",
          ],
        },
        { p: "Palkkamallillakin on merkitystä. Pelkällä provisiolla työskentelevää huolettaa eniten hiljainen kuukausi, ja silloin muiden tarjoukset houkuttelevat. Artikkelissa [kuukausipalkka, provisio vai vuokratuoli](lesson:luong-an-chia-thue-ghe) verrataan vilkasta ja hiljaista kuukautta." },
        { h3: "Minkä arvoista on, että hän jää?" },
        { p: "Käytetään saman artikkelin esimerkkiä: 130 asiakasta ja 48 euroa ilman alv:a on 6 240 euroa kuussa. Oletetaan, että Lina lähtee eivätkä muut ehdi hoitaa neljäsosaa käynneistä. Silloin yhdestä kuukaudesta puuttuu 1 560 euroa, ja uuden tekijän etsiminen on vasta alussa. Vertaa summaa kahteen vapaaseen lauantaihin ja yhteen kurssiin omilla luvuillasi." },
      ],
    },
    {
      id: "kolme-lupausta",
      title: "Kolme lupausta paperilla",
      blocks: [
        { img: { src: img("fi/ba-loi-hua-ghi-ra-giay"), alt: "Hannan 3 lupausta paperilla: 2 vapaata lauantaita joka kuukausi, 1 koristelukurssi joka kuukausi, Lina ohjaa uutta tekijää 3 kuukauden päästä", caption: "Jokainen lupaus vastaa johonkin, mitä Lina sanoi.", w: 900, h: 980 } },
        {
          table: {
            head: ["Lina sanoi", "Hanna lupasi", "Mitä salongin pitää järjestää"],
            rows: [
              ["Joka lauantai menee yli yhdeksään", "Kaksi vapaata lauantaita kuussa", "Vuorot tehdään kuukausi etukäteen, ja vapaat merkitään kalenteriin"],
              ["Haluan oppia koristelua", "Yksi koristelukurssi kuussa", "Valitaan hiljainen päivä ja sovitaan, kuka maksaa kurssin ja tarvikkeet"],
              ["Haluan opettaa", "Kolmen kuukauden päästä Lina ohjaa uutta tekijää", "Sovitaan, miten ohjaustunnit korvataan"],
            ],
          },
        },
        { p: "Lupauksia on vain kolme, ja jokaisessa on luku tai aika. ”Yritän huomioida sinut paremmin” saa kohteliaan nyökkäyksen. ”Vapaata lauantaina 10. ja 24. päivä” on asia, jonka toteutumisen näkee heti." },
        { note: "Juuri nyt rikottu lupaus voi olla syy lähteä lopullisesti. Jos et osaa päättää heti, sano: ”Anna minulle kaksi päivää aikaa laskea. Vastaan sinulle torstaina.”", kind: "warn", title: "Lupaa vähemmän, pidä kaikki" },
        { p: "Maksuttomassa VaraaAissa asetat [jokaiselle tekijälle omat työajat](lesson:nhan-vien). Kun Linan vapaat lauantait on merkitty, asiakas ei voi varata häntä niille päiville, eikä vapaapäivää tarvitse perua varausten takia." },
      ],
    },
    {
      id: "kysy-ajoissa",
      title: "Kysy ajoissa, ennen kuin joku haluaa lähteä",
      blocks: [
        { p: "Videossa Lina jää. Todellisuudessa osa on jo tehnyt päätöksensä, kun he sanovat sen ääneen. Siksi Hanna muistaa tästä ennen kaikkea ajoituksen: kysy silloin, kun kaikki on vielä hyvin." },
        { p: "Näistä merkeistä kannattaa jutella jo tällä viikolla: iloinen tekijä hiljenee, tulee töihin viime tipassa, lakkaa ehdottamasta asioita tai ei enää kysy ensi kuun vuoroista. Yksi merkki ei vielä kerro mitään. Jos niitä on useita, varaa hetki keskustelulle." },
        { note: "”Olet ollut täällä pitkään, ja kysyn liian harvoin. Mikä sinua väsyttää nyt eniten? En ehkä saa sitä kuntoon tänään, mutta haluan tietää.”", kind: "tip", title: "Näin voit aloittaa" },
        { p: "Pienessä salongissa riittää kymmenen minuuttia kuussa jokaista kohti. Valitse hiljainen päivä ja paikka, jossa asiakkaat eivät kuule. Kirjoita jälkeenpäin yksi rivi, niin voit jatkaa ensi kerralla siitä, mihin jäitte. Yksi asia, josta harmistutaan usein hiljaa, on asiakkaiden jako. Siitä kerrotaan artikkelissa [asiakkaiden jakaminen reilusti](lesson:chia-khach-cho-tho)." },
        { h3: "Jos hän silti lähtee" },
        { p: "Kiitä häntä ja sopikaa viimeisestä työpäivästä. Irtisanomisaikaa, loppupalkkaa ja lomia koskevat säännöt vaihtelevat maittain, joten tarkista ne työehtosopimuksesta ja kirjanpitäjältä. Maksa kaikki ajallaan, sillä muu tiimi seuraa, miten lähtijää kohdellaan. Kerro vakioasiakkaille suoraan ja tarjoa käyntiä toisella tekijällä, joka voi lukea [asiakkaan muistiinpanot](lesson:khach-hang) etukäteen." },
      ],
    },
  ],
  howTo: {
    title: "20 minuutin keskustelu, kun tekijä irtisanoutuu",
    id: "kahdenkymmenen-minuutin-keskustelu",
    after: "palkka-kunnossa",
    lead: "Käy keskustelu päivän tai kahden sisällä. Viimeisenä työpäivänä se on myöhäistä.",
    steps: [
      { name: "Kiitä ja etsi rauhallinen paikka", text: "”Kiitos, että kerroit ajoissa. Istutaanko hetkeksi?” Älä ala heti neuvotella." },
      { name: "Esitä kolme kysymystä", text: "Kirjoita vastaukset tekijän omin sanoin. Odota jokaisen kysymyksen jälkeen." },
      { name: "Lue vastaukset ääneen", text: "”Ymmärsinkö oikein?” Moni väärinkäsitys selviää tässä." },
      { name: "Valitse enintään kolme asiaa, jotka pystyt tekemään", text: "Anna jokaiselle luku ja päivämäärä. Sano avoimesti, mikä ei onnistu." },
      { name: "Kirjaa ja sovi uusi tapaaminen", text: "Kumpikin saa oman kappaleen. Tavatkaa kuukauden päästä, vaikka kaikki sujuisi hyvin." },
    ],
  },
  faq: [
    { q: "Pitääkö palkkaa nostaa, kun hyvä tekijä irtisanoutuu?", a: "Kysy ensin. Jos palkka on selvästi muita pienempi, korjaa se. Jos tekijä on uupunut myöhäisiin lauantaihin tai kyllästynyt, pelkkä palkankorotus auttaa vain hetken." },
    { q: "Mitä teen, jos hän ei kerro oikeaa syytä?", a: "Älä painosta. Kerro, että haluat tietää, jotta voit korjata asian muiden kohdalla. Tarkkaan kysymykseen, kuten ”mikä viikonpäivä on raskain?”, on helpompi vastata kuin kysymykseen ”mikä on vikana?”." },
    { q: "Entä jos maksan kurssin ja tekijä lähtee silti?", a: "Niin voi käydä. Sitä ennen hän kuitenkin voi tarjota salongissasi enemmän palveluja. Jos kurssi on kallis, sopikaa ehdoista etukäteen ja tarkista, mitä laki ja työehtosopimus sallivat." },
    { q: "Kuinka usein tekijän kanssa kannattaa jutella kahden kesken?", a: "Kymmenen minuuttia kuussa on tahti, jonka pieni salonki jaksaa pitää. Säännöllisyys on tärkeämpää kuin täydellinen keskustelu." },
    { q: "Tulevatko muut tekijät kateellisiksi?", a: "Voivat tulla, jos yksi saa etuja eikä kukaan tiedä miksi. Esitä samat kolme kysymystä kaikille, kierrätä vapaita lauantaita ja pidä vuorolista kaikkien nähtävillä." },
  ],
  related: ["luong-an-chia-thue-ghe", "chia-khach-cho-tho", "nhan-vien", "chu-tiem-giao-viec"],
};

export default article;
