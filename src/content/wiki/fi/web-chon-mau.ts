import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-chon-mau/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "ilmainen-verkkosivupohja-opas",
  lesson: "web-chon-mau",
  category: "website",
  title: "Valitse ilmainen verkkosivupohja ja saat omat sivut 5 minuutissa: vaiheittainen ohje puhelimella",
  metaTitle: "Ilmainen verkkosivupohja: omat sivut 5 minuutissa",
  metaDescription:
    "Näin valitset ilmaisen verkkosivupohjan VaraaAissa: suodata alan mukaan, katso demo, paina Käytä tätä pohjaa, anna nimi ja sähköposti, ja sivut ovat auki.",
  keyword: "ilmainen verkkosivupohja",
  keywords: [
    "kotisivupohja kynsistudiolle",
    "verkkosivupohja ajanvarauksella",
    "ilmaiset kotisivut puhelimella",
    "verkkosivupohja pienyritykselle",
    "kotisivut ilman koodausta",
    "verkkosivujen ulkoasun valinta pienyritykselle",
  ],
  excerpt: "Avaa pohjakirjasto, suodata alan mukaan, kokeile demoa, paina ”Käytä tätä pohjaa” ja anna yrityksen nimi ja sähköposti. Sivusi ovat heti auki, ja saat 30 päivän Pro-kokeilun.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-mau-lam-dep-aurelia-tren-may-tinh", 1200, 675),
    alt: "Aurelia Beauty -mallisivuston etusivu tietokoneella: tyylikäs salonkikuva, salongin nimi ja ajanvarauspainike",
  },
  takeaways: [
    "Sivun [Verkkosivut](/website) kirjastossa on noin 50 pohjaa. Ne on jaettu alan mukaan ja markkinan mukaan välilehdille **Vietnam** ja **Eurooppa**.",
    "Jokainen pohja on oikeasti toimiva sivusto: paina **”Katso sivusto”** ja kokeile ajanvarausta, palveluita, kauppaa ja tarjouksia kuin asiakas.",
    "Paina **”Käytä tätä pohjaa”**, anna yrityksen nimi, sähköposti ja salasana, niin sivusi luodaan heti ja pohjan nimi vaihtuu yrityksesi nimeksi.",
    "Sivut ovat **ilmaiset ikuisesti**. Uudet sivut saavat 30 päivän Pro-kokeilun, eikä pankkikorttia tarvita.",
    "Luomisen jälkeen muokkaat tekstejä, kuvia, palveluita ja hintoja suoraan puhelimella, ilman koodia.",
  ],
  intro: [
    "Moni yrittäjä tarvitsee verkkosivut, joilta asiakas näkee palvelut ja varaa ajan, mutta suunnittelijan palkkaaminen tuntuu kalliilta, ja jokaisesta hinnanmuutoksesta pitäisi pyytää apua joltakulta. VaraaAin ilmainen verkkosivupohja ratkaisee tämän: valitset valmiin pohjan, jossa on jo tekstit, kuvat, palvelut ja tuotteet, ja vaihdat vain sen, mikä on omaa.",
    "Tämä artikkeli näyttää vaihe vaiheelta, miten pääset pohjakirjastosta omiin toimiviin sivuihin, ja mukana on kuvakaappaukset puhelimesta. Koko homma vie noin 5 minuuttia.",
  ],
  sections: [
    {
      id: "website-mau-la-gi",
      title: "Mikä verkkosivupohja on ja miten se eroaa tyhjästä aloittamisesta",
      blocks: [
        { p: "VaraaAin verkkosivupohja on kokonainen mallisalonki: siinä on etusivu, palveluluettelo hintoineen ja kestoineen, kuvat tiloista, tiimi, arvostelut, tuotekauppa, tarjoussivu ja ajanvarauspainike. Kun otat pohjan käyttöön, kaikki tämä kopioidaan tilillesi, ja pohjan nimi vaihtuu antamaksesi yrityksen nimeksi." },
        { p: "Jos aloitat tyhjästä, sinun pitää miettiä asettelu, etsiä kuvat, kirjoittaa jokainen esittelyrivi ja syöttää palvelut yksi kerrallaan. Pohjasta aloittaessa sinulla on heti valmis ja toimiva sivusto, jota muokkaat vähitellen. Useimmille riittää, että vaihtaa nimen, muutaman kuvan, palveluiden hinnat ja puhelinnumeron, ja sitten linkin voi jo lähettää asiakkaille." },
        {
          table: {
            head: ["", "Tyhjästä itse", "Valmis verkkosivupohja"],
            rows: [
              ["Milloin sivut toimivat", "Muutamasta päivästä viikkoihin", "Noin 5 minuutissa"],
              ["Kuvat ja tekstit", "Etsit ja kirjoitat itse", "Valmiina, vaihdat omiksesi vähitellen"],
              ["Ajanvaraus verkossa", "Pitää liittää erillinen työkalu", "Valmiina pohjassa"],
              ["Kauppa, tarjoukset, arvostelut", "Usein lisämaksusta", "Valmiina ja ilmaisia"],
              ["Muokkaus myöhemmin", "Pyydät apua tekijältä", "Muokkaat itse puhelimella"],
            ],
          },
        },
        { note: "Pohja ei ole pelkkä kuva, jota katsellaan. Jokainen pohja on oikea toimiva sivusto, joten se, mitä näet painaessasi ”Katso sivusto”, on juuri sitä, mitä asiakkaasi tulevat näkemään.", kind: "info", title: "Katsominen on kokeilemista" },
      ],
    },
    {
      id: "mo-thu-vien",
      title: "Avaa pohjakirjasto ja valitse markkina",
      blocks: [
        { p: "Mene varaaai.comissa sivulle [Verkkosivut](/website) ja vieritä alas kohtaan **”Verkkosivupohjat”**. Ylimpänä on kaksi välilehteä: **”Vietnam”** ja **”Eurooppa”**. Vietnamin pohjissa hinnat ovat dongeina ja tekstit vietnamiksi. Euroopan pohjissa hinnat ovat euroina ja tekstit englanniksi tai suomeksi." },
        { img: { ...img("thu-vien-mau-website"), alt: "Verkkosivupohjien kirjasto puhelimessa: markkinavalinnan kaksi painiketta, Kaikki-painike ja kolme toimialaryhmää", caption: "Pohjakirjasto: valitse markkina ylhäältä ja suodata sitten toimialaryhmän mukaan. Kuvassa vietnaminkielinen näkymä." } },
        { p: "Sivu valitsee markkinan sen mukaan, missä olet, mutta voit vaihtaa sen milloin tahansa. Jos yrityksesi on Suomessa tai muualla Euroopassa, valitse Eurooppa, niin hinnat ja kieli ovat oikein heti alusta ja korjattavaa jää vähemmän." },
      ],
    },
    {
      id: "loc-theo-nganh",
      title: "Suodata pohjat alan mukaan: kauneus, ruoka, palvelut, kiinteistönvälitys",
      blocks: [
        { p: "Markkinavälilehtien alla ovat suodatinpainikkeet. **”Kaikki”** näyttää kaikki pohjat aloittain ryhmiteltyinä. Kolme muuta painiketta avaavat tarkemman toimialaluettelon:" },
        {
          ul: [
            "**Kauneus & terveys**: kynnet, hiukset, ripset, kylpylät, esteettiset klinikat, terveyspalvelut, kuntosalit ja lemmikkien hoito.",
            "**Ruoka & vapaa-aika**: ravintolat, kahvilat, karaoke, urheilukentät, työpajat, valokuvaus sekä muoti ja hääpuvut.",
            "**Palvelut & koulutus**: opiskelu ulkomailla ja neuvonta, kielikoulut, auto- ja puhelinkorjaamot, kotipalvelut sekä kiinteistönvälitys ja asunnot.",
          ],
        },
        { img: { ...img("loc-mau-theo-nganh"), alt: "Avattu Palvelut ja koulutus -valikko, jossa luetellaan neuvonta, koulutus, autot, kotipalvelut ja kiinteistönvälitys sekä kunkin alan pohjien määrä", caption: "Jokaisen alan oikealla puolella näkyy pohjien määrä. Ala, jolle pohjaa ei vielä ole, on merkitty ”Tulossa”." } },
        { p: "Jos alallesi ei vielä ole omaa pohjaa, siinä lukee **”Tulossa”**. Sillä välin voit valita lähimmän pohjan ja vaihtaa tekstit, kuvat ja palvelut. Esimerkiksi hiustenpesuun ja päähierontaan keskittynyt paikka voi käyttää kylpyläpohjaa, ja ilmalämpöpumppujen huoltaja kotipalvelujen pohjaa." },
      ],
    },
    {
      id: "xem-thu-mau",
      title: "Kokeile demosivua ennen kuin valitset",
      blocks: [
        { p: "Jokaisessa pohjakortissa on kuva etusivusta selainikkunassa ja kolme painiketta. **”Katso sivusto”** avaa mallisivuston uuteen välilehteen. Voit kokeilla kaikkea kuin oikea asiakas: selata palveluita, valita varausajan, lisätä tuotteen ostoskoriin ja avata tarjoussivun. Pohjan tilaukset ja varaukset ovat testidataa, joten kukaan ei saa turhia viestejä." },
        { p: "**”Katso tiedot”** avaa pohjan esittelysivun: kuvakaappaukset sivuista, millaiselle yritykselle pohja sopii, mitä sivuja siinä on ja mitä muut katsojat ovat siitä sanoneet. Samalla sivulla on myös iso **”Katso demo”** -painike ja **”Käytä tätä pohjaa”** -painike." },
        { img: { ...img("trang-mo-ta-mau-website"), alt: "Flutter Lash Studio -pohjan esittelysivu, jossa sivusto puhelimessa ja tietokoneessa, rivi demokuvia ja painike demon avaamiseen", caption: "Pohjan tietosivu: kuvat sivuista, demopainike ja painike pohjan käyttöönottoon." } },
        { note: "Avaa pohja omalla puhelimellasi. Useimmat asiakkaat katsovat sivuja ja varaavat aikoja puhelimella, joten pohja, joka näyttää hyvältä ja on helppo käyttää puhelimessa, sopii myös sinun yrityksellesi.", kind: "tip", title: "Katso puhelimella" },
      ],
    },
    {
      id: "dung-mau",
      title: "Paina ”Käytä tätä pohjaa” ja luo omat sivusi",
      blocks: [
        { p: "Kun olet löytänyt mieleisesi pohjan, paina **”Käytä tätä pohjaa”**. Näytön alareunasta nousee pieni lomake, jossa on nämä kentät:" },
        {
          ul: [
            "**Salongin nimi**: nimi, joka korvaa pohjan nimen kaikkialla sivustolla, esimerkiksi Lily Nail & Spa.",
            "**Sähköposti** ja **Salasana (vähintään 8 merkkiä)**: niillä luodaan hallintatili. Jos sinulla on jo yritys VaraaAissa ja olet kirjautunut sisään, lomake ei kysy nimeä, sähköpostia eikä salasanaa, vaan pohja otetaan käyttöön nykyiselle yrityksellesi.",
            "**Lahjakoodi (jos on)**: VaraaAin mainoksissa oleva koodi, jolla saat Pro-paketin ilmaiseksi pidempään. Jos koodia ei ole, jätä kenttä tyhjäksi.",
          ],
        },
        { img: { ...img("bang-dung-mau-website"), alt: "Aurelia Beauty Lounge -pohjan käyttöönottolomake, jossa kentät nimelle, sähköpostille, salasanalle ja lahjakoodille sekä sivujen luontipainike", caption: "Vain neljä kenttää. Jos lahjakoodia ei ole, jätä se tyhjäksi." } },
        { p: "Paina **”Luo verkkosivut”**. Muutaman sekunnin päästä siirryt suoraan yrityksesi uusille sivuille. Kaikki pohjan palvelut, kuvat, tuotteet ja tarjoukset on kopioitu, ja niissä on yrityksesi nimi. Ylimpänä on omistajan palkki ja siinä **”Muokkaa sivuja”** -painike, jonka vain sinä näet." },
      ],
    },
    {
      id: "gia-va-goi",
      title: "Mitä ilmaiseen pohjaan kuuluu ja mitä Pro tuo lisää",
      blocks: [
        { p: "Sivut ovat ilmaiset ikuisesti, ilman aikarajaa ja ilman pankkikorttia. Ilmaisessa paketissa on jo kaikki, mitä yritys tarvitsee ottaakseen vastaan asiakkaita:" },
        {
          table: {
            head: ["Ilmainen paketti", "Pro tuo lisäksi"],
            rows: [
              ["7-sivuiset verkkosivut, rajaton ajanvaraus verkossa", "AI-chat vastaa asiakkaille ympäri vuorokauden"],
              ["Tuotekauppa ja lahjakortit", "Sähköpostimarkkinointi asiakasryhmille"],
              ["Palvelut, kuvat, tarjoukset, arvostelut, fanisivu", "Kumppanilinkit ja palkkioiden laskenta"],
              ["Varaukset, asiakkaat, työntekijät ja tulot", "Oma verkkotunnus, esimerkiksi salonkisi.fi"],
              ["VaraaAi-merkki sivun alalaidassa", "Ei VaraaAi-merkkiä"],
            ],
          },
        },
        { p: "Uudet sivut saavat 30 päivän Pro-kokeilun. Kun 30 päivää on kulunut, sivut toimivat normaalisti ilmaisella paketilla, ja varaukset sekä kaikki tekemäsi muutokset säilyvät. Pro-paketin kuukausi- ja vuosihinnat löydät sivun [Verkkosivut](/website) kohdasta **”Hinnat”**." },
      ],
    },
    {
      id: "sau-khi-tao",
      title: "Mitä teet heti, kun sivut ovat auki",
      blocks: [
        { p: "Sivut toimivat, mutta niissä on vielä pohjan kuvat ja hinnat. Tee nämä viisi asiaa tässä järjestyksessä. Jokainen vie muutaman minuutin:" },
        {
          ol: [
            "Vaihda **logo, puhelinnumero, osoite ja aukioloajat**, jotta asiakas soittaa oikeaan numeroon ja löytää perille.",
            "Vaihda **jokaisen palvelun hinta ja kesto**, ja poista palvelut, joita et tee.",
            "Vaihda **yläosan kuva** oikeaan kuvaan yrityksestäsi. Valoisa, terävä ja vaakasuuntainen kuva toimii parhaiten.",
            "Kirjoita etusivun **otsikko ja esittelyteksti** omin sanoin.",
            "**Tee itse testivaraus** toisella puhelimella, jotta näet kaiken toimivan, ja lähetä sitten linkki asiakkaille.",
          ],
        },
        { p: "Paina omistajan palkista **”Muokkaa sivuja”**, niin muokattavat tekstit ja kuvat saavat kultaisen reunuksen. Napauta, ja voit muokata. Asettelun, värimaailman ja etusivun osioiden muokkaus kerrotaan tarkemmin artikkelissa [salongin omat verkkosivut](lesson:website-salon). Pohjien valmiit ominaisuudet selitetään artikkelissa [verkkosivupohjan ominaisuudet](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Näin luot sivut valmiista pohjasta",
    lead: "Onnistuu puhelimella tai tietokoneella, ja aikaa kuluu noin 5 minuuttia.",
    supplies: ["Yrityksen nimi", "Sähköpostiosoite, jota käytät usein", "Lahjakoodi, jos sinulla on sellainen"],
    steps: [
      { name: "Avaa pohjakirjasto", text: "Mene osoitteeseen varaaai.com/website ja vieritä kohtaan ”Verkkosivupohjat”." },
      { name: "Valitse markkina", text: "Paina ”Eurooppa”, jos yrityksesi on Euroopassa, tai ”Vietnam”, jos se on Vietnamissa." },
      { name: "Suodata alan mukaan", text: "Avaa toimialaryhmä ja valitse oma alasi, tai jätä valinnaksi ”Kaikki” ja katso kaikki pohjat." },
      { name: "Kokeile demoa", text: "Paina ”Katso sivusto” ja kokeile kuin oikea asiakas, tai paina ”Katso tiedot” nähdäksesi kuvat sivuista." },
      { name: "Paina ”Käytä tätä pohjaa”", text: "Anna yrityksen nimi, sähköposti, salasana ja lahjakoodi, jos sinulla on sellainen." },
      { name: "Paina ”Luo verkkosivut”", text: "Sivusi aukeavat heti. Paina ”Muokkaa sivuja” ja vaihda tekstit, kuvat ja hinnat." },
    ],
  },
  faq: [
    { q: "Onko verkkosivupohja todella ilmainen?", a: "On. Sivut, ajanvaraus verkossa, kauppa, lahjakortit ja yrityksen hallinta ovat ilmaisia ilman aikarajaa. Maksullinen Pro tuo lisäksi vain AI-chatin, sähköpostimarkkinoinnin, kumppanilinkit, oman verkkotunnuksen ja VaraaAi-merkin poiston." },
    { q: "En ole hyvä tietokoneiden kanssa. Pystynkö tekemään sivut itse?", a: "Pystyt. Pohjassa on valmiina tekstit, kuvat ja palvelut. Napautat vain kultaisella reunuksella merkittyä kohtaa ja muokkaat sen suoraan puhelimella. Jos tarvitset apua, kirjoita VaraaAille." },
    { q: "Voinko vaihtaa toiseen pohjaan sivujen luomisen jälkeen?", a: "Voit vaihtaa kuvat, tekstit, värimaailman ja etusivun asettelun milloin tahansa. Jos haluat aloittaa alusta aivan toisesta pohjasta, kirjoita VaraaAille, niin saat ohjeet ilman, että varaukset ja asiakkaat katoavat." },
    { q: "Mikä osoite sivuillani on?", a: "Ilmainen paketti toimii osoitteessa varaaai.com/site/salonkisi. Pro-paketissa voit käyttää omaa verkkotunnusta, esimerkiksi salonkisi.fi." },
    { q: "Entä jos alalleni ei vielä ole pohjaa?", a: "Valitse lähin pohja ja vaihda tekstit, kuvat ja palvelut. Ala, jossa lukee ”Tulossa”, on sellainen, jolle VaraaAi tekee parhaillaan omaa pohjaa." },
    { q: "Voiko Vietnamin pohjaa käyttää Suomessa toimivalle yritykselle?", a: "Voi, mutta pohjan hinnat ovat dongeina ja tekstit vietnamiksi, joten korjattavaa on paljon enemmän. Eurooppa-välilehden pohja on nopeampi, koska hinnat ovat euroina ja tekstit englanniksi tai suomeksi." },
  ],
  related: ["web-tinh-nang", "website-salon", "web-moi-gioi"],
};

export default article;
