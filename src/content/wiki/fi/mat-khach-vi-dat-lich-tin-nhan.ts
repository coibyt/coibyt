import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mat-khach-vi-dat-lich-tin-nhan/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "ajanvaraus-viesteilla-montako-asiakasta-menetat",
  lesson: "mat-khach-vi-dat-lich-tin-nhan",
  category: "salon",
  title: "Ajanvaraus viesteillä: montako asiakasta salonki menettää huomaamatta?",
  metaTitle: "Ajanvaraus viesteillä: montako asiakasta menetät?",
  metaDescription:
    "Ajanvaraus viesteillä johtaa myöhäisiin vastauksiin, päällekkäisiin aikoihin ja unohduksiin. Laske yhden viikon menetykset ja korjaa kolme vuotokohtaa.",
  keyword: "ajanvaraus viesteillä",
  keywords: ["ajanvaraus WhatsApp salonki", "päällekkäiset ajanvaraukset", "asiakas unohti ajan", "sähköinen ajanvaraus kynsistudio", "ajanvarauskalenteri kauneushoitola", "muistutusviesti asiakkaalle"],
  excerpt: "Asiakas, joka ei saa vastausta, ei valita. Hän varaa muualta. Laske yksi viikko, niin näet, paljonko hitaat vastaukset maksavat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-mat-khach-vi-dat-lich-tin-nhan"),
    alt: "Piirroskuva: vasemmalla stressaantunut omistaja puhelin kädessä, oikealla sama omistaja tekemässä asiakkaan kynsiä",
  },
  takeaways: [
    "Asiakkaita katoaa kolmessa kohdassa: **myöhäinen vastaus, päällekkäinen aika ja unohtunut käynti**.",
    "Videon esimerkissä 5 + 1 + 2 = **8 asiakasta viikossa**, 32 kuukaudessa, yhteensä 1 600 euroa.",
    "Kukaan ei valita, joten menetyksen huomaa vain laskemalla.",
    "Korjaa asia **yhdellä kalenterilla**, **nettivarauksella** ja **muistutuksella päivää ennen**.",
    "Viestit sopivat jutteluun. Varaukset kuuluvat oikeaan kalenteriin.",
  ],
  intro: [
    "Ajanvaraus viesteillä on monelle pienelle salongille luonteva alku. Osa kirjoittaa WhatsAppissa, osa Facebookissa, muutama soittaa, ja kaikki päätyy vihkoon. Se toimii, joten kukaan ei epäile sen vievän asiakkaita. Niin ajatteli Hannakin, kunnes hän laski yhden viikon.",
    "Artikkeli liittyy videotuntiin ”Ajanvaraus viesteillä: montako asiakasta menetät?” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna on kuvitteellinen hahmo, ja luvut ovat esimerkkejä. Omat lukusi voivat olla pienempiä tai suurempia, ja alempana on ohje niiden laskemiseen.",
  ],
  sections: [
    {
      id: "yksi-viikko",
      title: "Yksi viikko Hannan salongissa",
      blocks: [
        { h3: "Myöhäinen vastaus: viisi asiakasta" },
        { p: "On tiistai, Hanna tekee kynsiä, ja puhelin värisee koko ajan. Kolme asiakasta kysyy aikaa melkein yhtä aikaa. Hannan kädet ovat viilauspölyssä ja edessä istuu asiakas, joten hän ei voi alkaa kirjoittaa." },
        { img: { src: img("fi/tin-nhan-don-dap"), alt: "Kolme viestiä puhelimessa: asiakas 1 kysyy vapaata aikaa tälle päivälle, asiakas 2 kysyy kello 16:ta, asiakas 3 kirjoittaa huhuu", caption: "Kolme kysyy samaan aikaan, kun molemmat kädet ovat varattuja.", w: 900, h: 980 } },
        { p: "Hän vastaa kahden tunnin päästä. ”Varasin jo toisesta paikasta”, asiakas kirjoittaa. Asiakas ei ole vihainen. Hän tarvitsi ajan, ja toinen salonki ehti vastata ensin. Viikon aikana näin käy viisi kertaa." },
        { h3: "Päällekkäinen aika: yksi lähtee pois" },
        { p: "Lauantaina kaksi asiakasta tulee kello kahdeksi. Näin käy helposti: toinen varaus on vihossa, toiselle luvattiin aika puhelimessa, eikä sitä kirjoitettu ylös. Yksi istuu tuoliin, toinen kävelee ulos." },
        { h3: "Unohtunut aika: kaksi tyhjää tuolia" },
        { p: "Kaksi muuta unohtaa tulla, koska kukaan ei muistuttanut. Nuo tunnit olisi voinut antaa niille, jotka kysyivät aikaa tiistaina." },
      ],
    },
    {
      id: "yhteensa",
      title: "Kahdeksan asiakasta viikossa, 1 600 euroa kuussa",
      blocks: [
        { img: { src: img("fi/tam-khach-mot-tuan"), alt: "Laskelma 5 + 1 + 2 on 8 asiakasta viikossa eli 32 asiakasta kuussa, merkitty esimerkiksi", caption: "Kolmesta pienestä vuodosta tulee 32 asiakasta kuussa.", w: 900, h: 980 } },
        {
          table: {
            head: ["Syy", "Viikossa", "Kuussa (4 viikkoa)", "50 € asiakkaalta"],
            rows: [
              ["Myöhäinen vastaus", "5", "20", "1 000 €"],
              ["Päällekkäinen aika", "1", "4", "200 €"],
              ["Unohtunut aika", "2", "8", "400 €"],
              ["Yhteensä", "8", "32", "1 600 €"],
            ],
          },
        },
        { p: "Taulukosta näkee myös, mistä kannattaa aloittaa. Myöhäiset vastaukset ovat yli puolet menetyksestä. Luku on myyntiä eikä voittoa, sillä tarvikkeitakin säästyy. Vuokra on silti sama, istui tuolissa joku tai ei." },
        { img: { src: img("fi/tien-mat-trong-im-lang"), alt: "Laskelma 32 kertaa 50 euroa on 1 600 euroa, katoaa hiljaa, esimerkki yhdestä kuukaudesta", caption: "32 asiakasta × 50 € = 1 600 €.", w: 900, h: 980 } },
        { p: "Miksi kukaan ei huomaa? Kynsiin pettynyt asiakas lähettää viestin. Ilman vastausta jäänyt ei lähetä mitään. Vihossa ei ole riviä ”tänään meni yksi”." },
      ],
    },
    {
      id: "kolme-korjausta",
      title: "Kolme korjausta, yksi jokaiseen vuotoon",
      blocks: [
        { img: { src: img("fi/ba-cho-sua"), alt: "Kolme korjausta: varaukset yhdessä paikassa, asiakas valitsee ajan eikä odota vastausta, muistutus päivää ennen vähentää unohduksia", caption: "Jokainen korjaus tukkii yhden vuodon.", w: 900, h: 980 } },
        { h3: "1. Kaikki varaukset yhteen paikkaan" },
        { p: "Asiakas saa kysyä missä haluaa, mutta varaus kirjataan aina samaan kalenteriin. Kirjaa se puhelun aikana, älä sen jälkeen. Kun koko tiimi katsoo samaa kalenteria, kukaan ei lupaa jo varattua aikaa." },
        { h3: "2. Asiakas valitsee itse vapaan ajan" },
        { p: "Tämä tukkii suurimman vuodon. Asiakas avaa varaussivun, näkee vapaat ajat ja valitsee sopivan. Sinun ei tarvitse laskea viilaa kädestä, ja varaus onnistuu myös yöllä." },
        { h3: "3. Muistutus päivää ennen" },
        { p: "Muistutus auttaa asiakasta muistamaan. Jos hänelle tulee este, sinulla on vielä päivä aikaa antaa paikka toiselle. Viime hetken peruutuksiin tarvitaan muita keinoja, ja niistä kerrotaan artikkelissa [milloin pyytää ennakkomaksu](lesson:dat-coc-giu-lich)." },
        { p: "Maksuton VaraaAi hoitaa kaikki kolme. Asiakas varaa netissä mihin aikaan tahansa, jokaisella tekijällä on oma sarake [varauskalenterissa](lesson:lich-hen), ja asiakas, jonka sähköposti on tiedossa, saa sähköpostimuistutuksen ennen käyntiä. Puhelinvaraukset lisäät itse samaan kalenteriin." },
      ],
    },
    {
      id: "valmiit-viestit",
      title: "Valmiit viestit, jotka voit tallentaa",
      blocks: [
        { p: "WhatsAppista ei tarvitse luopua. Asiakkaat lähettävät yhä kuvia ja kyselevät malleista. Vain ajan varaaminen siirtyy kalenteriin. Tallenna nämä pikavastauksiksi:" },
        {
          table: {
            head: ["Milloin", "Viesti"],
            rows: [
              ["Kädet ovat varattuja", "”Minulla on nyt asiakas. Täältä näet vapaat ajat ja voit varata heti: [linkki]”"],
              ["Vakioasiakas haluaa kirjoittaa", "”Merkitsin sinulle torstain klo 15, tekijänä Lina, geelilakkaus. Menikö oikein?”"],
              ["Päivää ennen", "”Nähdään huomenna klo 14! Jos tuli este, kerro tänään, niin etsitään uusi aika.”"],
              ["Sattui päällekkäisyys", "”Varasin vahingossa kaksi samalle ajalle, anteeksi. Sopiiko kahvi ja puolen tunnin odotus vai toinen aika tänään?”"],
            ],
          },
        },
        { note: "Lisää Facebookiin ja WhatsAppiin automaattinen vastaus, jossa on varauslinkki. Silloin myös kymmeneltä illalla kirjoittava pääsee varaamaan heti.", kind: "tip", title: "Linkki sinne, missä asiakas kirjoittaa" },
        { p: "Mistä linkin saa ja mihin se kannattaa laittaa, selviää artikkelista [varauslinkin jakaminen](lesson:chia-se-link)." },
        { p: "Entä asiakkaat, jotka eivät halua varata netissä? Anna heidän soittaa. Avaa kalenteri puhelun aikana, kirjaa käynti ja toista lopuksi päivä, kellonaika, palvelu ja tekijä." },
      ],
    },
  ],
  howTo: {
    title: "Laske yksi viikko omassa salongissasi",
    id: "laske-yksi-viikko",
    after: "yhteensa",
    lead: "Teippaa paperi tiskin viereen. Koko tiimi merkitsee siihen seitsemän päivän ajan.",
    steps: [
      { name: "Piirrä kolme saraketta", text: "Myöhäinen vastaus, päällekkäinen aika ja unohtunut käynti." },
      { name: "Tee viiva jokaisesta menetyksestä", text: "Ensimmäiseen sarakkeeseen kuuluu ”varasin jo muualta” tai hiljaisuus myöhäisen vastauksesi jälkeen. Toiseen kuuluu pois lähtenyt asiakas ja kolmanteen se, joka ei tullut." },
      { name: "Laske yhteen ja kerro neljällä", text: "Saat karkean kuukausiluvun. Videossa se on 8 × 4 = 32." },
      { name: "Kerro keskihinnallasi", text: "Käytä oman salonkisi hintaa ja kirjoita summa isolla paperin alareunaan." },
      { name: "Korjaa ensin pisin sarake", text: "Laske uusi viikko kuukauden päästä ja vertaa." },
    ],
  },
  faq: [
    { q: "Mitä vikaa on WhatsApp-varauksissa?", a: "Jutteluun WhatsApp sopii hyvin. Kalenterina se vaatii vapaat kädet, hajottaa varaukset moneen paikkaan eikä muistuta ketään. Juuri näissä kolmessa kohdassa asiakkaita katoaa." },
    { q: "Miten vältän päällekkäiset varaukset?", a: "Käytä yhtä kalenteria, kirjaa varaus heti ja pidä huoli, että koko tiimi katsoo samaa näkymää. Nettivarauksessa varattua aikaa ei tarjota seuraavalle asiakkaalle." },
    { q: "Milloin asiakasta kannattaa muistuttaa?", a: "Video ehdottaa päivää ennen. Asiakas muistaa ajan vielä seuraavana aamuna, ja jos hän peruu, sinulla on päivä aikaa täyttää tuoli." },
    { q: "Työskentelen yksin. Tarvitsenko nettivarausta?", a: "Yksin työskennellessä vastaukset myöhästyvät helpommin, koska kukaan muu ei voi vastata. Laske ensin yksi viikko. Jos ”varasin jo muualta” toistuu, nettivarausta kannattaa kokeilla." },
    { q: "Voinko saada takaisin asiakkaan, jolle vastasin myöhässä?", a: "Lähetä yksi ystävällinen viesti: ”Anteeksi, että vastaus viipyi. Tästä linkistä saat ajan heti.” Hän ei ehkä palaa, mutta tietää ainakin, ettei ensi kerralla tarvitse odottaa." },
  ],
  related: ["dat-coc-giu-lich", "tiem-vang-tim-tren-google", "lich-hen", "chia-se-link"],
};

export default article;
