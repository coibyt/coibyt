import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chon-nguoi-quan-ly/${name}.webp`;
const shot = (name: string) => `/wiki/chon-nguoi-quan-ly/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-vetajan-valinta",
  lesson: "chon-nguoi-quan-ly",
  category: "salon",
  title: "Salongin vetäjän valinta: onko paras tekijä myös paras vetäjä?",
  metaTitle: "Salongin vetäjän valinta: 4 asiaa, joita katsoa",
  metaDescription:
    "Salongin vetäjän valinta omasta tiimistä: neljä asiaa, joita katsoa, kysymykset keskusteluun, töiden siirto kolmessa kuukaudessa ja palkasta sopiminen.",
  keyword: "salongin vetäjän valinta",
  keywords: ["kauneushoitolan vastuuhenkilö", "salongin esihenkilö", "vetäjän palkka salongissa", "kynsiteknikosta vetäjäksi", "vastuun jakaminen salongissa"],
  excerpt: "Lina tekee kauneimmat kynnet, joten kaikki odottavat hänestä vetäjää. Hanna katsoo neljää muuta asiaa, kysyy, haluaako Lina tehtävän, ja antaa työt osissa.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-chon-nguoi-quan-ly"),
    alt: "Piirroskuva: vasemmalla poninhäntäinen tekijä pitää kädessään muistilevyä ja avaimia, oikealla yrittäjä ja tekijä keskustelevat pöydän ääressä",
  },
  takeaways: [
    "Kynsien tekeminen ja salongin johtaminen ovat **kaksi eri työtä**.",
    "Katso neljää asiaa: kertooko hän ongelmista heti, luottavatko muut häneen, uskaltaako hän puhua vaikeista asioista ja **haluaako hän tehtävän**.",
    "Kysy ennen kuin annat tehtävän. Se unohtuu helposti.",
    "Siirrä työt osissa: ensin työvuorot, sitten tilaukset, lopuksi kirjanpito.",
    "Lisää työtä tarkoittaa **lisää palkkaa**. Kirjoittakaa se paperille heti alussa.",
  ],
  intro: [
    "Salongin vetäjän valinta tuntuu helpolta, koska kaikki osoittavat samaa ihmistä: sitä, joka tekee kauneimmat kynnet. Hannan salongissa hän on Lina. Taitava käsi ei kuitenkaan kerro, mitä Lina tekee, kun kaksi tekijää riitelee tai kun kassasta puuttuu illalla 20 euroa.",
    "Tämä artikkeli kuuluu videoon ”Salongin vetäjä: onko paras tekijä oikea valinta?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja ja luvut ovat esimerkkejä. Keskustelun kysymykset, siirtotaulukko ja palkkalaskelma on lisätty tähän artikkeliin. Palkan, työajan ja sopimusten säännöt vaihtelevat maittain, joten tarkista ne ennen allekirjoittamista.",
  ],
  sections: [
    {
      id: "kaksi-eri-tyota",
      title: "Kauniit kynnet ja toimiva salonki ovat kaksi eri työtä",
      blocks: [
        { p: "Hyvä tekijä huolehtii yhdestä asiakkaasta ja yhdestä pöydästä. Vetäjä huolehtii viidestä pöydästä samaan aikaan, ja suurin osa työstä jää näkymättömiin: kuka tekee sunnuntain, paljonko valkoista geeliä on jäljellä, kuka on odottanut liian kauan." },
        { p: "Moni taitava tekijä kaipaa vetäjänä takaisin siveltimen ääreen. Silloin salonki on menettänyt hyvän tekijän ja saanut tyytymättömän vetäjän. Älä siis anna tehtävää palkintona taidosta. Taidosta voit palkita paremmalla hinnalla, koulutuksella tai uuden tekijän ohjaamisella." },
      ],
    },
    {
      id: "nelja-asiaa",
      title: "Neljä asiaa, joita Hanna katsoo",
      blocks: [
        { h3: "1. Kertooko hän ongelmista heti vai salaako?" },
        { img: { src: shot("bao-som-hay-giau"), w: 900, h: 980, alt: "Videon kuva: ”Kun jotain sattuu: kertooko vai salaako?”", caption: "Ensimmäinen asia, jota katsotaan." } },
        { p: "Päällekkäinen varaus, kaatunut pullo, asiakas, joka lähti vaisuna. Tarvitset ihmisen, joka kertoo siitä samana päivänä, vaikka virhe olisi hänen omansa. Mieti kolmea viimeisintä vastoinkäymistä. Kuka kertoi sinulle ensimmäisenä? Se voi olla juuri hän, eikä välttämättä paras tekijäsi." },
        { p: "Katso samalla peiliin. Jos suutut jokaisesta huonosta uutisesta, niitä ei kohta enää kerrota." },
        { h3: "2. Kuuntelevatko ja luottavatko muut?" },
        { p: "Kysy jokaiselta erikseen. ”Olisiko Lina hyvä vetäjä?” tuottaa vain kohteliaan vastauksen. Kysy mieluummin: ”Keneltä kysyt neuvoa, kun minä en ole paikalla?” Sama nimi toistuu yleensä pian." },
        { h3: "3. Uskaltaako hän puhua vaikeista asioista?" },
        { p: "Joku myöhästelee, tai asiakas on vihainen. Vetäjä puhuu silloin ystävällisesti mutta selvästi eikä väistä. Anna hänen kokeilla, kun olet itse lähellä. Hän voi esimerkiksi pyytää anteeksi asiakkaalta, joka joutui odottamaan." },
        { h3: "4. Haluaako hän sitä itse?" },
        { p: "Omistajalle on vaikea sanoa ei. Kysy kahden kesken, anna muutama päivä aikaa ja kerro, ettei kieltävä vastaus muuta mitään välillänne." },
      ],
    },
    {
      id: "keskustelu",
      title: "Istu alas, kysy ja kuuntele loppuun",
      blocks: [
        { img: { src: shot("linh-so-so-sach"), w: 900, h: 980, alt: "Videon kuva: Linan viesti ”Haluan, mutta pelkään kirjanpitoa.”", caption: "Rehellinen vastaus, jonka mukaan voi suunnitella." } },
        { p: "Lina haluaa tehtävän, mutta pelkää kirjanpitoa. Hanna ei väitä, että se on helppoa. Hän jättää kirjanpidon viimeiseksi ja tekee sen yhdessä Linan kanssa." },
        {
          table: {
            head: ["Kysy", "Kuuntele"],
            rows: [
              ["”Mistä osasta pitäisit, ja mitä välttelisit?”", "Mitä pitää opettaa tai antaa jollekin toiselle"],
              ["”Kerro jostain vaikeasta keskustelusta, jonka olet käynyt.”", "Puhuiko hän suoraan, ja huomasiko hän toisen tunteet"],
              ["”Montako päivää viikossa haluat yhä tehdä kynsiä?”", "Moni haluaa pitää asiakkaansa, joten jakakaa viikko ajoissa"],
              ["”Mikä saisi sinut lopettamaan kolmen kuukauden päästä?”", "Työajat, perhe, raha: asioita, jotka voi ratkaista nyt"],
            ],
          },
        },
        { p: "Jos vastaus on ei, kiitä häntä äläkä painosta. Voit jakaa työt kahdelle tai etsiä vetäjää salongin ulkopuolelta." },
      ],
    },
    {
      id: "osa-kerrallaan",
      title: "Anna työt osissa, yksi osa kuukaudessa",
      blocks: [
        { img: { src: shot("giao-tung-phan-ba-thang"), w: 900, h: 980, alt: "Videon kuva ”Osa kerrallaan”: kuukausi 1 työvuorot, kuukausi 2 varasto ja tilaukset, kuukausi 3 kirjanpito Hannan kanssa", caption: "Joka kuukausi yksi uusi osa, ja pelottavin viimeiseksi." } },
        { p: "Hanna jakaa työt kolmelle kuukaudelle. Oikeanpuoleinen sarake on lisätty avuksi, jotta molemmat tietävät, milloin osa on kunnossa." },
        {
          table: {
            head: ["Kuukausi", "Työ", "Kunnossa, kun"],
            rows: [
              ["1", "Työvuorot", "Seuraavan viikon vuorot ovat näkyvissä torstaina, ja vaihdot kulkevat hänen kauttaan"],
              ["2", "Varasto ja tilaukset", "Vähimmäismääristä on lista, eikä mikään lopu kesken viikon"],
              ["3", "Kirjanpito yhdessä sinun kanssasi", "Päivän kassa täsmää, ja erot kirjataan ja kerrotaan heti"],
            ],
          },
        },
        { p: "Istukaa alas viikoittain vartiksi. Sano myös selvästi, mistä hän saa päättää yksin. Hän voi esimerkiksi luvata asiakkaalle maksuttoman korjauksen, mutta hinnoista ja palkkaamisesta päätät sinä. Saman rajan vetää artikkeli [mitä delegoida ensin](lesson:chu-tiem-giao-viec): hinnat, palkkaaminen ja raha pysyvät omistajalla." },
        { p: "Avaa käyttöoikeudet samassa järjestyksessä. VaraaAin [henkilöstössä](lesson:nhan-vien) jokaisella on oma tunnus, ja sinä valitset, mitä hän näkee. Ensimmäisessä kuussa riittää koko tiimin kalenteri. Myyntiluvut avaat, kun pääsette kirjanpitoon." },
        { p: "Kerro asiasta kaikille yhtä aikaa: ”Tästä viikosta alkaen työvuoroista kysytään Linalta.” Kun joku tulee silti sinun luoksesi, ohjaa hänet Linalle. Jos vastaat itse, Lina on vetäjä vain nimellisesti." },
      ],
    },
    {
      id: "lisaa-palkkaa",
      title: "Lisää työtä, lisää palkkaa, ja kaikki paperille",
      blocks: [
        { img: { src: shot("them-viec-them-luong"), w: 900, h: 980, alt: "Videon kuva: ”Lisää työtä, lisää palkkaa”", caption: "Puhukaa rahasta ennen kuin työ alkaa." } },
        { p: "Lasketaan, miksi palkasta pitää puhua. Oletetaan, että Linalta kuluu vetäjän töihin viisi tuntia viikossa eli 20 tuntia neljässä viikossa. Yhdet kynnet vievät 90 minuuttia, joten noin 13 asiakasta jää häneltä ottamatta. Jos hän saisi esimerkiksi 15 euron provision asiakkaalta, hän menettäisi noin 195 euroa kuussa. Lisäpalkan pitää korvata se ja lisäksi maksaa vastuusta." },
        { p: "Lisä voi olla kiinteä kuukausisumma tai tuntipalkka. Suomessa ei ole lakisääteistä minimipalkkaa, vaan vähimmäispalkat tulevat työehtosopimuksista. Tarkista, mitä teidän alanne sopimus sanoo. Kirjatkaa yhdelle sivulle:" },
        {
          ul: [
            "Mitkä työt kuuluvat vetäjälle ja mistä hän kysyy sinulta.",
            "Montako tuntia viikossa menee vetäjän töihin ja montako asiakkaisiin.",
            "Paljonko lisäpalkkaa maksetaan, milloin ja mistä päivästä alkaen.",
            "Milloin asia käydään läpi uudestaan ja miten hän voi palata tavalliseksi tekijäksi.",
          ],
        },
        { note: "”Kokeillaan kolme kuukautta. Jos tämä ei tunnu omalta, palaat tekemään kynsiä, eikä kukaan pahastu. Kirjoitetaan kaikki paperille, myös lisäpalkka.”", kind: "tip", title: "Näin voit aloittaa" },
        { p: "Kun vetäjä on pyörittänyt salonkia muutaman viikon ilman sinua, voit miettiä uudestaan myös [toista salonkia](lesson:mo-tiem-thu-hai)." },
      ],
    },
  ],
  howTo: {
    title: "Löydä vetäjä kahdessa viikossa",
    id: "kahden-viikon-suunnitelma",
    after: "lisaa-palkkaa",
    steps: [
      { name: "Listaa ensin työt", text: "Kirjoita, mitä haluat antaa toiselle. Mieti nimiä vasta sen jälkeen." },
      { name: "Muistele kolmea huonoa päivää", text: "Kuka kertoi sinulle, kuka hoiti asian ja kuka oli hiljaa?" },
      { name: "Kysy jokaiselta tekijältä erikseen", text: "Keneltä kysyt neuvoa, kun en ole paikalla? Kirjaa nimet." },
      { name: "Kysy, haluaako hän tehtävän", text: "Anna muutama päivä miettimisaikaa. Kuuntele, mikä kiinnostaa ja mikä huolettaa." },
      { name: "Kirjoittakaa yksi sivu", text: "Työt, tunnit, päätösvalta, lisäpalkka ja seuraava tarkistuspäivä. Tarkista työsuhteen säännöt ennen allekirjoitusta." },
      { name: "Kerro tiimille ja aloita pienestä", text: "Aloittakaa työvuoroista. Lisää seuraava osa kuukauden päästä." },
    ],
  },
  faq: [
    { q: "Kannattaako parhaasta kynsiteknikosta tehdä vetäjä?", a: "Kannattaa, jos hän myös kertoo ongelmista ajoissa, saa muiden luottamuksen, uskaltaa puhua vaikeista asioista ja haluaa tehtävän. Pelkkä käden taito ei riitä." },
    { q: "Mitä salongin vetäjä tekee?", a: "Videossa hän hoitaa työvuorot, varaston ja tilaukset sekä kirjanpidon yhdessä omistajan kanssa. Hinnat, palkkaaminen ja isot raha-asiat kannattaa pitää itsellä." },
    { q: "Paljonko vetäjälle maksetaan lisää?", a: "Yhtä summaa ei ole. Korvaa ensin asiakkaat, joihin hän ei enää ehdi, ja maksa lisäksi vastuusta. Tarkista alan työehtosopimus ja kirjatkaa summa paperille." },
    { q: "Entä jos kukaan ei halua vetäjäksi?", a: "Jaa työt. Yksi hoitaa työvuorot, toinen varaston, ja kumpikin saa siitä korvauksen. Voit myös palkata kokeneen vetäjän ja antaa hänelle aikaa oppia tapanne." },
  ],
  related: ["chu-tiem-giao-viec", "mo-tiem-thu-hai", "tho-gioi-muon-nghi", "nhan-vien"],
};

export default article;
