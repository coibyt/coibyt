import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cay-mat-hay-di-ung/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "silmien-kirvely-ripsienpidennysten-jalkeen",
  lesson: "cay-mat-hay-di-ung",
  category: "tips",
  title: "Silmien kirvely ripsienpidennysten jälkeen: liimahöyryä vai ripsiliima-allergiaa?",
  metaTitle: "Silmien kirvely ripsienpidennysten jälkeen: allergiako?",
  metaDescription:
    "Silmien kirvely ripsienpidennysten jälkeen johtuu usein liimahöyrystä ja helpottaa samana päivänä. Allergia näkyy usein 1–2 päivän päästä turvonneina luomina.",
  keyword: "silmien kirvely ripsienpidennysten jälkeen",
  keywords: ["ripsiliima-allergia", "ripsienpidennykset allergia oireet", "turvonneet silmäluomet ripsienpidennykset", "liimahöyry ripset", "ripsiliiman liimatesti", "silmät kutiavat ripsienpidennysten jälkeen"],
  excerpt: "Kirvely ja vetistys heti ripsiajan jälkeen johtuvat yleensä liimahöyrystä. Kutiavat, turvonneet ja punoittavat luomet päivän tai kahden päästä viittaavat allergiaan. Näin erotat ne.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("khach-chay-nuoc-mat-cay-ngay-sau-khi-noi-mi"),
    alt: "Nuori nainen, jolla on juuri laitetut ripsienpidennykset, hymyilee ja painaa nenäliinaa hieman punoittavan, vetistävän silmänsä nurkkaan valoisassa salongissa",
  },
  takeaways: [
    "**Liimahöyry** saa silmät yleensä kirvelemään ja vetistämään hoidon aikana tai heti sen jälkeen, ja kirvely helpottaa samana päivänä.",
    "**Liima-allergia** tulee yleensä myöhemmin, noin 1–2 päivän päästä: luomet kutiavat, turpoavat ja punoittavat eivätkä parane itsestään.",
    "Jos silmiä kirvelee hoitosängyllä, pidä ne kiinni ja kerro heti ripsistylistille. Älä raota äläkä hiero.",
    "Jos epäilet allergiaa, ota yhteys salonkiin ripsien poistoa varten ja kysy lääkäriltä. Turvotus, kipu tai sumea näkö: lääkäriin heti.",
    "Ennen ensimmäisiä pidennyksiä tehdään liimatesti muutamalla ripsellä ja odotetaan 24–48 tuntia.",
  ],
  intro: [
    "Silmien kirvely ripsienpidennysten jälkeen on tuttua monelle, ja useimmiten se on harmitonta: liima vapauttaa kuivuessaan hieman höyryä, silmät vetistävät hetken ja asia on sillä selvä. Ripsiliima-allergia on eri asia. Se tulee myöhemmin, näyttää erilaiselta ja vaatii erilaisia toimia. Kun tunnistat eron, et huolestu turhaan etkä myöskään ohita oiretta, johon kannattaa reagoida.",
    "Artikkeli perustuu VaraaAi Academyn kurssin ”Moja Beauty: tyylin valinta, turvallisuus sekä käsien ja jalkojen hoito” oppituntiin ”Liimahöyryn kirvely vai ripsiliima-allergia? Näin erotat”. Kurssi on lyhyitä asiakasvideoita helsinkiläiseltä Moja Beauty -salongilta. Artikkeli ei korvaa lääkärin arviota, mutta auttaa sinua päättämään, milloin riittää odottaa, milloin soittaa salonkiin ja milloin hakeutua lääkäriin.",
  ],
  sections: [
    {
      id: "miksi-silmia-kirvelee",
      title: "Miksi ripsienpidennykset voivat kirvellä silmiä",
      blocks: [
        { p: "Ripsiliima kovettuu nopeasti, koska se reagoi ilman kosteuden kanssa, ja kovettuessaan siitä haihtuu vähän höyryä. Makaat silmät kiinni, mutta jos luomet raottuvat edes hieman, höyry pääsee silmään ja silmät kirvelevät ja vetistävät. Kyse on ärsytyksestä: silmä reagoi höyryyn suoraan, eikä immuunijärjestelmä ole mukana." },
        { p: "Allergia toimii toisin. Elimistö oppii reagoimaan johonkin liiman ainesosaan, ja se vie yleensä aikaa eikä tapahdu heti. Joillakin pidennykset sujuvat vuosia ongelmitta ja sitten oireet alkavat, joten hyvä kokemus viime kerralla ei takaa seuraavaa." },
        { note: "Ripsistylisti käyttää silmänalustyynyjä ja pitää liiman erossa ihosta. Silmät ovat silti eri tavoin herkkiä, joten lievää kirvelyä voi tulla huolellisessakin työssä.", kind: "info", title: "Lievä kirvely ei kerro huolimattomuudesta" },
      ],
    },
    {
      id: "hoyry-vai-allergia",
      title: "Liimahöyry vai allergia: näin erotat",
      blocks: [
        { p: "Neljä kysymystä selvittää asian: milloin oireet alkoivat, miltä ne näyttävät, kauanko ne kestävät ja mitä pitää tehdä." },
        {
          table: {
            head: ["", "Liimahöyryn kirvely", "Liima-allergia"],
            rows: [
              ["Milloin", "Hoidon aikana tai heti jälkeen", "Yleensä 1–2 päivän päästä"],
              ["Oireet", "Kirvely, vetistys, ehkä lievää punoitusta", "Luomien kutina, turvotus, punoitus"],
              ["Kesto", "Helpottaa yleensä samana päivänä", "Ei mene itsestään ohi, voi pahentua seuraavalla kerralla"],
              ["Mitä teen", "Silmät kiinni, kerro stylistille", "Salonki poistaa ripset, kysy lääkäriltä"],
            ],
          },
        },
        { h3: "Höyryn kirvely: tulee nopeasti, menee nopeasti" },
        { p: "Tunnet sen maatessasi tai heti, kun nouset istumaan ja avaat silmät. Kyyneleet valuvat, ja silmänvalkuaiset voivat näyttää hieman punertavilta. Muutaman tunnin päästä olo on yleensä parempi, ja illalla kirvely on useimmiten ohi." },
        { img: { src: img("khach-chay-nuoc-mat-cay-ngay-sau-khi-noi-mi"), alt: "Lähikuva naisesta, jolla on uudet ripsienpidennykset, silmät vetistävät ja punertavat hieman, ja hän painaa valkoista nenäliinaa silmäkulmaansa", caption: "Kirvely ja kyynelvuoto heti hoidon jälkeen johtuvat yleensä liimahöyrystä." } },
        { h3: "Allergia: tulee myöhemmin, ei helpota" },
        { p: "Ripsiaika sujuu normaalisti, mutta seuraavana aamuna tai sitä seuraavana päivänä luomet alkavat kutista, turvota ja punoittaa. Oireet ovat luomissa ja ripsirajan ympärillä, eivät pelkkää vetistystä. Ne eivät laannu kuten höyryn kirvely, ja jos samaa liimaa käytetään uudelleen, seuraava reaktio voi olla voimakkaampi." },
        { img: { src: img("mi-mat-sung-do-mot-hai-ngay-sau-khi-noi-mi"), alt: "Nainen, jolla on ripsienpidennykset ja lievästi turvonneet, punertavat yläluomet, katsoo huolestuneena kameraan ja pitää kangasta poskeaan vasten ikkunan vieressä", caption: "Kutiavat, turvonneet ja punoittavat luomet päivän tai kahden päästä viittaavat allergiaan." } },
      ],
    },
    {
      id: "hoidon-aikana",
      title: "Jos silmiä kirvelee hoitosängyllä",
      blocks: [
        { ol: [
          "Pidä silmät kiinni. Raottaminen päästää höyryä silmiin entistä enemmän.",
          "Kerro ripsistylistille heti, ääneen tai nostamalla kättä. Hän voi pitää pienen tauon, jotta höyry ehtii haihtua.",
          "Älä hiero silmiä hoidon aikana äläkä sen jälkeen. Hierominen pahentaa oloa ja vetää tuoreita ripsiä.",
        ] },
        { p: "Et ole hankala, kun kerrot. Ripsistylisti tarvitsee tiedon voidakseen reagoida, ja rennosti makaava asiakas pysyy paremmin paikallaan, mikä näkyy myös lopputuloksessa. Mitä kannattaa välttää ennen ripsiaikaa, kerrotaan artikkelissa [mitä ei saa tehdä ennen ripsienpidennyksiä](lesson:truoc-khi-noi-mi)." },
      ],
    },
    {
      id: "epaily-allergiasta",
      title: "Jos epäilet ripsiliima-allergiaa",
      blocks: [
        { p: "Jos luomet kutiavat, turpoavat tai punoittavat päivän tai kahden päästä hoidosta, ota yhteys salonkiin. Siellä pidennykset poistetaan tarkoitukseen sopivalla poistoaineella, mikä on paljon hellävaraisempaa kuin ripsien nyppiminen kotona. Kysy samalla lääkäriltä silmiesi tilanteesta." },
        { p: "Älä sen jälkeen varaa seuraavaa huoltoa kuin mitään ei olisi tapahtunut. Kerro salongille, mitä koit, ja keskustele lääkärin kanssa ennen kuin otat pidennykset uudelleen." },
        { note: "Jos silmä on selvästi turvonnut, kipeä tai näkö sumenee, älä jää odottamaan vaan hakeudu heti lääkäriin.", kind: "warn", title: "Milloin lääkäriin heti" },
        { p: "Laajemmin kauneudenhoidon allergioista geelilakasta hiusväreihin kerrotaan artikkelissa [akrylaattiallergia, ripsiliima ja hiusvärit](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "liimatesti",
      title: "Ennaltaehkäisy: liimatesti ennen ensimmäisiä pidennyksiä",
      blocks: [
        { p: "Ennen ensimmäisiä pidennyksiä turvallisin alku on liimatesti. Ripsistylisti kiinnittää muutaman pidennyksen silmän ulkonurkkaan, ja sinä odotat kotona 24–48 tuntia. Jos luomet eivät kutia, turpoa eivätkä punoita, palaat tekemään koko setin." },
        { img: { src: img("thu-keo-vai-soi-mi-o-duoi-mat-truoc-lan-dau"), alt: "Hanskoitetut kädet kiinnittävät kahdella pinsetillä muutaman ripsienpidennyksen asiakkaan suljetun silmän ulkonurkkaan, silmän alla valkoinen suojatyyny", caption: "Liimatesti: vain muutama ripsi ulkonurkkaan ja 24–48 tuntia odotusta ennen koko settiä." } },
        { ul: [
          "Testi vaatii yhden lyhyen lisäkäynnin, mutta jos reagoit, kyse on muutamasta ripsestä eikä koko setistä.",
          "Puhdas testitulos on hyvä merkki, ei elinikäinen lupaus, sillä allergia voi kehittyä myöhemmin.",
          "Jos olet aiemmin reagoinut liimaan, kosmetiikkaan tai väreihin, kerro siitä konsultaatiossa.",
        ] },
        { p: "Ensimmäinen setti vie aikaa, ja artikkeli [kauanko ripsienpidennysten laitto kestää](lesson:noi-mi-lan-dau-2-tieng) kertoo, mihin aika kuluu. Liimatestistä voit kysyä salongilta tai [varata ajan Moja Beautyyn](/b/moja-beauty) VaraaAissa." },
      ],
    },
  ],
  faq: [
    {
      q: "Onko normaalia, että silmiä kirvelee ripsienpidennysten jälkeen?",
      a: "Kirvely ja vetistys hoidon aikana tai heti sen jälkeen johtuvat yleensä liimahöyrystä ja helpottavat useimmiten samana päivänä. Jos silmä turpoaa, on kipeä tai näkö sumenee, hakeudu heti lääkäriin.",
    },
    {
      q: "Mistä tiedän, olenko allerginen ripsiliimalle?",
      a: "Allergia tulee yleensä myöhemmin, noin päivän tai kahden päästä hoidosta: luomet kutiavat, turpoavat ja punoittavat eivätkä parane itsestään. Jos epäilet allergiaa, ota yhteys salonkiin ripsien poistoa varten ja kysy lääkäriltä.",
    },
    {
      q: "Kuinka kauan liimahöyryn kirvely kestää?",
      a: "Yleensä vain saman päivän. Jos silmät ovat yhä kipeät seuraavana päivänä tai luomet alkavat kutista ja turvota, kyse ei enää näytä höyryn kirvelyltä, ja silloin kannattaa ottaa yhteys salonkiin.",
    },
    {
      q: "Voinko poistaa pidennykset itse, jos saan reaktion?",
      a: "Pidennyksiä ei kannata nyppiä irti, koska omat ripset voivat lähteä mukana. Ota yhteys salonkiin, jossa ne poistetaan oikealla poistoaineella, ja kysy lääkäriltä silmistäsi.",
    },
    {
      q: "Mikä on ripsiliiman liimatesti?",
      a: "Ripsistylisti kiinnittää muutaman pidennyksen silmän ulkonurkkaan, ja odotat 24–48 tuntia. Jos kutinaa, turvotusta tai punoitusta ei tule, koko setti voidaan tehdä. Testi kannattaa tehdä ennen ensimmäisiä pidennyksiä.",
    },
    {
      q: "Edelliset ripset sujuivat hyvin. Voinko silti saada allergian?",
      a: "Voit. Allergia voi kehittyä toistuvan altistuksen jälkeen, joten seuraa luomiasi jokaisen ripsiajan jälkeen ja kerro salongille, jos ne kutiavat, turpoavat tai punoittavat.",
    },
  ],
  related: ["di-ung-hoa-chat", "truoc-khi-noi-mi", "noi-mi-lan-dau-2-tieng", "cham-soc-sau-lam-mi"],
};

export default article;
