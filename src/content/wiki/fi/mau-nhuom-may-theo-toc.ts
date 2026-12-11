import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-nhuom-may-theo-toc/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kulmavari-hiusten-varin-mukaan",
  lesson: "mau-nhuom-may-theo-toc",
  category: "tips",
  title: "Kulmaväri hiusten värin mukaan: mustat, ruskeat ja vaalennetut hiukset",
  metaTitle: "Kulmaväri hiusten värin mukaan: musta, ruskea, vaalea",
  metaDescription:
    "Mikä kulmaväri sopii hiuksillesi: mustille tummanruskea, ruskeille neutraali tai tuhkanruskea, vaalennetuille taupe. Vältettävät sävyt ja nopea muistisääntö.",
  keyword: "kulmaväri",
  keywords: ["kulmien värjäys mustat hiukset", "kulmaväri ruskeille hiuksille", "kulmaväri vaaleille hiuksille", "tuhkanruskea kulmaväri", "mustat kulmat vai ruskeat", "taupe kulmaväri"],
  excerpt: "Väärä kulmaväri tekee ilmeestä tiukan tai haalean. Tässä sopiva sävy mustille, ruskeille ja vaalennetuille hiuksille, mitä välttää ja yksi helppo muistisääntö.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("ba-co-gai-toc-den-nau-tay-sang-voi-may-hop-mau"),
    alt: "Kolme naista vierekkäin harmaata taustaa vasten, hiukset mustat, kastanjanruskeat ja platinanvaaleat, jokaisella muotoillut kulmat hiuksiin sopivassa sävyssä",
  },
  takeaways: [
    "**Mustat hiukset:** tummanruskeat tai tumman tuhkanruskeat kulmat, hieman hiuksia vaaleammat. Sysimusta tekee ilmeestä helposti tiukan.",
    "**Ruskeat hiukset:** neutraali ruskea tai tuhkanruskea, lähellä hiusten sävyä. Vältä punaruskeaa, jos hiuksissa ei ole punertavaa.",
    "**Vaalennetut hiukset:** taupe tai vaalea tuhka, sävyn tai kaksi hiuksia tummempi. Vältä liian tummaa ja lämmintä.",
    "Nopea sääntö: tummat hiukset, kulmat vähän vaaleammat; vaaleat hiukset, kulmat vähän tummemmat.",
    "Kulmaväri on kemiallinen aine, jota käytetään silmien lähellä: tee valmistajan ohjeen mukainen allergiatesti ennen ensimmäistä värjäystä.",
  ],
  intro: [
    "Hyvä kulmaväri on sellainen, jota kukaan ei huomaa. Muut näkevät vain, että kasvot näyttävät tasapainoisilta ja ilme selkeältä. Väärä sävy tekee päinvastoin: liian tummat kulmat kiristävät ilmettä, liian vaaleat saavat koko kasvot haalistumaan. Helpoin tapa valita on lähteä hiusten väristä.",
    "Artikkeli perustuu VaraaAi Academyn kurssin ”Moja Beauty: tyylin valinta, turvallisuus sekä käsien ja jalkojen hoito” oppituntiin ”Kulmien väri hiusten mukaan: mustat, ruskeat, vaalennetut”. Kurssi on lyhyitä asiakasvideoita helsinkiläiseltä Moja Beauty -salongilta. Luettuasi tiedät, mitä sävyä pyytää, mitä välttää ja miksi.",
  ],
  sections: [
    {
      id: "miksi-kulmat-hiusten-mukaan",
      title: "Miksi kulmavärin kannattaa seurata hiuksia",
      blocks: [
        { p: "Kulmat kehystävät silmät, ja ne ovat ensimmäisiä asioita, joihin kasvoissa kiinnittää huomiota. Kun kulmien ja hiusten väri ovat kaukana toisistaan, katse hakeutuu suoraan kulmiin ja ilme näyttää joko tiukalta tai väsyneeltä." },
        { p: "Kulmaväri värjää olemassa olevat karvat, joten lopputulos riippuu myös siitä, kuinka tuuheat ja vaaleat omat kulmasi ovat. Siksi kulmastylisti katsoo kulmasi, hiuksesi ja ihosi eikä valitse pelkästä värikartasta." },
        { note: "Heti värjäyksen jälkeen sävy näyttää usein hieman voimakkaammalta, koska väriä jää myös kulmien ympärille iholle. Se haalistuu muutamassa päivässä, kun taas karvoissa väri pysyy pidempään. Anna sävylle päivä tai kaksi ennen kuin arvioit sitä.", kind: "info", title: "Ensimmäisenä päivänä tummempi" },
      ],
    },
    {
      id: "kulmavari-hiusten-mukaan",
      title: "Kulmaväri kullekin hiusten värille",
      blocks: [
        {
          table: {
            head: ["Hiusten väri", "Kulmien sävy", "Vältä"],
            rows: [
              ["Mustat", "Tummanruskea tai tumma tuhka, hieman hiuksia vaaleampi", "Sysimusta, joka kiristää ilmettä"],
              ["Ruskeat", "Neutraali ruskea tai tuhkanruskea, lähellä hiuksia", "Punaruskea, jos hiuksissa ei ole punertavaa"],
              ["Vaalennetut", "Taupe tai vaalea tuhka, 1–2 sävyä hiuksia tummempi", "Liian tumma tai lämmin, kulmat irtoavat kasvoista"],
            ],
          },
        },
        { h3: "Mustat hiukset: tummanruskea, ei sysimusta" },
        { p: "Mustille hiuksille sopivat tummanruskeat kulmat, hieman hiuksia vaaleammat. Se kuulostaa nurinkuriselta, sillä moni olettaa, että mustiin hiuksiin kuuluvat mustat kulmat. Sysimustat kulmat ovat kuitenkin raskas värimassa aivan silmien yläpuolella, ja ilme muuttuu helposti tiukaksi. Tummanruskea tai tumma tuhka antaa yhä ryhtiä, vain pehmeämmin." },
        { img: { src: img("toc-den-may-nhuom-nau-dam"), alt: "Noin kolmekymppinen nainen, jolla on suorat mustat hiukset ja vaalea iho, kulmat värjätty tummanruskeiksi ja hieman hiuksia pehmeämmiksi, harmaa tausta", caption: "Mustat hiukset, tummanruskeat kulmat: selkeä mutta ei tiukka ilme." } },
        { h3: "Ruskeat hiukset: neutraali ruskea tai tuhkanruskea" },
        { p: "Ruskeiden hiusten kanssa kauneimmalta näyttää kulmaväri, joka on lähellä hiusten sävyä: neutraali ruskea tai tuhkanruskea. Oppitunti varoittaa punaruskeasta, jos hiuksissa ei ole punertavaa sävyä. Kulmissa näkyvä punerrus, jota hiuksissa ei ole, näyttää irralliselta, varsinkin päivänvalossa." },
        { img: { src: img("toc-nau-may-nau-trung-tinh"), alt: "Nuori nainen, jolla on laineikkaat kastanjanruskeat hiukset ja hiusten sävyä lähellä olevat neutraalin ruskeiksi värjätyt kulmat, harmaa tausta", caption: "Ruskeat hiukset, neutraalin ruskeat kulmat lähellä hiusten sävyä." } },
        { h3: "Vaalennetut hiukset: taupe tai vaalea tuhka" },
        { p: "Vaalennetuille ja platinanvaaleille hiuksille sopii taupe tai vaalea tuhka, sävyn tai kaksi hiuksia tummempi. Hiusten vaaleiksi jätetyt kulmat katoavat kasvoista lähes kokonaan. Liian tummat tai lämpimät kulmat taas irtoavat kasvoista ja näyttävät piirretyiltä." },
        { img: { src: img("toc-tay-sang-may-nau-taupe"), alt: "Nuori nainen, jolla on platinanvaaleat hiukset ja hyvin vaalea iho, kulmat värjätty pehmeän taupen sävyisiksi hieman hiuksia tummemmiksi, harmaa tausta", caption: "Vaalennetut hiukset, pehmeä taupe sävyn tai kaksi tummempana." } },
      ],
    },
    {
      id: "nopea-saanto",
      title: "Nopea sääntö ja muutama erikoistapaus",
      blocks: [
        { p: "Oppitunnin sääntö on helppo muistaa: **tummat hiukset, kulmat vähän vaaleammat; vaaleat hiukset, kulmat vähän tummemmat.** Jos et sovi siististi mihinkään kolmesta ryhmästä, kerro kulmastylistille nämä:" },
        {
          ul: [
            "**Värjätyt hiukset ja näkyvä tyvikasvu:** kerro, aiotko pitää nykyisen värin vai kasvattaa omaa väriä, koska kulmien pitää sopia niihin hiuksiin, jotka sinulla on seuraavien viikkojen aikana.",
            "**Harmaita karvoja kulmissa:** väri sulauttaa ne joukkoon, ja hieman vaaleampi sävy antaa yleensä pehmeämmän lopputuloksen.",
            "**Luonnostaan punaiset tai kuparinruskeat hiukset:** silloin lämmin tai hieman punertava ruskea voi toimia, koska se poimii hiusten punasävyn.",
            "**Näyttävämpi vai luonnollisempi:** kulmastylisti voi säätää puoli sävyä ylös tai alas saman värisävyn sisällä.",
          ],
        },
        { p: "Värjäykseen kuuluu yleensä muotoilu, ja moni yhdistää sen kulmien laminointiin. [Kulmien laminointi, värjäys vai pysyvä meikki](lesson:brow-lami-tint-phun) vertailee kolmea vaihtoehtoa, ja [näin kulmien laminointi pysyy kauniina](lesson:giu-nep-brow-lamination) kertoo jälkihoidosta." },
      ],
    },
    {
      id: "turvallinen-varjays",
      title: "Kulmien värjäys turvallisesti",
      blocks: [
        { p: "Kulmaväri on kemiallinen aine, jota käytetään aivan silmien lähellä, joten muutama sääntö pätee aina:" },
        {
          ol: [
            "Tee allergiatesti ennen ensimmäistä värjäystä tai kun tuote vaihtuu, valmistajan ohjeiden mukaan. Jos testikohta punoittaa, kutisee, turpoaa tai kirvelee, värjäystä ei tehdä.",
            "Silmien lähellä käytetään vain ripsille ja kulmille tarkoitettuja tuotteita. Hiusväriä ei käytetä silmien ympärillä.",
            "Kerro kulmastylistille, jos kulmien ympäryksen iho on ärtynyt tai rikki tai jos olet joskus reagoinut väriin.",
          ],
        },
        { note: "Jos kulmien tai silmien ympäryksen iho punoittaa, turpoaa, kutisee voimakkaasti tai kirvelee värjäyksen jälkeen, huuhtele vedellä ja hakeudu lääkäriin. Lisää reaktion merkeistä artikkelissa [allergia geelilakalle, ripsiliimalle ja värille](lesson:di-ung-hoa-chat).", kind: "warn", title: "Jos tulee reaktio" },
        { p: "Etkö ole varma, mikä sävy sopii sinulle? Moja Beautyssa kulmastylisti katsoo hiuksesi, kulmasi ja ihosi ja ehdottaa sävyä muotoilun yhteydessä. Voit [varata ajan Moja Beautyyn](/b/moja-beauty) VaraaAissa: valitse palvelu, valitse aika, valmis." },
      ],
    },
  ],
  faq: [
    {
      q: "Mikä kulmaväri sopii mustille hiuksille?",
      a: "Tummanruskea tai tumma tuhkanruskea, hieman hiuksia vaaleampi. Sysimustat kulmat tekevät ilmeestä helposti tiukan ja kovan.",
    },
    {
      q: "Minkä kulmavärin valitsen ruskeille hiuksille?",
      a: "Neutraalin ruskean tai tuhkanruskean, lähellä hiusten sävyä. Vältä punaruskeaa, jos hiuksissasi ei ole punertavaa, koska kulmat näyttävät silloin irrallisilta.",
    },
    {
      q: "Mikä kulmaväri sopii vaalennetuille tai platinanvaaleille hiuksille?",
      a: "Taupe tai vaalea tuhka, sävyn tai kaksi hiuksia tummempi. Liian tumma tai lämmin sävy saa kulmat irtoamaan kasvoista.",
    },
    {
      q: "Onko kulmavärin valintaan helppoa muistisääntöä?",
      a: "On: tummat hiukset, kulmat vähän hiuksia vaaleammat; vaaleat hiukset, kulmat vähän tummemmat.",
    },
    {
      q: "Tarvitaanko allergiatesti ennen kulmien värjäystä?",
      a: "Kyllä, ennen ensimmäistä värjäystä tai kun tuote vaihtuu, värin valmistajan ohjeen mukaan. Jos testikohta punoittaa, kutisee, turpoaa tai kirvelee, jätä värjäys väliin, ja kysy lääkäriltä, jos olet huolissasi.",
    },
  ],
  related: ["brow-lami-tint-phun", "giu-nep-brow-lamination", "di-ung-hoa-chat", "combo-4-dip"],
};

export default article;
