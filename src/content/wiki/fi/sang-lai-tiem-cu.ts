import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/sang-lai-tiem-cu/${name}.webp`;
const shot = (name: string) => `/wiki/sang-lai-tiem-cu/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kampaamon-ostaminen-mita-kysya",
  lesson: "sang-lai-tiem-cu",
  category: "salon",
  title: "Kampaamon ostaminen: viisi kysymystä ennen kuin maksat mitään",
  metaTitle: "Kampaamon ostaminen: 5 kysymystä ennen maksua",
  metaDescription:
    "Kampaamon ostaminen valmiina houkuttaa. Kysy ensin viisi asiaa: miksi lopetetaan, suostuuko vuokranantaja, onko velkoja, mikä toimii ja ketkä jäävät.",
  keyword: "kampaamon ostaminen",
  keywords: ["salongin ostaminen", "kampaamo myytävänä mitä kysyä", "liiketoiminnan osto kampaamo", "käytetyt kampaamotuolit", "kauppakirja salongin kalusteista"],
  excerpt: "8 000 euroa, ja kaikki jää: tuolit, peilit ja vakioasiakkaatkin. Nina vetää Hannaa hihasta. Viiden kysymyksen ja yhden testipäivän jälkeen hinta on 5 000 euroa.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-sang-lai-tiem-cu"),
    alt: "Piirroskuva: vasemmalla salonkiyrittäjä katsoo arvioiden vanhaa revennyttä kampaamotuolia myyjän vieressä, oikealla yrittäjä laskimen kanssa",
  },
  takeaways: [
    "Kysy viisi asiaa ennen maksamista: **miksi lopetat, suostuuko vuokranantaja, onko velkoja, mikä toimii ja jäävätkö asiakkaat**.",
    "Puhu **vuokranantajan kanssa itse**. Myyjän lupaus ei riitä.",
    "**Kokeile jokaista laitetta.** Maksa siitä, mikä toimii, ja jätä rikkinäiset pois hinnasta.",
    "Asiakas valitsee itse, minne menee. Älä maksa siitä, mikä ei ole varmaa.",
    "Kirjaa kaikki paperille ennen maksua. Kysy asiantuntijalta vanhoista veloista, työntekijöistä ja vuokrasopimuksesta.",
  ],
  intro: [
    "Kampaamon ostaminen valmiina houkuttaa, koska kaikki on jo paikallaan. Hannan valitsema tila on vanha kampaamo, ja entinen omistaja sanoo: ”Kahdeksantuhatta, ja saat kaiken.” Tuolit, peilit, vakioasiakkaatkin. Hanna on jo suostumassa, kun Nina, joka on myös sijoittamassa salonkiin, vetää häntä hihasta: ”Kysy ensin, maksa vasta sitten.”",
    "Tämä artikkeli kuuluu videoon ”Vanhan salongin ostaminen: mitä kysyt ennen maksua?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot ovat keksittyjä ja summat esimerkkejä. Teksti on yleistä tietoa eikä oikeudellista neuvontaa. Se, kuka vastaa vanhoista veloista, työntekijöistä ja vuokrasopimuksesta, riippuu maasta ja kaupan muodosta. Kysy asiantuntijalta ennen kuin maksat mitään.",
  ],
  sections: [
    {
      id: "miksi-lopetat",
      title: "1. Miksi lopetat?",
      blocks: [
        { p: "Kysy ensin omistajalta, ystävällisesti. Eläke, muutto tai perheenlisäys ovat tavallisia syitä. Kysy sitten naapureilta, sillä jokainen tietää tarinasta eri palan. Apteekissa voidaan sanoa: ”Täällä on ollut hiljaista siitä asti, kun bussipysäkki siirrettiin.” Se on hyvä kuulla ennen kuin puhutaan tuoleista." },
        { p: "Kysy myös, kauanko salonki on ollut paikalla, mitä tilassa oli ennen sitä ja mitkä päivät ovat hiljaisia. Istu sitten itse [laskemaan ohikulkijat](lesson:chon-mat-bang-mo-tiem)." },
      ],
    },
    {
      id: "suostuuko-vuokranantaja",
      title: "2. Suostuuko vuokranantaja siihen, että sinä jatkat?",
      blocks: [
        { img: { src: shot("chu-nha-chiu-khong"), w: 900, h: 980, alt: "Videon kuva toisesta kysymyksestä: ”Suostuuko vuokranantaja? Kysy häneltä itse”", caption: "Ilman tilaa tuoleille ei ole paikkaa." } },
        { p: "Tämän kysymyksen unohtaminen voi tulla kalleimmaksi. Maksat entiselle omistajalle, ja sitten vuokranantaja kertoo, että sopimus koski vain häntä tai että vuokra nousee. Sinulla on neljä tuolia mutta ei salonkia." },
        { p: "Tapaa vuokranantaja itse. Kauanko sopimus on voimassa? Teettekö uuden sopimuksen vai siirtyykö vanha sinulle? Pysyykö vuokra samana, ja mitä tapahtuu entisen omistajan vakuudelle? Käy sitten [vuokrasopimus](lesson:hop-dong-thue-mat-bang) läpi kohta kohdalta. Parasta on, jos vuokranantajan suostumus on kirjallisena ennen kuin maksat salongista." },
      ],
    },
    {
      id: "onko-velkoja",
      title: "3. Onko salongilla velkoja?",
      blocks: [
        { img: { src: shot("con-no-ai-khong"), w: 900, h: 980, alt: "Videon kuva kolmannesta kysymyksestä: ”Onko velkoja? Vuokra, sähkö, palkat”", caption: "Pyydä nähtäväksi viime kuukausien laskut." } },
        { p: "Aloita vuokrasta, sähköstä ja palkoista. Kysy sitten myös näistä, jotka harvoin tulevat mieleen:" },
        {
          ul: [
            "Vuokratut tai osamaksulla ostetut tuolit ja laitteet. Myyjä ei voi myydä sitä, mikä ei ole vielä hänen.",
            "Lahjakortit ja sarjakortit, jotka asiakkaat ovat maksaneet mutta eivät käyttäneet.",
            "Ennakkomaksut ajoista, jotka ovat vasta kaupan jälkeen.",
            "Tavarantoimittajien avoimet laskut.",
            "Maksamattomat verot. Pyydä kirjanpitäjää katsomaan ne.",
          ],
        },
        { p: "Se, siirtyvätkö velat uudelle omistajalle, riippuu maasta ja siitä, mitä ostat. Pelkkien kalusteiden ostaminen on eri asia kuin koko liiketoiminnan ostaminen. Sama koskee työntekijöitä: joskus ostajan on jatkettava heidän työsuhteitaan entisin ehdoin. Älä arvaa. Tunti juristin kanssa on halvempi kuin toisen velat." },
      ],
    },
    {
      id: "kokeile-jokaista",
      title: "4. Mikä toimii? Kokeile jokaista",
      blocks: [
        { img: { src: shot("bat-thu-tung-mon"), w: 900, h: 980, alt: "Taulukko ”Kaikki kokeiltu”: kampaamotuolit, 3 toimii ja 1 rikki; vedenlämmitin liian vanha, vaihtoon; uusi hinta, aluksi 8 000 €, nyt 5 000 €; esimerkki", caption: "Kokeilun jälkeen hinta laskee 8 000 eurosta 5 000 euroon." } },
        { p: "Ota lista mukaan ja kulje ulko-ovelta takahuoneeseen. Istu jokaiseen tuoliin, nosta, laske ja kallista. Juoksuta lämmintä vettä kymmenen minuuttia. Kokeile jokainen lamppu, pistorasia ja poistoimuri. Hanna löytää kolme hyvää tuolia, yhden rikkinäisen ja vedenlämmittimen, joka pitää vaihtaa." },
        { p: "Sitten hän laskee hinnan uudestaan. Videossa kerrotaan vain tulos, 5 000 euroa. Tämä taulukko on esimerkki siitä, miten summaan voi päästä:" },
        {
          table: {
            head: ["Tavara", "Kunto", "Paljonko maksat"],
            rows: [
              ["3 kampaamotuolia", "Toimivat", "3 × 800 = 2 400 €"],
              ["1 kampaamotuoli", "Rikki", "0 €"],
              ["Peilit, hyllyt, vastaanottotiski", "Käyttökelpoiset", "1 600 €"],
              ["Pesupaikka", "Käyttökelpoinen", "1 000 €"],
              ["Vedenlämmitin", "Vaihtoon", "0 €"],
              ["Vakioasiakkaat", "Ei varmaa, jäävätkö", "0 €"],
              ["Yhteensä", "", "5 000 €"],
            ],
          },
        },
        { p: "Tällainen lista auttaa neuvottelussa enemmän kuin pelkkä pienempi luku. Tarkista, paljonko vastaava tavara maksaa uutena, kuten artikkelissa [laitteen ostaminen salonkiin](lesson:mua-may-gia-re). Silloin tiedät, paljonko käytetystä kannattaa maksaa. Uusi lämmitin ja puuttuva tuoli kuuluvat [remonttibudjettiin](lesson:sua-tiem-doi-gia)." },
      ],
    },
    {
      id: "jaavatko-asiakkaat",
      title: "5. Jäävätkö vakioasiakkaat?",
      blocks: [
        { img: { src: shot("khach-co-o-lai"), w: 900, h: 980, alt: "Videon kuva viidennestä kysymyksestä: ”Jäävätkö asiakkaat? Ei varmaa? Älä maksa”", caption: "Hannan laskelmassa vakioasiakkaiden arvo on nolla." } },
        { p: "”Minulla on kaksisataa vakioasiakasta” kuulostaa upealta. He ovat kuitenkin tottuneet juuri häneen ja hänen käsiinsä. Kun hän lähtee, asiakkaatkin voivat lähteä. Hanna päättää olla maksamatta tästä osasta mitään ja ilahtua jokaisesta, joka jää." },
        { p: "Älä myöskään osta listaa nimistä ja puhelinnumeroista. Asiakkaat antoivat tietonsa entiselle omistajalle, eivät sinulle. Tietojen luovuttamiseen tarvitaan laillinen peruste, ja EU:ssa siitä säädetään tietosuoja-asetuksessa (GDPR). Helpompaa on pyytää entistä omistajaa kirjoittamaan omille asiakkailleen itse:" },
        { note: "”Lopetan salonkini tämän kuun lopussa. Samaan tilaan avautuu Hannan uusi salonki, jossa tehdään hiuksia, kynsiä ja ripsiä. Jos haluat varata ajan hänen luokseen, tässä on linkki.”", kind: "tip", title: "Viesti, jonka entinen omistaja voi lähettää" },
        { p: "Linkin avannut asiakas varaa itse ja antaa tietonsa suoraan sinulle. VaraaAista saat varauslinkin maksutta, ja artikkeli [varauslinkin jakaminen](lesson:chia-se-link) kertoo, mihin sen voi laittaa. Kiinnitä oveen remontin ajaksi lappu, jossa on avajaispäivä ja QR-koodi." },
      ],
    },
    {
      id: "ensin-paperille",
      title: "Ensin paperille, sitten vasta maksu",
      blocks: [
        { p: "”Saat kaiken” voi muuttopäivänä tarkoittaa kaikkea paitsi hiustenkuivaajaa ja kahta peiliä. Kirjatkaa paperille:" },
        {
          ul: [
            "Molempien nimet ja osoitteet sekä päivä, jona saat avaimet.",
            "Jokainen mukaan tuleva tavara, määrä, kunto ja kuva.",
            "Hinta, nyt maksettava osuus ja loppumaksun päivä.",
            "Myyjän vahvistus siitä, että tavarat on maksettu ja ne ovat hänen.",
            "Kuka hoitaa velat, lahjakortit ja ennakkomaksut ajalta ennen luovutusta.",
            "Miten saat rahasi takaisin, jos vuokranantaja ei suostu.",
          ],
        },
        { p: "Viimeinen rivi voi säästää sinulta eniten rahaa. Pyydä asiantuntijaa lukemaan luonnos ja maksa tilisiirrolla, niin maksusta jää merkintä. Jos sinulla on yhtiökumppani, [lukekaa paperi molemmat](lesson:hun-von-voi-ban) ennen allekirjoitusta." },
      ],
    },
  ],
  howTo: {
    title: "Näin tutustut vanhaan salonkiin",
    id: "nain-tutustut",
    after: "ensin-paperille",
    lead: "Ota mukaan joku, joka ei ole yhtä ihastunut paikkaan kuin sinä.",
    steps: [
      { name: "Kysy omistajalta ja naapureilta", text: "Miksi salonki on myynnissä, ja mitkä päivät ovat hiljaisia? Vertaa vastauksia." },
      { name: "Tapaa vuokranantaja", text: "Voitko jatkaa tilassa, millä vuokralla ja kuinka kauan?" },
      { name: "Katso paperit", text: "Viime kuukausien vuokrat, sähkölaskut ja palkat. Kysy, mitä on vielä maksamatta." },
      { name: "Kokeile ja ota kuvat", text: "Yksi tavara kerrallaan. Merkitse ”toimii”, ”rikki” tai ”vaihtoon”." },
      { name: "Laske hinta ja kirjoita se ylös", text: "Laske mukaan vain toimivat tavarat. Tee lista, tarkistuta se ja maksa vasta sitten." },
    ],
  },
  faq: [
    { q: "Onko halvempaa ostaa vanha kampaamo vai aloittaa alusta?", a: "Se riippuu siitä, paljonko kalusteista voi käyttää. Laske yhteen kauppahinta, uusittavat laitteet ja remontti ja vertaa summaa uusien hintaan. Hanna maksaa 5 000 euroa ja tarvitsee silti uuden vedenlämmittimen." },
    { q: "Vastaanko entisen omistajan veloista?", a: "Se riippuu maasta ja siitä, ostatko kalusteet vai koko liiketoiminnan. Kysy juristilta ja kirjanpitäjältä ennen maksua. Suulliseen lupaukseen ei kannata luottaa." },
    { q: "Pitäisikö asiakaslistasta maksaa?", a: "Hanna ei maksa, koska kukaan ei tiedä, ketkä jäävät. On turvallisempaa pyytää entistä omistajaa suosittelemaan sinua. Samalla vältät tietosuojaongelmat." },
    { q: "Myyjä sanoo, että joku muukin on kiinnostunut. Mitä teen?", a: "Kiitä ja pyydä tarvitsemasi aika: ”Tarvitsen kolme päivää, jotta ehdin tavata vuokranantajan ja kokeilla laitteet.” Jos se ei käy, sait samalla tärkeän tiedon." },
  ],
  related: ["chon-mat-bang-mo-tiem", "hop-dong-thue-mat-bang", "sua-tiem-doi-gia", "mua-may-gia-re"],
};

export default article;
