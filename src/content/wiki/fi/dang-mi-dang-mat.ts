import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dang-mi-dang-mat/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "mika-ripsimalli-sopii-silmiini",
  lesson: "dang-mi-dang-mat",
  category: "tips",
  title: "Mikä ripsimalli sopii silmiini? Doll Eye, Squirrel, Cat Eye ja Wispy silmänmuodon mukaan",
  metaTitle: "Mikä ripsimalli sopii silmiini? Doll Eye, Cat Eye, Wispy",
  metaDescription:
    "Mikä ripsimalli sopii silmiini? Nouseville Doll Eye, laskeville Squirrel, lähekkäisille Cat Eye, kaukana toisistaan oleville Wispy. Näin tunnistat muodon.",
  keyword: "mikä ripsimalli sopii silmiini",
  keywords: ["ripsienpidennykset laskeville silmille", "ripsienpidennykset nouseville silmille", "doll eye ripset", "squirrel ripset", "cat eye ripset", "wispy ripset"],
  excerpt: "Nousevat, laskevat, lähekkäiset vai kaukana toisistaan olevat silmät: jokaiselle muodolle on ripsimalli, joka tasapainottaa sitä. Näin tunnistat omasi.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("bon-dang-mat-xech-cup-gan-xa"),
    alt: "Neljä eurooppalaista naista katsoo suoraan eteenpäin vaalean liilanharmaata taustaa vasten: nousevat, laskevat, lähekkäiset ja kaukana toisistaan olevat silmät, jokaisella eri ripsimalli",
  },
  takeaways: [
    "**Nousevat silmät** ja **Doll Eye**: pisimmät ripset keskellä, silmät näyttävät pyöreämmiltä ja avoimemmilta ja ulkonurkka pehmenee.",
    "**Laskevat silmät** ja **Squirrel**: pisin kohta noin kahden kolmasosan kohdalla nostaa ulkonurkkaa painamatta sitä alas.",
    "**Lähekkäiset silmät** ja **Cat Eye**: ripset pitenevät kohti ulkonurkkaa, ja silmät näyttävät olevan kauempana toisistaan.",
    "**Kaukana toisistaan olevat silmät** ja **Wispy**, korostus keskellä ja sisänurkassa: silmät näyttävät lähempänä toisiaan.",
    "Pisimmän ripsen paikka ratkaisee, miltä silmät näyttävät; ripsistylisti katsoo silti omat ripsesi ennen lopullista valintaa.",
  ],
  intro: [
    "Kun mietit, mikä ripsimalli sopii silmiini, kyse on ennen kaikkea siitä, mihin pisimmät ripset sijoitetaan. Samalla tuuheudella ja taivutuksella pisin kohta keskellä, kahden kolmasosan kohdalla tai ulkonurkassa tuottaa kolme hyvin erilaista ilmettä. Nouseville, laskeville, lähekkäisille ja kaukana toisistaan oleville silmille on kullekin oma mallinsa.",
    "Artikkeli perustuu VaraaAi Academyn kurssin ”Moja Beauty: tyylin valinta, turvallisuus sekä käsien ja jalkojen hoito” oppituntiin ”Mikä ripsimalli sopii silmiesi muotoon: Doll Eye, Squirrel, Cat Eye, Wispy”. Kurssi on lyhyitä asiakasvideoita helsinkiläiseltä Moja Beauty -salongilta. Luettuasi tunnistat silmiesi muodon ja ymmärrät, miksi ripsistylisti ehdottaa juuri tiettyä mallia.",
  ],
  sections: [
    {
      id: "silmiesi-muoto",
      title: "Tunnista silmiesi muoto",
      blocks: [
        { p: "Oppitunnilla käydään läpi kaksi paria. Ensimmäinen kertoo ulkonurkan suunnasta, toinen silmien välisestä etäisyydestä. Voit kuulua kumpaankin, esimerkiksi silmät voivat olla sekä nousevat että kaukana toisistaan." },
        {
          ul: [
            "**Nousevat silmät:** ulkonurkka on sisänurkkaa ylempänä, ja ilme on hieman kissamainen.",
            "**Laskevat silmät:** ulkonurkka on sisänurkkaa alempana, ja ilme on lempeä, joskus vähän unelias.",
            "**Lähekkäiset silmät:** silmien väli on kapeampi kuin yhden silmän leveys.",
            "**Kaukana toisistaan olevat silmät:** silmien väli on leveämpi kuin yhden silmän leveys.",
          ],
        },
        { p: "Jos sisä- ja ulkonurkka ovat suunnilleen samalla tasolla ja silmien väli on noin yhden silmän levyinen, silmäsi ovat melko tasapainoiset ja moni malli sopii. Silloin valinta riippuu maustasi: luonnollinen vai näyttävä." },
      ],
    },
    {
      id: "ripsikartta",
      title: "Ripsikartta: pisin kohta ratkaisee",
      blocks: [
        { p: "Ripsistylisti jakaa ripsirivin vyöhykkeisiin sisänurkasta ulkonurkkaan ja valitsee jokaiselle pituuden. Tätä suunnitelmaa kutsutaan ripsikartaksi. Katse hakeutuu sinne, missä pisimmät ripset ovat: pisimmät keskellä tekevät silmästä pyöreän, pisimmät lopussa pidentävät sitä." },
        {
          table: {
            head: ["Malli", "Esimerkkipituudet, sisä → ulko (mm)", "Pisin kohta"],
            rows: [
              ["Doll Eye", "8 · 9 · 11 · 12 · 11 · 9 · 8", "Keskellä, iiriksen yläpuolella"],
              ["Squirrel", "7 · 8 · 9 · 10 · 12 · 11 · 9", "Noin kaksi kolmasosaa ulospäin"],
              ["Cat Eye", "7 · 8 · 9 · 10 · 11 · 12 · 13", "Ulkonurkka"],
              ["Wispy", "9 · 12 · 10 · 12 · 9 · 10 · 8", "Pidemmät piikit sisäpuoliskolla ja keskellä"],
            ],
          },
        },
        { note: "Luvut ovat videon havainnollistavia karttoja. Todelliset pituudet riippuvat omien ripsiesi pituudesta ja vahvuudesta, joten ripsistylisti voi valita lyhyemmät. Tekniikasta kerrotaan tarkemmin artikkelissa [ripsikartta ja ripsienpidennysten tyylit](lesson:mi-mapping-hieu-dung).", kind: "info", title: "Vain esimerkkejä" },
      ],
    },
    {
      id: "ripsimallit",
      title: "Neljä silmänmuotoa, neljä ripsimallia",
      blocks: [
        { h3: "Nousevat silmät: Doll Eye" },
        { p: "Doll Eye sijoittaa pisimmät ripset keskelle ja lyhentää niitä kumpaakin nurkkaa kohti. Nousevissa silmissä katse ohjautuu keskelle, ja silmät näyttävät pyöreämmiltä ja avoimemmilta. Ulkonurkka on jo valmiiksi ylhäällä, joten se ei kaipaa lisäpituutta, ja ilme pehmenee." },
        { img: { src: img("mat-xech-noi-mi-doll-eye"), alt: "Lähikuva harmaansinisistä silmistä, joiden ulkonurkat nousevat hieman, ja Doll Eye -pidennykset, jotka ovat pisimmät keskellä ja lyhyemmät nurkissa", caption: "Doll Eye: pisimmät keskellä, silmät pyöreämmät ja avoimemmat." } },
        { h3: "Laskevat silmät: Squirrel" },
        { p: "Squirrel-mallissa pisin kohta on noin kahden kolmasosan päässä sisänurkasta, ja aivan lopussa ripset lyhenevät hieman. Pidemmät ripset nostavat silmän ulko-osaa. Koska ihan uloin kohta on lyhyempi, mikään ei paina nurkkaa alas, ja laskevat silmät nousevat sen sijaan, että ne painuisivat lisää." },
        { img: { src: img("mat-cup-noi-mi-squirrel"), alt: "Lähikuva ruskeista silmistä, joiden ulkonurkat laskevat hieman, ja Squirrel-pidennykset, jotka ovat pisimmät silmän ulko-osassa ja lyhenevät aivan lopussa", caption: "Squirrel: nostaa ulko-osaa painamatta nurkkaa alas." } },
        { note: "Laskeville silmille Cat Eye ei yleensä sovi. Pisimmät ja painavimmat ripset ulkonurkassa voivat vetää nurkkaa entisestään alas, ja silmät näyttävät väsyneiltä.", kind: "warn" },
        { h3: "Lähekkäiset silmät: Cat Eye" },
        { p: "Cat Eye alkaa lyhyenä sisänurkasta ja pitenee vähitellen, pisimmät ripset ulkonurkassa. Painopiste siirtyy kasvojen sivuille, joten silmät näyttävät olevan kauempana toisistaan ja kasvot tasapainoisemmilta. Lyhyeksi jätetty sisänurkka myös avaa silmien väliä." },
        { img: { src: img("mat-gan-nhau-noi-mi-cat-eye"), alt: "Lähikuva melko lähekkäin olevista harmaanvihreistä silmistä, Cat Eye -pidennykset ovat lyhyet sisänurkissa ja pisimmät ulkonurkissa", caption: "Cat Eye: pitenee kohti ulkonurkkaa ja levittää silmiä." } },
        { h3: "Kaukana toisistaan olevat silmät: Wispy, korostus sisäänpäin" },
        { p: "Wispy-mallissa lyhyempien ripsien joukkoon sekoitetaan pidempiä, piikkimäisiä ripsiä, jolloin ripsirivistä tulee kuvioitu ja kevyen höyhenmäinen. Kaukana toisistaan oleville silmille piikit sijoitetaan keskelle ja sisänurkkaa kohti, ja ulkopää pidetään lyhyenä. Korostus siirtyy sisäänpäin, ja silmät näyttävät lähempänä toisiaan." },
        { img: { src: img("mat-xa-nhau-noi-mi-wispy"), alt: "Lähikuva pisamaisen naisen vihreistä, kaukana toisistaan olevista silmistä, Wispy-pidennyksissä pidemmät piikit keskellä ja sisänurkkaa kohti", caption: "Wispy: pidemmät piikit keskellä ja sisänurkassa, ulkopää lyhyt." } },
      ],
    },
    {
      id: "milloin-toisin",
      title: "Milloin ripsistylisti valitsee toisin",
      blocks: [
        { p: "Yllä olevat parit ovat alan kokemukseen perustuva yleislinja. Ripsistylisti voi vaihtaa mallia tai yhdistää kahta, kun:" },
        {
          ul: [
            "Omat ripsesi ovat lyhyet tai ohuet. Pidennys ei voi olla paljon omaa ripseä pidempi, joten karttasi on esimerkkejä lyhyempi. Artikkeli [pilaavatko ripsienpidennykset omat ripset](lesson:noi-mi-co-hai-mi-that) kertoo miksi.",
            "Sinulla on raskaat luomet tai yksiluomiset silmät. Taivutus on yhtä tärkeä kuin pituus; katso [ripsienpidennysten taivutus silmänmuodon mukaan](lesson:do-cong-theo-mat).",
            "Käytät silmälaseja. Pisimpien ripsien pitää olla niin lyhyet, etteivät ne osu linsseihin, kuten artikkelissa [silmälasit ja ripsienpidennykset](lesson:mi-cho-nguoi-deo-kinh).",
            "Sinulla on kaksi piirrettä yhtä aikaa, esimerkiksi laskevat ja lähekkäiset silmät. Silloin ripsistylisti päättää, kumpi on tärkeämpää: nurkan nostaminen vai silmien levittäminen.",
          ],
        },
        { p: "Silmät ovat harvoin täysin samanlaiset, joten vasemman ja oikean puolen kartta voi erota hieman, jotta lopputulos näyttää tasaiselta." },
      ],
    },
    {
      id: "epavarma",
      title: "Etkö ole varma silmiesi muodosta?",
      blocks: [
        { p: "Sinun ei tarvitse päättää etukäteen. Moja Beautyssa ripsistylisti katsoo silmiäsi, kun istut ja katsot suoraan eteenpäin, kysyy haluatko luonnollisen vai näyttävän lopputuloksen ja ehdottaa sitten mallia. Jos mietit vielä klassisten, hybridin ja volyymin välillä, lue ensin [millaiset ripsienpidennykset valita](lesson:4-kieu-noi-mi)." },
        { p: "Kun olet valmis, [varaa aika Moja Beautyyn](/b/moja-beauty) VaraaAissa: valitse palvelu, valitse aika, valmis." },
      ],
    },
  ],
  howTo: {
    title: "Tarkista silmiesi muoto peilistä",
    id: "tarkista-silmien-muoto",
    after: "silmiesi-muoto",
    lead: "Neljä nopeaa vaihetta, joihin tarvitset vain peilin ja kynän.",
    supplies: ["Peili silmien korkeudella", "Päivänvaloa", "Kynä tai suora viivain"],
    steps: [
      { name: "Katso suoraan peiliin", text: "Seiso tai istu suorassa silmät rentoina ja auki, ilman vahvaa silmämeikkiä, jotta silmien ääriviiva näkyy." },
      { name: "Vertaa sisä- ja ulkonurkkaa", text: "Pidä kynää vaakasuorassa niin, että se koskettaa kumpaakin sisänurkkaa. Jos ulkonurkat ovat kynän yläpuolella, silmäsi ovat nousevat; jos alapuolella, laskevat." },
      { name: "Vertaa silmien väliä", text: "Arvioi sisänurkkien välinen tila. Kapeampi kuin yksi silmä tarkoittaa lähekkäisiä silmiä, leveämpi kaukana toisistaan olevia." },
      { name: "Ota kuva", text: "Ota suora kuva katsoen kameraan ja näytä se konsultaatiossa. Ripsistylisti varmistaa muodon paikan päällä." },
    ],
  },
  faq: [
    {
      q: "Millaiset ripsienpidennykset sopivat laskeville silmille?",
      a: "Laskeville silmille sopii yleensä Squirrel-malli: pisimmät ripset ovat noin kahden kolmasosan kohdalla ja lyhenevät hieman aivan lopussa. Silmän ulko-osa nousee, eikä nurkka painu alas.",
    },
    {
      q: "Mikä ripsimalli sopii nouseville silmille?",
      a: "Nouseville silmille sopii Doll Eye, jossa pisimmät ripset ovat keskellä. Silmät näyttävät pyöreämmiltä ja avoimemmilta, ja ulkonurkka pehmenee.",
    },
    {
      q: "Mikä ero on Doll Eye- ja Cat Eye -ripsillä?",
      a: "Doll Eye on pisin keskeltä, joten silmät näyttävät pyöreiltä ja isoilta. Cat Eye on lyhyt sisänurkassa ja pisin ulkonurkassa, joten silmät näyttävät pidemmiltä ja kauempana toisistaan.",
    },
    {
      q: "Mitä ovat wispy-ripset?",
      a: "Wispy-ripsissä lyhyempien ripsien joukossa on pidempiä piikkejä, mikä tekee ripsirivistä kuvioidun. Kaukana toisistaan oleville silmille piikit sijoitetaan keskelle ja sisänurkkaa kohti, jolloin silmät näyttävät lähempänä toisiaan.",
    },
    {
      q: "Mikä ripsimalli sopii lähekkäisille silmille?",
      a: "Yleensä Cat Eye: lyhyt sisänurkassa ja vähitellen pidempi ulkonurkkaa kohti. Painopiste siirtyy ulospäin, ja silmät näyttävät olevan kauempana toisistaan.",
    },
    {
      q: "Entä jos en tiedä silmieni muotoa?",
      a: "Voit tarkistaa sen peilin ja kynän avulla tai antaa ripsistylistin katsoa, kun tulet. Moja Beautyssa silmien muoto ja ripsimalli käydään läpi ennen kuin työ alkaa.",
    },
  ],
  related: ["do-cong-theo-mat", "4-kieu-noi-mi", "mi-mapping-hieu-dung", "mi-cho-nguoi-deo-kinh"],
};

export default article;
