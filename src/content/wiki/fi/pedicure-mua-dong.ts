import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/pedicure-mua-dong/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "jalkahoito-talvella",
  lesson: "pedicure-mua-dong",
  category: "tips",
  title: "Jalkahoito talvella: mitä tunnin jalkahoidossa tehdään ja miksi jalat kaipaavat sitä",
  metaTitle: "Jalkahoito talvella: tunnin hoidon 5 vaihetta",
  metaDescription:
    "Miksi kantapäät kuivuvat talvella, mitkä ovat tunnin jalkahoidon viisi vaihetta, miksi kovettumaa ei viilata syvältä ja miten jalkoja hoidetaan kotona.",
  keyword: "jalkahoito talvella",
  keywords: ["kuivat kantapäät talvella", "mitä jalkahoidossa tehdään", "spa-jalkahoito 60 min", "jalkojen kuorinta", "kantapäiden kovettuma", "jalkavoide ja sukat yöksi"],
  excerpt: "Kengät jalassa koko päivän ja kuiva sisäilma: talvella kantapäät karheutuvat helpoimmin. Tässä tunnin jalkahoidon viisi vaihetta ja pieni iltatapa, joka pitää jalat pehmeinä.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("doi-chan-son-mong-do-ben-tat-len-mua-dong"),
    alt: "Paljaat jalat marjanpunaisella kynsilakalla valkoisen pyyhkeen päällä, vieressä paksut neulotut villasukat ja palava kynttilä puulauteella",
  },
  takeaways: [
    "Talvella jalat ovat koko päivän umpikengissä ja sisäilma on kuivaa, joten **kantapäät kuivuvat ja karheutuvat helpommin kuin kesällä**.",
    "Noin **60 minuutin** jalkahoidossa on viisi vaihetta: jalkakylpy, kuorinta, kantapäät, kynnet ja kosteutus.",
    "Talvella tärkein vaihe on **kantapäät**: kuiva iho viilataan kevyesti, ei koskaan syvältä.",
    "Kotona **voide joka ilta ja sukat jalkaan**, niin kantapäät pysyvät pehmeinä seuraavaan hoitoon asti.",
  ],
  intro: [
    "Jalkahoito talvella jää monelta väliin, koska jalat ovat kuukausia villasukissa ja talvikengissä eikä niitä näe kukaan. Juuri silloin kantapäät kuitenkin kuivuvat nopeimmin: kengät ovat jalassa koko päivän, ulkona on pakkasta ja sisällä lämmitys kuivattaa ilmaa. Iho karheutuu, tarttuu sukkiin ja voi alkaa halkeilla reunoilta.",
    "Artikkeli perustuu VaraaAi Academyn kurssin ”Moja Beauty: tyylin valinta, turvallisuus sekä käsien ja jalkojen hoito” oppituntiin ”Talven jalkahoito: miksi jalat kaipaavat hoitoa pakkasella?”. Kurssi on lyhyitä videoita helsinkiläiseltä Moja Beauty -salongilta. Luettuasi tiedät, mitä tunnin jalkahoidossa tehdään, mihin kukin vaihe on hyvä ja mitä kannattaa tehdä kotona hoitokertojen välillä.",
  ],
  sections: [
    {
      id: "miksi-jalat-kuivuvat-talvella",
      title: "Miksi jalat kuivuvat ja karheutuvat talvella",
      blocks: [
        { p: "Jalkapohjan iho on paksua, kantaa koko kehon painon joka askeleella, eikä siinä ole talirauhasia kuten kasvojen iholla. Sen kosteus riippuu paljon ympäristöstä, ja talvella ympäristö on selvästi kuivempi." },
        {
          ul: [
            "**Umpikengät koko päivän:** jalat lämpenevät ja hikoavat talvikengissä ja kuivuvat sitten, kun kengät riisutaan lämpimässä sisätilassa.",
            "**Lämmitys sisällä:** ilma lämpenee, mutta kosteutta ei tule lisää, joten iho menettää vettä nopeammin.",
            "**Poissa silmistä:** kun jalat ovat sukissa koko kauden, kantapäiden kuiva kerros paksuuntuu huomaamatta.",
          ],
        },
        { p: "Kuiva kantapään iho on jäykkää eikä jousta, joten paksuuntuessaan se halkeilee helposti reunoilta. Jalkahoito kylminä kuukausina ohentaa kuivan kerroksen ennen kuin siitä tulee ongelma." },
      ],
    },
    {
      id: "tunnin-jalkahoito",
      title: "Mitä tunnin jalkahoidossa tehdään",
      blocks: [
        { p: "Oppitunti jakaa noin tunnin jalkahoidon viiteen vaiheeseen. Ajat ovat suuntaa antavia; jos kantapäät ovat hyvin kuivat, kolmanteen vaiheeseen voi kulua enemmän aikaa." },
        {
          table: {
            head: ["Vaihe", "Mitä tehdään", "Noin"],
            rows: [
              ["1. Jalkakylpy", "Lämmin vesi pehmentää ihoa ja lämmittää jalat", "10 min"],
              ["2. Kuorinta", "Jalkapöytä ja nilkat", "10 min"],
              ["3. Kantapäät", "Kuiva iho viilataan kevyesti, ei syvältä", "15 min"],
              ["4. Kynnet", "Leikkaus, viilaus ja kynsinauhojen siistiminen", "15 min"],
              ["5. Kosteutus", "Täyteläinen voide ja hieronta", "10 min"],
            ],
          },
        },
        { h3: "Vaihe 1: lämmin jalkakylpy" },
        { p: "Lämmin vesi pehmentää ihoa, etenkin kantapäiden kuivaa kerrosta, joten seuraavat vaiheet sujuvat hellävaraisemmin. Kylmän päivän jälkeen jalat myös lämpenevät, ja rentoutuminen alkaa. Veden kuuluu tuntua miellyttävän lämpimältä, ei kuumalta." },
        { img: { src: img("ngam-chan-nuoc-am-trong-bon-pedicure"), alt: "Jalat valkoisessa jalkahoitoaltaassa lämpimässä vaahtoavassa vedessä, jossa kelluu appelsiininviipaleita, altaan reunalla taiteltu valkoinen pyyhe", caption: "Vaihe yksi: lämmin vesi pehmentää ihoa ennen kantapäiden hoitoa." } },
        { h3: "Vaihe 2: hellävarainen kuorinta jalkapöydälle ja nilkoille" },
        { p: "Hoitaja hieroo kuorintavoidetta kevyesti jalkapöydälle ja nilkoille. Iho on näillä alueilla paljon ohuempaa kuin kantapäissä, joten kevyt ote riittää irrottamaan kuivat hilseet. Lopun voide levittyy silloin tasaisemmin." },
        { h3: "Vaihe 3: kantapäät, talven tärkein vaihe" },
        { p: "Tätä vaihetta oppitunti korostaa eniten. Hoitaja viilaa kantapäiden kuivaa ihoa jalkaraspilla, kunnes pinta tuntuu sileältä, ja lopettaa siihen. Kantapäiden ei tarvitse olla kuin vauvan iho. Kohtuullinen paksumpi ihokerros on luonnollinen pehmuste, jonka ansiosta kävely tuntuu mukavalta." },
        { img: { src: img("dua-nhe-da-kho-o-got-chan"), alt: "Mustiin nitriilikäsineisiin pukeutuneet kädet viilaavat kevyesti asiakkaan kuivaa kantapäätä metallisella jalkaraspilla, sääri valkoisen pyyhkeen päällä", caption: "Kuiva iho viilataan kevyesti, ja viilaus lopetetaan, kun kantapää on sileä." } },
        { p: "Miksi kaikkea ei poisteta kerralla? Liian syvä viilaus voi hiertää ihon rikki ja tehdä kävelystä kipeää, ja alta paljastuva ohut iho kuivuu ja halkeilee nopeasti uudelleen. Kevyt ja säännöllinen hoito antaa paremman tuloksen koko talven ajan." },
        { h3: "Vaihe 4: kynnet ja kynsinauhat" },
        { p: "Varpaankynnet leikataan ja viilataan siistiin muotoon, ja kynsinauhojen alue puhdistetaan. Siistit kynnet eivät paina kenkää vasten eivätkä puhkaise sukkia, minkä huomaa nopeasti talvikengissä." },
        { img: { src: img("dua-mong-chan-gon-gang"), alt: "Mustiin käsineisiin pukeutunut hoitaja pitelee asiakkaan isovarvasta ja viilaa kynttä kynsiviilalla valkoisen pyyhkeen päällä" } },
        { h3: "Vaihe 5: täyteläinen voide ja hieronta" },
        { p: "Hoito päättyy täyteläiseen voiteeseen, joka hierotaan kantapäihin ja jalkapohjiin. Voide pitää juuri silotetun ihon kosteana, ja hieronta rentouttaa jalat ennen kuin ne palaavat talvikenkiin." },
        { img: { src: img("thoa-kem-duong-dac-va-massage-gan-ban-chan"), alt: "Mustiin käsineisiin pukeutunut hoitaja hieroo valkoista voidetta asiakkaan kantapäähän ja jalkapohjaan, puupöydällä vieressä harmaat villasukat", caption: "Täyteläinen voide pitää silotetun ihon pehmeänä." } },
      ],
    },
    {
      id: "kotona-hoitojen-valilla",
      title: "Kotona hoitokertojen välillä",
      blocks: [
        { p: "Jalkahoidon jälkeen kantapäät ovat heti pehmeät, mutta se, kauanko ne sellaisina pysyvät, ratkaistaan kotona. Oppitunnin neuvo on lyhyt: voide joka ilta ja sukat jalkaan." },
        {
          ol: [
            "Illalla suihkun jälkeen kuivaa jalat huolellisesti, myös varpaanvälit.",
            "Levitä täyteläistä jalkavoidetta kantapäihin ja jalkapohjiin ja hiero se ihoon.",
            "Vedä jalkaan puhtaat sukat, niin voide pysyy jaloissa eikä lakanoissa ja kantapäät pysyvät kosteina yön yli.",
          ],
        },
        { note: "Pidä jalkavoide yöpöydällä. Kun näet sen joka ilta, tapa jää päälle paljon helpommin.", kind: "tip", title: "Pieni vinkki" },
        { p: "Jos kantapäät ovat jo alkaneet halkeilla, artikkeli [halkeilevat kantapäät](lesson:got-chan-nut-ne) kertoo, miten kotihoito ja jalkahoito salongissa tukevat toisiaan ja milloin kannattaa kääntyä jalkahoitajan puoleen. Kädet ja kynnet kuivuvat pakkasella myös; lue [kynnet ja ripset talvella](lesson:mi-mong-mua-dong) ja [kynsinauhaöljy](lesson:dau-duong-vien-mong)." },
      ],
    },
    {
      id: "turvallisuus",
      title: "Milloin kysyä ensin ammattilaiselta",
      blocks: [
        { note: "Jos sinulla on diabetes tai jalkojen verenkierto on heikko, kysy jalkahoitajalta tai lääkäriltä ennen kuin hoidat jalkojasi kotona, ja kerro asiasta salongille ajanvarauksen yhteydessä. Jalkahoitaja on nimikesuojattu terveydenhuollon ammattihenkilö. Syvät, kipeät, verta vuotavat, turvonneet tai punoittavat halkeamat kuuluvat jalkahoitajalle tai lääkärille, eivät kauneushoitolan jalkahoitoon.", kind: "warn", title: "Turvallisuus ensin" },
        { p: "Kauneushoitolan jalkahoito on terveen ihon ja kynsien hoitoa. Siistissä salongissa metalliset välineet steriloidaan ja jalka-allas puhdistetaan jokaisen asiakkaan jälkeen, ja siitä saa aina kysyä. Hoitajan näkökulmasta aihetta käsitellään artikkelissa [spa-jalkahoito ja -käsihoito](lesson:spa-tay-chan-hieu-dung)." },
        { p: "Moja Beautyssa Helsingissä on tarjolla Spa-jalkahoito (60 min). Voit [varata ajan Moja Beautyyn](/b/moja-beauty) VaraaAissa: valitse palvelu, valitse aika, valmis." },
      ],
    },
  ],
  faq: [
    {
      q: "Tarvitaanko jalkahoitoa talvella, jos jalat ovat aina sukissa?",
      a: "Kyllä. Umpikengät ja kuiva, lämmitetty sisäilma ovat juuri syy siihen, että kantapäät kuivuvat ja karheutuvat talvella enemmän kuin kesällä. Kuiva kerros paksuuntuu huomaamatta, kunnes kantapäät alkavat halkeilla reunoilta.",
    },
    {
      q: "Mitä jalkahoidossa tehdään?",
      a: "Noin 60 minuutin jalkahoidossa on viisi vaihetta: lämmin jalkakylpy, kevyt kuorinta jalkapöydälle ja nilkoille, kantapäiden silottaminen, kynsien leikkaus ja viilaus sekä kynsinauhojen siistiminen ja lopuksi täyteläinen voide ja hieronta.",
    },
    {
      q: "Pitäisikö kantapäiden kovettuma poistaa kokonaan?",
      a: "Ei. Kuivaa ihoa viilataan kevyesti vain siihen asti, että kantapää on sileä. Liian syvä viilaus voi hiertää ihon kipeäksi, ja alta paljastuva ohut iho kuivuu ja halkeilee nopeammin uudelleen.",
    },
    {
      q: "Kuinka usein jalkahoidossa kannattaa käydä talvella?",
      a: "Säännöllisesti, esimerkiksi noin kerran kuussa, ja välillä voidetta kantapäihin joka ilta. Hoitaja voi ehdottaa sopivaa väliä nähtyään jalkasi.",
    },
    {
      q: "Miten jalkoja hoidetaan jalkahoidon jälkeen?",
      a: "Kuivaa jalat joka ilta, levitä täyteläistä voidetta kantapäihin ja jalkapohjiin ja vedä jalkaan puhtaat sukat yöksi. Tämä pieni tapa pitää kantapäät pehmeinä paljon pidempään salonkikäynnin jälkeen.",
    },
    {
      q: "Voiko diabeetikko käydä kauneushoitolan jalkahoidossa?",
      a: "Kysy ensin jalkahoitajalta tai lääkäriltä ja kerro asiasta salongille ajanvarauksen yhteydessä. Diabeteksen tai heikon verenkierron vuoksi herkkiä jalkoja hoidetaan pätevän ammattilaisen ohjeiden mukaan.",
    },
  ],
  related: ["got-chan-nut-ne", "mi-mong-mua-dong", "dau-duong-vien-mong", "spa-tay-chan-hieu-dung"],
};

export default article;
