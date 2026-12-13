import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tho-lam-dep-ma-cham/${name}.webp`;
const shot = (name: string) => `/wiki/tho-lam-dep-ma-cham/fi/${name}.webp`;

const article: WikiArticle = {
  locale: "fi",
  slug: "kynsien-tekeminen-nopeammin",
  lesson: "tho-lam-dep-ma-cham",
  category: "salon",
  title: "Kynsien tekeminen nopeammin: kolme korjausta, jotka eivät koske pohjatyöhön",
  metaTitle: "Kynsien tekeminen nopeammin: 3 korjausta salonkiin",
  metaDescription:
    "Kynsien tekeminen nopeammin ei vaadi hosumista. Mittaa joka vaihe, valmistele tarjotin ja sovi malli ensin. Pohjatyöstä ja kovetuksesta ei nipistetä.",
  keyword: "kynsien tekeminen nopeammin",
  keywords: ["hidas kynsiteknikko", "kauanko geelikynsien teko kestää", "geelin poisto nopeammin", "kynsiteknikon ajankäyttö", "ajanvarauksen kesto kynsisalongissa"],
  excerpt: "”Tee nopeammin!” vain hermostuttaa tekijää. Kun mittaat joka vaiheen, näet, mihin minuutit menevät. Usein syy ei ole käsissä.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-tho-lam-dep-ma-cham"),
    alt: "Piirroskuva: vasemmalla uusi tekijä keltaisessa hiuspannassa lakkaa kynsiä tarkasti, oikealla asiakas odottaa vuoroaan",
  },
  takeaways: [
    "Älä hoputa. **Mittaa ensin joka vaihe** yhdestä työstä.",
    "Laita tarjottimelle kaikki yhtä asiakasta varten, niin tekijän ei tarvitse nousta.",
    "Poista geeli **kaikista kymmenestä sormesta yhtä aikaa**.",
    "Sovi malli ennen aloitusta. Mielen muuttaminen kesken vie 10 minuuttia lisää.",
    "**Pohjatyöstä ja kovetusajasta** ei nipistetä koskaan.",
  ],
  intro: [
    "Kynsien tekeminen nopeammin tulee omistajan mieleen silloin, kun yksi tekijä tekee kaunista jälkeä ja seuraava asiakas vilkuilee jo kelloa. Kynsissä ei ole vikaa, mutta päivän aikataulu ei pidä.",
    "Tämä artikkeli kuuluu videoon ”Kaunista jälkeä, mutta hitaasti: 3 korjausta” VaraaAi Academyn kurssilla ”Salonkiyrittäjän muistikirja”. Hanna ja Ella ovat keksittyjä hahmoja ja minuutit ovat esimerkkejä. Mittausohje ja lisälaskelmat ovat mukana, jotta voit kokeilla samaa omassa salongissasi.",
  ],
  sections: [
    {
      id: "mittaa-joka-vaihe",
      title: "Mittaa joka vaihe ennen kuin muutat mitään",
      blocks: [
        { p: "Ella tekee kauniita kynsiä, mutta yhteen asiakkaaseen menee kaksi tuntia. Hanna on jo sanomassa ”Tee nopeammin!”, mutta jättää sanomatta. Siitä Ella vain hermostuisi. Hermostunut käsi sotkee, ja korjaaminen vie lisää aikaa. Hanna ottaa puhelimen ja mittaa jokaisen vaiheen." },
        { img: { src: shot("thoi-gian-tung-buoc"), w: 900, h: 980, alt: "Videon kuva ajoista: vanhan geelin poisto 35 min, kynsinauhat ja pohja 35 min, väri 30 min, koristelu 20 min, merkitty esimerkiksi", caption: "Kaksi tuntia neljänä vaiheena." } },
        {
          table: {
            head: ["Vaihe", "Minuutit", "Mitä Hanna huomaa", "Voiko muuttaa?"],
            rows: [
              ["Vanhan geelin poisto", "35", "Yksi sormi kerrallaan", "Voi"],
              ["Kynsinauhat ja pohja", "35", "Tärkein vaihe", "Ei"],
              ["Väri", "30", "Joka kerros kovetetaan", "Ei kovetusaikaa"],
              ["Koristelu", "20", "Asiakas muuttaa mieltään", "Voi"],
              ["Yhteensä", "120", "Nousee tuolista 8 kertaa", "Voi"],
            ],
          },
        },
        { p: "Ella ei siis vitkuttele. Minuutit kuluvat odottamiseen, hakemiseen ja uudelleen tekemiseen. Kiireessä hän nipistäisi luultavasti ensin pohjatyöstä, koska asiakas ei näe sitä. Juuri siitä ei saa nipistää." },
        { note: "”Mittaan yhden työn, jotta näen, missä kohdassa järjestelymme hidastavat sinua. En arvostele sinua.” Sano tämä ennen mittausta, ja mittaa myös yksi oma työsi.", kind: "tip", title: "Näin kerrot mittauksesta" },
      ],
    },
    {
      id: "kolme-korjausta",
      title: "Kolme korjausta, jotka säästävät aikaa",
      blocks: [
        { h3: "Korjaus 1: tarjotin valmiiksi" },
        { p: "Ella nousee hakemaan tavaraa kahdeksan kertaa yhden asiakkaan aikana. Jos yksi kerta vie minuutin, se on kahdeksan minuuttia. Sen ajan asiakas istuu yksin. Laita tarjottimelle ennen asiakkaan tuloa:" },
        { ul: [
          "viilat, kynsinauhatyönnin, desinfioidut leikkurit ja laput",
          "geelin poistoon kaikki kymmentä sormea varten, valmiiksi leikattuna",
          "pohjalakka, päällyslakka ja kaksi tai kolme valittua väriä",
          "siveltimet, kivet tai tarrat, jos malli vaatii niitä",
          "kynsinauhaöljy ja käsineet",
        ] },
        { p: "Jos jotain puuttuu, kirjoita se lapulle tarjottimen viereen. Viikon päästä oma listasi on parempi kuin tämä." },
        { h3: "Korjaus 2: geelin poisto kaikista sormista yhtä aikaa" },
        { p: "Ella kääri yhden sormen, odotti, poisti geelin ja siirtyi seuraavaan. Kun kaikki kymmenen on kääritty, hän odottaa vain kerran. Aine saa silti vaikuttaa niin kauan kuin valmistaja ohjeistaa. Jos geeli on yhä kovaa, se kääritään uudelleen eikä väännetä irti. Vaiheet löydät artikkelista [geelilakan poisto oikein](lesson:thao-gel)." },
        { h3: "Korjaus 3: malli sovitaan ensin" },
        { p: "Jos mieli muuttuu kesken, aikaa menee kymmenen minuuttia lisää. Näytä kaksi tai kolme vaihtoehtoa ja toista valinta ääneen: ”Eli maidonvalkoinen, pyöreä muoto ja kivet nimettömiin. Onko näin hyvä?” Jos asiakas haluaa silti vaihtaa, kerro, että aikaa menee noin kymmenen minuuttia enemmän. Hän saa itse päättää." },
      ],
    },
    {
      id: "naista-ei-nipisteta",
      title: "Kahdesta asiasta ei nipistetä",
      blocks: [
        { p: "Pohjatyö ja kovetusaika pysyvät ennallaan. Sano se tekijälle ennen kuin puhut nopeudesta mitään." },
        { img: { src: shot("hai-thu-khong-cat-bot"), w: 900, h: 980, alt: "Videon kuva: pohjatyö ja kovetusaika sekä suuri teksti ”Ei nipistetä”", caption: "Säästä minuutteja muualta, älä näistä." } },
        { p: "Hätäinen pohjatyö näkyy muutaman päivän päästä, kun geeli irtoaa ja asiakas tulee ilmaiseen korjaukseen. Kymmenen säästettyä minuuttia voi maksaa kokonaisen ajan." },
        { note: "Vajaasti kovettunut geeli voi näyttää pinnalta kuivalta. Iholle päässyt kovettumaton geeli voi aiheuttaa allergian sekä asiakkaalle että tekijälle. Noudata geelin ja lampun valmistajan aikoja, käytä geelille sopivaa lamppua, levitä ohuet kerrokset ja pyyhi geeli iholta ennen kovetusta. Lue lisää [geelien ja kemikaalien aiheuttamista allergioista](lesson:di-ung-hoa-chat).", kind: "warn", title: "Kovetusaika on turvallisuusasia" },
        { p: "Odotusajan voi silti käyttää hyödyksi. Kun toinen käsi on lampussa täyden ajan, tekijä voi jatkaa toisella kädellä." },
      ],
    },
    {
      id: "neljan-viikon-paasta",
      title: "Neljän viikon päästä: 120 minuutista 90:een",
      blocks: [
        { img: { src: shot("bieu-do-bon-tuan"), w: 900, h: 980, alt: "Videon kaavio, 4 viikkoa myöhemmin: viikolla 1 aikaa meni 120 minuuttia eli 2 tuntia, viikolla 4 enää 90 minuuttia eli 1,5 tuntia; merkitty esimerkiksi", caption: "Neljä viikkoa ja 30 minuuttia vähemmän." } },
        { p: "Tarinassa aikaa menee neljän viikon päästä puolitoista tuntia. Video ei kerro, mistä minuutit säästyivät. Tässä on yksi esimerkki, jota voit käyttää tavoitteena:" },
        {
          table: {
            head: ["Vaihe", "Viikko 1", "Viikko 4 (esimerkki)", "Miksi"],
            rows: [
              ["Vanhan geelin poisto", "35", "20", "Kaikki sormet yhtä aikaa"],
              ["Kynsinauhat ja pohja", "35", "35", "Ei muutosta"],
              ["Väri", "30", "25", "Kaikki tarjottimella, kovetusaika sama"],
              ["Koristelu", "20", "10", "Malli sovittu ensin"],
              ["Yhteensä", "120", "90", "30 minuuttia vähemmän"],
            ],
          },
        },
        { p: "Muuta yksi asia viikossa: ensin tarjotin, sitten geelin poisto ja kolmanneksi mallin sopiminen. Mittaa uudelleen neljännellä viikolla. Jos muutat kaiken kerralla, et tiedä, mikä auttoi." },
      ],
    },
    {
      id: "neljasta-viiteen",
      title: "Kahdeksan tuntia: neljästä asiakkaasta viiteen",
      blocks: [
        { img: { src: shot("bon-khach-thanh-nam"), w: 900, h: 980, alt: "Videon kuva: 8 tuntia, 4 asiakasta, nyt 5 asiakasta, merkitty esimerkiksi", caption: "Samat kahdeksan työtuntia." } },
        { p: "Kahdeksan tuntia on 480 minuuttia. Kun yksi työ kestää 120 minuuttia, asiakkaita mahtuu neljä. Kun se kestää 90, asiakkaita mahtuu viisi ja aikaa jää 30 minuuttia. Siitä riittää 6 minuuttia siivoukseen jokaisen asiakkaan jälkeen. Ruokatauon pitää olla näiden tuntien ulkopuolella. Viisi on siis yläraja, eikä kuudetta kannata yrittää." },
        { p: "Yksi asiakas lisää päivässä on viisi lisää viiden päivän viikossa. Jos kynnet maksavat 60 euroa, kuten esimerkissä [paljonko 60 eurosta jää omistajalle](lesson:loi-nhuan-mot-bo-mong), myynti kasvaa viikossa 5 × 60 = 300 euroa. Siitä vähennetään vielä arvonlisävero, tarvikkeet ja palkka." },
        { p: "Päivitä sitten ajanvarauksen kestot. VaraaAissa voit asettaa [jokaisen palvelun keston ja siivousajan](lesson:dich-vu). Käytä mitattuja aikoja. Jos kalenterissa on 90 minuuttia ja Ella tarvitsee 110, seuraava asiakas vilkuilee taas kelloa." },
      ],
    },
  ],
  howTo: {
    title: "Näin mittaat yhden työn",
    id: "nain-mittaat",
    after: "kolme-korjausta",
    lead: "Tarvitset puhelimen, paperin ja jonkun kirjaamaan ajat.",
    steps: [
      { name: "Kerro tekijälle ja asiakkaalle", text: "Selitä, miksi mittaat. Valitse tavallinen työ ja tavallinen päivä." },
      { name: "Kirjaa neljä aikaa", text: "Geeli poistettu, pohja valmis, väri valmis, koristelu valmis. Minuutin tarkkuus riittää." },
      { name: "Merkitse jokainen hakureissu", text: "Kirjoita ylös, mitä tekijä haki. Siitä syntyy tarjottimen lista." },
      { name: "Laske kolmen työn keskiarvo", text: "Yksi työ ei kerro paljon. Jos ajat ovat 125, 115 ja 120 minuuttia, keskiarvo on 120." },
      { name: "Valitse yksi korjaus", text: "Anna tekijän päättää, mistä aloitetaan. Mittaa sama vaihe uudelleen viikon päästä." },
    ],
  },
  faq: [
    { q: "Kauanko geelikynsien tekeminen kestää?", a: "Se riippuu vanhan geelin poistosta, pohjatyöstä ja koristelusta. Esimerkissä Ellan aika lyheni 120 minuutista 90:een. Paras vertailukohta on oman salonkisi kokeneiden tekijöiden keskiarvo." },
    { q: "Miten kynsiteknikko nopeutuu ilman, että laatu kärsii?", a: "Pohjatyö ja kovetus pidetään ennallaan. Aikaa säästyy, kun tarjotin on valmis, geeli poistetaan kaikista sormista yhtä aikaa ja malli on sovittu ennen aloitusta." },
    { q: "Voiko tehokkaampi lamppu lyhentää kovetusaikaa?", a: "Vain jos geelin valmistaja hyväksyy lampun ja antaa sille ajan. Väärällä lampulla pinta voi tuntua kuivalta, vaikka geeli ei ole sisältä kovettunut." },
    { q: "Mitä sanon asiakkaalle, joka odottaa?", a: "Kerro todellinen aika: ”Ella on vapaa 15 minuutin päästä. Haluatko katsoa malleja sillä välin?” Näin malli on jo valittu, kun asiakas istuu tuoliin." },
  ],
  related: ["phong-van-tho-nail", "tuan-dau-cua-tho-moi", "thao-gel", "dich-vu"],
};

export default article;
