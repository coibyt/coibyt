import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lam-toc-va-mong-cung-buoi/${name}.webp`;
const shot = (name: string) => `/wiki/lam-toc-va-mong-cung-buoi/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "hiukset-ja-kynnet-samalla-kaynnilla",
  lesson: "lam-toc-va-mong-cung-buoi",
  category: "salon",
  title: "Hiukset ja kynnet samalla käynnillä: näin varaat kaksi tekijää yhdelle asiakkaalle",
  metaTitle: "Hiukset ja kynnet samalla käynnillä: näin varaat ajat",
  metaDescription:
    "Hiukset ja kynnet samalla käynnillä: etsi hetki, jolloin väri vaikuttaa, tee kaksi varausta yhdelle asiakkaalle ja pidä hiukset etusijalla. Malliaikataulu.",
  keyword: "hiukset ja kynnet samalla käynnillä",
  keywords: ["hiusten värjäys ja kynnet", "kaksi palvelua samalla ajalla", "salongin aikataulutus", "geelilakkaus värjäyksen aikana", "ajanvaraus kahdelle tekijälle"],
  excerpt: "Asiakas tulee kahdelta ja lähtee neljältä. Peräkkäin tehtynä kaikki on valmista vasta 16.40. Sitten Hanna löytää 40 minuuttia pelkkää odotusta.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-lam-toc-va-mong-cung-buoi"),
    alt: "Piirroskuva: vasemmalla asiakas istuu kampaamotuolissa, kampaaja värjää hiuksia ja kynsiteknikko tekee kynsiä, oikealla omistaja pitää puhelinta",
  },
  takeaways: [
    "Etsi **kohta, jossa asiakas vain odottaa**. Esimerkissä se on 40 minuuttia värin vaikutusaikaa.",
    "Tee **kaksi varausta yhdelle asiakkaalle**, yksi kummallekin tekijälle.",
    "**Hiukset menevät edelle.** Kun väriaika täyttyy, mennään pesulle ja kynnet odottavat.",
    "Yksi vastaa koko käynnistä: hän katsoo kelloa ja kertoo toiselle.",
    "Vaikutusaika tulee värin valmistajan ohjeesta. Älä pidennä tai lyhennä sitä kynsien takia.",
  ],
  intro: [
    "Hiukset ja kynnet samalla käynnillä on kiireisen asiakkaan toive: ”Väri hiuksiin ja kynnet samalla. Minun pitää lähteä neljältä.” Hän tulee kahdelta. Leo tekee ensin hiukset, vasta sitten alkavat kynnet, ja valmista on kello 16.40.",
    "Tämä artikkeli kuuluu videoon ”Väri ja kynnet samalla käynnillä: miten varaat ajat?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hahmot on keksitty ja kellonajat ovat esimerkkejä. Taulukko sopivista palvelupareista, työpisteen ohjeet ja malliviesti on lisätty tähän artikkeliin.",
  ],
  sections: [
    {
      id: "perakkain-tehtyna",
      title: "Peräkkäin tehtynä aikaa kuluu 2 tuntia 40 minuuttia",
      blocks: [
        { img: { src: shot("lam-lan-luot-4-gio-40"), w: 900, h: 980, alt: "Videon kuva ”Peräkkäin tehtynä”: hiusväri alkaa klo 14 ja kestää 2 tuntia, geelilakkaus hiusten jälkeen 40 min, asiakas lähtee 16.40, vaikka piti päästä klo 16, merkitty esimerkiksi", caption: "Kukaan ei ole hidas. Työt vain tehdään jonossa." } },
        { p: "Kaksi tuntia väriä ja 40 minuuttia geelilakkausta on yhteensä kaksi tuntia ja 40 minuuttia. Jos aloitat kahdelta, valmista on 16.40, vaikka kaikki tekisivät työnsä hyvin." },
        { p: "Hanna katsoo värjäystä tarkemmin ja jakaa sen kolmeen osaan: värin levitys 40 minuuttia, vaikutusaika 40 minuuttia, pesu ja föönaus 40 minuuttia. Keskimmäisessä osassa asiakas selaa puhelintaan. Kädet ovat vapaat." },
        { p: "Tee sama omille palveluillesi. Jaa jokainen osiin ja merkitse ne kohdat, joissa asiakas istuu paikallaan eikä kukaan koske häneen." },
      ],
    },
    {
      id: "kaksi-varausta",
      title: "Kaksi varausta, yksi asiakas",
      blocks: [
        { img: { src: shot("dat-hai-tho-mot-khach"), w: 900, h: 980, alt: "Videon kuva toisesta kohdasta: ”Varaa kaksi tekijää. 2 varausta, 1 asiakas”", caption: "Kumpikin tekijä näkee oman osuutensa." } },
        { p: "Jos väri lukee vain Leon kalenterissa ja Ella kuulee asiasta ohimennen, hänellä on 14.40 jo toinen asiakas. Tee siis kaksi varausta samalla nimellä: Leolle 14.00–16.00 ja Ellalle 14.40–15.20." },
        { p: "VaraaAin [kalenterissa](lesson:lich-hen) jokaisella tekijällä on oma sarake. Paina tyhjää kohtaa pitkään kummassakin sarakkeessa ja lisää varaus, niin näet heti, sopivatko ajat yhteen. Kirjoita lyhyt muistiinpano, esimerkiksi ”kynnet värin vaikuttaessa, sama asiakas kuin Leolla”." },
        { p: "Jos asiakas varaa netissä kaksi palvelua, ota häneen yhteyttä ja järjestä ajat itse. Asiakas ei voi tietää, missä kohdassa odotetaan." },
      ],
    },
    {
      id: "hiukset-edelle",
      title: "Hiukset menevät edelle, ja yksi katsoo kelloa",
      blocks: [
        { img: { src: shot("bon-muoi-phut-cho-mau"), w: 900, h: 980, alt: "Videon kuva: ”40 minuuttia pelkkää odotusta”, merkitty esimerkiksi", caption: "Tähän väliin kynnet mahtuvat." } },
        { p: "Kun väriaika täyttyy, mennään pesulle, vaikka kaksi kynttä olisi vielä lakkaamatta. Kynnet kestävät muutaman minuutin tauon. Kerro tämä asiakkaalle jo alussa, niin hän ei ylläty." },
        { p: "Videossa Ella vastaa koko käynnistä. Hän katsoo kelloa ja kertoo Leolle, kun aika on kohta täynnä. Leo päättää silti itse, milloin väri pestään, koska hän osaa arvioida sen." },
        { note: "Vaikutusaika lukee värin valmistajan ohjeessa, ja kampaaja seuraa sitä. Älä pidä väriä hiuksissa pidempään, jotta kynnet valmistuisivat, äläkä pese sitä pois liian aikaisin kiireen takia. Esimerkin 40 minuuttia ei sovi kaikille tuotteille.", kind: "warn", title: "Vaikutusaika ei jousta" },
        { p: "Jos kynnet ovat pesun alkaessa kesken, viimeistele ne föönauksen aikana, jos asiakas pystyy pitämään kätensä paikallaan. Muuten pyydä häntä jäämään muutamaksi minuutiksi. Älä lyhennä uunitusaikaa. Vajaasti kovettunut geeli voi irrota ja ärsyttää ihoa." },
      ],
    },
    {
      id: "uusi-aikataulu",
      title: "Uusi aikataulu: sisään kahdelta, ulos neljältä",
      blocks: [
        { img: { src: shot("lich-moi-ve-dung-4-gio"), w: 900, h: 980, alt: "Videon kuva ”Uusi aikataulu”: klo 14.00 Leo levittää värin 40 min, klo 14.40 väri vaikuttaa ja kynnet tehdään 40 min, klo 15.20 Leo pesee ja föönaa 40 min, klo 16.00 asiakas lähtee ajoissa, merkitty esimerkiksi", caption: "Kolme 40 minuutin osaa on kaksi tuntia." } },
        {
          table: {
            head: ["Kello", "Leo", "Ella", "Asiakas"],
            rows: [
              ["14.00", "Levittää värin", "Toinen asiakas", "Kampaamotuolissa"],
              ["14.40", "Siistii ja tarkistaa väriä", "Geelilakkaus", "Väri vaikuttaa, kynnet tehdään"],
              ["15.20", "Pesee ja föönaa", "Toinen asiakas", "Pesupaikalla ja föönattavana"],
              ["16.00", "Tuoli on vapaa", "Toinen asiakas", "Lähtee"],
            ],
          },
        },
        { p: "Asiakas pääsee lähtemään 40 minuuttia aiemmin. Leo tekee edelleen kaksi tuntia työtä ja Ella 40 minuuttia, joten työkustannus on sama. Jos tällaisia käyntejä on viisi viikossa, asiakkaat istuvat salongissa yhteensä 5 × 40 = 200 minuuttia vähemmän." },
        { p: "Tiukka aikataulu hajoaa helposti. Jos asiakas myöhästyy kymmenen minuuttia, kaikki siirtyy. Jätä Ellalle viiden tai kymmenen minuutin väli ennen seuraavaa asiakasta. Lue myös, [mitä tehdä, kun asiakas myöhästyy](lesson:khach-tre-hen)." },
      ],
    },
    {
      id: "mitka-palvelut-sopivat",
      title: "Mitkä palvelut sopivat yhteen?",
      blocks: [
        { p: "Kaksi palvelua sopii yhteen, kun toinen jättää kädet vapaiksi ja asiakas voi istua paikallaan. Taulukko on suuntaa antava, joten kysy myös omalta tiimiltäsi:" },
        {
          table: {
            head: ["Palvelut", "Sopiiko?", "Huomaa"],
            rows: [
              ["Värin vaikutusaika ja geelilakkaus", "Kyllä", "Vaikutusajan pitää riittää kynsiin"],
              ["Värin vaikutusaika ja jalkahoito", "Riippuu tilasta", "Asiakkaan pitää ehtiä pesupaikalle"],
              ["Hiustenleikkaus ja käsien lakkaus", "Hankalaa", "Pää pidetään suorassa, hiuksia putoaa lakkaan"],
              ["Ripset ja kynnet", "Kysy ripsiteknikolta", "Asiakas makaa paikallaan, mikään ei saa täristä"],
              ["Hiustenpesu ja kynnet", "Ei", "Asiakas nojaa taakse ja kädet kastuvat"],
            ],
          },
        },
        { p: "Jos odotus on kynsiä lyhyempi, laske uudelleen. Kun väri vaikuttaa esimerkiksi 30 minuuttia ja geelilakkaus vie 40, puuttuu kymmenen minuuttia. Valitse nopeampi palvelu tai viilaa kynnet jo ennen värin levitystä." },
        { p: "Laita myös työpiste valmiiksi: pieni pyörällinen pöytä, uuni lähelle pistorasiaa, pyyhe asiakkaan syliin eikä johtoja kulkureitille. Väri, geeli ja viilauspöly samassa nurkassa vaativat hyvän ilmanvaihdon, joten noudata tuotteiden käyttöturvallisuustiedotteita. Lisää on artikkelissa [työpisteiden sijoittelu](lesson:xep-cho-lam-trong-tiem)." },
      ],
    },
    {
      id: "malliviesti",
      title: "Mitä vastaat, kun asiakas haluaa molemmat?",
      blocks: [
        { p: "Asiakas kertoi, milloin hänen pitää lähteä. Vastaa siis lähtöajalla ja mainitse, että tekijöitä on kaksi:" },
        { note: "”Kyllä onnistuu. Tule klo 14. Leo värjää hiukset, ja Ella tekee geelilakkauksen värin vaikuttaessa. Olet valmis noin klo 16. Jos väriaika täyttyy ennen kuin kynnet ovat valmiit, pestään hiukset ensin ja viimeistellään kynnet sen jälkeen.”", kind: "tip", title: "Viesti, jonka voit kopioida" },
        { p: "Jos väri tehdään teillä ensimmäistä kertaa, kysy etukäteen, onko hiusväri aiheuttanut asiakkaalle joskus kutinaa tai ihottumaa. Kysy se ennen käyntipäivää." },
      ],
    },
  ],
  howTo: {
    title: "Suunnittele kahden palvelun käynti",
    id: "suunnittele-kaynti",
    after: "malliviesti",
    lead: "Tee suunnitelma ensin paperille ja sitten kalenteriin.",
    steps: [
      { name: "Kysy, milloin asiakkaan pitää lähteä", text: "Laske siitä taaksepäin. Jos aika ei riitä, sano se heti ja ehdota toista päivää." },
      { name: "Jaa pääpalvelu osiin", text: "Kirjoita jokaisen osan minuutit ja merkitse kohta, jossa asiakas vain odottaa." },
      { name: "Sijoita toinen palvelu odotukseen", text: "Sen pitää olla enintään odotuksen pituinen. Muuten valitse toinen palvelu." },
      { name: "Lisää kaksi varausta", text: "Yksi kummallekin tekijälle, sama asiakkaan nimi ja muistiinpano siitä, kuka tekee kenen kanssa." },
      { name: "Sovi, kuka katsoo kelloa", text: "Hän laittaa ajastimen, varoittaa toista viisi minuuttia ennen ja kertoo asiakkaalle, jos suunnitelma muuttuu." },
    ],
  },
  faq: [
    { q: "Voiko kynnet tehdä samaan aikaan, kun hiusväri vaikuttaa?", a: "Voi, jos tilaa on, ilmanvaihto toimii ja kynnet ehtivät valmistua vaikutusajassa. Kun valmistajan ohjeen mukainen aika täyttyy, hiukset pestään ensin, vaikka kynnet olisivat kesken." },
    { q: "Kauanko hiusväri ja geelilakkaus kestävät yhdessä?", a: "Esimerkissä peräkkäin 2 tuntia 40 minuuttia ja yhtä aikaa 2 tuntia. Pitkät hiukset, vaalennus tai koristeelliset kynnet vievät enemmän aikaa, joten kysy tekijöiltä ennen kuin lupaat mitään." },
    { q: "Pitääkö kahden palvelun käynnistä antaa alennusta?", a: "Ei tarvitse. Kumpikin tekijä tekee oman työaikansa, joten kulut pysyvät samoina. Jos haluat yhdistelmähinnan, laske ensin molempien palvelujen kulut." },
    { q: "Miten myynti jaetaan, kun asiakkaalla on kaksi tekijää?", a: "Helpointa on, että kumpikin saa merkinnän omasta palvelustaan, koska kummallakin on oma varaus. Sopikaa etukäteen myös tipeistä." },
  ],
  related: ["lich-hen", "xep-cho-lam-trong-tiem", "khach-tre-hen", "combo-van-co-loi"],
};

export default article;
