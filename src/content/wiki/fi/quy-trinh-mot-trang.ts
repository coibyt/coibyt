import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/quy-trinh-mot-trang/${name}.webp`;
const shot = (name: string) => `/wiki/quy-trinh-mot-trang/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-tyoohje-yhdella-sivulla",
  lesson: "quy-trinh-mot-trang",
  category: "salon",
  title: "Salongin työohje yhdellä sivulla: asiakkaan vastaanotto neljällä rivillä",
  metaTitle: "Salongin työohje: asiakkaan vastaanotto, 4 riviä",
  metaDescription:
    "Salongin työohje, jota tiimi käyttää: yksi asia, yksi sivu, neljä riviä. Kopioi valmis malli asiakkaan vastaanottoon ja katso, miten allergiatiedot kirjataan.",
  keyword: "salongin työohje",
  keywords: ["asiakkaan vastaanottaminen salongissa", "allergioiden kysyminen asiakkaalta", "työohjeen malli", "perehdytys kauneushoitolassa", "kaksi toimipistettä samat käytännöt"],
  excerpt: "Hanna kirjoittaa kaksikymmentä sivua, joita kukaan ei lue. Mia kirjoittaa neljä riviä, ja molemmissa salongeissa asiakas otetaan vastaan samalla tavalla.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-quy-trinh-mot-trang"),
    alt: "Piirroskuva: vasemmalla omistaja ja tekijä kiinnittävät yhden sivun ohjetta ilmoitustaululle, oikealla omistaja ihmettelee sekaista lakkakaappia",
  },
  takeaways: [
    "Kirjoita **yhdestä asiasta kerrallaan** ja aloita siitä, joka unohtuu useimmin.",
    "Ohjeen kirjoittaa **se, joka tekee työn** joka päivä.",
    "Vastaanotto mahtuu neljälle riville: nimi, allergiat, hinta ja kesto, juotavaa.",
    "Anna **uuden työntekijän kokeilla** ja korjaa rivi, johon hän jää jumiin.",
    "Laita sama sivu seinälle molempiin salonkeihin ja päiväys kulmaan.",
  ],
  intro: [
    "Salongin työohje tuntuu turhalta, kunnes salonkeja on kaksi. Vakioasiakas käy uudessa salongissa ja kysyy: ”Miksi täällä ei kysytty allergioistani?” Vanhassa salongissa kysytään, uudessa se unohtui. Hanna kirjoittaa ohjeen, jossa on kaksikymmentä sivua. Viikon päästä se on kaapissa.",
    "Tämä artikkeli kuuluu videoon ”Ohje yhdellä sivulla: kaksi salonkia, yksi tapa” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty. Malli valmiine lauseineen, illan siivousohje ja allergiatietojen kirjaamista koskeva osuus on lisätty tähän artikkeliin.",
  ],
  sections: [
    {
      id: "miksi-ei-lueta",
      title: "Miksi kukaan ei lue kahtakymmentä sivua?",
      blocks: [
        { img: { src: shot("sao-khong-ai-hoi-di-ung"), w: 900, h: 980, alt: "Videon kuva: asiakkaan viesti ”Miksi täällä ei kysytty allergioista?”", caption: "Asiakas huomasi eron ennen omistajaa." } },
        { p: "Hannan ohjeessa ei ollut virheitä. Mutta kun asiakas seisoo ovella, kukaan ei lähde etsimään kaapista sivua neljätoista. Ohje toimii, kun siihen voi vilkaista kädet täynnä ja nähdä heti, mitä seuraavaksi tehdään." },
        { p: "Hanna myös kirjoitti sen yksin illalla. Osa vaiheista oli ajalta, jolloin hän otti asiakkaat vastaan itse. Tiimi ei tunnistanut niistä omaa työtään ja laittoi paperit pois." },
      ],
    },
    {
      id: "valitse-yksi-asia",
      title: "1. ja 2. Valitse yksi asia ja anna tekijän kirjoittaa",
      blocks: [
        { img: { src: shot("chon-mot-viec-thoi"), w: 900, h: 980, alt: "Videon kuva ”Valitse yksi asia”: se, joka unohtuu", caption: "Hanna valitsee asiakkaan vastaanoton." } },
        { p: "Valitse se, joka unohtuu useimmin. Jos et ole varma, pidä viikon ajan tukkimiehen kirjanpitoa vastaanotossa. Tulos voi näyttää tältä:" },
        {
          table: {
            head: ["Mikä unohtui", "Kertaa viikossa (esimerkki)", "Huomaako asiakas?"],
            rows: [
              ["Allergioista ei kysytty", "6", "Kyllä, ja siitä voi olla haittaa"],
              ["Hintaa ei kerrottu ennen aloitusta", "4", "Kyllä, vasta kassalla"],
              ["Geelipurkki jäi auki", "3", "Ei, mutta se maksaa"],
              ["Valokyltti jäi yöksi päälle", "1", "Ei"],
            ],
          },
        },
        { p: "Kaksi ensimmäistä tapahtuu silloin, kun asiakas tulee sisään. Siksi vastaanotosta tehdään ensimmäinen ohje. Muut saavat odottaa seuraavia kuukausia." },
        { p: "Mia ottaa asiakkaita vastaan joka päivä, joten Mia kirjoittaa. Omistaja istuu vieressä ja kysyy vain: ”Mitä sitten tapahtuu?” Ensimmäinen versio syntyy noin vartissa. Korjaa kohdat, jotka koskevat turvallisuutta tai rahaa, ja jätä muuten Mian sanat ennalleen. Tiimi puhuu samalla tavalla." },
      ],
    },
    {
      id: "nelja-rivia",
      title: "Valmis malli: vastaanotto neljällä rivillä",
      blocks: [
        { img: { src: shot("don-khach-bon-dong"), w: 900, h: 980, alt: "Videon kuva ”Vastaanotto: 4 riviä”: 1 tervehdi nimellä, katso kalenteri ensin; 2 kysy allergioista, kirjaa asiakastietoihin; 3 kertaa hinta ja kesto ennen kuin aloitat; 4 tarjoa juotavaa, näytä, missä voi istua", caption: "Muuta ohjeessa ei ole." } },
        { p: "Kopioi taulukko ja muokkaa sanat omaan salonkiisi sopiviksi. Oikea sarake on uusille työntekijöille, ja sen voi myöhemmin jättää pois:" },
        {
          table: {
            head: ["VASTAANOTTO", "Mitä teet", "Mitä sanot"],
            rows: [
              ["1. Tervehdi nimellä", "Katso kalenteri ennen kuin asiakas tulee", "”Hei Laura, olen Mia. Tänään olisi vuorossa geelilakkaus, eikö niin?”"],
              ["2. Kysy allergioista", "Kirjaa asiakastietoihin. Jos allergia on, kerro tekijälle ennen aloitusta", "”Oletko allerginen liimoille, lakoille tai jollekin muulle, mitä meillä käytetään?”"],
              ["3. Kertaa hinta ja kesto", "Ennen kuin aloitat", "”Hinta on 45 euroa, ja tässä menee noin 40 minuuttia. Olet valmis 10.40.”"],
              ["4. Tarjoa juotavaa", "Näytä, missä voi istua ja mihin takin saa", "”Istu vain tähän. Maistuisiko tee?”"],
            ],
          },
        },
        { p: "Kirjoita alakulmaan: **Kirjoittanut: Mia. Päivitetty: 27.12.** Päiväyksestä jokainen näkee, mikä versio on uusin. Käytä hintaa, jonka asiakas todella maksaa, eli verollista hintaa." },
        { p: "Myös vakioasiakkaalta kysytään, mutta lyhyemmin: ”Onko viime kerran jälkeen tullut uusia allergioita tai kutinaa?” Jos vastaus on kyllä, pysähdy ja kysy tekijältä tai omistajalta. Älä arvaa." },
      ],
    },
    {
      id: "kokeile-ja-kiinnita",
      title: "3. ja 4. Anna uuden kokeilla ja laita ohje seinälle",
      blocks: [
        { img: { src: shot("nguoi-moi-lam-thu"), w: 900, h: 980, alt: "Videon kuva ”Uusi tekijä kokeilee”: jumissa? Korjaa se rivi", caption: "Uusi ihminen huomaa sen, mitä muut pitävät itsestään selvänä." } },
        { p: "Anna sivu Emmalle selittämättä mitään ja katso, kun hän ottaa vastaan kolme asiakasta. Jos hän pysähtyy kohtaan ”kirjaa asiakastietoihin” eikä tiedä, mihin, rivi tarvitsee lisää sanoja: ”asiakkaan sisäisiin muistiinpanoihin”. Kerro Emmalle etukäteen, että testaatte ohjetta ettekä häntä." },
        { p: "Laita sivu sitten vastaanoton viereen silmien korkeudelle niin, että tiimi näkee sen mutta asiakas ei. Molempiin salonkeihin tulee sama versio. Kun muutat riviä, tulosta kaksi uutta ja ota kaksi vanhaa pois." },
        { p: "Ensi kuussa on vuorossa toinen sivu, illan siivous. Yksi sivu kuukaudessa riittää. Siitä voi aloittaa näin:" },
        {
          ul: [
            "Heitä kertakäyttöiset pois ja kerää välineet pestäviksi ja desinfioitaviksi.",
            "Pyyhi pöytä, lamppu ja käsinojat.",
            "Sulje purkit ja pullot, ja jätä pullot pystyyn.",
            "Kirjoita ylös, mikä on loppumassa.",
          ],
        },
        { p: "Neljä riviä seinällä ei korvaa varsinaisia hygieniaohjeita. Ne löytyvät artikkelista [välineiden puhdistus](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "allergiatiedot",
      title: "Mihin allergiatiedot kirjataan?",
      blocks: [
        { p: "Allergia on terveystieto. Kysy vain se, mitä päivän palvelu vaatii, ja kysy hiljaisella äänellä. Älä kirjoita vastausta tiskillä lojuvaan paperiin tai tiimin viestiryhmään." },
        { p: "VaraaAissa jokaisella asiakkaalla on [asiakasrekisterissä](lesson:khach-hang) sisäinen muistiinpano, jonka vain salonki näkee. Kirjoita lyhyesti ja asiallisesti: ”Allerginen ripsiliimalle, kertoi itse 27.12.” Jokaisella toimipisteellä on oma rekisterinsä, joten toisessa salongissa vakioasiakkaaltakin pitää kysyä uudelleen. Siksi toisen rivin on oltava molemmissa salongeissa." },
        { note: "EU:n tietosuoja-asetus (GDPR) suojaa terveystietoja erityisen tarkasti. Selvitä, millä perusteella saat kirjata niitä ja kuinka kauan niitä saa säilyttää. Suomessa ohjeita antaa tietosuojavaltuutetun toimisto (tietosuoja.fi).", kind: "warn", title: "Tarkista tietosuojan säännöt" },
        { p: "Kysyminen pienentää riskiä, mutta reaktio voi silti tulla. Jos asiakkaalle tulee käynnin jälkeen kutinaa tai turvotusta, lue [silmien kutina ripsien laiton jälkeen](lesson:noi-mi-bi-ngua-mat). Uudelle työntekijälle tämä sivu ja [vastaanoton viisi lausetta](lesson:nguoi-moi-dung-quay) ovat hyvä alku ensimmäiseen viikkoon." },
      ],
    },
  ],
  howTo: {
    title: "Ensimmäinen sivu valmiiksi viikossa",
    id: "ensimmainen-sivu",
    after: "allergiatiedot",
    steps: [
      { name: "Maanantai: valitse yksi asia", text: "Se, joka unohtuu useimmin tai harmittaa asiakkaita eniten." },
      { name: "Tiistai: tekijä kirjoittaa", text: "Enintään yksi sivu, yksi asia riviä kohti." },
      { name: "Keskiviikko: lyhennä", text: "Lue teksti ääneen. Poista se, minkä kaikki tekevät muutenkin. Tavoittele neljästä kuuteen riviä." },
      { name: "Torstai: uusi kokeilee", text: "Älä selitä. Korjaa rivi, johon hän jää jumiin." },
      { name: "Perjantai: seinälle", text: "Sama versio molempiin salonkeihin, päiväys kulmaan. Katsokaa sitä uudelleen kuukauden päästä." },
    ],
  },
  faq: [
    { q: "Mitä salongin työohjeessa pitää olla?", a: "Yksi asia ja siihen kuuluvat vaiheet siinä järjestyksessä kuin ne tehdään. Videossa vastaanotto on neljä riviä: nimi, allergiat, hinta ja kesto sekä juotavan tarjoaminen." },
    { q: "Kuka työohjeen kirjoittaa?", a: "Se, joka tekee työn joka päivä. Omistaja tarkistaa turvallisuuteen, hintoihin ja lakiin liittyvät kohdat." },
    { q: "Montako ohjetta salonki tarvitsee?", a: "Aloita yhdestä ja lisää yksi kuukaudessa. Jos teet kymmenen kerralla, ne päätyvät helposti samaan kaappiin kuin Hannan kaksikymmentä sivua." },
    { q: "Entä jos tiimi ei noudata ohjetta?", a: "Kysy, mikä rivi on hankala ja milloin se unohtuu. Ohje voi olla väärässä paikassa, tai siinä voi olla turha rivi. Jos muutos ei auta, puhu jokaisen kanssa erikseen." },
    { q: "Miten usein ohje päivitetään?", a: "Aina kun hinta tai palvelu muuttuu tai kun asiakas valittaa juuri siitä asiasta. Vaihda päiväys ja uusi sivu molempiin salonkeihin." },
  ],
  related: ["nguoi-moi-dung-quay", "tuan-dau-cua-tho-moi", "khach-hang", "ve-sinh-dung-cu"],
};

export default article;
