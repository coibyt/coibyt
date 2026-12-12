import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mong-bong-loi-tai-ai/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "reklamaatio-kynsista-geeli-irtosi-kolmessa-paivassa",
  lesson: "mong-bong-loi-tai-ai",
  category: "salon",
  title: "Reklamaatio kynsistä: mitä omistaja tekee, kun geeli irtoaa kolmessa päivässä",
  metaTitle: "Reklamaatio kynsistä: geeli irtosi kolmessa päivässä",
  metaDescription:
    "Reklamaatio kynsistä tuli lauantaina? Valmis vastaus asiakkaalle, kysymykset tekijälle ilman syyttelyä ja malli 7 päivän korjauslupauksesta salongille.",
  keyword: "reklamaatio kynsistä",
  keywords: ["geelikynsi irtosi kolmessa päivässä", "kynsien korjaus ilmaiseksi", "kynsisalongin korjauslupaus", "tyytymätön asiakas kynsisalonki", "geeli ei kovetu kunnolla", "virheen vähentäminen palkasta"],
  excerpt: "Asiakas lähettää kuvan ja kysyy: ”Tällaistako jälkeä teette?” Kolme askelta: salonki kantaa vastuun, tekijältä kysytään syytä ja korjauksesta kirjoitetaan sääntö.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/mong-bong-loi-tai-ai/minh-hoa-mong-bong-loi-tai-ai.webp",
    alt: "Piirros: tyytymätön asiakas pitelee puhelinta vasemmalla, viininpunaiseen paitaan pukeutunut omistaja pyytää anteeksi kädet ristissä oikealla",
  },
  takeaways: [
    "**Salonki kantaa vastuun ensin:** pyydä anteeksi, kutsu asiakas takaisin ja korjaa ilmaiseksi.",
    "**Älä moiti tekijää asiakkaan kuullen äläkä vähennä hänen palkastaan.** Muuten seuraava virhe salataan.",
    "**Juttele kahden työpäivän jälkeen** ja kysy, miksi kynsi irtosi. Älä kysy, kuka mokasi.",
    "**Kirjoita sääntö**, esimerkiksi ilmainen korjaus 7 päivän ajan, ja näytä se jo ajanvarauksessa.",
    "Kirjaa jokainen tapaus: tekijä, geeli ja lamppu. Kolmella samanlaisella on yleensä yhteinen syy.",
  ],
  intro: [
    "Reklamaatio kynsistä tulee harvoin hyvään aikaan. Videossa viesti saapuu lauantaina: ”Kynsi lähti jo irti.” Lina teki kynnet vain kolme päivää sitten. Perässä tulevat kuva ja kysymys: ”Tällaistako jälkeä teette?”",
    "Artikkeli liittyy videoon ”Kynsi irtosi kolmessa päivässä: kuka vastaa?”, joka on osa VaraaAi Academyn kurssia ”Salonkiyrittäjän muistikirja”. Hahmot ovat keksittyjä ja luvut esimerkkejä. Saat valmiin vastausviestin, listan mahdollisista syistä ja sääntötekstin, jota voit muokata.",
  ],
  sections: [
    {
      id: "kaksi-virhetta",
      title: "Kaksi virhettä, jotka omistaja tekee helposti kiireessä",
      blocks: [
        { img: { src: img("tin-nhan-mong-bong-3-ngay"), alt: "Teksti ”Vain 3 päivää” ja asiakkaan WhatsApp-viesti: ”Kynsi lähti jo irti.”", caption: "Viesti, josta tarina alkaa.", w: 900, h: 980 } },
        { p: "**Virhe yksi: tekijää moititaan asiakkaan kuullen.** Omistaja haluaa näyttää tiukalta. Asiakas näkee vain syyttelyä, ja kynsi on yhä irti. Tekijä nolostuu ja työskentelee loppupäivän hermostuneena." },
        { p: "**Virhe kaksi: korjaus vähennetään tekijän palkasta.** Ensi kerralla hän salaa virheen tai lähtee. Kun virheet salataan, et saa tietää, että lampun teho on laskenut tai että uusi geeli ei sovi lampulle." },
        { note: "Se, saako palkasta vähentää virheen takia, riippuu maasta ja sopimuksesta. Tarkista asia kirjanpitäjältä tai työsuojeluviranomaiselta ennen kuin vähennät mitään.", kind: "warn", title: "Palkasta vähentäminen" },
      ],
    },
    {
      id: "salonki-vastaa-ensin",
      title: "Askel 1: salonki kantaa vastuun ensin",
      blocks: [
        { p: "Asiakas varasi ajan salongista ja maksoi salongille. Hänelle virhe on salongin, ei Linan. Hyvässä vastauksessa on kolme asiaa: anteeksipyyntö, ilmainen korjaus ja tarkka aika. Lähetä se samana päivänä, vaikka et vielä tietäisi syytä." },
        { note: "”Olen pahoillani, geelin pitää kestää pidempään kuin kolme päivää. Korjaamme kynnet ilmaiseksi. Sopiiko tänään kello 17 vai huomenna kello 10?”", kind: "tip", title: "Valmis vastaus puhelimeen" },
        { p: "Jätä nämä pois ensimmäisestä viestistä:" },
        {
          ul: [
            "”Mitä teit kynsille?” Asiaa pitää kysyä, mutta ystävällisesti ja vasta, kun asiakas istuu tuolissa.",
            "Tekijän nimi.",
            "Pitkä selitys geeleistä ja lampuista.",
            "”Käy joskus, kun ehdit.” Ilman aikaa se kuulostaa siltä, ettei asia kiinnosta.",
          ],
        },
        { p: "Suhteuta kulu. Jos kynnet maksavat 50 € kuten kurssin esimerkissä, kerran kuussa käyvä asiakas tuo vuodessa 600 €. Muutaman kynnen korjaus on sen rinnalla pieni asia." },
      ],
    },
    {
      id: "kysy-miksi",
      title: "Askel 2: kysy tekijältä, miksi kynsi irtosi",
      blocks: [
        { p: "Odota, että viimeinen asiakas on lähtenyt, ja istukaa alas kahdestaan. Kysymys ”Kuka mokasi?” saa ihmisen puolustautumaan. Kysymys ”Miksi kynsi irtosi?” saa hänet etsimään syytä sinun kanssasi." },
        { img: { src: img("dung-hoi-ai-sai"), alt: "Juttele kahden: älä kysy ”Kuka mokasi?”, kysy ”Miksi kynsi irtosi?”", caption: "Yksi kysymys muuttaa koko keskustelun.", w: 900, h: 980 } },
        { p: "Videossa mainitaan kaksi tavallista syytä: geeli jäi vajaakovetetuksi tai asiakas tekee paljon kotitöitä. Ne korjataan aivan eri tavoin." },
        { img: { src: img("hai-nguyen-nhan-bong-gel"), alt: "Miksi se irtosi? Jäikö geeli pehmeäksi: tarkista lamppu ja kovetusaika. Paljon kotitöitä: muistuta suojakäsineistä", caption: "Jokaisella syyllä on oma ratkaisunsa.", w: 900, h: 980 } },
        {
          table: {
            head: ["Mitä näet", "Mahdollinen syy", "Mitä teet"],
            rows: [
              ["Geeli irtoaa levynä ja on alta pehmeä tai tahmea", "Geeli ei kovettunut kunnolla", "Tarkista lamppu ja kovetusaika, levitä ohuempia kerroksia"],
              ["Irtoaminen alkaa kynsinauhan luota", "Geeliä iholla tai pölyä ja rasvaa kynnellä", "Jätä kapea rako, puhdista kynsi ennen aluslakkaa"],
              ["Irtoaminen alkaa kärjestä", "Kärkeä ei suljettu tai kynttä käytetään työkaluna", "Sulje kärki, muistuta asiakasta"],
              ["Muutama kynsi siinä kädessä, jota asiakas käyttää eniten", "Tiskaaminen, pyykki, pesuaineet", "Suosittele suojakäsineitä kotitöihin"],
              ["Monta asiakasta usealla tekijällä", "Heikko lamppu, uusi geelierä tai geeli ja lamppu eivät sovi yhteen", "Testaa lamppu, lue valmistajan ohje, laita erä tauolle"],
            ],
          },
        },
        { p: "Asiakkaalle voit lähettää artikkelin [5 tapaa, joiden takia geeli irtoaa](lesson:5-thoi-quen-gel-bong). Jos hän kertoo kutinasta, punoituksesta tai rakkuloista kynsien ympärillä, älä laita uutta geeliä. Keskeytä, kehota häntä käymään lääkärissä ja lue [akrylaattiallergiasta](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "kirjoita-saanto",
      title: "Askel 3: kirjoita korjauksesta sääntö",
      blocks: [
        { p: "Ilman sääntöä äänekäs asiakas saa korjauksen ja hiljainen jää vain tulematta. Hannan esimerkkisääntö on ilmainen korjaus 7 päivän ajan, ja se näkyy jo aikaa varatessa." },
        { img: { src: img("quy-dinh-bao-hanh-7-ngay"), alt: "Kirjoita sääntö: 7 päivän korjauslupaus, näkyy varatessa, ilmainen, merkitty esimerkkisäännöksi", caption: "Esimerkkisääntö. Valitse päivien määrä omien palvelujesi mukaan.", w: 900, h: 980 } },
        { note: "”Jos geeli irtoaa tai nousee reunasta 7 päivän sisällä, lähetä meille kuva, niin korjaamme sen ilmaiseksi. Kolhusta katkennut tai itse irti nypitty kynsi korjataan kynsikohtaisella hinnalla. 7 päivän jälkeen korjaus maksaa normaalisti.”", kind: "info", title: "Malliteksti muokattavaksi" },
        { p: "Laita teksti paikkaan, jossa se luetaan ennen varausta: lyhyesti [palvelun kuvaukseen](lesson:dich-vu) ja [peruutusehtojen](lesson:thanh-toan-chinh-sach) yhteyteen. Asiakas tietää sen etukäteen ja on rauhallinen. Tekijäkin tietää sen eikä pelkää kertoa, kun jokin menee pieleen." },
        { p: "Sovi tiimin kanssa, kuka korjauksen tekee ja miten se aika maksetaan. Muuten korjauksia aletaan vältellä. Oma lupauksesi on kuluttajansuojan rinnalla, ja säännöt vaihtelevat maittain. Tarkista ne ennen kuin kirjoitat esimerkiksi ”rahoja ei palauteta”." },
      ],
    },
  ],
  howTo: {
    title: "Viestistä korjattuihin kynsiin viidessä vaiheessa",
    id: "reklamaation-kasittely",
    after: "kirjoita-saanto",
    lead: "Ensin hoidetaan asiakas, sitten etsitään syy.",
    steps: [
      { name: "Vastaa samana päivänä", text: "Pyydä anteeksi, lupaa ilmainen korjaus ja anna kaksi aikaa, joista valita." },
      { name: "Katso ennen kuin korjaat", text: "Tarkista, mistä irtoaminen alkaa, ota kuva ja kysy ystävällisesti kotitöistä tai kolhuista." },
      { name: "Korjaa ja tarkista muutkin kynnet", text: "Korjaa irronneet ja käy läpi loput. Muistuta suojakäsineistä ja siitä, ettei reunoja nypitä." },
      { name: "Juttele tekijän kanssa työpäivän jälkeen", text: "Näytä kuva, kysy, miksi kynsi irtosi, ja tarkistakaa yhdessä lamppu, kovetusaika ja kynnen valmistelu." },
      { name: "Kirjaa ja kysy kuulumiset", text: "Merkitse päivä, tekijä, geeli ja syy. Kysy asiakkaalta viikon päästä, miten kynnet ovat kestäneet." },
    ],
  },
  faq: [
    { q: "Onko se salongin vika, jos geeli irtoaa kolmessa päivässä?", a: "Voi olla, esimerkiksi jos geeli ei kovettunut kunnolla. Syynä voivat olla myös kotityöt ilman suojakäsineitä. Kolmen päivän kohdalla korjaa ensin ja etsi syy sitten." },
    { q: "Kuinka monen päivän korjauslupaus kynsille?", a: "Videossa esimerkkinä on 7 päivää. Valitse aika omien palvelujesi ja kokemuksesi mukaan ja huolehdi, että asiakas näkee sen ennen varausta." },
    { q: "Pitääkö tekijän maksaa korjaus?", a: "Parempi, ettei. Jos virheestä menettää rahaa, virheitä aletaan salata tai tekijä lähtee. Lakipuoli vaihtelee maan ja sopimuksen mukaan, joten kysy kirjanpitäjältä tai viranomaiselta." },
    { q: "Entä jos asiakas haluaa rahansa takaisin?", a: "Pyydä ensin saada katsoa ja korjata kynnet. Jos hän ei halua, toimi kirjallisen sääntösi ja oman maasi kuluttajansuojan mukaan ja vastaa ystävällisesti kirjallisena." },
    { q: "Mitä teen, jos samalle tekijälle tulee paljon korjauksia?", a: "Lue muistiinpanot ennen johtopäätöksiä. Yhdistävä tekijä voi olla geeli, lamppu tai kynsityyppi. Jos kyse on tekniikasta, tehkää yhdet harjoituskynnet yhdessä ja katsokaa tilanne muutaman viikon päästä uudelleen." },
  ],
  related: ["khach-chi-tin-chu-tiem", "tang-gia-lam-nail", "tra-loi-danh-gia-1-sao", "thanh-toan-chinh-sach"],
};

export default article;
