import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi-nhap-can/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "fi",
  slug: "myyntikohteiden-hallinta-valittajalle",
  lesson: "web-moi-gioi-nhap-can",
  category: "website",
  title: "Kohteen lisäys ja myyntikohteiden hallinta puhelimella: kuvat, lainhuuto, varaus, hyväksyntä ja soitot omistajalle",
  metaTitle: "Myyntikohteiden hallinta puhelimella välittäjälle",
  metaDescription:
    "Näin lisäät kohteen omistajan luona puhelimella: kuvat, sijainti, lainhuuto, toimeksianto, 3 kuukauden varaus, tuplatarkistus, bonus ja muistutus soittaa.",
  keyword: "myyntikohteiden hallinta",
  keywords: [
    "kiinteistön lisääminen myyntiin",
    "kohdevaraston ohjelma välittäjälle",
    "päällekkäisten kohteiden tarkistus",
    "kohteen varaus hankkijalle",
    "omistajan puhelinnumeron piilotus",
    "hankintabonus myyjälle",
  ],
  excerpt: "Myyjä lisää kohteen omistajan luona, esihenkilö hyväksyy ja maksaa bonuksen, järjestelmä muistuttaa soittamaan omistajalle ja piilottaa kohteen, jota kukaan ei ole päivittänyt.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("nha-pho-4-tang-trong-hem-xe-hoi", 1200, 675),
    alt: "Uusi nelikerroksinen kaupunkitalo autokujan varrella, puu- ja lasijulkisivu ja vihreät kasvit molemmin puolin",
  },
  takeaways: [
    "Myyjä lisää kohteen omistajan luona puhelimella: **vähintään 5 kuvaa talosta**, GPS-sijainti, **lainhuuto molemmin puolin** ja omistajan allekirjoittama **toimeksiantosopimus**.",
    "Kohteen hankkija saa **3 kuukauden varauksen** (muutettavissa kohteittain) ja voi itse **jatkaa varausta**.",
    "Järjestelmä **varoittaa tuplasta**, kun omistajan puhelinnumero, lainhuudon numero tai osoite on sama.",
    "Esihenkilö painaa **Hyväksy ja julkaise**, ja hankkija saa **100 000 VND bonuksen** kohteesta. Toimitusjohtaja voi muuttaa summaa.",
    "Jos omistajalle ei ole soitettu **7 päivään**, kohde näkyy soitettavana. Jos kukaan ei soita **30 päivään**, kohde piilotetaan sivuilta.",
  ],
  intro: [
    "Kohdevarasto on välitystoimiston suurin omaisuus. Monessa toimistossa se on kuitenkin hajallaan myyjien puhelimissa: kuvat viestisovelluksessa, omistajien numerot puhelinluettelossa ja vanhat hinnat Excelissä. Kun myyjä lopettaa, toimisto menettää samalla kohteet. VaraaAin välitystoimiston pohjassa myyntikohteiden hallinta on yhdessä paikassa: jokaisella kohteella on vastuuhenkilö ja historia, ja järjestelmä muistuttaa, kun kohde on unohtumassa.",
    "Tämä artikkeli seuraa yhden kohteen polkua: siitä, kun myyjä istuu omistajan luona, siihen, kun esihenkilö hyväksyy kohteen, se julkaistaan sivuilla ja omistajalle soitetaan säännöllisesti. Kuvakaappaukset ovat demosta [An Cu Realty](/estate/agency/an-cu-realty), joten hinnat ovat Vietnamin dongeina.",
  ],
  sections: [
    {
      id: "nhap-can-moi",
      title: "Lisää uusi kohde suoraan omistajan luona",
      blocks: [
        { p: "Paina henkilökunnan osiossa välilehteä **Lisää**. Sivun yläosassa kerrotaan, paljonko jokaisesta hyväksytystä kohteesta maksetaan bonusta. Myyjä täyttää lomakkeen ylhäältä alas:" },
        {
          ul: [
            "**Tyyppi**: Ostaa tai Vuokrata. **Talotyyppi**: Kaupunkitalo tai Kerrostaloasunto.",
            "**Otsikko**, esimerkiksi ”Nelikerroksinen kaupunkitalo autokujan varrella”.",
            "**Talonro / kerros, Katu, Kaupunginosa ja Piiri**. Paina **”Käytä sijaintiani”**, niin sijainti tallentuu GPS:llä, kun seisot talon luona.",
            "Pinta-ala, kerrokset, makuuhuoneet, kylpyhuoneet, ilmansuunta, julkisivun leveys, katu tai kuja ja paperit.",
          ],
        },
        { img: { ...img("moi-gioi-form-nhap-can"), alt: "Uuden kohteen lomake: valinnat ostolle tai vuokralle ja kaupunkitalolle tai asunnolle, otsikkokenttä, osoitekentät ja sijaintipainike", caption: "Kohdelomakkeen yläosa. Kuvassa vietnaminkielinen näkymä." } },
        { p: "Alaosassa ovat hinta ja omistajan tiedot:" },
        {
          ul: [
            "**Pyyntihinta (VND)** ja **Omistajan alin hinta**. Alimman hinnan näkee vain henkilökunta, asiakas ei koskaan.",
            "**Omistajan maksama palkkio** prosentteina.",
            "**Varaus (kk)**, oletuksena 3.",
            "**Omistajan nimi** ja **Omistajan puhelin**.",
            "**Kuvaus** talosta.",
          ],
        },
      ],
    },
    {
      id: "anh-so-ky-gui",
      title: "Talon kuvat, lainhuuto ja toimeksiantosopimus",
      blocks: [
        { p: "Lomakkeen lopussa on kolme kuvapainiketta. Painallus avaa puhelimen kameran, tai voit valita valmiin kuvan:" },
        {
          table: {
            head: ["Painike", "Mitä tarvitaan", "Kuka näkee"],
            rows: [
              ["Ota / valitse kuvia (vähintään 5)", "Vähintään 5, enintään 15 kuvaa", "Asiakkaat sivuilla ja henkilökunta"],
              ["Kuvaa lainhuuto molemmin puolin", "Enintään 4 kuvaa", "Vain hankkija ja esihenkilöt"],
              ["Kuvaa allekirjoitettu sopimus", "Enintään 2 kuvaa", "Vain hankkija ja esihenkilöt"],
            ],
          },
        },
        { img: { ...img("moi-gioi-anh-nhap-can"), alt: "Kohdelomakkeen alaosa: pyyntihinta, alin hinta, palkkio, 3 kuukauden varaus, omistajan tiedot, kuvaus ja kolme kuvapainiketta talolle, lainhuudolle ja sopimukselle", caption: "Hinta, omistaja ja kolme kuvapainiketta." } },
        { p: "Kuvat pienennetään automaattisesti ennen lähetystä, joten lähetys onnistuu heikollakin yhteydellä. Lainhuudon ja sopimuksen kuvat eivät koskaan näy asiakkaille. Kun painat **”Lähetä tarkistettavaksi”**, kohde saa koodin, esimerkiksi AC121, ja sen tila on **Odottaa**." },
        { note: "Kuvaa talo päivänvalossa: julkisivu, olohuone, keittiö, makuuhuoneet, WC ja näkymä. Kun kuvia on riittävästi ja ne ovat teräviä, esihenkilö hyväksyy nopeammin ja asiakkaat kysyvät kohteesta enemmän.", kind: "tip", title: "Hyvät kuvat, nopea hyväksyntä" },
      ],
    },
    {
      id: "kiem-tra-trung",
      title: "Päällekkäisten kohteiden tarkistus",
      blocks: [
        { p: "On tavallista, että kaksi myyjää hankkii saman kohteen, ja se johtaa helposti riitaan palkkiosta. Kun kohde lähetetään, järjestelmä vertaa sitä kohdevarastoon kolmen tiedon perusteella: **omistajan puhelinnumero**, **lainhuudon numero** ja **osoite**. Puhelinnumerot tunnistetaan samoiksi, vaikka niissä olisi tai ei olisi välilyöntejä." },
        { p: "Jos kohde muistuttaa olemassa olevaa, uuteen kohteeseen tulee varoitus **”Saattaa olla sama kohde kuin AC101. Esihenkilö tarkistaa.”** Esihenkilö avaa molemmat kohteet ja vertaa niitä ennen kuin päättää, hyväksyykö vai palauttaako hän kohteen. Toimiston kannattaa sopia tuplien säännöstä heti alussa, esimerkiksi niin, että kohde jää sille, jolla on ensimmäisenä allekirjoitettu toimeksiantosopimus." },
      ],
    },
    {
      id: "duyet-can",
      title: "Kohteen hyväksyntä ja hankintabonus",
      blocks: [
        { p: "Tiimin vetäjä ja toimitusjohtaja näkevät välilehden **Tarkista**. Jokaisessa odottavassa kohteessa on koodi, hankkija, lähetysaika, otsikko, hinta, pinta-ala, alue, paperit sekä talon kuvat ennen lainhuudon kuvia." },
        { img: { ...img("moi-gioi-duyet-can"), alt: "Tarkista-välilehti, jossa kaksi odottavaa kohdetta AC118 ja AC119, kummassakin kuva, hinta, pinta-ala, hyväksymispainike 100 000 VND bonuksella ja palautuspainike", caption: "Esihenkilö hyväksyy kohteen, ja bonus näkyy suoraan painikkeessa." } },
        {
          ul: [
            "**”Hyväksy ja julkaise (+100 000 VND)”**: kohde julkaistaan sivuilla tilassa **Myynnissä**, ja hankkijalle kirjataan bonus.",
            "**”Palauta”**: esihenkilö kirjoittaa syyn, esimerkiksi ”keittiökuva puuttuu”. Kohteen tila on **Palautettu**, eikä se näy sivuilla. Myyjä lisää kohteen uudelleen täydellisin tiedoin.",
          ],
        },
        { p: "Hankintabonukset kertyvät välilehdelle **Palkkiot**. Toimitusjohtaja painaa **”Maksa bonus”**, kun raha on maksettu. Kohdekohtaisen bonuksen summan toimitusjohtaja asettaa kohdassa **Asetukset**, ja oletus on 100 000 VND." },
      ],
    },
    {
      id: "giu-can",
      title: "Kohteen varaus: hankkijan osuus kuuluu sille, joka kohteen toi",
      blocks: [
        { p: "Hankkija saa kohteen varaukseen lisäyksen yhteydessä merkityksi ajaksi, oletuksena 3 kuukaudeksi. Jos kohde myydään sinä aikana, palkkion **hankkijan** osuus kuuluu hänelle, vaikka kaupan tekisi joku muu. Kohteen sivulla henkilökunnan osiossa lukee, mihin päivään kohde on **varattu asti**." },
        { p: "Kun varaus on päättymässä, hankkija painaa **”Jatka varausta”** ja valitsee kuukausien määrän. Jos varausta ei jatketa ajoissa, kohteessa näkyy **Varaus päättynyt**, jotta esihenkilö tietää antaa kohteen toisen hoidettavaksi. Uusien kohteiden oletusvarauksen pituutta toimitusjohtaja muuttaa kohdassa **Asetukset**." },
      ],
    },
    {
      id: "kho-hang-goi-chu",
      title: "Kohdevarasto, soitot omistajalle ja muistutukset",
      blocks: [
        { p: "Välilehdellä **Kohteet** on haku kohdekoodin, kadun tai alueen mukaan sekä kaksi suodatinta, **Kaikki** ja **Omat**. Jokaisesta kohteesta näkyy tila, koodi, hinta, alue, hankkija, viimeisin soitto omistajalle ja omistaja." },
        { img: { ...img("moi-gioi-kho-hang"), alt: "Kohdevarasto: hakukenttä, suodattimet Kaikki ja Omat, kolme kohdetta tilassa Myynnissä tai Odottaa sekä osittain piilotettu omistajan numero", caption: "Muut myyjät näkevät omistajan numeron osittain piilotettuna." } },
        { p: "**Omistajan numero on piilotettu** myyjiltä, jotka eivät ole kohteen hankkijoita, esimerkiksi 0123 ••• 120. He painavat **”Soita omistajalle”**: järjestelmä kirjaa, kuka soitti ja milloin, ja avaa puhelun. Hankkija ja esihenkilöt näkevät koko numeron sekä alimman hinnan, palkkion, lainhuudon numeron ja kuvat sekä toimeksiantosopimuksen." },
        { img: { ...img("moi-gioi-goi-chu-nha"), alt: "Kohteen AC101 henkilökunnan osio: hankkija, varauksen päättymispäivä, viimeisin soitto omistajalle, alin hinta sekä painikkeet omistajalle soittamiseen, hinnan muuttamiseen ja varauksen jatkamiseen", caption: "Kohdesivun henkilökunnan osio." } },
        { note: "Kun puhelu avautuu, omistajan numero näkyy silti myyjän puhelimessa. Numeron täydellinen piilottaminen vaatii erillisen virtuaalisen vaihdepalvelun. Nykyinen soittopainike kertoo, kuka on ollut yhteydessä omistajaan ja milloin.", kind: "warn", title: "Peitetty numero ei ole salainen numero" },
        { p: "Jokaisen puhelun jälkeen paina **”Soitettu, yhä myynnissä”**, **”Muuta hintaa”**, kirjoita **muistiinpano puhelusta** tai paina **”Vaihda tila”** (Neuvottelussa, Käsiraha maksettu, Myyty, Tauolla). Jokainen toimenpide tallentuu kohteen **historiaan**." },
        { p: "Jos omistajalle ei ole soitettu **7 päivään**, kohde näkyy hankkijan **Tänään**-välilehdellä kohdassa **”Omistajille soitettava”**. Jos kukaan ei soita **30 päivään**, kohteen tilaksi tulee **Tarkistettava** ja se piilotetaan sivuilta, jotta asiakkaat eivät kysele jo myydystä talosta. Kun soitat ja painat ”Soitettu, yhä myynnissä”, kohde palaa sivuille." },
        { img: { ...img("moi-gioi-viec-hom-nay"), alt: "Myyjän Tänään-välilehti: tämän kuun palkkiot 104 milj. VND, yksi uusi liidi soitettavana ja kohde AC106, jonka omistajalle pitää soittaa 9 päivän jälkeen", caption: "Tänään-välilehti kokoaa soitettavat liidit ja omistajat." } },
      ],
    },
  ],
  howTo: {
    title: "Kohteen lisäys alusta julkaisuun",
    supplies: ["Puhelin, jossa on kamera ja GPS", "Lainhuuto ja omistajan allekirjoittama toimeksiantosopimus"],
    steps: [
      { name: "Avaa Lisää-välilehti", text: "Paina henkilökunnan osiossa välilehteä Lisää." },
      { name: "Täytä kohteen tiedot", text: "Valitse Ostaa tai Vuokrata, talotyyppi, otsikko ja osoite, paina Käytä sijaintiani ja täytä pinta-ala ja huoneet." },
      { name: "Täytä hinta ja omistaja", text: "Pyyntihinta, alin hinta, palkkio, varauksen pituus sekä omistajan nimi ja numero." },
      { name: "Ota kuvat", text: "Vähintään 5 kuvaa talosta, lainhuuto molemmin puolin ja toimeksiantosopimus." },
      { name: "Lähetä tarkistettavaksi", text: "Paina Lähetä tarkistettavaksi. Kohde saa koodin ja odottaa esihenkilöä." },
      { name: "Esihenkilö hyväksyy", text: "Tiimin vetäjä tai toimitusjohtaja painaa Hyväksy ja julkaise. Kohde julkaistaan sivuilla, ja hankkija saa bonuksen." },
    ],
  },
  faq: [
    { q: "Näkeekö asiakas lainhuudon kuvat?", a: "Ei. Lainhuudon ja toimeksiantosopimuksen kuvat, alimman hinnan ja omistajan numeron näkevät vain hankkija ja esihenkilöt." },
    { q: "Mitä tapahtuu, jos kaksi myyjää lisää saman kohteen?", a: "Järjestelmä varoittaa tuplasta omistajan numeron, lainhuudon numeron tai osoitteen perusteella. Esihenkilö tarkistaa ja päättää hyväksynnän yhteydessä." },
    { q: "Kuka saa muuttaa kohteen hintaa?", a: "Hankkija ja esihenkilöt. Jokainen hinnanmuutos tallentuu kohteen historiaan." },
    { q: "Katoaako piilotettu kohde?", a: "Ei. Kohde piilotetaan vain asiakkaiden sivuilta. Kun soitat omistajalle ja painat ”Soitettu, yhä myynnissä”, kohde näkyy taas." },
    { q: "Voiko kohteen lisätä ilman verkkoyhteyttä?", a: "Verkkoyhteys tarvitaan, kun painat Lähetä tarkistettavaksi. Kuvat pienennetään, joten lähetys on nopea heikollakin yhteydellä." },
    { q: "Mistä muutetaan, montako päivää odotetaan ennen piilotusta?", a: "Toimitusjohtaja avaa Asetukset ja muuttaa kenttää ”Piilota kohde, jos omistajalle ei soitettu (pv)”." },
  ],
  related: ["web-moi-gioi", "web-moi-gioi-hoa-hong"],
};

export default article;
