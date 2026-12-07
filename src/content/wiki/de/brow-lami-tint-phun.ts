import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/brow-lami-tint-phun/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "brow-lamination-faerben-oder-permanent-make-up",
  lesson: "brow-lami-tint-phun",
  category: "tips",
  title: "Brow Lamination, Augenbrauen färben oder Permanent Make-up: was jede Behandlung macht, wie lange sie hält und für wen sie passt",
  metaTitle: "Brow Lamination, Färben oder Permanent Make-up?",
  metaDescription:
    "Was ist Brow Lamination, was unterscheidet sie vom Augenbrauen färben und vom Permanent Make-up, wie lange hält jede und was passt zu widerspenstigen Brauen?",
  keyword: "Brow Lamination",
  keywords: [
    "Brow Lamination wie lange hält",
    "Augenbrauen färben wie lange hält",
    "Brow Lamination oder färben",
    "Permanent Make-up Augenbrauen Haltbarkeit",
    "Augenbrauen laminieren",
    "widerspenstige Augenbrauen",
  ],
  excerpt: "Drei Wege zu schönen Brauen am Morgen ohne Stift: die Härchen neu ausrichten, sie färben oder Permanent Make-up. Was jeder bewirkt, wie lange er hält und für wen er passt.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-voi-long-may-gon-gang-tu-nhien"),
    alt: "Porträt in Nahaufnahme einer Frau mit blondem Haar im ordentlichen Dutt und gepflegten, natürlichen Augenbrauen, die in einem hellen Behandlungsraum geradeaus blickt",
  },
  takeaways: [
    "**Brow Lamination** formt die Brauenhärchen neu und legt sie in eine einheitliche Richtung, sodass die Brauen voller und natürlich wirken, für etwa **6–8 Wochen**.",
    "**Augenbrauen färben** gibt jedem Härchen Farbe, wirkt am besten bei hellen Brauen, und die Farbe hält etwa **3–4 Wochen**.",
    "**Permanent Make-up** bringt Pigment in die obere Hautschicht und ergibt eine feste Brauenform für etwa **1–3 Jahre**.",
    "Die schnelle Wahl: widerspenstige Brauen, Lamination; helle Brauen, Färben; lange Haltbarkeit, Permanent Make-up.",
    "Für Permanent Make-up wählen Sie eine ausgebildete Fachkraft und **machen vorher einen Allergietest**.",
  ],
  intro: [
    "Was ist Brow Lamination, und was unterscheidet sie vom Augenbrauen färben oder vom Permanent Make-up? Alle drei haben dasselbe Ziel: jeden Morgen schöne Brauen im Spiegel, ohne Stift und ohne Gel. Doch jede Behandlung setzt an etwas anderem an. Die Lamination ändert die Richtung der Härchen, die Farbe ändert ihren Ton, und Permanent Make-up lässt die Härchen in Ruhe und zeichnet die Brauenform in die Haut.",
    "Dieser Artikel folgt der Lektion „Brow lamination, brow tint or permanent make-up?“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, kurzen Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Danach wissen Sie, was jede Behandlung macht, wie lange sie hält und welche zu Ihren Brauen passt.",
  ],
  sections: [
    {
      id: "drei-wege-im-vergleich",
      title: "Brow Lamination, Färben und Permanent Make-up im Vergleich",
      blocks: [
        {
          table: {
            head: ["Behandlung", "Was sie macht", "Wie lange sie hält"],
            rows: [
              ["Brow Lamination", "Richtet die Härchen in eine Richtung aus", "Etwa 6–8 Wochen"],
              ["Augenbrauen färben", "Färbt jedes Brauenhärchen", "Etwa 3–4 Wochen"],
              ["Permanent Make-up", "Bringt Pigment in die obere Hautschicht", "Etwa 1–3 Jahre"],
            ],
          },
        },
        { p: "Die ersten beiden arbeiten mit Ihren eigenen Brauenhärchen. Das Ergebnis ist weich und natürlich und verschwindet, während die Härchen wachsen und ausfallen. Permanent Make-up sitzt in der Haut, hält deshalb viel länger und lässt sich auch viel schwerer rückgängig machen, wenn Sie es sich anders überlegen." },
      ],
    },
    {
      id: "brow-lamination",
      title: "Was Brow Lamination macht: Härchen in eine Richtung legen",
      blocks: [
        { p: "Bei der Brow Lamination werden die Brauenhärchen neu geformt und dann in eine ordentliche, einheitliche Richtung gebürstet. Von Natur aus wachsen Brauenhärchen kreuz und quer: Manche zeigen nach unten, andere kringeln sich zur Seite. Nach der Lamination sind sie aufgerichtet und liegen in dieselbe Richtung, die Brauen wirken voller und gepflegter und bestehen doch aus Ihren eigenen Härchen." },
        { p: "Das Prinzip ist dasselbe wie beim Wimpernlifting: Eine erste Lösung macht die innere Struktur des Haars weich, damit es eine neue Form annimmt, eine zweite fixiert diese Form. Weil die Härchen umgeformt wurden, hält der Effekt etwa sechs bis acht Wochen, bis neue Brauenhärchen nachgewachsen sind und sie ersetzen." },
        { img: { src: img("khuon-silicone-dinh-hinh-soi-theo-mot-nep"), alt: "Nahaufnahme des geschlossenen Auges einer Kundin, während eine Kosmetikerin mit schwarzen Handschuhen ein rosa Silikonpad an den Wimpernkranz drückt, darüber volle, gepflegte Brauen", caption: "Ein Wimpernlifting: Die Härchen werden in eine Richtung gelegt und mit einer Lösung fixiert. Brow Lamination funktioniert an den Brauen genauso." } },
        { p: "Die Lamination passt zu widerspenstigen Brauen, deren Härchen in viele Richtungen wachsen, und zu recht dichten Brauen, die nicht in Form bleiben. Sie fügt keine Härchen hinzu: Eine Stelle, an der die Braue wirklich kahl ist, bleibt auch danach kahl." },
        { note: "Die Laminationslösung trocknet die Brauenhärchen aus, deshalb sollte die Behandlung nicht früher als nach sechs bis acht Wochen wiederholt werden. Wie Sie die Brauen danach pflegen und was Sie meiden sollten, steht im Artikel [Brow Lamination Pflege](lesson:giu-nep-brow-lamination).", kind: "tip", title: "Nach der Behandlung" },
      ],
    },
    {
      id: "augenbrauen-faerben",
      title: "Augenbrauen färben: Kontur für helle Brauen",
      blocks: [
        { p: "Beim Färben bekommt jedes Brauenhärchen Farbe. Blonde Brauen oder Brauen mit vielen feinen, hellen Härchen wirken im Gesicht oft licht und blass, auch wenn genug Härchen da sind. Nach dem Färben werden diese Härchen sichtbar, und die Brauen wirken dunkler und klarer." },
        { img: { src: img("to-thuoc-nhuom-len-tung-soi"), alt: "Eine Kosmetikerin mit schwarzen Handschuhen trägt mit einem kleinen Pinsel dunkelbraune Farbe auf Wimpern auf, die auf einem Pad aufgerichtet sind, darüber sind die Brauen der Kundin gut zu sehen", caption: "Die Farbe kommt auf die Härchen, nicht auf die Haut. Das Foto zeigt das Wimpernfärben; beim Augenbrauen färben gilt dasselbe Prinzip." } },
        { p: "Die Farbe hält etwa drei bis vier Wochen und verblasst dann. Verwendet wird eine Farbe, die eigens für Wimpern und Brauen bestimmt ist, im Ton passend zu Brauen und Haar. Haarfarbe hat am Auge nichts zu suchen." },
        { p: "Viele Hersteller von Wimpern- und Brauenfarbe schreiben vorher einen Allergietest vor, meist etwa 48 Stunden vor dem Termin, an einer kleinen Hautstelle wie hinter dem Ohr oder in der Armbeuge. Wird die Teststelle rot, juckt, schwillt an oder brennt sie, wird nicht gefärbt." },
        { img: { src: img("thu-phan-ung-thuoc-nhuom-o-khuyu-tay"), alt: "Eine Kosmetikerin mit schwarzen Handschuhen tupft etwas Testprodukt auf die Innenseite des Ellenbogens einer Kundin, die in einem cremefarbenen Sessel sitzt", caption: "Allergietest in der Armbeuge vor dem Färben, nach Herstellerangabe." } },
      ],
    },
    {
      id: "permanent-make-up",
      title: "Permanent Make-up für die Augenbrauen: lange haltbar, also sorgfältig wählen",
      blocks: [
        { p: "Beim Permanent Make-up wird Pigment in die obere Hautschicht eingebracht und dort eine feste Brauenform angelegt. Es hängt nicht davon ab, wie viele Brauenhärchen Sie haben, und passt deshalb zu allen, die lange schöne Brauen ohne monatliche Pflegetermine möchten. Das Ergebnis hält etwa ein bis drei Jahre." },
        { note: "Weil das Pigment in der Haut sitzt, wählen Sie eine ausgebildete Fachkraft und machen Sie vor der Behandlung einen Allergietest. Darauf legt die Lektion besonderen Wert. Die Regeln für Permanent Make-up unterscheiden sich von Land zu Land; fragen Sie das Studio vor der Buchung nach Ausbildung und Genehmigungen, und wenden Sie sich bei Fragen zu den Vorschriften an Ihr örtliches Gesundheitsamt.", kind: "warn", title: "Vor dem Permanent Make-up" },
        { p: "Permanent Make-up ist eine langfristige Entscheidung. Sind Sie noch nicht sicher, welche Form und welche Farbtiefe Ihnen gefällt, probieren Sie zuerst Lamination oder Färben aus, denn beide verschwinden nach einigen Wochen wieder." },
      ],
    },
    {
      id: "was-waehlen",
      title: "Brow Lamination oder färben, oder Permanent Make-up: was wählen?",
      blocks: [
        {
          table: {
            head: ["Ihre Brauen", "Probieren Sie"],
            rows: [
              ["Widerspenstige Härchen, die nicht liegen bleiben", "Brow Lamination"],
              ["Blonde Brauen, helle Härchen", "Augenbrauen färben"],
              ["Lange haltbare Brauen mit wenig Aufwand", "Permanent Make-up"],
            ],
          },
        },
        { img: { src: img("long-may-tu-nhien-cua-phu-nu-trung-nien"), alt: "Porträt in Nahaufnahme einer Frau mittleren Alters mit braunem Haar, natürlichen Augenbrauen und blauen Augen, die in weichem Licht geradeaus blickt" } },
        { p: "Manchmal passt vorerst keine der drei: wenn Ihre Augen gerötet, entzündet oder tränend sind, die Haut drumherum gereizt ist oder Sie schon einmal auf eine Laminationslösung oder Farbe reagiert haben. Sagen Sie das dem Studio deutlich, und fragen Sie im Zweifel eine Ärztin oder einen Arzt. Die Anzeichen einer allergischen Reaktion beschreibt der Artikel [Gelallergie, Wimpernkleber und Haarfarbe](lesson:di-ung-hoa-chat)." },
        { img: { src: img("tu-van-chon-cach-lam-may-voi-khach"), alt: "Eine Kosmetikerin mit dunklem Haar im hohen Dutt füllt einen Beratungsbogen aus und spricht mit einer blonden Kundin im cremefarbenen Strickpullover, die in einem Sessel sitzt", caption: "Sagen Sie Ihrer Kosmetikerin, wie Ihre Brauen morgens aussehen sollen und ob Sie schon einmal allergisch reagiert haben." } },
      ],
    },
    {
      id: "beraten-und-buchen",
      title: "Beraten lassen und Brauen-Termin buchen",
      blocks: [
        { p: "Sie wissen nicht, was zu Ihren Brauen passt? Fotografieren Sie sie ohne Make-up und [schreiben Sie dem Salon](lesson:chat-voi-salon). Bei VaraaAi [buchen Sie online](lesson:dat-lich-online), indem Sie Behandlung und Uhrzeit wählen, mehr ist nicht nötig. Die Lektion stammt von Moja Beauty in Helsinki; die Brauenbehandlungen finden Sie auf [der Buchungsseite von Moja Beauty](/b/moja-beauty)." },
        { p: "Denken Sie auch über Ihre Wimpern nach? Dann vergleicht der Artikel [Wimpernlifting oder Wimpernverlängerung](lesson:noi-mi-vs-uon-mi) die beiden auf dieselbe Weise. Wie Lifting- und Farblösungen wirken, erklärt der Artikel [was ist ein Wimpernlifting](lesson:lash-lift-hieu-dung) aus dem Kurs für Wimpernstylistinnen." },
      ],
    },
  ],
  faq: [
    {
      q: "Was ist Brow Lamination?",
      a: "Bei der Brow Lamination werden die Brauenhärchen neu geformt und dann in eine ordentliche, einheitliche Richtung gebürstet. Die Härchen sind aufgerichtet und liegen gleich, sodass die Brauen ohne Gel oder Stift voller und natürlich wirken.",
    },
    {
      q: "Wie lange hält eine Brow Lamination?",
      a: "Der Effekt hält etwa sechs bis acht Wochen. Danach wachsen neue Brauenhärchen nach, und die Form lässt nach. Wiederholen Sie die Behandlung nicht früher, damit sich die Härchen erholen können.",
    },
    {
      q: "Wie lange halten gefärbte Augenbrauen?",
      a: "Augenbrauenfarbe hält etwa drei bis vier Wochen und verblasst dann. Sie wirkt am besten bei blonden Brauen oder hellen Härchen und lässt die Brauen klarer und dunkler aussehen.",
    },
    {
      q: "Wie lange hält Permanent Make-up an den Augenbrauen?",
      a: "Permanent Make-up hält etwa ein bis drei Jahre, weil das Pigment in die obere Hautschicht eingebracht wird. Wählen Sie eine ausgebildete Fachkraft und machen Sie vor der Behandlung einen Allergietest.",
    },
    {
      q: "Brow Lamination oder Permanent Make-up, was ist besser?",
      a: "Sind Ihre Brauenhärchen widerspenstig und bleiben nicht liegen, wählen Sie die Lamination: Das Ergebnis ist natürlich und verschwindet nach sechs bis acht Wochen. Möchten Sie lange schöne Brauen mit wenig Aufwand, hält Permanent Make-up ein bis drei Jahre, ist aber eine langfristige Entscheidung, und die Fachkraft muss sorgfältig gewählt werden.",
    },
    {
      q: "Braucht man vor dem Augenbrauen färben einen Allergietest?",
      a: "Viele Hersteller von Brauenfarbe schreiben einen Allergietest vor, meist etwa 48 Stunden vor dem Termin, an einer kleinen Hautstelle wie hinter dem Ohr oder in der Armbeuge. Wird die Teststelle rot, juckt, schwillt an oder brennt sie, sollte nicht gefärbt werden.",
    },
  ],
  related: ["giu-nep-brow-lamination", "noi-mi-vs-uon-mi", "mi-mong-mua-dong", "lash-lift-hieu-dung"],
};

export default article;
