import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-dua-hinh-mau/${name}.webp`;
const shot = (name: string) => `/wiki/khach-dua-hinh-mau/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsimalli-kuvasta-asiakkaalle",
  lesson: "khach-dua-hinh-mau",
  category: "salon",
  title: "Kynsimalli kuvasta: kolme asiaa ennen kuin lupaat tehdä samanlaiset",
  metaTitle: "Kynsimalli kuvasta: mitä kysyt ennen aloitusta?",
  metaDescription:
    "Asiakas näyttää kuvasta kynsimallin, mutta omat kynnet ovat lyhyet ja ohuet. Katso kolme asiaa ennen aloitusta, valmiit lauseet ja kahden version vertailu.",
  keyword: "kynsimalli kuvasta",
  keywords: ["kynnet kuvan mukaan", "asiakas haluaa samanlaiset kynnet", "ohuet kynnet ja pitkät pidennykset", "kynsi katkesi kolmen päivän päästä", "kynsimallin valinta", "lupa kuvata asiakkaan kynnet"],
  excerpt: "Kuvassa on jonkun toisen kädet. Kolmella askeleella tekijä säilyttää sen, mistä asiakas kuvassa pitää, ja tekee kynnet, jotka sopivat hänen omiin käsiinsä.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-dua-hinh-mau"),
    alt: "Piirroskuva kynsisalongista: vasemmalla asiakas näyttää puhelinta, oikealla uusi tekijä tekee kynsiä pöydän ääressä",
  },
  takeaways: [
    "Älä nyökkää heti. **Kysy, mistä asiakas pitää, katso oikeita kynsiä ja ehdota sopivampaa versiota.**",
    "Usein asiakas pitää kuvassa yhdestä tai kahdesta asiasta: väristä, tyylistä tai pituudesta.",
    "Ohuet kynnet katkeavat helposti, jos niistä tekee liian pitkät. Sano se **ennen** aloitusta.",
    "Jos asiakas haluaa silti pitkät, kerro riskistä kerran ja anna hänen päättää.",
    "Pyydä lopuksi lupa kuvaan. Ensi kerralla mallina ovat asiakkaan omat kynnet.",
  ],
  intro: [
    "Kynsimalli kuvasta on tuttu toive joka salongissa: ”Tee minulle juuri tällaiset.” Puhelimen näytöllä on pitkät, terävät kynnet ja paljon kiviä. Pöydällä on käsi, jonka kynnet ovat lyhyet ja ohuet.",
    "Tämä artikkeli kuuluu videoon ”Kynnet juuri kuten kuvassa? Kolme asiaa ensin” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja uusi tekijä Ella ovat keksittyjä hahmoja, ja tarina on esimerkki. Vertailutaulukko ja lauseet muihin tilanteisiin on lisätty tähän.",
  ],
  sections: [
    {
      id: "pelkka-nyokkays",
      title: "Mitä tapahtuu, kun tekijä vain nyökkää",
      blocks: [
        { p: "Ella on uusi eikä uskalla sanoa mitään. ”Joo, onnistuu.” Kolmen päivän päästä kynsistä on kaksi poikki. Asiakasta harmittaa, Ellaa hävettää ja salongilla on korjaus tehtävänä." },
        { img: { src: shot("trong-hinh-va-mong-that"), w: 900, h: 980, alt: "Videon vertailukuva: kuvassa pitkät, terävät kynnet ja kiviä, asiakkaan omat kynnet lyhyet ja ohuet", caption: "”Juuri tällaiset”, mutta kädet ovat aivan erilaiset." } },
        { p: "Kuva jättää paljon kertomatta. Siitä ei näe, ovatko kynnet pidennykset, otettiinko kuva heti työn jälkeen tai onko väriä muokattu. Asiakaskaan ei tiedä sitä. Vain tekijä näkee sekä kuvan että oikeat kynnet, joten hänen täytyy sanoa asiasta." },
        { p: "Hiljaa oleminen tuntuu kohteliaalta, mutta hankala keskustelu vain siirtyy päivään, jolloin asiakas palaa pettyneenä. Jos näin on jo käynyt, lue, [miten syy irronneeseen kynteen löytyy](lesson:mong-bong-loi-tai-ai)." },
      ],
    },
    {
      id: "kolme-asiaa-ensin",
      title: "Kolme asiaa ennen aloitusta",
      blocks: [
        { h3: "1. Kysy, mikä kuvassa on parasta" },
        { p: "Väri, tyyli vai pituus? Asiakas on usein ihastunut sävyyn tai kiviin eikä ole juuri ajatellut pituutta. Kun säilytät sen, mistä hän pitää, muuta voi muuttaa." },
        { img: { src: shot("thich-gi-trong-hinh"), w: 900, h: 980, alt: "Videon kuva ”Mikä kuvassa on parasta?” ja kolme vaihtoehtoa: väri, tyyli, pituus", caption: "Yksi kysymys ja kolme vaihtoehtoa." } },
        { p: "Kysy vaikka: ”Mistä pidät tässä eniten, väristä, tyylistä vai pituudesta?” Älä kysy ”oletko varma”, koska se kuulostaa siltä, ettet haluaisi tehdä työtä. Jos asiakkaalla ei ole kuvaa lainkaan, katso, [mitä kysyä, kun hän haluaa jotain luonnollista](lesson:khach-noi-lam-tu-nhien)." },
        { h3: "2. Katso oikeita kynsiä" },
        { p: "Katso kättä hyvässä valossa. Kuinka pitkät ja kuinka ohuet kynnet ovat, lohkeileeko niistä jokin, ja mitä asiakas tekee käsillään päivisin? Jos kynnet ovat ohuet, sano suoraan, että liian pitkät katkeavat helposti. Punoittava tai turvonnut iho ja outo väri ovat eri asia. Lopeta silloin ja lue, [milloin asiakasta ei hoideta](lesson:khi-nao-khong-lam)." },
        { h3: "3. Ehdota sopivampaa versiota" },
        { p: "Älä jätä asiakasta pelkän ”ei onnistu” -vastauksen varaan. Kerro samalla, mikä onnistuu: sama väri, samat kivet, mutta lyhyemmät ja pyöreät." },
        { img: { src: shot("so-hai-ban"), w: 900, h: 980, alt: "Videon kuva ”Vertaa”: kuvassa pitkät, terävät, kivet 10 sormessa; sinun versiosi lyhyet, pyöreät, kivet 2 sormessa", caption: "Kerro molemmat versiot, niin asiakas voi verrata." } },
        {
          table: {
            head: ["", "Kuvassa", "Asiakkaan versio", "Miksi"],
            rows: [
              ["Väri", "Kuvan sävy", "Sama", "Siitä asiakas pitää"],
              ["Pituus", "Pitkät", "Lyhyet", "Ohut ja pitkä kynsi katkeaa helposti"],
              ["Muoto", "Terävät", "Pyöreät", "Terävä kärki tarttuu ja lohkeaa helpommin"],
              ["Kivet", "10 sormessa", "2 sormessa", "Kimallus säilyy, mutta kynsi takertuu harvemmin"],
            ],
          },
        },
      ],
    },
    {
      id: "valmiit-lauseet",
      title: "Näin tekijä voi sanoa sen",
      blocks: [
        { p: "Uusi tekijä huomaa yleensä, että jokin ei toimi. Hän ei vain tiedä, miten aloittaa. Ella harjoittelee yhden lauseen: ”Pidän kuvan värin ja kivet, mutta teen lyhyemmät, niin ne kestävät.” Se alkaa siitä, mikä säilyy." },
        { img: { src: shot("han-tap-noi"), w: 900, h: 980, alt: "Videon kuva, jossa Ella harjoittelee: Pidän kuvan värin ja kivet, mutta teen lyhyemmät", caption: "Ensin se, mikä säilyy, sitten se, mikä muuttuu." } },
        {
          table: {
            head: ["Kuvassa on", "Tekijä voi sanoa"],
            rows: [
              ["Hyvin pitkät kynnet, ja asiakas kirjoittaa tai kokkaa paljon", "”Hieno muoto. Tekisin vähän lyhyemmät, niin ne eivät ole töissä tiellä.”"],
              ["Käsin maalattu kuvio, jota tekijä ei ole vielä tehnyt", "”Tämä kuvio on minulle vielä uusi. Lina osaa sen, tai voin tehdä yksinkertaisemman samantyylisen.”"],
              ["Sävy, jota salongissa ei ole", "”Värit näyttävät ruudulla erilaisilta. Etsitään lähin sävy oikeista värimalleista.”"],
              ["Työ, joka kestää varattua aikaa kauemmin", "”Tähän tarvitsen enemmän aikaa. Tehdäänkö tänään yksinkertaisempi vai varataanko uusi aika?”"],
            ],
          },
        },
        { note: "Kerro samalla hinta. Näytä molemmat versiot hinnastosta ennen aloitusta. Kassalla esiin tuleva lisämaksu on se, josta riita yleensä syntyy.", kind: "info", title: "Hinta ennen aloitusta" },
      ],
    },
    {
      id: "jos-haluaa-silti-pitkat",
      title: "Jos asiakas haluaa silti pitkät",
      blocks: [
        { p: "Kynnet ovat asiakkaan. Kerro kerran, että ne katkeavat helposti, ja anna hänen päättää: ”Kyntesi ovat ohuet, joten tämän mittaiset voivat katketa. Jos haluat ne silti, teen ne mielelläni. Tule käymään, jos jokin katkeaa.”" },
        { p: "Sopikaa salongissa, mitä viimeinen lause tarkoittaa. Onko korjaus muutaman päivän ajan maksuton vai ei? Tärkeintä on, että kaikki vastaavat samoin ja asiakas kuulee sen ennen aloitusta. Kirjoita asia myös muistiin, esimerkiksi ”ohuet kynnet, kerrottu, halusi pitkät”. VaraaAin [asiakasrekisterissä](lesson:khach-hang) on sitä varten muistiinpano, jonka näkee vain salonki." },
        { p: "Joskus oikea vastaus on silti ei, jos kynsi tai iho ei näytä terveeltä tai malli on tekijälle vielä liian vaikea. Ehdota silloin jotain muuta." },
      ],
    },
    {
      id: "pyyda-lupa-kuvaan",
      title: "Pyydä lopuksi lupa kuvaan",
      blocks: [
        { p: "Kun kynnet ovat valmiit ja asiakas on tyytyväinen, kysy, saatko ottaa kuvan. Ensi kerralla mallina ovat hänen omat kyntensä: oikea pituus, oma käsi ja sävy, joka löytyy hyllystä." },
        { p: "Kerro, mihin kuvaa käytetään: ”Saanko tallentaa kuvan seuraavaa kertaa varten? Entä saako sen julkaista sivullamme?” Nämä ovat kaksi eri lupaa. Kuvat, jotka saat julkaista, voit lisätä [salongin sivulle](lesson:ho-so-salon). Siellä uudet asiakkaat näkevät oikeaa työtä tavallisissa käsissä." },
      ],
    },
  ],
  howTo: {
    title: "Viiden minuutin keskustelu kuvan äärellä",
    id: "viiden-minuutin-keskustelu",
    after: "pyyda-lupa-kuvaan",
    steps: [
      { name: "Kysy", text: "”Kauniit kynnet. Mistä pidät eniten, väristä, tyylistä vai pituudesta?”" },
      { name: "Katso", text: "Tarkista pituus, paksuus ja lohkeamat hyvässä valossa. Kysy, mitä asiakas tekee käsillään." },
      { name: "Ole suora", text: "”Kyntesi ovat vähän ohuet, joten näin pitkät katkeaisivat helposti.” Lyhyesti ja ystävällisesti." },
      { name: "Ehdota versiota ja kerro hinta", text: "Sano ensin, mikä säilyy, ja sitten, mikä muuttuu. Näytä hinta hinnastosta." },
      { name: "Toista valinta", text: "Kertaa, mitä asiakas valitsi, ennen kuin avaat ensimmäisen pullon." },
      { name: "Pyydä lupa kuvaan", text: "Säilytä kuva seuraavan kerran malliksi." },
    ],
  },
  faq: [
    { q: "Mitä teen, kun asiakas haluaa täsmälleen kuvan kynnet?", a: "Kysy, mistä hän pitää kuvassa eniten, katso hänen omia kynsiään ja ehdota versiota, joka sopii niihin. Jos hän haluaa silti kuvan kynnet, kerro riskistä ja anna hänen päättää." },
    { q: "Voiko lyhyistä ja ohuista kynsistä tehdä pitkät ja terävät?", a: "Ohuet kynnet katkeavat pitkinä helposti, joten kerro siitä ennen aloitusta. Videossa sopivampi versio on lyhyt ja pyöreä, väri on sama ja kiviä on kahdessa sormessa." },
    { q: "Miten uusi tekijä oppii sanomaan mielipiteensä?", a: "Anna hänelle yksi lause, joka alkaa siitä, mikä säilyy, ja harjoitelkaa sitä ääneen. Hän saa myös aina pyytää kokeneemman tekijän katsomaan." },
    { q: "Saanko julkaista kuvan asiakkaan kynsistä?", a: "Kysy ensin ja kerro, missä kuva julkaistaan. Lupa ottaa kuva omiin muistiinpanoihin ei vielä ole lupa julkaista sitä." },
  ],
  related: ["khach-noi-lam-tu-nhien", "mong-bong-loi-tai-ai", "khach-hang", "ho-so-salon"],
};

export default article;
