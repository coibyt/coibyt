import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-son-theo-tong-da/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsilakan-vari-ihon-savyn-mukaan",
  lesson: "mau-son-theo-tong-da",
  category: "tips",
  title: "Kynsilakan väri ihon sävyn mukaan: parhaat sävyt vaalealle, keskisävyiselle ja tummalle iholle",
  metaTitle: "Kynsilakan väri ihon sävyn mukaan: vaalea ja tumma iho",
  metaDescription:
    "Kynsilakan väri ihon sävyn mukaan: vaalealle roosa nude ja kirsikanpunainen, keskisävylle karamelli ja tiilenpunainen, tummalle mokka ja viininpunainen.",
  keyword: "kynsilakan väri ihon sävyn mukaan",
  keywords: ["kynsiväri tummalle iholle", "kynsilakka vaalealle iholle", "geelilakan väri keskisävyiselle iholle", "viileä vai lämmin pohjasävy", "nude kynsilakka ihon sävyyn", "kynsiväri joka hoikentaa kättä"],
  excerpt: "Sama lakka kaunistaa toisen kädet ja saa toisen näyttämään harmaalta. Tässä kolme sävyä kullekin ihon sävylle, mitä välttää ja miten löydät pohjasävysi.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("ba-ban-tay-ba-tong-da-son-mau-hop"),
    alt: "Kolme kättä, vaalea, keskisävyinen ja tumma iho, kermanvärisellä paperilla, kynsissä roosa nude, maanläheinen punainen ja viininpunainen, ympärillä lakkapulloja ja värinäytteitä",
  },
  takeaways: [
    "**Vaalealle iholle** sopivat roosa nude, kirsikanpunainen ja laivastonsininen. Kovin keltainen nude saa kädet näyttämään kalpeilta.",
    "**Keskisävyiselle iholle** sopivat karamellinude, tiilenpunainen ja oliivinvihreä. Lämpimät sävyt raikastavat käsiä.",
    "**Tummalle iholle** sopivat mokkanude, viininpunainen ja kulta. Syvät, kiiltävät sävyt saavat kädet näyttämään hoikemmilta.",
    "Et tiedä pohjasävyäsi? Katso ranteen suonia: sinertävä viittaa viileään, vihertävä lämpimään.",
    "Nämä ovat lähtökohta eivätkä sääntö. Kokeile värinäytettä kynnen päällä päivänvalossa ennen päätöstä.",
  ],
  intro: [
    "Kun valitset kynsilakan värin ihon sävyn mukaan, kädet näyttävät heleämmiltä ja hoikemmilta ilman, että muuta tarvitsee muuttaa. Sama nude näyttää yhdellä tyylikkäältä ja saa toisen sormet näyttämään harmailta. Ero syntyy ihon tummuudesta ja pohjasävystä, ei pullosta.",
    "Artikkeli perustuu VaraaAi Academyn kurssin ”Moja Beauty: tyylin valinta, turvallisuus sekä käsien ja jalkojen hoito” oppituntiin ”Kynsilakan väri ihon sävyn mukaan: vaalea, keskisävy, tumma”. Kurssi on lyhyitä asiakasvideoita helsinkiläiseltä Moja Beauty -salongilta. Luettuasi tiedät, mihin ryhmään kuulut, mitkä kolme sävyä kannattaa kokeilla ensin ja mitä kannattaa harkita kahdesti.",
  ],
  sections: [
    {
      id: "tummuus-ja-pohjasavy",
      title: "Ihon sävy ja pohjasävy ovat eri asioita",
      blocks: [
        { p: "Ihon sävystä puhuttaessa sekoitetaan usein kaksi asiaa. Ensimmäinen on tummuus: vaalea, keskisävyinen tai tumma iho. Toinen on pohjasävy eli ihon alla kuultava väri: roosa tai sinertävä (viileä) tai keltainen ja persikkainen (lämmin). Moni on jotain siltä väliltä, jolloin puhutaan neutraalista pohjasävystä." },
        { p: "Oppitunti ryhmittelee sävyt tummuuden mukaan, koska sen näkee jokainen peilistä. Pohjasävyllä hienosäädetään. Kahdelle vaaleaihoiselle voi sopia eri nude: viileälle yleensä roosa, lämpimälle ehkä beige." },
        { note: "Lakka näyttää kynnellä harvoin samalta kuin pullossa, eikä salongin valo ole päivänvaloa. Jos haluat nähdä, miltä väri todella näyttää sinulla, pidä värinäytettä kynnen päällä ikkunan lähellä.", kind: "info", title: "Pullon väri ja kynnen väri" },
      ],
    },
    {
      id: "ranteen-suonet",
      title: "Pohjasävyn testi ranteen suonista",
      blocks: [
        { p: "Oppitunnin vinkki on yksinkertainen: käännä ranne ylöspäin ja katso suonia päivänvalossa." },
        {
          ul: [
            "**Sinertävät tai violetit suonet:** pohjasävysi on todennäköisesti viileä.",
            "**Vihertävät suonet:** pohjasävysi on todennäköisesti lämmin.",
            "**Vaikea sanoa, vähän molempia:** olet ehkä neutraali, ja useimmat sävyt sopivat sinulle.",
          ],
        },
        { p: "Testi antaa suunnan, ei varmaa vastausta. Koruista saa lisävihjeen: jos hopea näyttää ihollasi paremmalta, kallistut luultavasti viileään, jos kulta, lämpimään. Jos olet yhä epävarma, kynsiteknikko voi pitää muutamaa värinäytettä kätesi vieressä, jolloin vertailu on helppoa." },
      ],
    },
    {
      id: "savyt-ihon-mukaan",
      title: "Parhaat kynsivärit kullekin ihon sävylle",
      blocks: [
        {
          table: {
            head: ["Ihon sävy", "Kolme kokeiltavaa sävyä", "Harkitse kahdesti"],
            rows: [
              ["Vaalea", "Roosa nude, kirsikanpunainen, laivastonsininen", "Kovin keltainen nude, joka kalventaa käsiä"],
              ["Keskisävyinen", "Karamellinude, tiilenpunainen, oliivinvihreä", "Hyvin viileät, vaaleat sävyt, jotka voivat harmaannuttaa"],
              ["Tumma", "Mokkanude, viininpunainen, kulta", "Hyvin vaaleat nudet, jotka näyttävät liitumaisilta"],
            ],
          },
        },
        { h3: "Vaalea iho: roosa nude, kirsikanpunainen, laivastonsininen" },
        { p: "Vaalealle iholle, varsinkin roosalle pohjasävylle, sopivat värit, joissa on ripaus roosaa tai sinistä. Roosa nude on siisti ja helppo arkeen. Kirsikanpunainen on klassinen punainen: kirkas mutta ei räikeä. Laivastonsininen toimii tummana sävynä mustan sijaan ja on vaalealla iholla pehmeämpi." },
        { p: "Oppitunti neuvoo välttämään liian keltaista nudea. Vaalealla iholla kellertävä beige sulautuu ihoon väärällä tavalla, ja sormet voivat näyttää kalpeilta ja väsyneiltä." },
        { img: { src: img("da-sang-son-nude-hong"), alt: "Vaaleaihoinen käsi pitelee kermanväristä keraamista mukia, mantelinmuotoisissa kynsissä kiiltävä roosa nude -geelilakka ja luonnonvalkoinen neulehiha", caption: "Roosa nude vaalealla iholla: raikas eikä kalventava." } },
        { h3: "Keskisävyinen iho: karamellinude, tiilenpunainen, oliivinvihreä" },
        { p: "Keskisävyisessä ja oliivisävyisessä ihossa on usein lämmin pohjasävy. Lämpimät sävyt, kuten karamellinude, tiilenpunainen ja oliivinvihreä, nostavat sen esiin, ja kädet näyttävät raikkaammilta. Tiilenpunainen taittuu maanläheiseen oranssiin, joten se on kirkasta punaista pehmeämpi ja sopii hyvin syksyyn ja talveen." },
        { img: { src: img("da-trung-binh-son-do-gach"), alt: "Keskisävyinen, lämpimän sävyinen käsi valkoisella vuodevaatteella, mantelinmuotoisissa kynsissä kiiltävä tiilenpunainen geelilakka ja kamelinruskea neulehiha", caption: "Tiilenpunainen on lämmin punainen, joka heleyttää keskisävyistä ihoa." } },
        { h3: "Tumma iho: mokkanude, viininpunainen, kulta" },
        { p: "Tumma iho näyttää upealta syvissä ja kiiltävissä sävyissä. Mokkanude on tummalle iholle aito nude, lähellä ihon omaa väriä eikä monta sävyä vaaleampi. Viininpunainen on tyylikäs, ja kulta erottuu kauniisti tummaa ihoa vasten, varsinkin juhlakaudella." },
        { p: "Oppitunnin mukaan syvät ja kiiltävät sävyt saavat kädet näyttämään hoikemmilta. Tumma väri piirtää kynnen muodon selvästi ja kiilto heijastaa valoa, joten sormet näyttävät sirommilta." },
        { img: { src: img("da-ngam-son-do-ruou-vang"), alt: "Tummaihoinen käsi ohuen kultasormuksen kanssa vaaleaa verhoa vasten, kynsissä korkeakiiltoinen viininpunainen geelilakka", caption: "Kiiltävä viininpunainen tummalla iholla." } },
      ],
    },
    {
      id: "varin-kokeilu",
      title: "Näin kokeilet väriä ennen päätöstä",
      blocks: [
        { p: "Taulukko on lähtökohta. Yhtä tärkeää on, mistä väristä pidät ja mitä vaatteita käytät. Muutama keino valita varmemmin:" },
        {
          ol: [
            "Pidä värinäytettä suoraan kynnen päällä äläkä katso pelkkää värikarttaa. Ihon vieressä näkyvä sävy on se, jonka näet joka päivä.",
            "Katso väriä päivänvalossa, jos mahdollista. Sekä kylmä valkoinen että lämmin keltainen sisävalo muuttavat sävyjä.",
            "Mieti tilaisuutta ja käyttöaikaa: syvät kiiltävät sävyt ovat kauniita juhliin, nudet sopivat töihin ja näyttävät siisteiltä kynnen kasvaessa.",
            "Huomioi kynnen muoto: tumma väri pidemmissä, kapeissa kynsissä hoikentaa kättä entisestään, ja hyvin lyhyissä kynsissä se näyttää siistiltä ja modernilta.",
          ],
        },
        { note: "Nudet ja vaaleat sävyt peittävät kynsinauhan kohdalta kasvavan rajan paljon huomaamattomammin kuin tummat. Jos haluat kynsien näyttävän siisteiltä seuraavaan huoltoon asti, tämä kannattaa ottaa huomioon.", kind: "tip", title: "Kasvuvara" },
        { p: "Väri on vain puolet kokonaisuudesta. Myös kynnen muoto vaikuttaa siihen, miltä kädet näyttävät; katso [5 suosittua kynsimuotoa](lesson:5-dang-mong). Jos valmistaudut tiettyyn tilaisuuteen, [ripsi- ja kynsiyhdistelmät neljään tilanteeseen](lesson:combo-4-dip) yhdistää kynsivärit ripsimalleihin." },
      ],
    },
    {
      id: "vari-pysyy-kauniina",
      title: "Näin väri pysyy kauniina",
      blocks: [
        { p: "Paraskin sävy näyttää vähemmän viimeistellyltä, jos kynsinauhat ovat kuivat ja rispaantuneet. Tippa öljyä joka ilta pitää ne pehmeinä, jolloin kynnet näyttävät raikkailta pidempään; lue lisää artikkelista [kynsinauhaöljy](lesson:dau-duong-vien-mong). Jos geelilakka irtoaa liian aikaisin, katso [5 tapaa, jotka irrottavat geelilakan](lesson:5-thoi-quen-gel-bong)." },
        { p: "Etkö ole varma, mikä väri sopii sinulle? Moja Beautyssa kynsiteknikko pitää värinäytteitä kätesi vieressä ja auttaa valitsemaan. Voit [varata ajan Moja Beautyyn](/b/moja-beauty) VaraaAissa: valitse palvelu, valitse aika, valmis." },
      ],
    },
  ],
  faq: [
    {
      q: "Mikä kynsiväri sopii tummalle iholle?",
      a: "Tummalle iholle sopivat upeasti mokkanude, viininpunainen ja kulta. Syvät, kiiltävät sävyt saavat kädet näyttämään hoikemmilta, kun taas hyvin vaalea nude voi näyttää kynnellä liitumaiselta.",
    },
    {
      q: "Millainen nude-kynsilakka sopii vaalealle iholle?",
      a: "Vaalealle iholle sopii yleensä roosa nude paremmin kuin beige. Kellertävä nude voi kalventaa käsiä, kun taas ripaus roosaa pitää sormet raikkaan näköisinä.",
    },
    {
      q: "Mistä tiedän, onko pohjasävyni viileä vai lämmin?",
      a: "Katso ranteen suonia päivänvalossa: sinertävä viittaa viileään, vihertävä lämpimään, ja jos et osaa sanoa, olet ehkä neutraali. Testi antaa vain suunnan, joten värinäytteiden vertailu kättäsi vasten kertoo enemmän.",
    },
    {
      q: "Mikä kynsiväri saa kädet näyttämään hoikemmilta?",
      a: "Oppitunnin mukaan syvät ja kiiltävät sävyt, varsinkin tummalla iholla. Myös kapea, kohtuullisen pitkä kynnen muoto saa sormet näyttämään pidemmiltä.",
    },
    {
      q: "Voinko valita värin, joka ei ole oman ihonsävyni listalla?",
      a: "Totta kai. Ihon sävyn mukainen opas vain nopeuttaa valintaa. Jos rakastat jotain muuta väriä, kynsiteknikko voi etsiä siitä hieman lämpimämmän tai viileämmän version, joka sopii ihollesi paremmin.",
    },
  ],
  related: ["5-dang-mong", "combo-4-dip", "dau-duong-vien-mong", "5-thoi-quen-gel-bong"],
};

export default article;
