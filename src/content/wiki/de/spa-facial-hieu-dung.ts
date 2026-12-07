import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-facial-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "klassische-gesichtsbehandlung-was-gehoert-dazu",
  lesson: "spa-facial-hieu-dung",
  category: "spa",
  title: "Klassische Gesichtsbehandlung: was dazugehört und warum jeder Schritt an seinem Platz steht",
  metaTitle: "Klassische Gesichtsbehandlung: was dazugehört und warum",
  metaDescription:
    "Klassische Gesichtsbehandlung erklärt: warum zweimal gereinigt wird, wie zu viel Peeling schadet, wann die Bedampfung entfällt und wann Ausreinigen sicher ist.",
  keyword: "klassische Gesichtsbehandlung",
  keywords: [
    "was ist eine Gesichtsbehandlung",
    "Gesichtsbehandlung was wird gemacht",
    "doppelte Reinigung",
    "zu viel Peeling Haut gereizt",
    "Bedampfung bei sensibler Haut",
    "Ausreinigen Kosmetik schädlich",
  ],
  excerpt: "Eine Gesichtsbehandlung führt von der Reinigung über das Klären zum Pflegen und Schützen. Wer weiß, wozu jeder Schritt da ist, weiß auch, wann er entfällt und wie sanft man arbeitet.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chuyen-vien-spa-tu-van-cham-soc-da-mat-cho-khach"),
    alt: "Eine Kosmetikerin in cremefarbener Tunika zeigt auf ein Tablett mit drei Pflegeprodukten, während eine Kundin im weißen Bademantel auf der Liege sitzt und aufmerksam zuhört",
  },
  takeaways: [
    "Eine klassische Gesichtsbehandlung folgt einer festen Reihenfolge: **Reinigung**, Peeling, Erwärmen, bei Bedarf Ausreinigen, Maske und Massage, Gesichtswasser, Feuchtigkeitspflege und tagsüber Sonnenschutz.",
    "Trägt die Kundin Make-up, wird zweimal gereinigt: zuerst abschminken, dann ein Reinigungsprodukt für ihren Hauttyp.",
    "Wählen Sie das Peeling nach Hauttyp und halten Sie die Zeit des Herstellers ein. **Zu viel Peeling** schädigt die Hautbarriere, und die Erholung kann Wochen dauern.",
    "Sehr empfindliche oder gerötete Haut oder sichtbare Äderchen: keine Bedampfung, höchstens ein kühles, feuchtes Tuch.",
    "Ausreinigen nur mit Ausbildung und wenn die örtlichen Vorschriften es erlauben; Komedonenquetscher werden nach jeder Kundin **sterilisiert**.",
  ],
  intro: [
    "Was gehört zu einer klassischen Gesichtsbehandlung? Die meisten antworten sofort: reinigen, Maske, eincremen. Genauer gesagt ist sie eine Hautbehandlung im Kosmetikstudio, die einer festen Reihenfolge folgt: erst reinigen, dann die Haut klären, danach pflegen und schützen. Jeder Schritt hat einen Grund, und auch die Reihenfolge hat einen.",
    "Dieser Artikel folgt der Lektion „A basic facial: understand it for clean, healthy skin“ aus dem Spa-Kurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Es ist die Theoriehälfte des Themas: Handgriffe werden hier nicht geübt. Sie erfahren, warum jeder Schritt dort steht, wo er steht, damit Sie wissen, wann Sie ihn machen, wann Sie ihn weglassen und wie sanft Sie arbeiten. Den Ablauf am Behandlungsplatz beschreibt der Artikel [Gesichtsbehandlung: Ablauf Schritt für Schritt](lesson:spa-facial).",
  ],
  sections: [
    {
      id: "schritte-reihenfolge",
      title: "Die Schritte einer klassischen Gesichtsbehandlung in der richtigen Reihenfolge",
      blocks: [
        { p: "Eine klassische Gesichtsbehandlung braucht nicht viele Produkte, aber die richtige Reihenfolge: erst sauber, dann klar, und erst danach pflegen und schützen. Wer die Reihenfolge ändert, nimmt dem nächsten Schritt seinen Sinn. Eine Creme auf nicht gereinigter Haut liegt nur auf einer Schicht aus Rückständen." },
        {
          table: {
            head: ["Schritt", "Wozu er dient", "Merken"],
            rows: [
              ["Reinigung", "Make-up und Sonnenschutz entfernen, dann die Haut selbst reinigen", "Zweimal, wenn die Kundin Make-up trägt"],
              ["Peeling", "Abgestorbene Zellen entfernen, die Haut wirkt heller und glatter", "Nach Hauttyp wählen, Herstellerzeit einhalten"],
              ["Erwärmen", "Wohlgefühl, weichere Haut, leichtere Reinigung", "Warmes Tuch oder Bedampfung; bei geröteter Haut weglassen"],
              ["Ausreinigen, bei Bedarf", "Einige kleine Mitesser entfernen", "Nur mit Ausbildung und wenn die Vorschriften es erlauben"],
              ["Maske und Massage", "Pflege für den Hauttyp, Entspannung für die Kundin", "Manche Studios massieren vor der Maske, andere danach"],
              ["Gesichtswasser, Feuchtigkeitspflege", "Feuchtigkeit halten, die Hautbarriere schützen", "Eine Creme, die zum Hauttyp passt"],
              ["Sonnenschutz", "Schützt die Haut, wenn die Kundin hinausgeht", "Letzter Schritt am Morgen oder tagsüber"],
            ],
          },
        },
        { p: "Vor all dem steht die Hautanalyse. Hauttyp und Hautzustand an diesem Tag entscheiden, welche Produkte Sie verwenden und welche Schritte entfallen. Wie das geht, steht im Artikel [Hautanalyse in der Kosmetik](lesson:spa-soi-da)." },
      ],
    },
    {
      id: "doppelte-reinigung",
      title: "Doppelte Reinigung: warum nach dem Abschminken noch einmal gereinigt wird",
      blocks: [
        { p: "Die Reinigung ist die Grundlage für alles, was folgt. Bei einer Kundin mit Make-up reinigt die Kosmetikerin zweimal, und jeder Durchgang hat seine eigene Aufgabe." },
        {
          ul: [
            "**Erste Reinigung, das Abschminken.** Sie entfernt Make-up und Sonnenschutz, die auf der Oberfläche liegen.",
            "**Zweite Reinigung, ein Produkt für den Hauttyp.** Erst jetzt wird die Haut selbst gereinigt.",
          ],
        },
        { p: "Fällt die zweite Reinigung weg, liegt alles, was danach kommt, vom Peeling bis zur Creme, auf einer Schicht aus Rückständen." },
        { h3: "Augen und Lippen" },
        { p: "Die Haut um Augen und Lippen ist sehr dünn, dort wird nie gerieben. Legen Sie ein getränktes Wattepad auf das geschlossene Auge, halten Sie es einige Sekunden, damit sich die Mascara löst, und wischen Sie dann sanft ab. Kein Produkt darf in die Augen laufen." },
        { img: { src: img("tay-trang-mat-bang-bong-truoc-khi-facial"), alt: "Die Hand einer Kosmetikerin legt ein rundes Wattepad auf das geschlossene Auge einer Kundin mit weißem Haarband, die auf einer Spa-Liege liegt", caption: "Das Pad einige Sekunden auf dem Auge halten, damit sich die Mascara löst, dann ohne Reiben abwischen." } },
      ],
    },
    {
      id: "peeling",
      title: "Peeling nach Hauttyp und woran Sie zu viel Peeling erkennen",
      blocks: [
        { p: "Ein Peeling entfernt die Schicht abgestorbener Zellen an der Oberfläche, die Haut wirkt danach heller und glatter. Im Studio sind drei Arten üblich, und welche Sie nehmen, hängt von der Haut vor Ihnen ab." },
        {
          table: {
            head: ["Art des Peelings", "Für welche Haut und wie"],
            rows: [
              ["Enzympeeling", "Sanft; passt meist zu sensibler oder dünner Haut"],
              ["Mildes Säurepeeling", "Dickere, fettigere Haut verträgt es meist"],
              ["Körnchenpeeling", "Die Körnchen müssen sehr fein sein und werden ganz sanft einmassiert"],
            ],
          },
        },
        { p: "Bei jeder Art gilt die Einwirkzeit, die der Hersteller angibt. Länger einwirken lassen, „zur Sicherheit“, macht die Haut nicht sauberer." },
        { img: { src: img("thoa-tay-da-chet-bang-co-va-dong-ho-cat"), alt: "Eine Kosmetikerin trägt mit einem Pinsel eine dünne Schicht klares Produkt auf die Wange einer Kundin auf, deren Augen mit zwei Wattepads abgedeckt sind, auf dem Wagen steht eine Sanduhr", caption: "Dünn mit dem Pinsel aufgetragen, Augen abgedeckt und die Herstellerzeit genau eingehalten." } },
        { h3: "Zu viel Peeling: heute glatt, in ein paar Tagen gerötet und gereizt" },
        { p: "Das kommt häufig vor. Die Haut wirkt rau, also peelt die Kosmetikerin sehr gründlich und mehrmals, zusätzlich zu den Säuren oder Retinoiden, die die Kundin zu Hause schon verwendet. Am selben Tag ist die Haut glatt und strahlt. Ein paar Tage später ist sie gerötet und wund, brennt beim Eincremen und schält sich manchmal stellenweise. Das ist eine geschädigte Hautbarriere, und die Haut braucht Zeit, manchmal einige Wochen, um sich zu erholen." },
        { note: "Fragen Sie immer, was die Kundin zu Hause verwendet, bevor Sie das Peeling wählen. Nimmt sie Säuren oder Retinoide, kommt das Studiopeeling noch obendrauf: also nur so viel wie nötig und sanft.", kind: "warn", title: "Erst fragen, dann peelen" },
      ],
    },
    {
      id: "warme-tuecher-bedampfung",
      title: "Warme Tücher und Bedampfung: wozu sie dienen und wann sie entfallen",
      blocks: [
        { p: "Nach dem Peeling wird die Haut erwärmt, mit einem warmen Tuch oder mit Dampf. Das Ziel ist einfach: Die Kundin fühlt sich wohl, die Haut wird weicher und lässt sich leichter reinigen. Mehr soll dieser Schritt nicht leisten, deshalb muss er weder heiß noch lang sein." },
        {
          ul: [
            "**Warmes Tuch:** warm, nicht heiß. Prüfen Sie es an Ihrem eigenen Handgelenk, bevor es auf das Gesicht der Kundin kommt.",
            "**Bedampfungsgerät:** mit ausreichend Abstand zum Gesicht und nicht zu lange.",
          ],
        },
        { img: { src: img("xong-hoi-da-mat-may-dat-cach-xa"), alt: "Ein weißes Bedampfungsgerät steht etwa eine Armlänge vom Gesicht einer Kundin entfernt, ein feiner Dampf zieht zu ihr hin, ihre Augen sind mit Wattepads abgedeckt, die Kosmetikerin steht daneben", caption: "Das Gerät steht so weit weg, dass der Dampf das Gesicht gerade noch erreicht, und die Augen sind abgedeckt." } },
        { p: "Wärme macht empfindliche, gerötete Haut noch röter. Bei sehr sensibler Haut, geröteter Haut oder Haut mit sichtbaren Äderchen lassen Sie die Bedampfung weg oder nehmen nur ein kühles, feuchtes Tuch." },
        { img: { src: img("da-nhay-cam-do-ma-khong-nen-xong-hoi"), alt: "Nahaufnahme einer Frau mit weißem Haarband und geschlossenen Augen, Wangen und Nasenflügel sind gerötet, einige winzige Äderchen sind sichtbar", caption: "Gerötete Haut mit sichtbaren Äderchen: keine Bedampfung, nur ein kühles, feuchtes Tuch." } },
      ],
    },
    {
      id: "ausreinigen",
      title: "Ist Ausreinigen sicher? Der Schritt, der am ehesten Schaden anrichtet",
      blocks: [
        { p: "Von allen Schritten der Gesichtsbehandlung hinterlässt das Ausreinigen am ehesten Schäden. Deshalb stehen hier die Bedingungen vor der Technik: Ausreinigen nur, wenn Sie dafür ausgebildet sind und die Vorschriften Ihres Arbeitsorts und Ihr Studio es erlauben. Auch dann bleibt die Methode vorsichtig:" },
        {
          ul: [
            "Immer mit Handschuhen.",
            "Weiches Zellstofftuch um die Fingerspitzen wickeln und dann ganz sanft von beiden Seiten auf den Mitesser drücken.",
            "Keine Fingernägel, kein festes Quetschen, nichts mit Gewalt. Kommt er nicht heraus, lassen Sie ihn.",
            "Einige kleine, in kurzer Zeit, das genügt.",
          ],
        },
        { h3: "Komedonenquetscher müssen sterilisiert werden" },
        { p: "Komedonenquetscher aus Metall und alles andere, was die Haut verletzen kann, werden nach jeder Kundin gereinigt, sterilisiert und anschließend in einem verschlossenen Beutel aufbewahrt. Mit Alkohol abwischen reicht nicht. Die [Hygieneanleitung der Stadt Helsinki](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf), ein Beispiel aus Finnland, schreibt ausdrücklich vor, dass Komedonenquetscher sterilisiert werden. Lanzetten sind Einwegartikel, und nur dort erlaubt, wo die Vorschriften es zulassen. Die Schritte der Sterilisation finden Sie in der Lektion [Instrumente nach jeder Kundin](lesson:ve-sinh-dung-cu)." },
        { img: { src: img("dung-cu-lay-nhan-mun-trong-tui-tiet-trung"), alt: "Ein Marmorwagen mit einem Komedonenquetscher aus Stahl in einem verschlossenen Sterilisationsbeutel, drei einzeln verpackten Lanzetten, Wattepads, Tüchern und schwarzen Handschuhen", caption: "Der Komedonenquetscher bleibt im verschlossenen Sterilisationsbeutel; Lanzetten sind einzeln verpackt und werden nur einmal verwendet." } },
        { note: "Wie weit Sie beim Ausreinigen gehen dürfen und ob Lanzetten überhaupt erlaubt sind, regeln die Vorschriften Ihres Arbeitsorts, und sie unterscheiden sich von Land zu Land. Fragen Sie beim örtlichen Gesundheitsamt nach oder informieren Sie sich über die Regeln Ihres Landes. Dieser Artikel ist eine Lernhilfe, kein Befähigungsnachweis.", kind: "warn", title: "Vorschriften sind von Land zu Land verschieden" },
      ],
    },
    {
      id: "maske-pflege-sonnenschutz",
      title: "Maske, Gesichtswasser, Feuchtigkeitspflege und Sonnenschutz",
      blocks: [
        { p: "Ist die Haut sauber und geklärt, wird sie gepflegt. Auch die Maske wird nach Hauttyp gewählt:" },
        {
          table: {
            head: ["Art der Maske", "Passt zu"],
            rows: [
              ["Tonerde", "Fettiger Haut und Haut mit verstopften Poren"],
              ["Creme oder Gel", "Trockener, feuchtigkeitsarmer und sensibler Haut"],
            ],
          },
        },
        { p: "Tragen Sie die Maske gleichmäßig mit einem Pinsel auf, Augen, Nasenlöcher und Lippen bleiben frei, und lassen Sie sie so lange einwirken, wie der Hersteller angibt. Eine Tonerdemaske darf auf trockener Haut nicht zu lange antrocknen und rissig werden." },
        { img: { src: img("dap-mat-na-dat-set-bang-co"), alt: "Eine Kosmetikerin trägt mit einem Pinsel eine hellgrüne Tonerdemaske auf das Gesicht einer Kundin auf, die abgedeckten Augen, die Nasenlöcher und die Lippen bleiben frei" } },
        { p: "Die Gesichtsmassage hilft der Kundin, sich zu entspannen; manche Studios massieren vor der Maske, andere danach. Ihr ist ein eigener Artikel gewidmet: [Gesichtsmassage, verstehen bevor Sie anfangen](lesson:spa-massage-mat-hieu-dung)." },
        { p: "Den Abschluss bildet das Gesichtswasser, sanft aufgetragen oder eingeklopft, und dann eine Feuchtigkeitspflege, die zum Hauttyp passt, um Feuchtigkeit zu halten und die Hautbarriere zu schützen. Morgens oder tagsüber ist Sonnenschutz der allerletzte Schritt. Er ist auch der nützlichste Rat für die Kundin: Sonnenschutz jeden Morgen ist zu Hause eine sehr wichtige Gewohnheit, besonders nach einem Peeling." },
      ],
    },
    {
      id: "hygiene-reaktionen",
      title: "Hygiene, Verträglichkeitstest und was tun, wenn die Haut reagiert",
      blocks: [
        { p: "Hygiene in der Gesichtspflege wird leicht unterschätzt: Es gibt keine Feilen, keine Zangen und keinen sichtbaren Staub. Vier Dinge sind bei jeder Kundin fest:" },
        {
          ul: [
            "Hände vor jeder Kundin waschen.",
            "Creme mit einem sauberen Spatel aus dem Tiegel nehmen, nie mit den Fingern.",
            "Pinsel, Schalen und Werkzeuge: Einweg, oder nach jeder Kundin gereinigt und desinfiziert.",
            "Handtücher, Haarband und Liegenbezug: für jede Kundin frisch.",
          ],
        },
        { img: { src: img("lay-kem-duong-bang-que-sach"), alt: "Eine Kosmetikerin entnimmt mit einem kleinen Holzspatel Creme aus einem weißen Tiegel auf einem Marmorwagen, hinter ihr liegt eine Kundin auf der Spa-Liege" } },
        { note: "Ein Tiegel, den viele Kundinnen teilen, ist nach einem einzigen Finger für alle folgenden verunreinigt. Halten Sie immer saubere Spatel auf dem Wagen bereit.", kind: "tip", title: "Aus der Praxis" },
        { h3: "Neue Produkte an einer kleinen Hautstelle testen" },
        { p: "Verwenden Sie ein neues Produkt bei einer Kundin, besonders bei sensibler Haut oder bekannten Allergien, testen Sie es zuerst an einer kleinen Hautstelle, so wie der Hersteller es angibt. Ein Test ist keine absolute Garantie, verhindert aber viele Reaktionen. Mehr dazu in der Lektion [Allergien und Chemikalien](lesson:di-ung-hoa-chat)." },
        { img: { src: img("thu-san-pham-tren-vung-da-nho-o-canh-tay"), alt: "Eine Kosmetikerin tupft mit einem Wattestäbchen etwas Creme auf die Innenseite des Unterarms einer Kundin im weißen Bademantel, um das Produkt zu testen" } },
        { h3: "Die Haut rötet sich, brennt oder juckt während der Behandlung" },
        { p: "Anzeichen, aufzuhören, sind Rötung, Brennen, starker Juckreiz oder ein Stechen, das nicht nachlässt. Gehen Sie dann in dieser Reihenfolge vor:" },
        {
          ol: [
            "Das Produkt sofort absetzen.",
            "Sanft mit kühlem Wasser abspülen und eine kühle Kompresse auflegen.",
            "Kein weiteres Produkt auftragen, um es zu „reparieren“.",
            "Produktname, Chargennummer und den Vorfall notieren.",
          ],
        },
        { img: { src: img("dap-bong-mat-khi-da-mat-bi-do-rat"), alt: "Eine Kosmetikerin hält ein kühles, feuchtes Wattepad an den geröteten Wangenknochen einer Kundin auf der Spa-Liege und stützt mit der anderen Hand sanft die Gesichtsseite" } },
        { note: "Schwellen Gesicht oder Lippen an oder fällt das Atmen schwer, ist das eine schwere Reaktion: Rufen Sie sofort die 112 oder die Notrufnummer Ihres Landes. Wie Sie in jeder Situation vorgehen, steht in der Lektion [Zwischenfälle im Studio](lesson:xu-ly-su-co).", kind: "warn", title: "Wann Sie den Notruf wählen" },
        { p: "Notizen machen den nächsten Besuch sicherer. In VaraaAi schreiben Sie in die internen Notizen Ihrer [Kundenliste](lesson:khach-hang), welche Produkte Sie verwendet haben, ob es eine Reaktion gab und die Chargennummer, damit das Produkt beim nächsten Mal gemieden werden kann." },
      ],
    },
  ],
  faq: [
    {
      q: "Was wird bei einer klassischen Gesichtsbehandlung gemacht?",
      a: "Eine klassische Gesichtsbehandlung ist eine Hautbehandlung für das Gesicht im Kosmetikstudio oder Spa. Die Grundreihenfolge lautet: Reinigung, Peeling, Erwärmen mit Tuch oder Dampf, bei Bedarf Ausreinigen, Maske und Massage, Gesichtswasser, Feuchtigkeitspflege und tagsüber Sonnenschutz. Sie führt von sauber über klar zum Pflegen und Schützen.",
    },
    {
      q: "Warum wird bei einer Gesichtsbehandlung zweimal gereinigt?",
      a: "Die erste Reinigung entfernt Make-up und Sonnenschutz. Die zweite reinigt mit einem Produkt, das zum Hauttyp passt, die Haut selbst. Ohne die zweite Reinigung liegen alle folgenden Produkte nur auf einer Schicht aus Rückständen.",
    },
    {
      q: "Was passiert, wenn man zu viel peelt?",
      a: "Zu kräftiges, zu häufiges Peeling oder Peeling zusätzlich zu Säuren und Retinoiden aus der Heimpflege kann die Hautbarriere schädigen. Ein paar Tage später ist die Haut gerötet und wund, brennt beim Eincremen und schält sich manchmal stellenweise. Sie braucht Zeit, manchmal einige Wochen, um sich zu erholen.",
    },
    {
      q: "Ist Bedampfung gut für sensible Haut?",
      a: "Nein. Wärme macht empfindliche, gerötete Haut noch röter. Bei sehr sensibler Haut, geröteter Haut oder Haut mit sichtbaren Äderchen entfällt die Bedampfung oder wird durch ein kühles, feuchtes Tuch ersetzt.",
    },
    {
      q: "Ist Ausreinigen bei der Kosmetikerin schädlich?",
      a: "Falsch gemacht, richtet das Ausreinigen am ehesten Schaden an. Die Kosmetikerin muss dafür ausgebildet sein und es nach den örtlichen Vorschriften dürfen, Handschuhe tragen, Zellstoff um die Fingerspitzen wickeln, ganz sanft drücken und jeden Mitesser lassen, der nicht herauskommt. Komedonenquetscher werden nach jeder Kundin gereinigt und sterilisiert; die Vorschriften unterscheiden sich von Land zu Land.",
    },
    {
      q: "Was tun, wenn die Haut bei einer Gesichtsbehandlung rot wird und brennt?",
      a: "Das Produkt sofort absetzen, sanft mit kühlem Wasser abspülen und eine kühle Kompresse auflegen. Kein weiteres Produkt zur Korrektur auftragen und Produktname und Chargennummer notieren. Schwellen Gesicht oder Lippen an oder fällt das Atmen schwer, sofort die 112 oder die Notrufnummer Ihres Landes wählen.",
    },
  ],
  related: ["spa-facial", "spa-soi-da-hieu-dung", "spa-massage-mat-hieu-dung", "di-ung-hoa-chat"],
};

export default article;
