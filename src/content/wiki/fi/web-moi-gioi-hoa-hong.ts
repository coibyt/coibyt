import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi-hoa-hong/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "liidien-jako-ja-valityspalkkion-laskeminen",
  lesson: "web-moi-gioi-hoa-hong",
  category: "website",
  title: "Liidien jako ja välityspalkkion laskeminen automaattisesti: vuorojako, kaupat, palkkion jako ja henkilöstö",
  metaTitle: "Liidien jako ja välityspalkkion laskeminen automaattisesti",
  metaDescription:
    "Näin liidit jaetaan myyjille vuorotellen, siirtyvät toiselle 15 minuutin jälkeen, kauppa luodaan ja palkkio jaetaan 20/40/5/35. Henkilöstö lisätään linkillä.",
  keyword: "välityspalkkion laskeminen",
  keywords: [
    "liidien jako kiinteistönvälittäjille",
    "välityspalkkion jakaminen",
    "välitystoimiston asiakashallinta",
    "hankkijan ja myyjän palkkio-osuus",
    "välitystoimiston henkilöstön hallinta",
  ],
  excerpt: "Numeronsa jättänyt asiakas jaetaan vuorotellen myyjille, ja jos 15 minuutissa ei soiteta, liidi siirtyy seuraavalle. Kun kauppa on tehty, palkkio jakautuu itsestään hankkijalle, myyjälle, tiimin vetäjälle ja toimistolle.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("van-phong-cong-ty-moi-gioi-bat-dong-san", 1200, 675),
    alt: "Kiinteistönvälitystoimisto, jossa työntekijät istuvat tietokoneiden ääressä ja lasiseinän takana näkyy korkeita rakennuksia",
  },
  takeaways: [
    "Sivuilla numeronsa jättäneet asiakkaat **jaetaan vuorotellen** jokaiselle työssä olevalle myyjälle.",
    "Jos kukaan ei paina soittopainiketta **15 minuutissa**, liidi **siirtyy itsestään** seuraavalle.",
    "Kun kauppa syntyy, esihenkilö luo **kaupan**. Toimiston saama palkkio jaetaan **20 % hankkijalle, 40 % myyjälle, 5 % tiimin vetäjälle ja 35 % toimistolle**.",
    "Palkkiolla on kolme tilaa: **Käsiraha · odottaa**, **Ansaittu** ja **Maksettu**. Jokainen myyjä näkee vain oman osuutensa.",
    "Toimitusjohtaja muuttaa jakoa, bonuksia ja liidien siirtoaikaa sekä lisää henkilöitä kohdassa **Asetukset**.",
  ],
  intro: [
    "Kaksi asiaa, jotka rikkovat välitystoimiston yhteishengen nopeimmin, ovat liidien jakaminen ja palkkioiden laskeminen. Jos verkosta tulleelle asiakkaalle ei soiteta takaisin, asiakas menetetään. Jos asiakkaat kasautuvat muutamalle, muut lähtevät. Ja kun välityspalkkion laskeminen tehdään käsin, joku kyselee aina kuun lopussa. VaraaAin välitystoimiston pohja hoitaa molemmat selkeillä säännöillä, jotka kaikki näkevät.",
    "Tämä artikkeli käy läpi henkilökunnan osion välilehdet **Liidit**, **Palkkiot** ja **Asetukset**. Kuvakaappaukset ovat demosta [An Cu Realty](/estate/agency/an-cu-realty/team), joten summat ovat Vietnamin dongeina. Jos et ole vielä nähnyt kokonaiskuvaa, lue ensin artikkeli [kiinteistönvälitystoimiston verkkosivut](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "chia-khach",
      title: "Liidit jaetaan vuorotellen jokaiselle myyjälle",
      blocks: [
        { p: "Kun asiakas lähettää sivuilla **Varaa näyttö** -lomakkeen, järjestelmä valitsee saajan heti: työssä olevista myyjistä ja tiimin vetäjistä liidin saa se, joka on **odottanut pisimpään edellisestä liidistä**. Näin vuoro kiertää, ja liidit jakautuvat tasaisesti ilman, että kenenkään tarvitsee istua jakamassa niitä." },
        { p: "Saaja näkee liidin **Tänään**-välilehden kohdassa **Uudet liidit soitettavana** sekä välilehdellä **Liidit**. Jokaisesta liidistä näkyy nimi, puhelinnumero, lähde (Verkko, Facebook, Zalo, Suositus, Toimistolla), kohde, josta asiakas on kiinnostunut, ja asiakkaan tarve." },
        { img: { ...img("moi-gioi-khach-duoc-chia"), alt: "Liidit-välilehti, jossa suodattimet omille ja kaikille liideille, verkosta tullut asiakas My kiinnostunut kohteesta AC110, tila Soittamatta ja painikkeet soittamiseen, tilan vaihtoon ja siirtoon", caption: "Jokaisella liidillä on lähde, kiinnostava kohde, vastaava henkilö ja soittopainike. Kuvassa vietnaminkielinen näkymä." } },
        { p: "Myyjä painaa **”Soita liidille”**, ja puhelu avautuu. Siitä hetkestä liidi kuuluu tälle myyjälle. Puhelun jälkeen hän painaa **”Vaihda tila”**: Soitettu, Näytöllä, Kauppa tai Menetetty." },
        { p: "Jos asiakas tulee Facebookista, viestisovelluksesta, tuttavan suosituksesta tai suoraan toimistolle, myyjä painaa **”Lisää liidi”** ja syöttää tiedot käsin. Näin jokainen asiakas on järjestelmässä eikä vain yhden ihmisen puhelimessa." },
      ],
    },
    {
      id: "chuyen-sau-15-phut",
      title: "Ei soittoa 15 minuutissa: liidi siirtyy toiselle",
      blocks: [
        { p: "Kodin ostaja kysyy yleensä monesta toimistosta yhtä aikaa, ja usein valituksi tulee se, joka soittaa ensin. Siksi jokaisessa uudessa liidissä näkyy rivi **”… min ennen siirtoa toiselle”**. Jos saaja ei ole painanut ”Soita liidille” 15 minuutin kuluessa, liidi siirtyy itsestään listan seuraavalle." },
        { p: "Tiimin vetäjä ja toimitusjohtaja näkevät **Kaikki liidit** ja voivat milloin tahansa siirtää liidin toiselle **”Anna”**-painikkeella, esimerkiksi kun myyjä on lomalla." },
        { note: "Myyjän kannattaa ottaa ilmoitukset käyttöön ja pitää henkilökunnan osio puhelimen aloitusnäytöllä. 15 minuuttia kuluu nopeasti, kun on samaan aikaan näyttämässä kohdetta toiselle asiakkaalle.", kind: "tip", title: "Älä anna liidin siirtyä" },
        { p: "Toimitusjohtaja muuttaa minuuttimäärää kohdassa **Asetukset**, kentässä **”Siirrä liidi, jos ei soitettu (min)”**." },
      ],
    },
    {
      id: "tao-giao-dich",
      title: "Kaupan päättäminen ja kaupan luominen",
      blocks: [
        { p: "Kun asiakas maksaa käsirahan, tiimin vetäjä tai toimitusjohtaja avaa kohteen henkilökunnan osiossa ja painaa **”Päätä kauppa”**. Täytettävät tiedot:" },
        {
          ul: [
            "**Kauppahinta (VND)**. Toimiston saama palkkio lasketaan automaattisesti: kauppahinta kerrottuna omistajan maksamalla palkkioprosentilla, joka kirjattiin kohdetta lisättäessä.",
            "**Myyjä**: myyjä, joka näytti kohteen asiakkaalle ja teki kaupan.",
            "**Ostajan nimi**, ja valitse **Liidistä**, jos asiakas tuli Liidit-välilehdeltä.",
          ],
        },
        { p: "Paina **”Luo kauppa”**. Järjestelmä laskee heti jokaisen osuuden, kirjaa kaupan tilaan **Käsiraha · odottaa** ja muuttaa kohteen tilaksi **Käsiraha maksettu**, jotta kukaan ei enää vie muita asiakkaita katsomaan sitä." },
      ],
    },
    {
      id: "chia-hoa-hong",
      title: "Näin välityspalkkio lasketaan: 20/40/5/35",
      blocks: [
        { p: "Toimiston saama palkkio jaetaan neljään osaan toimitusjohtajan asettaman jaon mukaan. Oletuksena:" },
        {
          table: {
            head: ["Osuus", "Prosentti", "Esimerkki: kohde 9,5 mrd VND, palkkio 190 milj. VND"],
            rows: [
              ["Hankkija", "20 %", "38 milj. VND"],
              ["Myyjä", "40 %", "76 milj. VND"],
              ["Myyjän tiimin vetäjä", "5 %", "9,5 milj. VND"],
              ["Toimisto", "35 %", "66,5 milj. VND"],
            ],
          },
        },
        { p: "Jos sama henkilö sekä hankki että myi kohteen, hän saa molemmat osuudet. Jos tiimillä ei ole vetäjää, vetäjän osuus menee toimistolle." },
        { img: { ...img("moi-gioi-hoa-hong"), alt: "Toimitusjohtajan Palkkiot-välilehti: odottaa yhteensä 210 milj. VND, ansaittu 312 milj. VND, maksettu 0 ja kaupan AC103 jako hankkijalle, myyjälle, tiimin vetäjälle ja toimistolle", caption: "Toimitusjohtaja näkee kaikki kaupat ja jokaisen osuuden." } },
        { p: "Kauppa kulkee kolmen tilan läpi, ja toimitusjohtaja siirtää sitä painikkeilla:" },
        {
          ol: [
            "**Käsiraha · odottaa**: asiakas on maksanut käsirahan, mutta palkkio ei ole vielä tullut.",
            "**Ansaittu**: paina **”Kauppakirja & palkkio saatu”**, kun toimisto on saanut palkkion.",
            "**Maksettu**: paina **”Maksettu henkilökunnalle”**, kun palkkiot on maksettu.",
          ],
        },
        { p: "Jokainen myyjä näkee vain **Omat palkkiot**: odottavat, ansaitut ja maksetut yhteensä sekä jokaisen kaupan, jossa hänellä on osuus. **Tänään**-välilehdellä näkyy tämän kuun palkkiot yhteensä ja **Kuukauden kärki** lisättyjen kohteiden ja tehtyjen kauppojen mukaan." },
        { img: { ...img("moi-gioi-hoa-hong-nhan-vien"), alt: "Myyjän Omat palkkiot -näkymä: ansaittu 125 milj. VND ja kauppa AC109, jossa myyjän osuus 124,8 milj. VND on lihavoitu", caption: "Myyjä näkee oman osuutensa lihavoituna." } },
      ],
    },
    {
      id: "cai-dat",
      title: "Palkkioiden ja sääntöjen asetukset",
      blocks: [
        { p: "Vain toimitusjohtaja näkee välilehden **Asetukset**. Siellä ovat:" },
        {
          ul: [
            "**Palkkion jako (% toimiston palkkiosta)**: neljä prosenttikenttää, joiden summan pitää olla 100 %.",
            "**Bonus hyväksytystä kohteesta (VND)**, oletuksena 100 000.",
            "**Oletusvaraus (kk)**, oletuksena 3.",
            "**Siirrä liidi, jos ei soitettu (min)**, oletuksena 15.",
            "**Piilota kohde, jos omistajalle ei soitettu (pv)**, oletuksena 30.",
          ],
        },
        { img: { ...img("moi-gioi-cai-dat-hoa-hong"), alt: "Palkkiot ja säännöt -asetukset: neljä jakokenttää 20, 40, 5 ja 35 prosenttia, yhteensä 100 prosenttia, bonus 100 000 VND kohteelta ja 3 kuukauden varaus", caption: "Toimitusjohtaja asettaa palkkion jaon ja säännöt." } },
        { note: "Jaon muutos koskee vain tallennuksen jälkeen luotuja kauppoja. Vanhojen kauppojen jo lasketut summat pysyvät ennallaan, joten kenenkään palkkio ei muutu kaupan jälkeen.", kind: "info" },
      ],
    },
    {
      id: "them-nhan-vien",
      title: "Henkilöiden lisääminen kutsulinkillä",
      blocks: [
        { p: "**Asetukset**-välilehden lopussa on luettelo **Henkilöstö**. Toimitusjohtaja painaa **”Lisää henkilö”** ja antaa nimen, puhelinnumeron, roolin (toimitusjohtaja, tiimin vetäjä tai myyjä) ja tiimin." },
        { img: { ...img("moi-gioi-them-nhan-vien"), alt: "Henkilöstöluettelo, jossa henkilön lisäyspainike, toimitusjohtaja Tran Minh Quan, tiimin vetäjä Le Thu Ha ja myyjä Pham Van Tai sekä käytöstä poiston painike", caption: "Henkilöstöluettelo Asetukset-välilehdellä." } },
        { p: "Järjestelmä luo henkilökohtaisen **kutsulinkin**. Paina **”Kopioi”** ja lähetä linkki viestisovelluksella. Työntekijä kirjautuu VaraaAihin, avaa linkin ja painaa **”Liity”**, niin hän pääsee henkilökunnan osioon. Jokaisen linkin voi käyttää vain kerran. Luettelosta näkee, kuka on **Liittynyt** ja kuka **Ei liittynyt**." },
        { p: "Kun työntekijä lopettaa, paina **”Poista käytöstä”**. Hän ei enää pääse sisään eikä saa uusia liidejä, mutta hänen lisäämänsä kohteet ja kauppahistoria jäävät toimistolle. Paina **”Palauta”**, jos hän palaa töihin." },
      ],
    },
  ],
  howTo: {
    title: "Uuden toimiston asetukset 10 minuutissa",
    steps: [
      { name: "Avaa Asetukset", text: "Kirjaudu sisään toimitusjohtajana ja paina välilehteä Asetukset." },
      { name: "Aseta palkkion jako", text: "Anna prosentit hankkijalle, myyjälle, tiimin vetäjälle ja toimistolle niin, että summa on 100 %." },
      { name: "Aseta säännöt", text: "Bonus kohteelta, varauksen pituus, liidin siirtoaika minuutteina ja kohteen piilotus päivinä. Paina Tallenna." },
      { name: "Lisää henkilöt", text: "Paina Lisää henkilö ja anna nimi, puhelinnumero, rooli ja tiimi." },
      { name: "Lähetä kutsulinkit", text: "Paina Kopioi ja lähetä linkki jokaiselle henkilölle viestisovelluksella." },
      { name: "Tarkista", text: "Odota, että luettelossa lukee Liittynyt, ja lähetä sitten sivuilla testipyyntö näytöstä nähdäksesi, että liidi jaetaan." },
    ],
  },
  faq: [
    { q: "Onko jako 20/40/5/35 pakollinen?", a: "Ei ole. Se on oletus. Toimitusjohtaja muuttaa sen kohdassa Asetukset, kunhan summa on 100 %." },
    { q: "Kuka voi luoda kaupan?", a: "Tiimin vetäjä ja toimitusjohtaja. Vain toimitusjohtaja siirtää kaupan tiloihin Ansaittu ja Maksettu." },
    { q: "Näkeekö myyjä muiden palkkiot?", a: "Ei näe. Myyjä näkee vain kaupat, joissa hänellä on osuus. Toimitusjohtaja näkee kaikki." },
    { q: "Saako toimitusjohtaja liidejä?", a: "Ei saa. Liidit jaetaan vain työssä oleville myyjille ja tiimin vetäjille." },
    { q: "Mitä teen, jos työntekijä kadottaa kutsulinkin?", a: "Toimitusjohtaja kopioi linkin uudelleen henkilöstöluettelosta niin kauan kuin henkilö ei ole vielä liittynyt." },
    { q: "Siirtyykö myyjän itse lisäämä liidi 15 minuutin jälkeen?", a: "Myyjän itse lisäämä liidi kuuluu lisääjälle. Hänen täytyy silti painaa ”Soita liidille” 15 minuutin kuluessa, muuten liidi siirtyy kuten verkosta tullut liidi. Esihenkilön lisäämät liidit jaetaan vuorotellen." },
  ],
  related: ["web-moi-gioi", "web-moi-gioi-nhap-can"],
};

export default article;
