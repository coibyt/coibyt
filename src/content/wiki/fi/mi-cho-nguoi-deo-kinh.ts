import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-cho-nguoi-deo-kinh/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "ripsienpidennykset-ja-silmalasit",
  lesson: "mi-cho-nguoi-deo-kinh",
  category: "tips",
  title: "Ripsienpidennykset ja silmälasit: pituus ja taivutus, jotka eivät osu linssiin",
  metaTitle: "Ripsienpidennykset ja silmälasit: oikea pituus ja taivutus",
  metaDescription:
    "Ripsienpidennykset ja silmälasit sopivat yhteen, kun pituus ja taivutus ovat oikeat. Neljä testiä 13 mm C:stä 9 mm L:ään ja vinkki: ota lasit mukaan.",
  keyword: "ripsienpidennykset ja silmälasit",
  keywords: ["voiko silmälasien kanssa ottaa ripsienpidennykset", "ripset osuvat silmälaseihin", "paras taivutus silmälasien käyttäjälle", "L-taivutus ripset", "ripsienpidennykset ja piilolinssit", "minkä pituiset ripset silmälasien kanssa"],
  excerpt: "Silmälasit ja ripsienpidennykset toimivat hyvin yhdessä, kun pituus ja taivutus sopivat silmien ja linssien väliseen tilaan. Tässä videon neljä testiä ja yksi helppo vinkki.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("co-gai-deo-kinh-can-voi-mi-noi"),
    alt: "Hymyilevä ruskeatukkainen nainen löysällä nutturalla ja pyöreillä kilpikonnakuvioisilla silmälaseilla kahvilassa, taivutetut ripsienpidennykset näkyvät selvästi linssien takana",
  },
  takeaways: [
    "Silmälasien käyttäjä voi ottaa ripsienpidennykset; pituus ja taivutus pitää vain valita oikein.",
    "Pitkät ja loivat ripset (esimerkiksi 13 mm, C-taivutus) osuvat helposti linssiin joka räpäytyksellä.",
    "Voimakkaampi taivutus, kuten D tai L, kääntää kärjet ylöspäin ja pois linssistä; L nousee lähes pystyyn ja sopii laseille, jotka ovat lähellä silmiä.",
    "Ota mukaan päivittäin käyttämäsi lasit, niin ripsistylisti voi mitata todellisen etäisyyden kasvoillasi.",
    "Jos käytät piilolinssejä, ota ne pois ennen ripsiaikaa ja tuo kotelo mukanasi.",
  ],
  intro: [
    "Ripsienpidennykset ja silmälasit sopivat hyvin yhteen, kunhan muistaa yhden pienen mitan: silmien ja linssien välisen etäisyyden, joka on yleensä vain vähän yli sentin. Jos pidennys on pitkä ja vain loivasti taivutettu, sen kärki osoittaa suoraan eteenpäin ja hipaisee linssiä joka räpäytyksellä. Hieman lyhyempi pituus ja voimakkaampi taivutus kääntävät ripset ylöspäin, ja lasit saavat olla rauhassa.",
    "Artikkeli perustuu VaraaAi Academyn kurssin ”Moja Beauty: tyylin valinta, turvallisuus sekä käsien ja jalkojen hoito” oppituntiin ”Silmälasit ja ripsienpidennykset: pituus ja taivutus, jotka eivät osu linssiin”. Kurssi on lyhyitä asiakasvideoita helsinkiläiseltä Moja Beauty -salongilta. Luettuasi tiedät, mitä kysyä ripsistylistiltä ja mitä ottaa mukaan.",
  ],
  sections: [
    {
      id: "miksi-ripset-osuvat",
      title: "Miksi ripsienpidennykset osuvat laseihin",
      blocks: [
        { p: "Se, kuinka pitkälle ripsi ulottuu eteenpäin, riippuu kahdesta asiasta: pituudesta ja taivutuksesta. Pitkä, loiva pidennys kulkee lähes suoraan kohti linssiä. Lyhyempi tai kaarevampi pidennys kääntää kärkensä ylöspäin, jolloin eteenpäin työntyvä osa jää lyhyemmäksi." },
        { p: "Kun ripset osuvat laseihin, sen tuntee joka räpäytyksellä, linssit tahriintuvat ja niitä joutuu pyyhkimään jatkuvasti, ja pidennykset hankautuvat monta kertaa päivässä, mikä voi kääntää niitä vinoon. Kukaan ei halua uusia ripsiä, joiden takia lasit pitää kantaa nenänvarren puolivälissä." },
      ],
    },
    {
      id: "nelja-testia",
      title: "Neljä testiä: 13 mm C:stä 9 mm L:ään",
      blocks: [
        { p: "Videolla kokeillaan neljää pituuden ja taivutuksen yhdistelmää samoilla silmälaseilla. Tulokset näyttävät, että taivutus on yhtä tärkeä kuin pituus:" },
        {
          table: {
            head: ["Testi", "Pituus", "Taivutus", "Tulos"],
            rows: [
              ["1", "13 mm", "C", "Osuu linssiin joka räpäytyksellä"],
              ["2", "11 mm", "C", "Parempi, mutta yhä lähellä linssiä, ja linssiin jää jälkiä"],
              ["3", "10 mm", "D", "Kaartuu ylöspäin ja pysyy kaukana linssistä"],
              ["4", "9 mm", "L", "Nousee lähes pystyyn, sopii lähellä silmiä oleville laseille"],
            ],
          },
        },
        { img: { src: img("mi-noi-cong-khong-cham-trong-kinh"), alt: "Lähikuva ruskeista silmistä pyöreiden kilpikonnakuvioisten silmälasien takana, taivutetut ripsienpidennykset osoittavat ylöspäin eivätkä koske linsseihin", caption: "Kaarevat ripset osoittavat ylöspäin, ja kärkien ja linssin väliin jää tilaa." } },
        { note: "Videon luvut ovat esimerkki yksille laseille ja yksille silmille. Sinulle sopiva pituus riippuu kehyksistä, tavasta käyttää laseja ja omista ripsistäsi.", kind: "info", title: "Yhtä lukua kaikille ei ole" },
      ],
    },
    {
      id: "taivutuksen-valinta",
      title: "D- vai L-taivutus silmälasien kanssa",
      blocks: [
        { p: "D on voimakas taivutus, joka nostaa kärjet selvästi ylös. Useimpien silmälasien kanssa D kohtuullisella pituudella riittää pitämään ripset irti linsseistä, ja silmät näyttävät silti avoimilta." },
        { p: "L-taivutus on tyvestä suora ja kääntyy kärjen lähellä lähes pystyyn. Se sopii laseille, jotka ovat hyvin lähellä silmiä, ja myös omille ripsille, jotka kasvavat suoraan tai hieman alaspäin." },
        { p: "Ripsistylisti katsoo lasien lisäksi omia ripsiäsi. Pidennyksen tyven pitää asettua oman ripsen suuntaisesti, jotta liitos pitää, joten valinta voi poiketa taulukosta hieman. Artikkeli [ripsienpidennysten taivutus silmänmuodon mukaan](lesson:do-cong-theo-mat) kertoo C-, CC-, D- ja L-taivutuksista tarkemmin." },
        { note: "Haluatko valita myös ripsimallin silmiesi muodon mukaan, kuten Doll Eye, Squirrel, Cat Eye tai Wispy? Lue [mikä ripsimalli sopii silmiini](lesson:dang-mi-dang-mat). Silmälasien kanssa mallin pisimpienkin ripsien pitää pysyä irti linsseistä.", kind: "tip" },
      ],
    },
    {
      id: "ota-lasit-mukaan",
      title: "Pieni vinkki: ota silmälasit mukaan ripsiaikaan",
      blocks: [
        { p: "Silmien ja linssien välinen etäisyys vaihtelee kehysten, nenänvarren, nenätyynyjen ja käyttötavan mukaan. Muutama millimetri ratkaisee, osuvatko ripset vai eivät. Siksi videolla neuvotaan ottamaan mukaan päivittäin käytetyt lasit, niin ripsistylisti voi mitata todellisen etäisyyden ja valita pituuden sen mukaan." },
        { img: { src: img("khach-dua-kinh-cho-tho-mi-do-khoang-cach"), alt: "Hymyilevä asiakas istuu ripsisängyn reunalla ja ojentaa kilpikonnakuvioiset silmälasinsa mustiin hanskoihin pukeutuneelle ripsistylistille, pöydällä on ripsimallitaulukko", caption: "Lasit mukaan, niin etäisyys voidaan tarkistaa." } },
        {
          ul: [
            "Jos sinulla on useammat lasit, ota mukaan eniten käyttämäsi tai ne, joiden linssit ovat lähimpänä silmiä.",
            "Isot aurinkolasit ja urheilulasit kaartuvat usein lähemmäs kasvoja; kerro niistä, jos käytät niitä paljon.",
            "Kun setti on valmis, laita lasit päähän ja räpäytä muutaman kerran ennen lähtöä. Jos jokin ripsi osuu, sen korjaaminen on silloin helpointa.",
          ],
        },
      ],
    },
    {
      id: "piilolinssit",
      title: "Entä piilolinssit?",
      blocks: [
        { p: "Piilolinssien käyttäjäkin voi ottaa ripsienpidennykset. Yleensä ripsistylisti pyytää ottamaan linssit pois ennen aloitusta, koska silmät ovat kiinni pitkään, varsinkin ensimmäisellä kerralla. Ota kotelo ja liuos mukaan, tai silmälasit kotimatkaa varten." },
        { note: "Jos silmät pysyvät punaisina, kirvelevinä tai kutisevina ripsiajan jälkeen, älä jää odottamaan: ota yhteyttä salonkiin ja hakeudu lääkäriin. Artikkeli [liimahöyryn kirvely vai ripsiliima-allergia](lesson:cay-mat-hay-di-ung) auttaa erottamaan nämä kaksi.", kind: "warn" },
        { p: "Jos haluat vain lisää kaarta ilman lisäpituutta, ripsien kestotaivutus sopii myös silmälasien käyttäjälle, koska omat ripset eivät pitene. [Ripsienpidennykset vai kestotaivutus](lesson:noi-mi-vs-uon-mi) vertaa näitä kahta." },
        { p: "Varatessa voit lisätä huomautuksen, että käytät silmälaseja, jolloin ripsistylisti tietää asiasta etukäteen. [Varaa aika Moja Beautyyn](/b/moja-beauty) VaraaAissa: valitse palvelu, valitse aika, valmis." },
      ],
    },
  ],
  howTo: {
    title: "Näin valmistaudut ripsiaikaan silmälasien käyttäjänä",
    id: "valmistautuminen",
    after: "ota-lasit-mukaan",
    lead: "Neljä pientä asiaa, joiden ansiosta uudet ripset sopivat laseihisi jo ensimmäisellä kerralla.",
    supplies: ["Päivittäin käyttämäsi silmälasit", "Piilolinssikotelo, jos käytät linssejä"],
    steps: [
      { name: "Ota lasit mukaan", text: "Näytä ripsistylistille eniten käyttämäsi lasit, jotta silmien ja linssien välinen etäisyys voidaan mitata." },
      { name: "Kerro käyttötavoistasi", text: "Kerro, montako tuntia päivässä käytät laseja ja käytätkö myös aurinkolaseja, urheilulaseja tai piilolinssejä." },
      { name: "Ota piilolinssit pois", text: "Jos käytät piilolinssejä, ota ne pois ennen aloitusta ja laita ne koteloon." },
      { name: "Testaa ennen lähtöä", text: "Kun setti on valmis, laita lasit päähän ja räpäytä muutaman kerran. Jos jokin ripsi osuu linssiin, kerro siitä heti, niin se voidaan tarkistaa." },
    ],
  },
  faq: [
    {
      q: "Voiko silmälasien käyttäjä ottaa ripsienpidennykset?",
      a: "Voi. Pituus ja taivutus pitää vain valita niin, etteivät kärjet osu linsseihin räpäyttäessä. Ota lasit mukaan, niin ripsistylisti voi mitata todellisen etäisyyden.",
    },
    {
      q: "Minkä pituiset ripsienpidennykset silmälasien kanssa?",
      a: "Yhtä oikeaa lukua ei ole. Videolla 13 mm C-taivutuksella osui linssiin, mutta 10 mm D ja 9 mm L eivät. Sopiva pituus riippuu kehyksistä, käyttötavasta ja omista ripsistäsi.",
    },
    {
      q: "Mikä taivutus sopii silmälasien käyttäjälle?",
      a: "Voimakas taivutus, kuten D tai L, toimii yleensä paremmin kuin C, koska kärjet osoittavat ylöspäin eivätkä kohti linssiä. L nousee lähes pystyyn ja sopii laseille, jotka ovat lähellä silmiä.",
    },
    {
      q: "Haittaako, jos ripsienpidennykset osuvat laseihin?",
      a: "Se häiritsee joka räpäytyksellä, tahrii linssit ja hankaa pidennyksiä monta kertaa päivässä. Jos näin käy, pyydä ripsistylistiä tarkistamaan pituus ja taivutus seuraavassa huollossa.",
    },
    {
      q: "Pitääkö piilolinssit ottaa pois ripsiajan ajaksi?",
      a: "Yleensä kyllä. Silmät ovat kiinni pitkään, joten ripsistylisti pyytää ottamaan linssit pois ennen aloitusta. Ota kotelo tai silmälasit mukaan kotimatkaa varten.",
    },
  ],
  related: ["do-cong-theo-mat", "dang-mi-dang-mat", "noi-mi-vs-uon-mi", "cham-soc-sau-lam-mi"],
};

export default article;
