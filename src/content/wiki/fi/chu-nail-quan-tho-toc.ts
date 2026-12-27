import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chu-nail-quan-tho-toc/${name}.webp`;
const shot = (name: string) => `/wiki/chu-nail-quan-tho-toc/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kampaajan-johtaminen-kun-et-osaa-alaa",
  lesson: "chu-nail-quan-tho-toc",
  category: "salon",
  title: "Kampaajan johtaminen, kun osaat itse vain kynsiä: kuka päättää mistäkin",
  metaTitle: "Kampaajan johtaminen, kun osaat vain kynsiä",
  metaDescription:
    "Kampaajan johtaminen onnistuu, vaikka et osaa leikata: puhu suoraan, jakakaa päätökset, sopikaa hyvästä työstä ja katsokaa kolmea lukua kerran viikossa.",
  keyword: "kampaajan johtaminen",
  keywords: ["kampaajan palkkaaminen kynsisalonkiin", "hiuspalvelut kynsisalonkiin", "alaisen johtaminen vieraalla alalla", "viikkopalaveri salongissa", "uuden kampaajan seuranta"],
  excerpt: "Hanna hoputtaa Leoa ja huomaa, ettei voi opettaa tätä leikkaamaan. Mitä hän sitten johtaa? Neljä tapaa ja kolme lukua.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-chu-nail-quan-tho-toc"),
    alt: "Piirroskuva: vasemmalla mieskampaaja pitää saksia ja kampaa, oikealla salonkiyrittäjä miettii",
  },
  takeaways: [
    "Sano heti alussa, ettet tunne hiuksia. **Työn jäljestä päättää kampaaja.**",
    "Pidä oma osuutesi: **hinnat, työajat ja asiakkaan vastaanotto**.",
    "Sopikaa, mikä on hyvää työtä: ajoissa, siisti työpiste ja asiakas, joka haluaa palata.",
    "Istukaa yhdessä **15 minuuttia viikossa ja katsokaa kolmea lukua**: asiakkaat, uudet varaukset ja korjaukset.",
    "Luvut kertovat, mitä kannattaa kysyä. Syyllistä niillä ei etsitä.",
  ],
  intro: [
    "Kampaajan johtaminen on Hannalle uutta. Hän osaa vain kynsiä, ja Leo on uuden salongin ensimmäinen kampaaja. Ensimmäisenä päivänä Hanna näkee seuraavan asiakkaan odottavan ja sanoo: ”Leikkaa vähän nopeammin, seuraava odottaa.” Leo laskee sakset: ”Tähän leikkaukseen menee tunti. Kiireessä se menee pilalle.”",
    "Tämä artikkeli kuuluu videoon ”Osaat kynnet. Miten johdat kampaajaa?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty ja luvut ovat esimerkkejä, eivät tavoitearvoja. Päätöstaulukko, kysymykset ja mallilauseet on lisätty tähän artikkeliin.",
  ],
  sections: [
    {
      id: "miksi-hoputus-ei-auta",
      title: "Miksi hoputtaminen ei auta?",
      blocks: [
        { p: "Jos kynsiteknikko jää aikataulusta, Hanna näkee heti, mikä vaihe on hidas. Hiuksista hän ei näe sitä. Hän näkee vain odottavan asiakkaan, joten kommentti ei auta Leoa. Se vain hermostuttaa." },
        { p: "Vika on kalenterissa. Jos leikkaus vaatii tunnin ja varaus on 45 minuuttia, seuraava asiakas odottaa, vaikka kampaaja olisi kuinka taitava. Sen korjaaminen on omistajan työtä, eikä siihen tarvita saksia." },
        { p: "Pyydä kampaajaa kirjaamaan kahden viikon ajan jokaisen palvelun alku ja loppu. Korjaa sitten kestot [palveluihin](lesson:dich-vu). Tavalliselle ja vaativalle leikkaukselle kannattaa tehdä omat rivit ja omat kestot." },
      ],
    },
    {
      id: "sano-suoraan",
      title: "Yksi: sano suoraan, mitä et osaa",
      blocks: [
        { img: { src: shot("tay-nghe-tho-quyet"), w: 900, h: 980, alt: "Videon kuva ensimmäisestä kohdasta: ”Sano se suoraan. Työn jäljestä päättää Leo”", caption: "Ammattitaidosta päättää se, jolla on ammattitaito." } },
        { p: "Työntekijä huomaa nopeasti, jos esihenkilö esittää osaavansa. Hannalle riittää kaksi lyhyttä lausetta: ”En tunne hiuksia. Työn jäljestä päätät sinä.”" },
        { p: "Käykää läpi, mitä tähän kuuluu: mikä leikkaus sopii asiakkaalle, mitä aineita käytetään, kauanko työ kestää ja milloin hauraille hiuksille sanotaan ei. Asetu tässä viimeisessä kampaajan puolelle. Jos asiakas pyytää ja omistaja lupaa kampaajan puolesta, et ensi kerralla enää kuule suoraa vastausta." },
        { p: "Vapauteen kuuluu myös vastuu. Välineet puhdistetaan, aineita käytetään valmistajan ohjeen mukaan ja herkästä ihosta kysytään etukäteen. Joissakin maissa hiustyöhön vaaditaan tutkinto tai lupa, joten tarkista asia ennen palkkaamista." },
      ],
    },
    {
      id: "oma-osuus",
      title: "Kaksi: pidä oma osuutesi",
      blocks: [
        { img: { src: shot("phan-chu-tiem-giu"), w: 900, h: 980, alt: "Videon kuva toisesta kohdasta: ”Hannan osuus. Hinnat, työajat, vastaanotto”", caption: "Näitä kolmea voi johtaa kuka tahansa omistaja." } },
        { p: "Myös päätösvallalle tarvitaan raja. Muuten kaverit saavat omia alennuksia, vapaapäivät vaihtuvat ja jokainen asiakas otetaan vastaan eri tavalla. Tehkää lyhyt taulukko ja lukekaa se yhdessä:" },
        {
          table: {
            head: ["Asia", "Kuka päättää", "Mitä toinen tekee"],
            rows: [
              ["Leikkaus, värisekoitus, työn kesto", "Kampaaja", "Omistaja muuttaa kestot kalenteriin"],
              ["Kieltäytyminen, kun hiukset ovat hauraat", "Kampaaja", "Omistaja tukee päätöstä"],
              ["Hinnat ja tarjoukset", "Omistaja", "Kampaaja kertoo minuutit ja ainemäärät"],
              ["Työajat ja vapaat", "Omistaja, kuultuaan kampaajaa", "Kampaaja kertoo muutostoiveista ajoissa"],
              ["Tervehdys, anteeksipyyntö, hyvästely", "Omistaja", "Koko tiimi toimii samalla tavalla"],
              ["Aineiden ostaminen", "Kampaaja valitsee, omistaja hyväksyy", "Sopikaa kuukausiraja"],
            ],
          },
        },
        { p: "Laske hiuspalvelujen hinnat omista kuluistasi. Pesun ja föönauksen esimerkkilaskelma on artikkelissa [uuden salongin hinnat](lesson:gia-tiem-moi)." },
      ],
    },
    {
      id: "mika-on-hyvaa-tyota",
      title: "Kolme: sopikaa, mikä on hyvää työtä",
      blocks: [
        { img: { src: shot("the-nao-la-tot"), w: 900, h: 980, alt: "Videon kuva kolmannesta kohdasta: ”Mikä on hyvää työtä? Ajoissa, siisti, asiakas palaa”", caption: "Nämä kolme asiaa näkee kuka tahansa." } },
        { p: "Leikkauksen laatua et osaa arvioida. Nämä kolme asiaa sen sijaan näet, ja kampaaja voi tarkistaa ne itsekin:" },
        {
          ul: [
            "**Ajoissa.** Asiakas pääsee tuoliin sovittuun aikaan. Jos ei pääse, joku käy kertomassa sen hänelle.",
            "**Siisti työpiste.** Lattia on lakaistu, välineet puhdistettu ja pyyhe vaihdettu ennen seuraavaa asiakasta.",
            "**Asiakas haluaa palata.** Hän varaa uuden ajan lähtiessään tai tulee takaisin muutaman viikon päästä.",
          ],
        },
        { p: "Puhukaa tästä ensimmäisellä viikolla, kun mikään ei ole vielä mennyt vikaan. Myöhemmin sama asia kuulostaa moitteelta." },
      ],
    },
    {
      id: "kolme-lukua",
      title: "Neljä: 15 minuuttia viikossa ja kolme lukua",
      blocks: [
        { img: { src: shot("ba-con-so-thang-dau"), w: 900, h: 980, alt: "Videon kuva ”Leon ensimmäinen kuukausi”: asiakkaita 40, uuden ajan varasi 26, korjattavaa 2 ja Leo korjasi ilmaiseksi, merkitty esimerkiksi", caption: "Leon ensimmäinen kuukausi. Luvut ovat esimerkki." } },
        { p: "Leolla oli ensimmäisen kuukauden aikana 40 asiakasta. Heistä 26 varasi uuden ajan, eli 26 / 40 = 65 prosenttia. Kahden hiukset piti korjata, eli viiden prosentin. Onko se hyvin? Sitä ei voi vielä tietää. Ensimmäinen kuukausi on vain lähtökohta, johon seuraavaa verrataan." },
        { p: "Hanna saa luvuista parempia kysymyksiä:" },
        {
          table: {
            head: ["Luku", "Mitä kysyä", "Mitä voi muuttaa"],
            rows: [
              ["40 asiakasta", "Milloin tuoli on tyhjä ja milloin sinulla on kiire?", "Työaikoja ja kestoja"],
              ["26 uutta varausta", "Tarjosimmeko muille 14:lle seuraavaa aikaa?", "Sitä, mitä kassalla sanotaan"],
              ["2 korjausta", "Mitä asiakas pyysi, ja mitä me ymmärsimme?", "Keskustelua ennen leikkausta"],
            ],
          },
        },
        { p: "Neljätoista asiakasta ilman uutta varausta ei tarkoita neljäätoista tyytymätöntä. Joku tarvitsee leikkauksen vasta kahden kuukauden päästä. Kysy ensin ja päättele vasta sitten." },
        { p: "VaraaAissa näet jokaisen tekijän kalenterin ja [myynnin työntekijöittäin](lesson:doanh-thu-nhan-vien). Korjaukset voit kirjata käsin, yksi rivi kerrallaan. Koko salongin seurantaan sopii [viisi lukua viikossa](lesson:nam-con-so-moi-tuan)." },
        { note: "”Mikä oli tällä viikolla raskainta? Katsotaan ne kolme lukua. Onko joku asiakas, josta haluat kertoa? Mitä voin muuttaa puolestasi ensi viikoksi?”", kind: "tip", title: "Neljä kysymystä vartin palaveriin" },
      ],
    },
    {
      id: "kun-asiakas-valittaa",
      title: "Kun asiakas valittaa, etkä osaa arvioida leikkausta",
      blocks: [
        { p: "Jonain päivänä asiakas sanoo, että leikkaus on väärä, ja kampaaja sanoo, että se on juuri pyydetty. Ammattitaidolla et voi asiaa ratkaista, joten palaa siihen, mitä sovittiin. Kuuntele asiakasta, katsokaa mallikuvaa ja puhu kampaajan kanssa kahden kesken." },
        { p: "Jos sama toistuu, pyydä kokenutta kampaajaa talon ulkopuolelta seuraamaan työtä yhden päivän ajan. Kerro siitä omalle kampaajallesi etukäteen. Väriin liittyvistä valituksista on oma artikkeli: [asiakas ei pidä hiusväristä](lesson:khach-che-mau-toc)." },
        { p: "Muista myös, että alansa ainoa tekijä voi tuntea olonsa yksinäiseksi. Kynsiteknikot voivat kysyä neuvoa toisiltaan, Leo ei keneltäkään. Jos hän hiljenee, lue ajoissa artikkeli [kun hyvä tekijä haluaa lähteä](lesson:tho-gioi-muon-nghi)." },
      ],
    },
  ],
  howTo: {
    title: "Ensimmäinen kuukausi toisen alan tekijän kanssa",
    id: "ensimmainen-kuukausi",
    after: "kun-asiakas-valittaa",
    lead: "Neljä viikkoa, joka viikolle yksi pääasia.",
    steps: [
      { name: "Viikko 1: jakakaa päätökset", text: "Kerro, mitä et osaa, täyttäkää taulukko yhdessä ja sopikaa, mikä on hyvää työtä." },
      { name: "Viikko 2: kirjatkaa todelliset ajat", text: "Kampaaja merkitsee jokaisen palvelun alun ja lopun. Sinä korjaat kestot kalenteriin." },
      { name: "Viikko 3: istukaa vartti yhdessä", text: "Valitkaa vakioaika, laittakaa puhelimet pois, katsokaa kolmea lukua ja käykää läpi neljä kysymystä." },
      { name: "Viikko 4: valitkaa yksi muutos", text: "Vain yksi seuraavalle kuukaudelle. Kirjoittakaa se ylös ja palatkaa siihen kuukauden päästä." },
    ],
  },
  faq: [
    { q: "Voinko johtaa kampaajaa, jos en osaa leikata hiuksia?", a: "Voit, kun pysyt omassa osuudessasi: hinnoissa, työajoissa, asiakkaan vastaanotossa ja siinä, mitä olette sopineet. Jätä ammattitaitoon liittyvät päätökset kampaajalle ja kysy tarvittaessa toisen kampaajan mielipidettä." },
    { q: "Miten arvioin kampaajaa työhaastattelussa?", a: "Katso kuvia hänen töistään, pyydä työnäyte tuttavallesi ja kysy tältä, miltä käynti tuntui. Myös tuttu kampaaja voi vilkaista jälkeä. Koetyön ja sen palkan säännöt riippuvat maasta, joten tarkista ne ensin." },
    { q: "Kuinka monen asiakkaan pitäisi varata uusi aika?", a: "Emme anna tässä tavoitearvoa. 26 asiakasta 40:stä on esimerkki. Vertaa kuukautta saman tekijän edelliseen kuukauteen, sillä asiakkaat ja palvelut ovat joka salongissa erilaiset." },
    { q: "Mitä teen, jos kampaaja on aina myöhässä?", a: "Katso ensin kalenteria. Jos jokainen palvelu kestää varausta pidempään, muuta kestoa. Jos ajat ovat oikein ja myöhästyminen jatkuu, kysy kahden kesken, mihin aika menee, ja sopikaa yhdestä muutoksesta." },
  ],
  related: ["nam-con-so-moi-tuan", "chon-nguoi-quan-ly", "tho-gioi-muon-nghi", "lam-toc-va-mong-cung-buoi"],
};

export default article;
