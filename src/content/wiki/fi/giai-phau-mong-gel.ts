import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/giai-phau-mong-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "geelikynsien-kerrokset",
  lesson: "giai-phau-mong-gel",
  category: "tips",
  title: "Geelikynsien kerrokset: kuusi kerrosta ja mitä kukin niistä tekee",
  metaTitle: "Geelikynsien kerrokset: 6 kerrosta ja niiden tehtävät",
  metaDescription:
    "Geelikynsien kerrokset: esikäsittely, primer, pohja, rakennegeeli, väri ja päällyslakka. Mitä kukin tekee, miksi jokainen kovetetaan ja miten geeli kestää.",
  keyword: "geelikynsien kerrokset",
  keywords: ["geelilakkauksen vaiheet", "mikä on kynsiprimer", "pohjageeli mihin", "tarvitsenko rakennegeelin", "päällyslakka geelikynnet", "miksi kaksi värikerrosta"],
  excerpt: "Viikkoja kestävissä geelikynsissä on kuusi kerrosta, eikä ensimmäinen ole vielä lakkaa ollenkaan. Näin jokainen kerros toimii ja miksi yhden pois jättäminen näkyy irtoamisena.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("bo-mong-gel-hong-nude-ben-lo-dau-duong"),
    alt: "Käsi salvianvihreän pellavaliinan päällä, kynsissä kiiltävä roosanude geelilakkaus pyöristetyssä neliömuodossa ja vieressä pieni kultakorkkinen kynsiöljypullo",
  },
  takeaways: [
    "Täydessä geelilakkauksessa on kuusi kerrosta: **esikäsittely, primer, pohja, rakennegeeli, väri ja päällyslakka**. Jokaisella on oma tehtävänsä.",
    "Ensimmäinen kerros on **esikäsittely** ilman tippaakaan lakkaa: kynsinauhojen työntö, puhdistus ja kevyt hionta. Tässä vaiheessa ratkeaa pitkälti, pysyykö geeli.",
    "**Rakennegeeli** antaa paksuutta ja kaaren, jolloin kynsi on vahvempi. Sitä käytetään, kun kynnet ovat ohuet tai heikot tai kun haluat lisää lujuutta.",
    "Väri levitetään **kahtena ohuena kerroksena**, ja kumpikin kovetetaan erikseen, koska paksu kerros rypistyy ja kovettuu epätasaisesti.",
    "**Päällyslakka** lukitsee värin, antaa kiillon ja suojaa naarmuilta. Sen jälkeen kynsinauhaöljy joka päivä hoitaa suurimman osan.",
  ],
  intro: [
    "Geelikynsien kerrokset näyttävät ulospäin yhdeltä kiiltävältä väriltä. Pinnan alla on kuitenkin pino ohuita kerroksia, ja jokainen niistä kovetetaan lampussa erikseen. Kun geeli irtoaa kynnen tyvestä muutaman päivän jälkeen, syy löytyy yleensä jostain alemmasta kerroksesta eikä väripullosta. Kun tiedät, mitä kukin kerros tekee, ymmärrät, miksi huolellinen kynsiteknikko ei jätä vaiheita väliin ja miksi hyvä geelilakkaus vie aikaa.",
    "Artikkeli perustuu VaraaAi Academyn kurssin ”Moja Beauty: tyylin valinta, turvallisuus sekä käsien ja jalkojen hoito” oppituntiin ”Geelikynsien anatomia: 6 kerrosta ja niiden tehtävät”. Kurssi on lyhyitä asiakasvideoita helsinkiläiseltä Moja Beauty -salongilta. Luettuasi tiedät, mitä missäkin vaiheessa tapahtuu, kun istut kynsipöydän ääressä, ja mitä kysyä, jos geelisi irtoaa usein.",
  ],
  sections: [
    {
      id: "kuusi-kerrosta",
      title: "Geelikynsien kuusi kerrosta",
      blocks: [
        { p: "Omasta kynnestä ylöspäin täydessä geelilakkauksessa on kuusi kerrosta. Kaksi ensimmäistä valmistelevat kynnen, neljä seuraavaa ovat geeliä, ja jokainen geelikerros kovetetaan lampussa ennen seuraavaa." },
        {
          table: {
            head: ["Kerros", "Tehtävä", "Kovetus lampussa"],
            rows: [
              ["1. Esikäsittely", "Kynsinauhojen työntö, puhdistus ja kevyt hionta", "Ei"],
              ["2. Primer", "Geeli tarttuu tiukasti omaan kynteen, reunat irtoavat harvemmin", "Riippuu merkistä, useimmat kuivuvat itsestään"],
              ["3. Pohja", "Ohut kerros suojaa kynttä, eikä väri imeydy siihen", "Kyllä"],
              ["4. Rakennegeeli", "Paksuutta ja kaari, kynsi on vahvempi", "Kyllä"],
              ["5. Väri", "Kaksi ohutta kerrosta tasaisen ja kestävän värin takia", "Kyllä, jokainen kerros"],
              ["6. Päällyslakka", "Lukitsee värin, antaa kiillon, suojaa naarmuilta", "Kyllä"],
            ],
          },
        },
        { note: "Kaikkiin lakkauksiin ei tarvita kaikkia kuutta. Jos kyntesi ovat lyhyet ja terveet ja haluat vain värin, rakennegeeli voidaan jättää pois. Joissakin geelisarjoissa pohja tarttuu niin hyvin, ettei primeria tarvita. Kynsiteknikko valitsee kyntesi ja valmistajan ohjeiden mukaan.", kind: "info", title: "Kuusi kerrosta on täysi versio" },
      ],
    },
    {
      id: "kerros-1-esikasittely",
      title: "Kerros 1, esikäsittely: vaihe, joka ratkaisee kestävyyden",
      blocks: [
        { p: "Ensimmäinen kerros ei ole lakkaa. Kynsiteknikko työntää kynsinauhan taakse, poistaa kynnen pintaan tarttuneen ohuen, läpikuultavan ihon ja hioo pinnan kevyesti, kunnes kiilto häviää. Lopuksi kynsi pyyhitään puhtaaksi pölystä ja luonnollisista öljyistä." },
        { img: { src: img("day-da-va-lam-sach-mat-mong-truoc-khi-son-gel"), alt: "Mustiin hanskoihin pukeutunut kynsiteknikko työntää asiakkaan kynsinauhaa metallisella työntimellä, vieressä viila ja hiomapala vihreän pyyhkeen päällä", caption: "Esikäsittely: kynsinauhat, puhdistus ja kevyt hionta ennen geeliä." } },
        { p: "Geeli tarttuu puhtaaseen, kuivaan ja hieman karheaan kynteen. Se ei tartu ihoon eikä öljyyn. Kynnen tyveen jäänyt ohut kynsinauhan suikale riittää siihen, että reuna irtoaa juuri siitä kohdasta muutaman päivän päästä." },
        { p: "Kynsinauhojen siistimiseen on kaksi päätapaa: liotus ja leikkaus kynsinauhapihdeillä tai kuiva käsittely porakoneella ja pienellä terällä. Niitä verrataan artikkelissa [venäläinen vai klassinen manikyyri](lesson:russian-vs-classic)." },
      ],
    },
    {
      id: "kerrokset-2-3-primer-pohja",
      title: "Kerrokset 2 ja 3, primer ja pohja: pito ja suoja",
      blocks: [
        { h3: "Primer: linkki kynnen ja geelin välillä" },
        { p: "Primer on hyvin ohut neste, jota taputellaan vain kynnen pintaan, ei iholle. Se auttaa geeliä tarttumaan omaan kynteen etenkin sivuilta ja kärjestä, joista geeli yleensä irtoaa ensimmäisenä. Öljyisissä tai helposti irtoavissa kynsissä ero näkyy selvästi." },
        { h3: "Pohja: ohut perusta" },
        { p: "Pohja on ensimmäinen geelikerros. Se on ohut ja kirkas, myötäilee kynttä ja antaa seuraaville kerroksille tarttumapinnan. Lisäksi se estää värin imeytymisen omaan kynteen, joten voimakkaatkaan sävyt eivät jätä kynteen kellertävää värjäymää, kun geeli poistetaan." },
        { note: "Huolellinen kynsiteknikko vetää pohjaa myös kynnen vapaan reunan yli ja sulkee kärjen. Tämä pieni vaihe vaikeuttaa veden ja saippuan pääsyä geelin alle.", kind: "tip", title: "Kärjen sulkeminen" },
      ],
    },
    {
      id: "kerros-4-rakennegeeli",
      title: "Kerros 4, rakennegeeli: paksuus ja kaari",
      blocks: [
        { p: "Rakennegeeli on paksumpaa geeliä, joka nostetaan kynnelle pisarana ja annetaan valua muotoonsa. Kynsiteknikko tekee kynnen keskivaiheille hieman korkeamman kohdan, jota kutsutaan apexiksi. Kaari jakaa rasituksen, joten kynsi kestää paremmin näppäilyä, tölkkien avaamista ja arjen kolhuja." },
        { img: { src: img("dap-builder-gel-tao-do-cong-cho-mong"), alt: "Mustiin hanskoihin pukeutunut kynsiteknikko levittää siveltimellä maidonvaaleanpunaista rakennegeeliä asiakkaan kynnelle, valkoisella pöydällä kynsinauhapihdit", caption: "Rakennegeeli antaa kynnelle paksuutta ja kaaren." } },
        { p: "Rakennegeeli ei ole pakollinen. Se lisätään yleensä, kun omat kynnet ovat ohuet, pehmeät tai katkeilevat, tai kun haluat hieman pidemmät kynnet. Jos mietit tavallisen geelilakan ja rakennegeelin välillä, lue [mikä on rakennegeeli](lesson:builder-gel-hieu-dung) ja [geelilakka vai BIAB](lesson:gel-biab-bot-gelx)." },
      ],
    },
    {
      id: "kerrokset-5-6-vari-paallyslakka",
      title: "Kerrokset 5 ja 6, väri ja päällyslakka: tasainen, kiiltävä ja kestävä",
      blocks: [
        { h3: "Väri: kaksi ohutta kerrosta yhden paksun sijaan" },
        { p: "Värigeeli levitetään kahtena ohuena kerroksena, ja jokainen kovetetaan erikseen. Yksi paksu kerros tuntuu nopeammalta, mutta se rypistyy helposti, ja kynnen puoleinen osa voi jäädä kovettumatta, vaikka pinta on jo kova. Kaksi ohutta kerrosta antaa tasaisen värin ilman raitoja ja kestää pidempään." },
        { img: { src: img("ho-den-led-tung-lop-mau-gel"), alt: "Asiakkaan käsi roosanudeine kynsineen hehkuvan valkoisen LED-lampun sisällä, ja kynsiteknikon läpinäkyvään hanskaan puettu käsi tukee sormia", caption: "Jokainen värikerros kovetetaan erikseen." } },
        { p: "Kovetusajan määrää geelin valmistaja, juuri sille lampputyypille, jota se suosittelee. Oikea aika riittää, eikä pidempi kovetus tee geelistä kestävämpää. Lampuista ja käsien ihosta kerrotaan artikkelissa [geelilamppu ja käsien iho](lesson:den-uv-da-tay)." },
        { h3: "Päällyslakka: kaiken lukitseva kerros" },
        { p: "Päällyslakka on uloin kerros. Se lukitsee värin, antaa lasimaisen kiillon ja auttaa pintaa kestämään arjen naarmuja. Osa päällyslakoista jättää kovetuksen jälkeen tahmean pintakerroksen, jonka kynsiteknikko pyyhkii pois; no wipe -päällyslakat eivät jätä." },
        { img: { src: img("phu-top-coat-bong-khoa-mau-gel"), alt: "Mustiin hanskoihin pukeutunut kynsiteknikko sivelee kirkasta päällyslakkaa roosanudeille geelikynsille, ja pinta heijastaa valoa", caption: "Päällyslakka lukitsee värin ja antaa kiillon." } },
      ],
    },
    {
      id: "geeli-kestamaan",
      title: "Jälkeenpäin: näin kuusi kerrosta pysyy paikallaan",
      blocks: [
        { p: "Kerrosten tekeminen oikein on kynsiteknikon tehtävä. Sinun osuutesi on muutama pieni tapa:" },
        {
          ul: [
            "Käytä kynsinauhaöljyä joka päivä, etenkin käsienpesun jälkeen.",
            "Käytä hanskoja tiskatessa ja siivotessa kemikaaleilla.",
            "Älä käytä kynsiä työkaluna kansien avaamiseen tai tarrojen irrottamiseen.",
            "Jos reuna irtoaa, älä nypi sitä. [Geelin repiminen irti](lesson:tu-cay-son-gel) kertoo, mitä se tekee omalle kynnelle.",
          ],
        },
        { p: "Kun kaikki kerrokset on tehty huolella, geelilakkaus kestää yleensä noin 2–3 viikkoa kynsistäsi ja käsiesi päivittäisestä työstä riippuen. Jos omasi irtoaa aiemmin, [miksi geelikynnet irtoavat](lesson:5-thoi-quen-gel-bong) voi kertoa syyn. Kun kynnet ovat kasvaneet, anna [poistaa geeli oikein](lesson:thao-gel) tai täyttää se." },
        { p: "Haluatko täydet kuusi kerrosta huolellisella esikäsittelyllä? Voit [varata ajan Moja Beautyyn](/b/moja-beauty) VaraaAissa ja kertoa kynsiteknikolle, jos kyntesi irtoavat tai katkeilevat helposti." },
      ],
    },
  ],
  faq: [
    {
      q: "Montako kerrosta geelikynsissä on?",
      a: "Täydessä geelilakkauksessa on kuusi kerrosta: esikäsittely, primer, pohja, rakennegeeli, väri ja päällyslakka. Kynsistäsi riippuen rakennegeeli voidaan jättää pois, eikä kaikissa geelisarjoissa tarvita primeria.",
    },
    {
      q: "Mitä kynsiprimer tekee?",
      a: "Primer on hyvin ohut neste, joka auttaa geeliä tarttumaan omaan kynteen ja vähentää reunojen irtoamista. Siitä on eniten apua öljyisissä tai helposti irtoavissa kynsissä. Kaikki sarjat eivät sitä tarvitse, ja kynsiteknikko noudattaa valmistajan ohjeita.",
    },
    {
      q: "Mihin pohjageeliä tarvitaan?",
      a: "Pohja on ensimmäinen ohut geelikerros. Se antaa seuraaville kerroksille tarttumapinnan, suojaa omaa kynttä ja estää värin imeytymisen kynteen.",
    },
    {
      q: "Tarvitsenko rakennegeelin?",
      a: "Et aina. Rakennegeelistä on hyötyä, kun kynnet ovat ohuet, pehmeät tai katkeilevat, tai kun haluat pidemmät ja vahvemmat kynnet. Lyhyille ja terveille kynsille tavallinen geelilakka riittää usein.",
    },
    {
      q: "Miksi väri levitetään kahtena ohuena kerroksena?",
      a: "Paksu kerros rypistyy helposti, eikä se välttämättä kovetu kunnolla kynnen puolelta. Kaksi ohutta, erikseen kovetettua kerrosta antaa tasaisemman ja kestävämmän värin.",
    },
    {
      q: "Kuinka kauan geelilakkaus kestää?",
      a: "Huolella kerroksittain tehty geelilakkaus kestää yleensä noin 2–3 viikkoa. Kesto riippuu kynsistäsi, esikäsittelystä ja siitä, mitä käsilläsi päivittäin teet.",
    },
  ],
  related: ["son-gel", "builder-gel-hieu-dung", "5-thoi-quen-gel-bong", "russian-vs-classic", "den-uv-da-tay"],
};

export default article;
