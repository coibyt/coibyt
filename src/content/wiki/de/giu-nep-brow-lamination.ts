import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/giu-nep-brow-lamination/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "brow-lamination-pflege-danach",
  lesson: "giu-nep-brow-lamination",
  category: "tips",
  title: "Brow Lamination Pflege: 5 Schritte, damit die Brauen 6 Wochen in Form bleiben",
  metaTitle: "Brow Lamination Pflege: so hält die Form 6 Wochen",
  metaDescription:
    "Brow Lamination Pflege: 24 Stunden trocken, morgens bürsten, abends pflegen, in der ersten Woche keine Sauna, kein Schwimmbad, kein Peeling, kein Retinol.",
  keyword: "Brow Lamination Pflege",
  keywords: [
    "Brow Lamination Gesicht waschen",
    "Brow Lamination wie oft",
    "Brow Lamination hält nicht",
    "Augenbrauenöl nach Lamination",
    "Sauna nach Brow Lamination",
    "Retinol nach Brow Lamination",
  ],
  excerpt: "Wie lange laminierte Brauen ihre Form halten, entscheiden vor allem die ersten 24 Stunden und die erste Woche. Fünf Punkte zum Merken, vom Trockenhalten bis zum Bürsten und Pflegen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-thu-gian-mat-nham-long-may-gon"),
    alt: "Eine Kundin mit weißem Haarband entspannt mit geschlossenen Augen und gepflegten Brauen auf einem Behandlungsstuhl, hinter ihr ein Bogenfenster und Orchideen",
  },
  takeaways: [
    "**Halten Sie die Brauen in den ersten 24 Stunden komplett trocken**: nicht waschen, nicht schwitzen, kein Brauen-Make-up.",
    "**Jeden Morgen** bürsten Sie die Härchen mit einer sauberen Brauenbürste nach oben in Form. Das dauert ein paar Sekunden.",
    "**Jeden Abend** tragen Sie etwas Augenbrauenöl oder Brauenserum auf, weil die Laminationslösung die Härchen austrocknet.",
    "**In der ersten Woche** meiden Sie Sauna, Schwimmen, Peelings und Retinolcremes im Brauenbereich.",
    "**Wiederholen Sie nach 6–8 Wochen**, nicht früher, damit sich die Brauenhärchen erholen.",
  ],
  intro: [
    "Die richtige Brow Lamination Pflege entscheidet, ob Ihre Brauen die vollen sechs Wochen in Form bleiben oder nach ein paar Tagen zusammenfallen. Wenn Sie das Studio verlassen, sind die Härchen umgeformt und fixiert, doch in den ersten Stunden setzt sich die Form noch. Wasser, Schweiß und ein paar harmlos wirkende Pflegegewohnheiten können sie früh zusammenfallen lassen oder die Härchen trocken und kraus machen.",
    "Dieser Artikel folgt der Lektion „Keep a brow lamination looking good for 6 weeks“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, kurzen Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Sie bekommen eine kurze Liste zum Abhaken: was in den ersten 24 Stunden gilt, was Sie morgens und abends tun, was Sie in der ersten Woche meiden und wann Sie wieder buchen.",
  ],
  sections: [
    {
      id: "warum-pflege",
      title: "Warum eine Brow Lamination Pflege braucht",
      blocks: [
        { p: "Bei der Brow Lamination werden die Brauenhärchen neu geformt und dann in eine ordentliche Richtung gebürstet. Wie beim Wimpernlifting macht eine erste Lösung die innere Struktur des Haars weich, damit es eine neue Form annimmt, eine zweite fixiert diese Form. Aus diesen beiden Tatsachen ergeben sich fast alle Ratschläge unten." },
        {
          ul: [
            "**Die Form braucht Zeit, um sich zu setzen.** Werden die Brauen in den ersten 24 Stunden zu früh nass, fällt die Form leicht zusammen.",
            "**Die Lösung trocknet die Brauenhärchen aus.** Trockene Härchen wirken kraus und stumpf und brauchen deshalb jeden Tag Pflege.",
          ],
        },
        { p: "Haben Sie die Behandlung noch vor sich und überlegen noch zwischen Lamination, Färben und Permanent Make-up, lesen Sie zuerst [was ist Brow Lamination](lesson:brow-lami-tint-phun)." },
      ],
    },
    {
      id: "was-meiden",
      title: "Was Sie in der ersten Woche meiden sollten",
      blocks: [
        {
          table: {
            head: ["Meiden", "Wie lange", "Warum"],
            rows: [
              ["Brauen waschen oder nass machen", "Erste 24 Stunden", "Die Form setzt sich und fällt bei frühem Wasser zusammen"],
              ["Starkes Schwitzen", "Erste 24 Stunden", "Feuchtigkeit lässt die Form zusammenfallen"],
              ["Brauen-Make-up", "Erste 24 Stunden", "Härchen nicht berühren oder reiben"],
              ["Sauna, Schwimmen", "Erste Woche", "Hitze und Wasser schwächen die Form"],
              ["Peeling, Retinolcreme an den Brauen", "Erste Woche", "Die Haut hatte gerade Kontakt mit der Lösung"],
            ],
          },
        },
        { img: { src: img("khach-hoi-ve-kem-retinol-dang-dung"), alt: "Eine Kundin im Bademantel sitzt auf einer Spa-Liege und zeigt der Kosmetikerin eine Cremetube, in einem Raum mit weißen Orchideen", caption: "Sie verwenden eine Retinolcreme oder ein Peeling? Lassen Sie den Brauenbereich in der ersten Woche aus." } },
        { note: "Schweißtreibendes Training, Sauna oder Schwimmen schon im Kalender? Legen Sie den Lamination-Termin so, dass die ersten 24 Stunden frei sind und in der ersten Woche weder Sauna noch Schwimmbad anstehen.", kind: "tip", title: "Den Termin planen" },
      ],
    },
    {
      id: "form-weg-oder-trocken",
      title: "Brow Lamination hält nicht oder die Brauen fühlen sich trocken an",
      blocks: [
        { p: "Sind Ihre Brauen am ersten Tag nass geworden, ist die Form vielleicht nicht mehr so ordentlich wie beim Verlassen des Studios. Eilen Sie nicht gleich zur nächsten Behandlung. Bürsten Sie die Härchen weiter jeden Morgen in Form und pflegen Sie sie jeden Abend, und fragen Sie Ihre Kosmetikerin, wenn die Form nicht hält." },
        { p: "Wiederholen Sie die Lamination nicht früher als nach sechs bis acht Wochen. Die Lösung hat die Härchen bereits ausgetrocknet, und eine zweite Behandlung zu früh kann sie trocken und brüchig machen, bis sie abbrechen. Dann bleibt nur, auf neue Härchen zu warten." },
        { note: "Bleibt der Brauenbereich nach der Behandlung gerötet, juckt, schwillt an oder brennt er, sagen Sie es dem Studio und fragen Sie eine Ärztin oder einen Arzt. Tragen Sie keine zusätzlichen, unbekannten Produkte auf diese Haut auf. Siehe auch [Gelallergie, Wimpernkleber und Haarfarbe](lesson:di-ung-hoa-chat).", kind: "warn", title: "Wenn die Haut reagiert" },
        { img: { src: img("chuyen-vien-dan-do-khach-sau-lieu-trinh"), alt: "Eine Kosmetikerin in cremefarbenem Oberteil hält ein Klemmbrett und gibt einer Kundin mit Haarband und Bademantel, die in einem Sessel sitzt, lächelnd Pflegetipps", caption: "Hören Sie bei den Pflegetipps vor dem Gehen genau zu, besonders, welches Öl Sie verwenden sollen." } },
      ],
    },
    {
      id: "wie-oft",
      title: "Brow Lamination: wie oft ist sie möglich?",
      blocks: [
        { p: "Die Form hält meist etwa sechs bis acht Wochen. Danach wachsen neue, nicht laminierte Brauenhärchen nach, und die Brauen werden nach und nach wieder so wie vorher. Das ist der Zeitpunkt für die Wiederholung, nicht früher, damit sich die Härchen zwischen zwei Behandlungen mit der Lösung erholen können." },
        { img: { src: img("ghi-ngay-lam-de-hen-lan-sau"), alt: "Eine Kosmetikerin sitzt an einem Marmortisch neben einem Bogenfenster und tippt Notizen in ein Tablet, hinter ihr stehen eine Behandlungsliege und Fläschchen mit ätherischen Ölen", caption: "Wer das Behandlungsdatum notiert, weiß zusammen mit dem Studio, wann der nächste Termin fällig ist." } },
        { p: "Am einfachsten buchen Sie den nächsten Termin gleich, wenn dieser vorbei ist. Bei VaraaAi finden Sie Ihre Buchungen unter [„Meine Buchungen“](lesson:lich-hen-cua-toi), wo Sie sie bei Bedarf prüfen oder ändern." },
      ],
    },
    {
      id: "brow-lamination-ausprobieren",
      title: "Brow Lamination ausprobieren?",
      blocks: [
        { p: "Sie können [dem Salon schreiben](lesson:chat-voi-salon) und fragen, ob Ihre Brauen für eine Lamination geeignet sind, und dann [online buchen](lesson:dat-lich-online): Behandlung wählen, Uhrzeit wählen, fertig. Die Lektion stammt von Moja Beauty in Helsinki; dort buchen Sie über [die Buchungsseite von Moja Beauty](/b/moja-beauty). Kälte trocknet auch Wimpern und Brauen aus, und der Artikel [Wimpern und Nägel im Winter pflegen](lesson:mi-mong-mua-dong) hat noch ein paar hilfreiche Gewohnheiten." },
      ],
    },
  ],
  howTo: {
    title: "Brow Lamination Pflege Schritt für Schritt",
    id: "pflege-schritte",
    after: "warum-pflege",
    lead: "Fünf Punkte in der Reihenfolge, in der sie anstehen, vom Verlassen des Studios bis zum nächsten Termin.",
    steps: [
      {
        name: "Brauen 24 Stunden trocken halten",
        text: "Waschen Sie die Brauen nicht, lassen Sie keinen Schweiß darauf laufen und tragen Sie kein Brauen-Make-up. In dieser Zeit setzt sich die Form, und zu frühes Wasser lässt sie zusammenfallen. Beim Gesichtwaschen sparen Sie die Brauen aus und tupfen die Haut rundherum sanft trocken.",
      },
      {
        name: "Jeden Morgen die Härchen nach oben in Form bürsten",
        text: "Bürsten Sie die Härchen mit einer sauberen Brauenbürste in die Richtung, die Ihre Kosmetikerin festgelegt hat. In wenigen Sekunden sind die Brauen ordentlich, ohne Gel und ohne Stift. Bürsten Sie leicht und ziehen Sie nicht, sonst ändern die Härchen ihre Richtung.",
        image: { src: img("chai-soi-len-theo-mot-nep-sau-khi-uon"), alt: "Eine Kosmetikerin mit schwarzen Handschuhen kämmt mit einem Metallwerkzeug jede Wimper nach oben auf ein Silikonpad, darüber sind die vollen, gepflegten Brauen der Kundin zu sehen" },
      },
      {
        name: "Jeden Abend die Brauen pflegen",
        text: "Tragen Sie etwas Augenbrauenöl oder Brauenserum auf. Die Laminationslösung trocknet die Härchen aus, und regelmäßige Pflege macht sie wieder weich und glänzend. Eine kleine Menge genügt; wischen Sie Überschuss ab, damit nichts in die Augen läuft.",
      },
      {
        name: "In der ersten Woche Hitze und starke Produkte meiden",
        text: "Keine Sauna, kein Schwimmen, kein Peeling und keine Retinolcreme im Brauenbereich in der ersten Woche. Hitze, Wasser und diese Produkte können die Form schwächen oder die Haut um die Brauen reizen.",
      },
      {
        name: "Nach 6–8 Wochen wiederholen",
        text: "Buchen Sie die nächste Behandlung in sechs bis acht Wochen, wenn neue Brauenhärchen nachgewachsen sind. Gehen Sie nicht früher, damit sich die Härchen zwischen zwei Laminationen erholen.",
      },
    ],
  },
  faq: [
    {
      q: "Darf ich nach einer Brow Lamination das Gesicht waschen?",
      a: "Halten Sie den Brauenbereich in den ersten 24 Stunden komplett trocken: Brauen nicht waschen, nicht schwitzen, kein Brauen-Make-up. Den Rest des Gesichts können Sie reinigen, halten Sie aber Wasser von den Brauen fern, denn zu frühes Nasswerden lässt die Form zusammenfallen.",
    },
    {
      q: "Wie lange hält eine Brow Lamination?",
      a: "Die Form hält meist etwa sechs bis acht Wochen. Wer die Brauen in den ersten 24 Stunden trocken hält, sie jeden Morgen bürstet und jeden Abend pflegt, hat die ganze Zeit schöne Brauen.",
    },
    {
      q: "Wie oft kann man eine Brow Lamination machen lassen?",
      a: "Alle sechs bis acht Wochen. Gehen Sie nicht früher, damit sich die Brauenhärchen erholen, denn die Lösung trocknet sie aus, und eine zu frühe Wiederholung kann sie trocken und brüchig machen.",
    },
    {
      q: "Darf ich nach einer Brow Lamination in die Sauna?",
      a: "Verzichten Sie in der ersten Woche nach der Behandlung auf Sauna und Schwimmen. Hitze und Wasser können die Form schwächen, bevor sie sich setzen konnte.",
    },
    {
      q: "Was trage ich nach der Lamination auf die Brauen auf?",
      a: "Tragen Sie jeden Abend etwas Augenbrauenöl oder Brauenserum auf. Die Laminationslösung trocknet die Härchen aus, und regelmäßige Pflege hält sie weich und glänzend. Fragen Sie Ihre Kosmetikerin, welches Produkt zu Ihren Brauen passt.",
    },
    {
      q: "Darf ich nach einer Brow Lamination Retinol verwenden?",
      a: "In der ersten Woche halten Sie Retinolcremes und Peelings vom Brauenbereich fern. Im übrigen Gesicht können Sie Ihre gewohnte Pflege beibehalten, sparen Sie dabei aber die Brauen aus.",
    },
  ],
  related: ["brow-lami-tint-phun", "mi-mong-mua-dong", "cham-soc-sau-lam-mi", "lash-lift-hieu-dung"],
};

export default article;
