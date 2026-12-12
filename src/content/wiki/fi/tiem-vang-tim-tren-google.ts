import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tiem-vang-tim-tren-google/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "salongin-nakyvyys-googlessa-loytyyko-kynsistudio",
  lesson: "tiem-vang-tim-tren-google",
  category: "marketing",
  title: "Salongissa on hiljaista: löytyykö kynsistudiosi Googlesta?",
  metaTitle: "Salongin näkyvyys Googlessa: löytävätkö asiakkaat?",
  metaDescription:
    "Salongin näkyvyys Googlessa ratkaisee, löytääkö uusi asiakas sinut. Tee viiden minuutin testi, tarkista kolme asiaa ja korjaa kuvat, hinnasto ja ajanvaraus.",
  keyword: "salongin näkyvyys Googlessa",
  keywords: ["kynsistudio lähellä", "lisää asiakkaita kynsistudioon", "kauneushoitola Google Maps", "Google-yritysprofiili salonki", "ajanvaraus netissä kynsistudio", "salongissa hiljaista"],
  excerpt: "Uusi asiakas etsii salongin ensin puhelimella. Viiden minuutin testi kertoo, löytääkö hän sinut vai naapurin.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-tiem-vang-tim-tren-google"),
    alt: "Piirroskuva: vasemmalla salongin omistaja pitelee päätään ja katsoo puhelinta, oikealla asiakas puhelin kädessä",
  },
  takeaways: [
    "Mene ulos, hae **”kynsistudio lähellä”** ja katso, löytyykö oma salonkisi.",
    "Tarkista kolme asiaa: **löytyykö salonki**, **näkyykö hinta** ja **voiko ajan varata kello 22**.",
    "Korjaa yksi asia kerrallaan: oikeat kuvat, selkeä hinnasto ja ajanvaraus netissä.",
    "Sijainti ja hinta ovat tärkeitä, mutta asiakas vertaa vain salonkeja, jotka hän löytää.",
    "Tee tämä ennen muuttoa tai alennuksia. Aikaa kuluu muutama ilta.",
  ],
  intro: [
    "Salongin näkyvyys Googlessa tulee harvalle mieleen, kun kalenteri on tyhjä. Yleensä omistaja miettii, onko sijainti huono tai hinta liian korkea. Muutto maksaa paljon, ja alennus syö katteen. Siksi ennen kumpaakaan kannattaa tehdä pieni testi, joka vie viisi minuuttia eikä maksa mitään.",
    "Artikkeli liittyy videotuntiin ”Salongissa hiljaista? Etsi itsesi Googlesta” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna on kuvitteellinen hahmo, mutta saman testin voit tehdä omassa salongissasi jo tänään.",
  ],
  sections: [
    {
      id: "hae-kuin-uusi-asiakas",
      title: "Hae ”kynsistudio lähellä” kuin uusi asiakas",
      blocks: [
        { p: "Hanna seisoo kadulla oman salonkinsa edessä ja hakee puhelimella ”kynsistudio lähellä”. Esiin tulee muita salonkeja, joilla on kuvat, hinnat ja varausnappi. Hannan salonkia ei näy missään. Saman listan näkee jokainen, joka etsii lähistöltä kynsien tekijää." },
        { img: { src: img("fi/ket-qua-tim-tiem-nail"), alt: "Hakutulokset puhelimessa: kolme muuta salonkia, joilla on kuvia, hinnasto, aukioloajat ja Varaa-nappi, sekä teksti oma salonki puuttuu", caption: "Kolme muuta salonkia löytyy, oma puuttuu.", w: 900, h: 980 } },
        { p: "Uusi asiakas ei kävele salongin ohi. Hän on juuri muuttanut alueelle, tai hänen vanha salonkinsa on lopettanut, tai lauantaina on häät. Hän istuu sohvalla ja etsii puhelimella. Kaunis näyteikkuna ei silloin auta." },
        { note: "Oma puhelimesi tuntee salonkisi, joten tulos voi näyttää todellista paremmalta. Käytä yksityistä selainikkunaa, kävele parin korttelin päähän tai pyydä tuttua, joka ei ole käynyt salongissa, lähettämään sinulle kuvakaappaus.", kind: "tip", title: "Näin saat rehellisen tuloksen" },
        { p: "Älä hae salongin nimellä, sillä uusi asiakas ei tiedä sitä. Kokeile hakuja, joita hän käyttäisi: ”geelikynnet” ja kaupunginosa, ”manikyyri” ja lähin metroasema tai ”kynsistudio auki sunnuntaina”." },
      ],
    },
    {
      id: "kolme-tarkistusta",
      title: "Kolme asiaa, jotka Hanna tarkistaa",
      blocks: [
        { h3: "1. Löytyykö salonki omalta alueelta?" },
        { p: "Jos löytyy, lue tiedot läpi. Onko osoite oikein? Ovatko aukioloajat ajan tasalla? Ovatko kuvat omasta salongistasi? Yksi väärä kellonaika riittää tuomaan asiakkaan lukitun oven taakse, eikä hän välttämättä yritä toista kertaa." },
        { img: { src: img("fi/kiem-tra-tim-co-ra"), alt: "Tarkistuslista löytyykö salonki: osoite alueella, jolta asiakas hakee, ajantasaiset aukioloajat, oikeita kuvia salongista ja kynsimalleista", caption: "Osoite, aukioloajat ja oikeat kuvat.", w: 900, h: 980 } },
        { h3: "2. Näkeekö asiakas hinnan ennen tuloaan?" },
        { p: "Jos hintaa ei ole, moni ei kehtaa kysyä vaan menee muualle. Kun hinta riippuu mallista, kirjoita ”alkaen”. Yksikin luku madaltaa kynnystä astua sisään." },
        { h3: "3. Voiko asiakas varata kymmeneltä illalla?" },
        { p: "Illalla monella on vasta aikaa miettiä kynsiään. Jos ainoa vaihtoehto on puhelinnumero, hän lähettää viestin ja jää odottamaan. Kun vastaat aamulla, hän on ehkä jo varannut muualta." },
        { img: { src: img("fi/dat-lich-luc-10-gio-dem"), alt: "Asiakkaan viesti kello 22, jossa hän kysyy huomiselle vapaata aikaa, ja kysymys odotetaanko aamuun", caption: "Kello on 22. Kuka vastaa hänelle?", w: 900, h: 980 } },
      ],
    },
    {
      id: "yksi-kerrallaan",
      title: "Korjaa yksi asia kerrallaan",
      blocks: [
        { p: "Hanna ei tehnyt kaikkea yhdessä päivässä. Hän laittoi asiat kuntoon yksi kerrallaan." },
        { img: { src: img("fi/ba-thu-lam-lai"), alt: "Hanna laittoi kuntoon: oikeat kuvat kynsimalleista ja tiloista, selkeä hinnasto ja ajanvaraus netissä, varauksia myös yöllä", caption: "Nämä kolme asiaa asiakas haluaa nähdä.", w: 900, h: 980 } },
        {
          table: {
            head: ["Tehtävä", "Nopea tapa", "Valmis, kun"],
            rows: [
              ["Oikeat kuvat", "Päivänvalossa ikkunan lähellä: ulko-ovi, työpöydät ja 5–10 omaa kynsityötä", "Uusi asiakas tunnistaa paikan perille tullessaan"],
              ["Hinnasto", "8–10 varatuinta palvelua, hinta ja kesto", "Kenenkään ei tarvitse kysyä hintaa viestillä"],
              ["Google-yritysprofiili", "Luo tai ota profiili haltuun, vahvista se ja täytä osoite, ajat ja puhelin", "Salongin nimellä löytyvät oikeat tiedot"],
              ["Ajanvaraus netissä", "Avaa varaussivu ja lisää linkki Googleen, Facebookiin ja Instagramiin", "Testivaraus onnistuu keskiyöllä"],
            ],
          },
        },
        { p: "VaraaAissa nämä ovat samalla sivulla, ja käyttö on maksutonta. Kuvat ja esittely lisätään [salongin profiiliin](lesson:ho-so-salon), hinnat tulevat näkyviin [palveluista](lesson:dich-vu), ja asiakas voi varata ajan mihin aikaan tahansa. [Kopioi lopuksi varauslinkki](lesson:chia-se-link) niihin paikkoihin, joista asiakkaat sinua etsivät." },
        { note: "Uusi profiili ei nouse kärkeen yhdessä yössä. Tuloksiin vaikuttaa, missä hakija on ja mitä hän kirjoittaa. Kukaan ei voi luvata ykkössijaa, joten suhtaudu sellaisiin tarjouksiin varoen.", kind: "warn", title: "Pidä odotukset realistisina" },
      ],
    },
    {
      id: "ennen-alennusta",
      title: "Miksi tämä kannattaa tehdä ennen alennusta",
      blocks: [
        { p: "Jos uudet asiakkaat eivät löydä sinua, alennuksen saavat vain ne, jotka maksaisivat täyden hinnankin. Otetaan esimerkki pyöreillä luvuilla: 100 käyntiä kuussa, 60 euroa kerralta, yhteensä 6 000 euroa. Kun alennus on 20 prosenttia, hinta on 48 euroa. Samaan 6 000 euroon tarvitaan silloin 125 käyntiä eli 25 työkertaa lisää. Jos uusia asiakkaita ei tule, menetät 1 200 euroa kuussa." },
        { p: "Kuvat, hinnasto ja varaussivu vievät muutaman illan. Odota joitakin viikkoja, laske uudet asiakkaat ja mieti vasta sitten hintoja tai muuttoa. Alennusten laskemisesta on oma artikkeli: [kannattaako 50 prosentin alennus](lesson:giam-gia-50-co-loi)." },
      ],
    },
    {
      id: "kysy-uudelta-asiakkaalta",
      title: "Kysy jokaiselta uudelta asiakkaalta yksi asia",
      blocks: [
        { p: "Ilman laskemista et tiedä, mikä auttoi. Kun uusi asiakas istuu tuoliin, kysy ja kirjoita vastaus ylös:" },
        { note: "”Mistä löysit meidät?” Merkitse yksi sana: Google, Instagram, ystävä tai ohikulku. Laske vastaukset kuukauden päästä.", kind: "tip", title: "Kysymys uudelle asiakkaalle" },
        {
          ul: [
            "Kukaan ei sano Google: palaa ensimmäiseen tarkistukseen.",
            "Moni tuli ystävän suosituksesta: vakioasiakkaasi pitävät sinusta, joten pyydä heiltä arvostelu.",
            "Sivulla käydään, mutta harva varaa: katso hinnastoa ja varaamisen vaiheita.",
            "Useimmat kulkivat ohi: ikkuna toimii, ja netissä on vielä tilaa kasvaa.",
          ],
        },
        { p: "Tyytyväisten asiakkaiden arvostelut auttavat uutta asiakasta luottamaan. Ohjeet löydät artikkelista [Google-arvostelut](lesson:danh-gia-google)." },
      ],
    },
  ],
  howTo: {
    title: "Viiden minuutin testi",
    id: "viiden-minuutin-testi",
    after: "kolme-tarkistusta",
    lead: "Tarvitset vain puhelimen.",
    steps: [
      { name: "Lähde ulos salongista", text: "Kävele parin korttelin päähän ja avaa yksityinen selainikkuna." },
      { name: "Hae ”kynsistudio lähellä”", text: "Onko salonkisi listalla, ja kuinka monentena? Ota kuvakaappaus, niin voit verrata ensi kuussa." },
      { name: "Avaa oma sivusi ja ensimmäinen tulos", text: "Vertaa kuvia, hintoja, aukioloaikoja ja varaamista. Kirjoita ylös, mitä sinulta puuttuu." },
      { name: "Kokeile varata aika", text: "Esitä asiakasta ja varaa aika huomisillaksi. Missä sinä jumitut, siinä jumittuu asiakaskin." },
      { name: "Valitse yksi korjaus tälle viikolle", text: "Aloita siitä, mikä ärsytti eniten. Loput ehtivät ensi viikolla." },
    ],
  },
  faq: [
    { q: "Salongissa on hiljaista. Mistä aloitan?", a: "Etsi salonkisi puhelimella kuin uusi asiakas. Jos sitä ei löydy, hinnat puuttuvat tai illalla ei voi varata, korjaa ne ensin. Mieti alennuksia ja muuttoa vasta sen jälkeen." },
    { q: "Miksi salonkini ei näy Googlessa?", a: "Salongilla ei ehkä ole Google-yritysprofiilia, profiilia ei ole vahvistettu, osoite on väärin tai tietoja puuttuu. Tulokset vaihtelevat myös hakijan sijainnin ja hakusanojen mukaan." },
    { q: "Kannattaako hinnat näyttää netissä?", a: "Kannattaa. Kilpailija saa hintasi selville yhdellä puhelulla, mutta moni asiakas ei kehtaa kysyä ja valitsee toisen salongin. Jos hinta riippuu mallista, käytä sanaa ”alkaen”." },
    { q: "Voiko syrjäisellä kadulla oleva salonki saada uusia asiakkaita?", a: "Voi, sillä hakija kulkee kartan mukaan. Varmista, että karttamerkki on oikeassa paikassa, lisää kuva ulko-ovesta ja kerro pysäköinnistä tai sisäänkäynnistä." },
    { q: "Riittävätkö puhelimella otetut kuvat?", a: "Riittävät, kun ne ovat aitoja ja valoisia. Pyyhi linssi, kuvaa ikkunan lähellä ja näytä oman tiimisi tekemiä kynsiä. Aito kuva kertoo enemmän kuin netistä haettu täydellinen kuva." },
  ],
  related: ["mat-khach-vi-dat-lich-tin-nhan", "ho-so-salon", "danh-gia-google", "giam-gia-50-co-loi"],
};

export default article;
