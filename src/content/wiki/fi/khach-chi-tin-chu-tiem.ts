import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-chi-tin-chu-tiem/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "vakioasiakkaan-ohjaaminen-toiselle-tekijalle",
  lesson: "khach-chi-tin-chu-tiem",
  category: "salon",
  title: "Vakioasiakkaan ohjaaminen toiselle tekijälle: mitä sanoa, kun hän luottaa vain sinuun",
  metaTitle: "Vakioasiakkaan ohjaaminen toiselle tekijälle: mitä sanoa",
  metaDescription:
    "Vakioasiakkaan ohjaaminen toiselle tekijälle onnistuu ilman loukkaamista: mitä et sano, kaksi toimivaa vastausta ja viesti ensimmäisen käynnin jälkeen.",
  keyword: "vakioasiakkaan ohjaaminen toiselle tekijälle",
  keywords: ["asiakas luottaa vain omistajaan", "uuden kynsiteknikon esittely asiakkaalle", "mitä sanoa vakioasiakkaalle", "asiakas ei halua toista tekijää", "kynsisalongin asiakaspalvelu", "viesti salongin asiakkaalle"],
  excerpt: "”Luotan vain sinuun” on mukava kuulla, mutta siihen on vaikea vastata. Yksi lause, jota kannattaa välttää, kaksi, jotka toimivat, ja ohje ensimmäisen käynnin jälkeen.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/khach-chi-tin-chu-tiem/minh-hoa-khach-chi-tin-chu-tiem.webp",
    alt: "Piirros: sinineuleinen vakioasiakas vasemmalla, viininpunaiseen paitaan pukeutunut omistaja esittelee tekijänsä oikealla",
  },
  takeaways: [
    "Kun asiakas sanoo ”luotan vain sinuun”, häntä pelottaa, että muilla jälki ei ole yhtä hyvää.",
    "**Vältä lausetta ”Minulla on nyt tosi kiire”.** Asiakas voi kuulla, ettet halua enää tehdä hänen kynsiään.",
    "**Esittele yksi tekijä nimeltä**, kerro hänen vahvuutensa ja pysy itse lähellä.",
    "**Anna asiakkaan valita** oman päiväsi ja toisen tekijän päivän välillä.",
    "Kysy kuulumiset ensimmäisen käynnin jälkeen. Vasta toinen varaus kertoo, syntyikö luottamus.",
  ],
  intro: [
    "Vakioasiakkaan ohjaaminen toiselle tekijälle on monelle omistajalle vaikeampaa kuin itse kynsien tekeminen. Jos sanot ei, voit menettää asiakkaan. Jos sanot joo, oma kalenterisi täyttyy ja muut istuvat tyhjin käsin.",
    "Artikkeli liittyy videoon ”Vakioasiakas luottaa vain sinuun: mitä vastata?”, joka on osa VaraaAi Academyn kurssia ”Salonkiyrittäjän muistikirja”. Hanna ja Lina ovat keksittyjä hahmoja. Muokkaa alla olevat lauseet omaan suuhusi sopiviksi.",
  ],
  sections: [
    {
      id: "mita-asiakas-pelkaa",
      title: "Mitä ”luotan vain sinuun” oikeasti tarkoittaa",
      blocks: [
        { p: "Asiakas ei tarvitse kiireetöntä Hannaa. Hän tarvitsee varmuutta. Hän maksaa jostakin, jota hän katselee viikkoja, ja hän tietää, millaista jälkeä sinä teet. Linan jäljestä hän ei tiedä mitään." },
        { p: "Lauseen takana on yleensä jokin näistä kysymyksistä:" },
        {
          ul: [
            "Tuleeko kynsistä yhtä kauniit?",
            "Tietääkö hän, että kynteni ovat ohuet tai etten pidä pitkästä mallista?",
            "Kenelle sanon, jos en ole tyytyväinen?",
            "Siirretäänkö minut muualle, koska en ole tärkeä asiakas?",
          ],
        },
        { p: "Kun vastaat oikeaan kysymykseen, suostuttelua ei tarvita. Jos kaikki asiakkaat pyytävät sinua, aloita artikkelista [kaikki haluavat omistajan tuoliin](lesson:khach-chi-chon-chu-tiem). Siinä käydään läpi esittelyt, hinnat ja kalenterit." },
      ],
    },
    {
      id: "lause-jota-valttaa",
      title: "Lause, jota kannattaa välttää: ”Minulla on nyt tosi kiire”",
      blocks: [
        { p: "Hanna kokeilee tätä ensin. Hän tarkoittaa, että kalenteri on täynnä. Asiakas kuulee, ettei Hanna halua enää tehdä hänen kynsiään. Lause on myös umpikuja, sillä asiakas ei saa mitään, mihin vastata kyllä." },
        { img: { src: img("chu-noi-ban-khach-nghe-khac"), alt: "Kaksi puhekuplaa: Hanna sanoo ”Minulla on nyt tosi kiire”, asiakas kuulee ”Hän ei halua enää tehdä kynsiäni”", caption: "Sama lause sanottuna ja kuultuna.", w: 900, h: 980 } },
        {
          table: {
            head: ["Mitä tulee helposti sanottua", "Mitä asiakas voi kuulla", "Sano mieluummin"],
            rows: [
              ["”Minulla on nyt tosi kiire.”", "En ole enää tervetullut", "”Minulla on aikaa tiistaina, viikonloppuna vuorossa on Lina. Kumpi sopii?”"],
              ["”Kaikki tekevät samalla tavalla.”", "Hän ei tiedä, mistä pidän", "”Lina tekee meillä siroimmat koristeet, ja juuri niistä sinä pidät.”"],
              ["”Mene nyt tällä kertaa hänelle.”", "Kuka tahansa kelpaa", "”Kerroin Linalle, että kyntesi ovat ohuet. Hän viilaa varovasti.”"],
              ["”Jos ei onnistu, teen ensi kerralla itse.”", "Tästä voi tulla huono", "”Tulen katsomaan ennen kuin kynnet viimeistellään.”"],
            ],
          },
        },
      ],
    },
    {
      id: "esittele-ja-pysy-lahella",
      title: "Vastaus 1: esittele tekijä ja pysy lähellä",
      blocks: [
        { p: "Videossa Hanna sanoo: ”Tällä kertaa kynnet tekee Lina. Geelikoristeet ovat hänen vahvuutensa. Minä katson vieressä, että kaikki on hyvin.” Kolme lyhyttä lausetta kertovat, kuka tekee, miksi juuri hän ja kuka auttaa, jos jokin menee pieleen." },
        { img: { src: img("cau-gioi-thieu-linh"), alt: "Hannan kolme viestiä: ”Tällä kertaa kynnet tekee Lina”, ”Hän on taitava geelikoristeissa”, ”Minä katson vieressä”", caption: "Nimi, vahvuus ja lupaus pysyä lähellä.", w: 900, h: 980 } },
        { p: "Pidä myös lupauksesi. Käy pöydän luona kaksi kertaa: kun muoto ja väri valitaan, ja juuri ennen päällyslakkaa. Puoli minuuttia riittää. Jos kynsistä tuli hienot, kehu Linaa niin, että asiakaskin kuulee." },
        { note: "Kerro tekijälle kolme asiaa ennen kuin asiakas saapuu: onko kynsissä ongelmia, mistä muodosta ja sävyistä hän pitää, ja haluaako hän jutella vai olla rauhassa. Kun tiedot ovat VaraaAin [asiakasrekisterissä](lesson:khach-hang), tekijä voi lukea ne ennen käyntiä, jos hänellä on siihen oikeus.", kind: "tip", title: "Asiakkaan esittely tekijälle minuutissa" },
      ],
    },
    {
      id: "anna-valita",
      title: "Vastaus 2: anna asiakkaan valita päivä",
      blocks: [
        { p: "”Minulla on aikaa tiistaina. Viikonloppuna vuorossa on Lina. Kumpi päivä sopii?” Asiakas ei menetä mitään, koska hän voi edelleen valita sinut. Se, jolle sopii vain lauantai, valitsee Linan itse. Silloin hän istuu tuoliin luottavaisemmin." },
        { img: { src: img("chon-thu-ba-hoac-cuoi-tuan"), alt: "Kaksi vapaata vaihtoehtoa: tiistaina Hanna tekee, viikonloppuna Lina tekee, ja kysymys ”Kumpi päivä sopii?”", caption: "Kaksi aitoa vaihtoehtoa, molemmissa on tilaa.", w: 900, h: 980 } },
        { p: "Molempien vaihtoehtojen pitää olla totta. Katso [ajanvarauskalenteria](lesson:lich-hen) ennen kuin vastaat, tai lähetä varauslinkki ja anna asiakkaan katsoa vapaat ajat itse." },
      ],
    },
    {
      id: "ensimmaisen-kaynnin-jalkeen",
      title: "Ensimmäisen käynnin jälkeen: kokeilusta tavaksi",
      blocks: [
        { p: "Tarinassa moni vakioasiakas on kuukauden päästä tottunut Linaan. Omistajalla on väljempää, ja muillakin on asiakkaita." },
        { img: { src: img("lich-mot-thang-sau"), alt: "Kalenteri kuukauden päästä, sarakkeina Hanna, Lina, Tekijä 2, Tekijä 3 ja Tekijä 4, ja nyt muillakin on asiakkaita", caption: "Salongin kalenteri kuukauden päästä videon tarinassa.", w: 900, h: 980 } },
        { p: "Tässä esimerkki siitä, mitä kannattaa laskea. Jos esittelet yhden asiakkaan päivässä viitenä päivänä viikossa, neljässä viikossa 20 asiakasta on kokeillut toista tekijää. Jos heistä 12 varaa uudelleen samalle tekijälle, sinulla on ensi kuussa 12 asiakasta vähemmän. Kirjaa molemmat luvut: montako kokeili ja montako palasi." },
        { note: "”Moi! Mitä tykkäät Linan eilen tekemistä kynsistä? Jos jokin häiritsee, laita viestiä, niin varataan aika ja Lina korjaa sen.”", kind: "tip", title: "Viesti päivän tai parin päästä" },
        { p: "Jos asiakas ei ole tyytyväinen, kiitä palautteesta ja kutsu hänet takaisin. Siitä, miten se tehdään syyttämättä tekijää, kerrotaan artikkelissa [kynsi irtosi kolmessa päivässä](lesson:mong-bong-loi-tai-ai). Videon lopussa on hyvä ajatus: asiakas on uskollinen tunteelle, että hänestä pidetään huolta. Sen tunteen voi antaa koko tiimi." },
      ],
    },
  ],
  howTo: {
    title: "Vakioasiakas toiselle tekijälle viidessä vaiheessa",
    id: "viisi-vaihetta",
    after: "anna-valita",
    lead: "Aloita helposta asiakkaasta, joka haluaa juuri sitä, missä tekijäsi on parhaimmillaan.",
    steps: [
      { name: "Yhdistä oikea asiakas ja oikea tekijä", text: "Kukkakuvioista pitävä asiakas sopii tekijälle, joka osaa ne. Jätä morsiamet ja vaativimmat vakioasiakkaat myöhemmäksi." },
      { name: "Näytä kuvat etukäteen", text: "Lähetä kolme kuvaa tekijän omista töistä tyylillä, jonka asiakas yleensä valitsee." },
      { name: "Esittele", text: "Sano nimi ja vahvuus ja kerro, että olet itse lähellä. Tai tarjoa valittavaksi oma päiväsi ja tekijän päivä." },
      { name: "Käy pöydän luona kahdesti", text: "Kerran muotoa ja väriä valittaessa, kerran ennen päällyslakkaa." },
      { name: "Kysy kuulumiset ja varaa uusi aika", text: "Laita viesti päivän tai parin päästä. Jos asiakas on tyytyväinen, lähetä varauslinkki ja mainitse tekijän nimi." },
    ],
  },
  faq: [
    { q: "Mitä vastaan, kun asiakas sanoo luottavansa vain minuun?", a: "Esittele yksi tekijä nimeltä ja pysy lähellä: ”Tällä kertaa kynnet tekee Lina. Geelikoristeet ovat hänen vahvuutensa. Minä katson vieressä.” Voit myös antaa asiakkaan valita oman päiväsi ja Linan päivän välillä." },
    { q: "Miksi en sanoisi, että minulla on kiire?", a: "Koska moni kuulee siinä, ettei ole enää tervetullut. Lause ei myöskään tarjoa seuraavaa askelta. Kerro, minä päivänä sinulla on tilaa ja minä päivänä toisella tekijällä." },
    { q: "Entä jos asiakas ei suostu?", a: "Kunnioita sitä ja varaa hänelle aika omaan kalenteriisi. Kokeile uudelleen, kun hänellä on kiire saada aika tai hän haluaa tyylin, josta tekijäsi tunnetaan. Jos hinnoittelet tekijän mukaan, hän voi valita sinut sinun hinnallasi." },
    { q: "Pitääkö uuden tekijän kokeilusta antaa alennusta?", a: "Ei tarvitse. Alennus voi antaa kuvan, että jälki on huonompaa. Kuvat, oma esittelysi ja nopea tarkistus vastaavat asiakkaan huoleen yleensä paremmin." },
    { q: "Entä jos tekijä lähtee ja vie asiakkaat mukanaan?", a: "Niin voi käydä. Pidä varaukset ja asiakastiedot salongin omassa järjestelmässä, anna asiakkaiden tutustua useampaan tekijään ja pidä tekijöistäsi huolta. Sopimusehdot kannattaa tarkistaa asiantuntijalta, koska säännöt vaihtelevat maittain." },
  ],
  related: ["khach-chi-chon-chu-tiem", "mong-bong-loi-tai-ai", "chia-khach-cho-tho", "khach-hang"],
};

export default article;
