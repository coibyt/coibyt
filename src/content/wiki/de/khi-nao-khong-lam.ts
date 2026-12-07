import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khi-nao-khong-lam/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "kontraindikationen-kosmetikbehandlung",
  lesson: "khi-nao-khong-lam",
  category: "safety",
  title: "Kontraindikationen bei der Kosmetikbehandlung: wann Sie Nägel, Wimpern, Haare oder Waxing ablehnen und wie Sie es sagen",
  metaTitle: "Kontraindikationen Kosmetikbehandlung: wann Sie ablehnen",
  metaDescription:
    "Kontraindikationen bei der Kosmetikbehandlung: Warnzeichen an Nägeln, Augen, Kopfhaut und Haut, was Sie vorher fragen und wie Sie freundlich ablehnen.",
  keyword: "Kontraindikationen Kosmetikbehandlung",
  keywords: [
    "Gelnägel bei Nagelpilz",
    "Wimpernverlängerung bei Bindehautentzündung",
    "Waxing bei Isotretinoin",
    "Fußpflege bei Diabetes",
    "Kunden höflich ablehnen",
    "Kontraindikationen Wimpernverlängerung",
    "Kopfläuse beim Friseur",
  ],
  excerpt: "Zu wissen, wann man nicht arbeitet, gehört zum Handwerk. Die Anzeichen an Nägeln, Augen, Kopfhaut und Haut, bei denen zuerst ein Arzt draufschaut, und wie Sie freundlich ablehnen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-lam-dep-xem-tay-khach-truoc-khi-lam"),
    alt: "Eine Kosmetikerin in cremefarbenem Oberteil sitzt am Beratungstisch und hebt beide Hände der Kundin an, um sie vor Beginn genau anzusehen",
  },
  takeaways: [
    "Vor jeder Behandlung zwei Dinge: bei gutem Licht und an sauberer Haut und sauberen Nägeln **hinsehen** und ein paar kurze Fragen **stellen**, zu Allergien, Medikamenten, Diabetes, kürzlichen Operationen oder Infektionen.",
    "**Kosmetikerinnen stellen keine Diagnosen.** Beschreiben Sie, was Sie sehen, empfehlen Sie Arzt oder Apotheke und belassen Sie es dabei.",
    "Verfärbte, verdickte, bröckelnde oder sich ablösende Nägel, geschwollene rote Haut oder Eiter, rote, verklebte Augen, Wunden oder Läuse auf der Kopfhaut, Sonnenbrand oder verletzte Haut: an dieser Stelle wird nicht gearbeitet.",
    "Wer Isotretinoin nimmt oder es in den letzten etwa sechs Monaten abgesetzt hat, bekommt kein Waxing.",
    "Im Zweifel, ob Sie behandeln sollen, lautet die Antwort **nein**.",
  ],
  intro: [
    "Kontraindikationen bei der Kosmetikbehandlung werden in der Ausbildung selten gründlich besprochen, weil sie jedem Dienstleistungsinstinkt widersprechen. Die Kundin ist extra gekommen, das Studio braucht den Termin, und „Es tut mir leid, das kann ich heute nicht für Sie machen“ ist ein schwerer Satz. Dunkler Lack auf einem grünlichen Nagel heilt aber nichts. Er versteckt das Problem nur, bis es schlimmer wird, und dann kommt die Kundin zurück und gibt dem Studio die Schuld.",
    "Dieser Artikel folgt der Lektion „When not to treat a customer“ aus dem Kurs Hygiene und Sicherheit der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Sie erfahren, worauf Sie vor jeder Behandlung achten und was Sie fragen, welche Anzeichen an Nägeln, Augen, Kopfhaut und Haut bedeuten, dass Sie aufhören müssen, wie Sie ablehnen, ohne dass die Kundin ihr Gesicht verliert, und wann Sie selbst nicht arbeiten sollten. Der Artikel ersetzt keinen ärztlichen Rat.",
  ],
  sections: [
    {
      id: "hinsehen-und-fragen",
      title: "Was Sie vor jeder Behandlung ansehen und fragen",
      blocks: [
        { p: "Die Kontrolle kommt, bevor Sie ein Instrument in die Hand nehmen. Sehen Sie bei gutem Licht hin, solange Haut und Nägel noch sauber sind, ohne Lack und ohne aufgetragenes Produkt. Alter Lack oder eine Schicht Make-up verdecken genau das, was Sie sehen müssen." },
        { p: "Stellen Sie dann ein paar kurze Fragen und notieren Sie die Antworten auf der Beratungskarte:" },
        {
          ul: [
            "Haben Sie Allergien?",
            "Nehmen Sie Medikamente, oder werden Haut oder Augen gerade behandelt?",
            "Haben Sie Diabetes?",
            "Hatten Sie vor Kurzem eine Operation oder eine Infektion?",
          ],
        },
        { img: { src: img("hoi-khach-va-ghi-phieu-tu-van"), alt: "Eine Kosmetikerin schreibt an einem Steintisch auf eine kleine Karte, während sie mit einer blonden Kundin spricht, die ihr gegenübersitzt", caption: "Ein paar kurze Fragen vor der Behandlung, notiert auf der Beratungskarte." } },
        { note: "Fragen Sie auch Stammkundinnen erneut. Die Gesundheit ändert sich: Wer letztes Jahr keine Medikamente nahm, ist dieses Jahr vielleicht in Behandlung.", kind: "tip", title: "Stammkundinnen nicht auslassen" },
      ],
    },
    {
      id: "keine-diagnose",
      title: "Keine Diagnose stellen: beschreiben, was Sie sehen",
      blocks: [
        { p: "Eine Kosmetikerin ist keine Ärztin und benennt keine Krankheiten. Sagen Sie nie „Sie haben Nagelpilz“. Sagen Sie, was Sie sehen: „Ich sehe, dass dieser Nagel sich verfärbt hat und dicker geworden ist. Ich denke, das sollte sich zuerst ein Arzt oder die Apotheke ansehen.“" },
        { p: "Der Grund ist praktisch: Mit bloßem Auge kann niemand sicher sein. Ein dicker, gelblicher Nagel kann von einem Pilz kommen, von Schuppenflechte oder einfach von jahrelang zu engen Schuhen. Manches davon ist ansteckend, anderes nicht. Das zu unterscheiden ist Aufgabe von Fachleuten aus dem Gesundheitswesen. Unsere Aufgabe ist, zu bemerken, dass etwas nicht normal ist, und im richtigen Moment aufzuhören." },
        { p: "Eine falsch benannte Krankheit kann eine Kundin außerdem grundlos kränken oder erschrecken. Eine Beschreibung dessen, was Sie sehen, stimmt immer, und an ihr nimmt man viel seltener Anstoß." },
      ],
    },
    {
      id: "naegel",
      title: "Kontraindikationen an den Nägeln: wann kein Gel und keine Maniküre",
      blocks: [
        { p: "Sehen Sie eines dieser Anzeichen, arbeiten Sie an diesem Nagel oder an dieser Hautstelle nicht:" },
        {
          ul: [
            "Grüne, gelbe oder braune Verfärbung.",
            "Ein verdickter, spröder, bröckelnder Nagel.",
            "Eine Nagelplatte, die sich vom Nagelbett ablöst.",
            "Geschwollene, gerötete, schmerzende Haut rund um den Nagel oder Eiter.",
            "Warzen.",
            "Offene Wunden.",
          ],
        },
        { img: { src: img("mong-tay-nga-xanh-khong-nen-son-gel"), alt: "Nahaufnahme einer Fingerkuppe, gestützt von einer Hand im schwarzen Handschuh, der Naturnagel zeigt eine grünlich-gelbe verfärbte Stelle", caption: "Ein so verfärbter Nagel wird nicht überlackiert; empfehlen Sie der Kundin, ihn von Arzt oder Apotheke ansehen zu lassen." } },
        { img: { src: img("da-quanh-mong-sung-do"), alt: "Nahaufnahme einer Fingerkuppe auf einem cremefarbenen Handtuch, die Haut an Seite und Ansatz des Nagels leicht geschwollen, rosarot und glänzender als am Nachbarfinger" } },
        { p: "Die übrigen Nägel können Sie behandeln, wenn sie gesund sind. Die an diesem Tag benutzten Instrumente müssen dann besonders sorgfältig aufbereitet werden, sonst tragen sie Keime zur nächsten Kundin. Den Ablauf beschreibt [Instrumente nach jedem Kunden aufbereiten](lesson:ve-sinh-dung-cu)." },
        { h3: "Die Füße von Kundinnen und Kunden mit Diabetes" },
        { p: "Hier ist besondere Vorsicht nötig. Bei Diabetes kann das Gefühl in den Füßen vermindert sein, sodass zu heißes Wasser oder ein kleiner Schnitt nicht bemerkt wird, und Schnitte heilen sehr langsam." },
        {
          ul: [
            "Nur lauwarmes Wasser, kein langes Fußbad.",
            "Keine Klingen, keine Haut wegschneiden.",
            "Hat der Fuß ein Geschwür oder eine Wunde, nicht behandeln. Empfehlen Sie einen Arzt oder eine Podologin.",
          ],
        },
        { img: { src: img("kiem-tra-ban-chan-truoc-khi-lam-mong-chan"), alt: "Eine Fußpflegerin mit schwarzen Handschuhen sitzt auf einem niedrigen Hocker und hebt den nackten Fuß der Kundin an, um vor Beginn die Fußsohle anzusehen", caption: "Fußsohle und Zehenzwischenräume prüfen, bevor der Fuß ins Bad kommt." } },
      ],
    },
    {
      id: "augen-kopfhaut-haut",
      title: "Augen, Kopfhaut und Haut: wann Wimpern, Friseur oder Waxing warten müssen",
      blocks: [
        { h3: "Wimpern und Augenbrauen" },
        {
          ul: [
            "Augen, die gerötet sind, jucken, tränen oder verklebt sind.",
            "Ein Gerstenkorn oder geschwollene, gerötete oder verkrustete Lidränder.",
            "Winzige Pünktchen an den Wimpernwurzeln und stark juckende Wimpern.",
            "Nach einer Augenoperation oder Augeninfektion: warten, bis der Arzt zustimmt.",
            "Eine Kundin, die auf Wimpernkleber oder Farbe reagiert hat: dieses Produkt nicht noch einmal.",
          ],
        },
        { img: { src: img("mat-do-co-leo-khong-noi-mi"), alt: "Nahaufnahme eines Frauengesichts, ein Auge gerötet und leicht tränend, das Oberlid geschwollen und rosa mit einer kleinen Beule am Wimpernrand" } },
        { p: "Reaktionen auf Kleber und Farbe erklärt ausführlich [Allergien und Chemikalien](lesson:di-ung-hoa-chat)." },
        { h3: "Haare und Kopfhaut" },
        {
          ul: [
            "Kopfläuse und Nissen, die an den Haaren kleben.",
            "Wunde oder offene Stellen auf der Kopfhaut.",
            "Runde, gerötete, schuppende Stellen.",
            "Starker oder fleckiger Haarausfall ohne erkennbaren Grund.",
          ],
        },
        { p: "Finden Sie Läuse, geraten Sie nicht in Panik und sprechen Sie es nicht laut aus. Hören Sie auf, sagen Sie es der Kundin unter vier Augen und empfehlen Sie den Weg in die Apotheke. Waschen Sie danach die Handtücher und bereiten Sie Kämme, Scheren und Umhang gründlich auf." },
        { img: { src: img("kiem-tra-da-dau-truoc-khi-lam-toc"), alt: "Eine Friseurin mit schwarzer Schürze und Handschuhen scheitelt mit dem Stielkamm das Haar einer Kundin, die mit dem Rücken zu ihr sitzt, und sieht sich die Kopfhaut an", caption: "Das Haar scheiteln und die Kopfhaut ansehen, solange sie trocken ist, also vor dem Waschen und vor dem Anmischen der Farbe." } },
        { h3: "Haut, Spa und Waxing" },
        {
          ul: [
            "Sonnenbrand.",
            "Verletzte oder entzündete Haut.",
            "Lippenherpes.",
            "Ausschläge, die ansteckend sein könnten.",
          ],
        },
        { p: "Vor dem Waxing stellen Sie immer eine Frage: Nimmt die Kundin ein Aknemedikament oder verwendet sie eine Retinoidcreme? Die Aknetablette Isotretinoin macht die Haut dünn und empfindlich, und Wachs kann eine Hautschicht mit abreißen. Nimmt die Kundin das Medikament oder hat sie es in den letzten etwa sechs Monaten abgesetzt, wird nicht gewachst; wenn es passt, können Sie eine sanftere Methode wie Zupfen anbieten. Bei Cremes gelten die Anweisungen des Wachsherstellers und der Rat der verschreibenden Ärztin." },
        { img: { src: img("hoi-ve-kem-retinoid-truoc-khi-wax"), alt: "Eine Kundin im cremefarbenen Bademantel sitzt auf dem Rand einer Spa-Liege und reicht der Kosmetikerin vor dem Waxing eine weiße Cremetube zum Ansehen" } },
      ],
    },
    {
      id: "hoeflich-ablehnen",
      title: "Kundinnen höflich ablehnen, ohne sie bloßzustellen",
      blocks: [
        { p: "Die richtigen Worte sind der schwierigste Teil dieser Lektion. An Ihre Haltung in dieser halben Minute erinnert sich die Kundin noch lange." },
        {
          table: {
            head: ["So ja", "So nicht"],
            rows: [
              ["Unter vier Augen und leise sprechen, außer Hörweite anderer Kundinnen", "Laut erklären, sodass das ganze Studio zuhört"],
              ["Von der Sicherheit der Kundin sprechen", "Von der eigenen Angst sprechen"],
              ["Eine Alternative anbieten: die anderen Nägel, eine andere Leistung oder ein neuer Termin, sobald der Arzt zustimmt", "Nein sagen und die Kundin mit nichts gehen lassen"],
              ["Gesichtsausdruck und Abstand wie immer", "Ekel zeigen, zurückweichen, ein zweites Paar Handschuhe anziehen"],
            ],
          },
        },
        { img: { src: img("tu-choi-khach-noi-rieng-noi-nho"), alt: "Eine Kosmetikerin sitzt in einer ruhigen Ecke des Studios dicht neben einer Kundin, beugt sich zu ihr, spricht leise und legt ihr leicht die Hand auf den Arm", caption: "Eine ruhige Ecke, eine leise Stimme und das Angebot eines neuen Termins." } },
        { note: "Ein Satz, der immer funktioniert: „Ich möchte, dass Sie schön aussehen und sicher sind, deshalb mache ich diesen Teil heute lieber nicht.“", kind: "tip", title: "Ein Satz für diesen Moment" },
        { p: "Manche Kundinnen bestehen darauf: „Das ist schon in Ordnung, machen Sie einfach, ich übernehme die Verantwortung.“ Sie behandeln trotzdem nicht. Diese Zusage macht weder ein rotes Auge klar noch eine Wunde heil. Wiederholen Sie freundlich: „Ich sage Nein, weil mir an Ihnen etwas liegt.“" },
        { p: "Wer im richtigen Moment ablehnt, verliert keine Kundschaft. Menschen, denen man die Wahrheit sagt und ihre Würde lässt, kommen meist wieder und vertrauen Ihnen mehr als zuvor. Lieber heute einen Termin verlieren als den Ruf des ganzen Studios." },
      ],
    },
    {
      id: "dokumentieren-neuer-termin",
      title: "Dokumentieren und einen neuen Termin vereinbaren",
      blocks: [
        { p: "Notieren Sie nach der Ablehnung drei Dinge in der Kundenakte: das Datum, was Sie gesehen haben und was Sie empfohlen haben. Schreiben Sie nur auf, was Sie gesehen haben, nie den Namen einer Krankheit. Es handelt sich um Gesundheitsdaten: Halten Sie sie nur mit Einverständnis der Kundin fest und behandeln Sie sie streng vertraulich." },
        { p: "In VaraaAi gehört das in die internen Notizen im Kundenprofil, die nur das Studio sieht; mehr dazu in der Lektion zur [Kundenkartei](lesson:khach-hang). Tragen Sie gleich einen neuen Termin im [Terminkalender](lesson:lich-hen) ein, damit die Kundin sieht, dass sie nicht abgewiesen wurde, sondern nur auf einen sichereren Tag verschoben." },
      ],
    },
    {
      id: "wenn-sie-nicht-arbeiten-sollten",
      title: "Wann Sie selbst nicht arbeiten sollten",
      blocks: [
        { p: "Die Stopp-Regel gilt in beide Richtungen. Auch die Behandelnde kann eine Infektionsquelle sein." },
        {
          table: {
            head: ["Ihr Zustand", "Was zu tun ist"],
            rows: [
              ["Ein kleiner, sauberer Schnitt an der Hand", "Wasserfestes Pflaster, darüber Handschuhe"],
              ["Eine Wunde an der Hand, geschwollen, gerötet oder mit Eiter", "Keine Kundschaft anfassen und zum Arzt gehen"],
              ["Fieber, Durchfall, Erbrechen, Bindehautentzündung oder eine andere ansteckende Krankheit", "Zu Hause bleiben"],
            ],
          },
        },
        { img: { src: img("tho-dan-bang-kin-nuoc-len-vet-xuoc-o-tay"), alt: "Eine Kosmetikerin in cremefarbenem Oberteil klebt sich ein Pflaster auf die eigene Fingerkuppe, daneben steht eine Schachtel schwarzer Nitrilhandschuhe" } },
        { p: "Studioinhaberinnen und -inhaber sollten dem Team deutlich sagen, dass eine Krankmeldung kein Fehler ist. Wer krank arbeitet, kann an einem einzigen Tag viele Kundinnen anstecken. Wie Handschuhe richtig getragen und gewechselt werden, steht in [Händehygiene, Handschuhe und Schutzkleidung](lesson:rua-tay-gang-tay)." },
        { note: "Die Regeln, wann eine Behandlung abgelehnt werden muss, unterscheiden sich von Land zu Land. Fragen Sie im Zweifel bei der zuständigen Gesundheitsbehörde nach, in Deutschland beim Gesundheitsamt. Dieser Artikel ersetzt keinen ärztlichen Rat.", kind: "warn", title: "Bitte beachten" },
      ],
    },
  ],
  faq: [
    {
      q: "Darf man sich bei Nagelpilz Gelnägel machen lassen?",
      a: "Eine Nageldesignerin kann nicht feststellen, ob ein Nagel einen Pilz hat, denn mit bloßem Auge ist das nicht sicher zu erkennen. Auf einen Nagel, der grün, gelb oder braun verfärbt, verdickt, bröckelig ist oder sich vom Nagelbett löst, kommt aber kein Gel. Lack heilt nichts und versteckt das Problem nur, bis es schlimmer wird. Zuerst sollten Arzt oder Apotheke den Nagel ansehen.",
    },
    {
      q: "Kann man mit Bindehautentzündung oder Gerstenkorn eine Wimpernverlängerung bekommen?",
      a: "Nein. Gerötete, juckende, tränende oder verklebte Augen, ein Gerstenkorn oder geschwollene, gerötete, verkrustete Lidränder sind Gründe, nicht zu behandeln. Nach einer Augeninfektion oder Augenoperation wird mit der Wimpernverlängerung gewartet, bis der Arzt zustimmt.",
    },
    {
      q: "Darf man während einer Isotretinoin-Behandlung zum Waxing?",
      a: "Nein. Isotretinoin macht die Haut dünn und empfindlich, und Wachs kann eine Hautschicht mit abreißen. Kein Waxing während der Behandlung und etwa sechs Monate nach dem Absetzen. Bei Retinoidcremes gelten die Anweisungen des Wachsherstellers und der Rat der verschreibenden Ärztin oder des Arztes.",
    },
    {
      q: "Dürfen Menschen mit Diabetes zur Fußpflege ins Studio?",
      a: "Ja, wenn am Fuß kein Geschwür und keine Wunde ist, aber mit besonderer Vorsicht: nur lauwarmes Wasser, kein langes Fußbad, keine Klingen und kein Wegschneiden von Haut. Bei Diabetes kann das Gefühl in den Füßen vermindert sein, und kleine Schnitte heilen langsam. Bei einem Geschwür oder einer Wunde wird nicht behandelt; dann gehört der Fuß zum Arzt oder zur Podologin.",
    },
    {
      q: "Was macht der Friseur, wenn er Kopfläuse findet?",
      a: "Aufhören, ohne Panik und ohne es laut auszusprechen. Der Kundin unter vier Augen Bescheid geben und den Weg in die Apotheke empfehlen. Danach Handtücher waschen und Kämme, Scheren und Umhang gründlich aufbereiten, bevor sie wieder benutzt werden.",
    },
    {
      q: "Soll man behandeln, wenn die Kundin sagt, sie übernehme die Verantwortung?",
      a: "Nein. Diese Zusage macht weder ein rotes Auge klar noch eine Wunde heil. Wiederholen Sie freundlich, dass Sie zu ihrer Sicherheit ablehnen, und bieten Sie eine Alternative an: die gesunden Stellen behandeln, eine andere Leistung oder einen neuen Termin.",
    },
  ],
  related: ["di-ung-hoa-chat", "xu-ly-su-co", "ve-sinh-dung-cu", "rua-tay-gang-tay"],
};

export default article;
