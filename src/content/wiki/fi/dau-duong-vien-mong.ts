import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dau-duong-vien-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsinauhaoljy",
  lesson: "dau-duong-vien-mong",
  category: "tips",
  title: "Kynsinauhaöljy: 4 väitettä, totta vai tarua, ja näin käytät sitä joka päivä",
  metaTitle: "Kynsinauhaöljy: totta vai tarua ja oikea käyttö",
  metaDescription:
    "Tarvitsevatko geelikynnet kynsinauhaöljyä, kuinka usein sitä käytetään, miksi kuiva kynsinauha rispaantuu ja miten öljy levitetään iltaisin kynsien ympärille.",
  keyword: "kynsinauhaöljy",
  keywords: ["kynsinauhaöljyn käyttö", "kynsinauhaöljy geelikynsille", "kuinka usein kynsinauhaöljyä", "rispaantuneet kynsinauhat", "kuivat kynsinauhat talvella", "mitä kynsinauhaöljy tekee"],
  excerpt: "Pieni pullo, jonka moni unohtaa. Neljä väitettä kynsinauhaöljystä, näin levität sitä iltaisin ja miksi pehmeä kynsinauha pitää kynnet siistin näköisinä pidempään.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("giot-dau-duong-nho-len-vien-mong"),
    alt: "Kullanvärinen kynsinauhaöljypisara putoaa lasipipetistä liilalla geelilakalla lakatun kynnen kynsinauhalle vaaleanvioletin kankaan päällä",
  },
  takeaways: [
    "Kynsinauhaöljy hoitaa **kynnen ympärillä olevaa ihoa**, joten sitä tarvitaan, oli kynsissä geeliä, tavallista lakkaa tai ei mitään.",
    "Käytä öljyä **joka päivä**, niin ero näkyy; kerran viikossa ei riitä. Helpointa on juuri ennen nukkumaanmenoa.",
    "Kuiva kynsinauha halkeilee ja **rispaantuu**, varsinkin talvella.",
    "Pehmeä ja siisti kynsinauha pitää kynnet siistin näköisinä, vaikka kynsi kasvaa.",
  ],
  intro: [
    "Kynsinauhaöljy on kynsipöydän pienin pullo ja se, joka unohtuu useimmin. Moni ajattelee, ettei geelikynsiin tarvita öljyä tai että satunnainen tippa riittää. Todellisuudessa juuri kynnen ympärillä oleva iho ratkaisee, näyttävätkö kynnet muutaman viikon päästä yhä siisteiltä vai rispaantuneilta.",
    "Artikkeli perustuu VaraaAi Academyn kurssin ”Moja Beauty: tyylin valinta, turvallisuus sekä käsien ja jalkojen hoito” oppituntiin ”Kynsinauhaöljy: pieni pullo, jonka moni unohtaa”. Kurssi on lyhyitä asiakasvideoita helsinkiläiseltä Moja Beauty -salongilta. Oppitunti on nopea totta vai tarua -visa; tässä jokainen väite selitetään tarkemmin, ja lopuksi kerrotaan, miten öljy levitetään oikein.",
  ],
  sections: [
    {
      id: "mita-kynsinauhaoljy-on",
      title: "Mitä kynsinauhaöljy on",
      blocks: [
        { p: "Kynsinauhaöljy on kevyt öljy, joka myydään yleensä pienessä pullossa pipetin tai siveltimen kanssa tai kynämäisessä pakkauksessa. Se levitetään kynnen tyveen ja sivuille, joissa iho on ohuinta ja kuivuu nopeimmin." },
        { p: "Tämä iho joutuu joka päivä tekemisiin veden, saippuan, käsidesin, pakkasen ja kuivan sisäilman kanssa. Öljy pitää sen pehmeänä ja vähemmän kuivana, jottei se halkeile ja repeile pieniksi rispaumiksi." },
        { img: { src: img("nho-dau-duong-len-mong-gel"), alt: "Liilat geelikynnet laventelinvärisellä pyyhkeellä, ja toinen käsi tiputtaa pipetistä kynsinauhaöljyä kynnen tyveen", caption: "Yksi tippa kynttä kohti, suoraan kynsinauhalle." } },
        { note: "Kynsinauhaöljyjen ainesosat vaihtelevat, ja joissakin on pähkinäöljyjä. Jos olet allerginen pähkinöille, lue ainesosaluettelo ennen ostamista.", kind: "info", title: "Tarkista ainesosat" },
      ],
    },
    {
      id: "totta-vai-tarua",
      title: "4 väitettä kynsinauhaöljystä: totta vai tarua",
      blocks: [
        { h3: "1. ”Geelikynsiin ei tarvita öljyä.” Tarua" },
        { p: "Öljy hoitaa kynnen ympärillä olevaa ihoa, ei geeliä. Olipa kynsissä geeliä, tavallista lakkaa, rakennekynnet tai ei mitään, iho kuivuu ihan samalla tavalla. Geelikynsissä geelin reunan vieressä irtoileva kuiva iho näkyy selvästi ja houkuttelee nyppimään tai pureskelemaan. [Mitä tapahtuu, kun geelilakan repii itse irti](lesson:tu-cay-son-gel) kertoo, miksi se ei kannata." },
        { h3: "2. ”Öljy kerran viikossa riittää.” Tarua" },
        { p: "Kynsien ympärillä oleva iho menettää kosteutta joka päivä, joka kerta kun peset kädet. Kerran viikossa ei juuri pysy perässä. Ero näkyy, kun öljyä käyttää päivittäin, ja helpoin hetki on juuri ennen nukkumaanmenoa, kun kädet ovat tuntikausia poissa vedestä." },
        { img: { src: img("thoa-dau-duong-truoc-khi-ngu"), alt: "Nainen istuu illalla sängyllä ja hieroo kynsinauhaöljyä sormenpäihinsä, yöpöydällä pieni ruskea öljypullo, kirja ja lamppu", caption: "Pidä pullo sängyn vieressä, niin muistat sen joka ilta." } },
        { h3: "3. ”Kuiva kynsinauha rispaantuu helposti.” Totta" },
        { p: "Kuiva iho menettää joustavuutensa, joten se halkeilee ja irtoaa kynnen reunasta pieninä suikaleina eli rispaumina. Talvella tätä tapahtuu eniten, kun ulkona on pakkasta ja sisällä kuiva, lämmitetty ilma. [Ripset ja kynnet kuntoon talven kuivuudessa](lesson:mi-mong-mua-dong) kertoo lisää talven tavoista." },
        { img: { src: img("da-vien-mong-kho-co-xuoc-mang-ro"), alt: "Lähikuva sormenpäästä, jossa lakaton kynsi, kuiva ja hieman hilseilevä iho kynnen ympärillä ja pieni rispauma kynnen sivussa", caption: "Kuiva, hilseilevä kynsinauha ja rispauma kynnen sivussa." } },
        { h3: "4. ”Pehmeä kynsinauha pitää kynnet siistin näköisinä pidempään.” Totta" },
        { p: "Muutamassa viikossa kynsi kasvaa ja tyveen jää pieni rako. Jos iho sen ympärillä on pehmeä ja siisti, kynnet näyttävät yhä huolitelluilta. Jos se on kuiva, hilseilevä ja rispaantunut, samat kynnet näyttävät paljon vanhemmilta, vaikka geeli olisi täysin kunnossa." },
        { img: { src: img("vien-da-mem-gon-khi-mong-gel-moc-ra"), alt: "Käsi, jossa muutaman viikon vanha nude-geelilakkaus, tyvessä vähän kasvua mutta kynsinauhat pehmeät, sileät ja siistit", caption: "Kasvua on jo, mutta pehmeä kynsinauha pitää kokonaisuuden siistinä." } },
      ],
    },
    {
      id: "rispaumat",
      title: "Rispaumat: mitä tehdä ja mitä välttää",
      blocks: [
        { p: "Kun rispauma on jo syntynyt, käsittely ratkaisee, paraneeko se siististi vai repeääkö iho:" },
        {
          ul: [
            "**Älä revi tai pure.** Vetäminen repäisee yleensä syvemmälle terveeseen ihoon.",
            "**Leikkaa siististi tyvestä** puhtailla kynsinauhapihdeillä ja levitä päälle öljyä tai käsivoidetta.",
            "**Öljyä joka ilta**, ettei uusia kohtia kuivu ja rispaannu.",
            "**Käytä käsineitä** tiskatessa, siivotessa ja pakkasella ulkona.",
          ],
        },
        { note: "Jos kynnen ympärillä oleva iho punoittaa, turpoaa, kuumottaa tai on kipeä, siinä on märkää tai se ei parane muutamassa päivässä, kyse ei ole enää pelkästä kuivuudesta. Käänny lääkärin puoleen ja siirrä kynsiaikaa, kunnes iho on parantunut.", kind: "warn", title: "Milloin lääkäriin" },
        { p: "Salongissa kynsinauhat siistitään jokaisella kerralla; tekniikat eroavat toisistaan, kuten artikkelissa [Russian vs. klassinen manikyyri](lesson:russian-vs-classic) kerrotaan. Kotona käytetty öljy pitää lopputuloksen kauniina seuraavaan käyntiin asti." },
      ],
    },
    {
      id: "seuraavaan-huoltoon",
      title: "Kynnet kauniina seuraavaan huoltoon asti",
      blocks: [
        { p: "Kynsinauhaöljy on yksi niistä pienistä tavoista, joilla geeli pysyy kauniina. Päinvastaiset tavat, jotka irrottavat geeliä, löydät artikkelista [5 tapaa, jotka irrottavat geelilakan](lesson:5-thoi-quen-gel-bong). Jos mietit, tarvitsevatko kynnet taukoa geelien välissä, lue [tarvitsevatko kynnet hengähdystauon](lesson:mong-co-can-tho)." },
        { p: "Voit kysyä Moja Beautyn kynsiteknikoilta, millainen öljy sopii sinun ihollesi. [Varaa aika Moja Beautyyn](/b/moja-beauty) VaraaAissa: valitse palvelu, valitse aika, valmis." },
      ],
    },
  ],
  howTo: {
    title: "Näin käytät kynsinauhaöljyä joka päivä",
    id: "kynsinauhaoljyn-kaytto",
    lead: "Siihen menee alle minuutti, ja se toimii parhaiten säännöllisenä iltatapana.",
    supplies: ["Kynsinauhaöljy (pipetti, sivellin tai kynä)", "Käsivoide (valinnainen)"],
    steps: [
      { name: "Puhtaat ja kuivat kädet", text: "Pese kädet ja kuivaa ne hyvin. Öljy levittyy kuivalle iholle tasaisemmin." },
      { name: "Yksi tippa kynttä kohti", text: "Laita pieni tippa jokaisen kynnen tyveen kynsinauhalle. Paljon ei tarvita; ylimääräinen öljy vain liukastaa käsiä." },
      { name: "Hiero sisään", text: "Hiero peukalolla pienin pyörivin liikkein kynnen tyveä ja molempia sivuja, kunnes suurin osa öljystä on imeytynyt." },
      { name: "Lukitse kosteus halutessasi", text: "Kun öljy on imeytynyt, levitä päälle ohut kerros käsivoidetta, varsinkin talvella." },
      { name: "Toista joka ilta", text: "Pidä pullo sängyn vieressä, niin muistat. Päivällä voit lisätä tipan käsienpesun jälkeen, jos iho tuntuu kuivalta." },
    ],
    after: "totta-vai-tarua",
  },
  faq: [
    {
      q: "Tarvitaanko geelikynsiin kynsinauhaöljyä?",
      a: "Kyllä. Kynsinauhaöljy hoitaa kynnen ympärillä olevaa ihoa eikä geeliä, joten iho tarvitsee sitä, oli kynsissä geeliä tai ei.",
    },
    {
      q: "Kuinka usein kynsinauhaöljyä pitäisi käyttää?",
      a: "Mieluiten joka päivä. Kerran viikossa ei juuri näy eroa; helpoin tapa on levittää öljy juuri ennen nukkumaanmenoa.",
    },
    {
      q: "Miksi kynsinauhat rispaantuvat talvella enemmän?",
      a: "Pakkasilma ulkona ja kuiva sisäilma vievät kosteutta kynsien ympäriltä. Kuiva iho halkeilee ja irtoaa reunoilta, jolloin syntyy rispaumia. Iltainen öljy ja käsineet auttavat pitämään sen kurissa.",
    },
    {
      q: "Irrottaako kynsinauhaöljy geelilakan?",
      a: "Kynnen ympärille päivittäin levitetty öljy ei ole se, mikä irrottaa valmiin geelin. Kynsiajan päivänä öljyä ei kuitenkaan kannata laittaa ennen käyntiä, koska kynsiteknikko tarvitsee öljyttömän kynnen, jotta uusi geeli tarttuu hyvin.",
    },
    {
      q: "Saako rispauman leikata tai repiä?",
      a: "Älä koskaan revi tai pure sitä, koska iho voi revetä terveeseen kohtaan asti. Leikkaa se tyvestä puhtailla pihdeillä ja levitä öljyä. Jos kohta punoittaa, turpoaa, on kipeä tai siinä on märkää, käänny lääkärin puoleen.",
    },
  ],
  related: ["mi-mong-mua-dong", "5-thoi-quen-gel-bong", "mong-co-can-tho", "russian-vs-classic"],
};

export default article;
