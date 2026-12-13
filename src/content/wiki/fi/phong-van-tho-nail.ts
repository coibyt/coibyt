import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/phong-van-tho-nail/${name}.webp`;
const shot = (name: string) => `/wiki/phong-van-tho-nail/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsiteknikon-tyohaastattelu-ja-koekynnet",
  lesson: "phong-van-tho-nail",
  category: "salon",
  title: "Kynsiteknikon työhaastattelu: yhdet koekynnet kertovat enemmän kuin puoli tuntia puhetta",
  metaTitle: "Kynsiteknikon työhaastattelu: kysymykset ja koekynnet",
  metaDescription:
    "Kynsiteknikon työhaastattelu ei vielä näytä kädenjälkeä. Pyydä hakijalta yhdet koekynnet palkalla ja katso neljää asiaa. Mukana kysymykset ja lomake.",
  keyword: "kynsiteknikon työhaastattelu",
  keywords: ["työhaastattelun kysymykset salonki", "kynsiteknikon koetyö", "koekynnet haastattelussa", "kynsiteknikon palkkaaminen", "uuden tekijän valinta"],
  excerpt: "Puoli tuntia kysymyksiä ei näytä, miten hakija tekee kynsiä. Yhdet koekynnet näyttävät, kun tiedät, mitä neljää asiaa katsot.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-phong-van-tho-nail"),
    alt: "Piirroskuva: vasemmalla salongin omistaja viininpunaisessa paidassa haastattelee nuorta hakijaa pöydän ääressä, oikealla hakija tekee kynsiä",
  },
  takeaways: [
    "Juttele lyhyesti ja pyydä sitten **yhdet koekynnet**. Maksa niistä palkka.",
    "Katso neljää asiaa: hygienia, pohjatyö, puhe asiakkaalle ja virheen korjaaminen.",
    "Älä seiso vieressä vahtimassa. Jännitys tekee kenen tahansa käsistä kankeat.",
    "Nopeutta voi harjoitella. **Rehellisyyttä ja siisteyttä** on paljon vaikeampi opettaa.",
    "Täytä lomake heti, niin arvioit kaikki hakijat samalla tavalla.",
  ],
  intro: [
    "Kynsiteknikon työhaastattelu voi mennä hyvin, ja silti tärkein jää auki. Hakija on mukava, hakemus on siisti ja vastaukset ovat hyviä, mutta et tiedä, millaiset kynnet hän tekisi asiakkaallesi.",
    "Tämä artikkeli kuuluu videoon ”Kynsiteknikon työhaastattelu: koekynnet ja 4 asiaa” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna, Lina ja Ella ovat keksittyjä hahmoja ja ajat ovat esimerkkejä. Haastattelukysymykset ja arviointilomake on lisätty tähän käyttöösi.",
  ],
  sections: [
    {
      id: "kuusi-kysymysta",
      title: "Kuusi kysymystä riittää",
      blocks: [
        { p: "Ella vastasi [Hannan uuteen työpaikkailmoitukseen](lesson:dang-tin-tuyen-tho-nail). Hanna kyselee puoli tuntia, eikä vieläkään tiedä, miten Ella tekee kynsiä. Silloin Lina sanoo hiljaa: ”Anna hänen tehdä yhdet koekynnet.”" },
        { p: "Juttelua tarvitaan silti. Siinä selviää, sopivatko työajat ja palkka ja tuletteko toimeen keskenänne. Nämä kuusi kysymystä riittävät:" },
        { ul: [
          "”Mikä työ sujuu sinulta parhaiten, ja mikä vielä jännittää?”",
          "”Kerro kerrasta, jolloin asiakas ei ollut tyytyväinen. Mitä teit?”",
          "”Kauanko geelilakkaus sinulta yleensä kestää?”",
          "”Miten puhdistat ja desinfioit välineet, vaihe vaiheelta?”",
          "”Työaika on klo 9–17, ja sunnuntai ja maanantai ovat vapaita. Sopiiko se sinulle?”",
          "”Mitä sinä haluaisit kysyä minulta?”",
        ] },
        { p: "Kuuntele tarkasti toista vastausta. ”Niin ei ole koskaan käynyt” voi tarkoittaa, että kokemusta on vähän tai että hakija ei halua kertoa. Älä kysy perhesuunnitelmista, terveydestä tai uskonnosta. Ne eivät kuulu työhön." },
      ],
    },
    {
      id: "koekynnet-ja-palkka",
      title: "Yhdet koekynnet, ja niistä maksetaan",
      blocks: [
        { p: "Ella tekee kynnet Linan käteen. Näin yksikään asiakas ei joudu kokeilun kohteeksi. Lina myös tuntee sen, mitä sinä et näe: viilaako Ella liian kovaa ja miten hän pitää sormesta kiinni." },
        { img: { src: shot("lam-thu-co-tra-cong"), w: 900, h: 980, alt: "Videon kuva, jossa lukee ”Yhdet koekynnet” ja ”Koetyöstä maksetaan”", caption: "Koetyökin on työtä, joten Hanna maksaa siitä." } },
        { p: "Hanna maksaa koetyöstä palkan. Kaksi tuntia Ellan aikaa on kaksi oikeaa työtuntia. Sano summa ennen aloitusta ja maksa se, vaikka et palkkaisi hakijaa." },
        { note: "”Tekisitkö Linalle yhdet geelikynnet? Aikaa menee noin kaksi tuntia, ja maksan siitä sinulle … euroa. Tarvikkeet ovat pöydällä. Jos jotain puuttuu, kysy vain.”", kind: "tip", title: "Näin voit sanoa" },
        { note: "Koetyötä, työsopimusta, vakuutuksia ja koeaikaa koskevat säännöt vaihtelevat maittain. Tarkista ne työsuojeluviranomaiselta tai kirjanpitäjältä ennen kuin kukaan tekee salongissasi koetyötä.", kind: "warn", title: "Tarkista säännöt" },
      ],
    },
    {
      id: "nelja-asiaa",
      title: "Neljä asiaa, joita katsot koetyössä",
      blocks: [
        { p: "Hanna ei seiso vieressä vahtimassa. Hän tekee omia töitään, kävelee välillä ohi ja katsoo vain neljää asiaa." },
        { h3: "1. Hygienia" },
        { p: "Kädet pestään, välineet ovat puhtaat ja pöytä on siisti. Älä muistuta näistä etukäteen. Haluat tietää, mitä hakija tekee oma-aloitteisesti. Jos salongissasi ei ole kirjallista ohjetta, aloita [välineiden puhdistuksesta ja desinfioinnista](lesson:ve-sinh-dung-cu)." },
        { img: { src: shot("nhin-ve-sinh"), w: 900, h: 980, alt: "Videon kuva hygieniasta: kädet pestään; puhtaat välineet, siisti pöytä", caption: "Hygienian näet jo ensimmäisten viiden minuutin aikana." } },
        { h3: "2. Pohjatyö" },
        { p: "Kynsinauhat ja pohja tehdään huolella, vasta sitten väri. Hakija, joka haluaa näyttää parastaan, voi hätäillä tässä. Virhe näkyy vasta päivien päästä, kun geeli irtoaa. Katso siis käsiä työn aikana, älä vain valmista tulosta." },
        { h3: "3. Puhe asiakkaalle" },
        { p: "Ella kysyy Linalta: ”Pidätkö pitkistä vai lyhyistä?” Tekijä saa olla hiljainenkin, kunhan hän kysyy ennen kuin lyhentää." },
        { h3: "4. Kun tulee virhe" },
        { p: "Yhden kynnen lakka suttaantuu, ja Ella sanoo heti: ”Oho, tämä suttaantui. Korjaan sen.” Omistajalle se on hyvä merkki. Jokaiselle sattuu virheitä. Kun tekijä kertoo niistä, voitte korjata ne yhdessä. Kun hän peittelee, kuulet asiasta vasta asiakkaalta." },
      ],
    },
    {
      id: "arviointilomake",
      title: "Arviointilomake koetyöhön",
      blocks: [
        { p: "Tässä on Ellan lomake. Viimeinen sarake ei ole videossa. Siinä on merkkejä, joiden kohdalla kannattaa miettiä kahdesti." },
        {
          table: {
            head: ["Asia", "Mitä Ella teki", "Tulos", "Varoitusmerkki"],
            rows: [
              ["Hygienia", "Kädet pesty, pöytä siisti", "Kunnossa", "Jatkaa lattialle pudonneella välineellä"],
              ["Pohjatyö", "Huolella ennen väriä", "Kunnossa", "Jättää geeliä iholle"],
              ["Puhe", "Kysyy ensin asiakkaalta", "Kunnossa", "Lyhentää ensin, kysyy sitten"],
              ["Virheet", "Sanoo ja korjaa", "Kunnossa", "Peittelee tai syyttää tarvikkeita"],
              ["Aika", "2 tuntia", "Vähän hidas", "Nopea, koska vaiheita puuttuu"],
            ],
          },
        },
        { img: { src: shot("bang-cham-bon-diem"), w: 900, h: 980, alt: "Videon kuva Ellan koetyöstä: hygienia, pohjatyö, puhe ja virheet ovat kunnossa; 2 tuntia, vähän hidas", caption: "Neljä asiaa kunnossa, vain aika venyi." } },
        { p: "Pyydä jokaiselta hakijalta samanlaiset kynnet ja käytä samaa lomaketta. Täytä se heti, kun hakija on lähtenyt. Illalla muistat enää vain sen, kenen kanssa oli hauskinta jutella." },
      ],
    },
    {
      id: "hitaus-on-opittavissa",
      title: "Hitaus korjaantuu harjoittelulla",
      blocks: [
        { p: "Ellalta meni kaksi tuntia. Jos samat kynnet tehdään salongissasi yleensä puolessatoista tunnissa, hän on 30 minuuttia hitaampi. Aikaa voi mitata, harjoitella ja seurata viikosta toiseen. Jaksossa [kaunista jälkeä, mutta hitaasti](lesson:tho-lam-dep-ma-cham) näet, miten Hanna sen tekee." },
        { img: { src: shot("toc-do-va-that-tha"), w: 900, h: 980, alt: "Videon kuva: ”Nopeus: opittavissa”, ”Rehellisyys: vaikea opettaa”", caption: "Palkkaa sen mukaan, mitä on vaikea opettaa." } },
        { p: "Vertaa tekijään, joka on valmis 70 minuutissa mutta peittelee virheensä. Hänen jälkiään joutuisit tarkistamaan joka viikko. Kun kaksi hakijaa on muuten tasoissa, Hanna valitsee rehellisen ja siistin." },
        { p: "Vastaa parin päivän sisällä. Jos palkkaat hakijan, vahvista aloituspäivä, palkka ja työajat ja kerro, kuka on hänen vieressään ensimmäisellä viikolla. Jos et, kiitä ja mainitse yksi asia, jonka hän teki hyvin. Kun valinta on tehty, [lisää uusi tekijä ajanvaraussivulle](lesson:nhan-vien) VaraaAissa. Valitse hänelle vain ne palvelut, jotka olet nähnyt hänen osaavan." },
      ],
    },
  ],
  howTo: {
    title: "Haastattelu ja koetyö kolmessa tunnissa",
    id: "haastattelun-kulku",
    after: "arviointilomake",
    steps: [
      { name: "Valmistele pöytä ja malli", text: "Laita esille kaikki yhtä geelilakkausta varten. Pyydä joku omista tekijöistä malliksi ja laske se hänen työajakseen." },
      { name: "Juttele 20–30 minuuttia", text: "Kysy kuusi kysymystä, kerro palkasta ja työajoista avoimesti ja anna hakijan kysyä." },
      { name: "Aloita koetyö", text: "Sano, paljonko maksat ja kauanko työ suunnilleen kestää. Anna hakijan sitten tehdä rauhassa." },
      { name: "Kysy mallilta", text: "Sattuiko viilaus? Kysyttiinkö, mistä pidät? Tulisitko uudelleen?" },
      { name: "Maksa, kirjaa ja sovi päivä", text: "Maksa koetyö sovitusti, kerro, milloin vastaat, ja täytä lomake heti hakijan lähdettyä." },
    ],
  },
  faq: [
    { q: "Mitä kynsiteknikolta kannattaa kysyä työhaastattelussa?", a: "Kysy vahvinta ja heikointa osaamista, tyytymätöntä asiakasta, yhden työn kestoa, välineiden desinfiointia ja sopivia työaikoja. Pyydä sitten koekynnet, sillä vastaukset eivät näytä kädenjälkeä." },
    { q: "Pitääkö koetyöstä maksaa?", a: "Maksa siitä. Hakija käyttää siihen aikaansa ja ammattitaitoaan. Sovi summa etukäteen ja tarkista, mitä koetyön säännöt sanovat omassa maassasi." },
    { q: "Kenelle koekynnet tehdään?", a: "Parhaiten sopii oman salongin tekijä. Hän osaa arvioida viilauksen ja otteen, eikä maksava asiakas joudu koekappaleeksi." },
    { q: "Kannattaako palkata taitava mutta hidas tekijä?", a: "Jos hygienia, pohjatyö, puhe ja rehellisyys ovat kunnossa, nopeutta voi harjoitella. Anna alussa vähemmän asiakkaita ja jokaiselle enemmän aikaa." },
  ],
  related: ["dang-tin-tuyen-tho-nail", "tuan-dau-cua-tho-moi", "tho-lam-dep-ma-cham", "nhan-vien"],
};

export default article;
