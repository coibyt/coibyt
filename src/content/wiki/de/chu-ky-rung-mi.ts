import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chu-ky-rung-mi/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "wimpern-fallen-aus-normal-wimpernzyklus",
  lesson: "chu-ky-rung-mi",
  category: "tips",
  title: "Wimpern fallen aus: wann das normal ist, die drei Phasen einer Wimper und warum Extensions mitgehen",
  metaTitle: "Wimpern fallen aus: normal? Der Wachstumszyklus erklärt",
  metaDescription:
    "2–5 ausgefallene Wimpern am Tag sind normal. Die drei Phasen einer Wimper, warum Extensions mit ihr ausfallen und warum Sie keine Wimpern ausreißen sollten.",
  keyword: "Wimpern fallen aus normal",
  keywords: ["Wimpern Wachstumszyklus", "wie viele Wimpern verliert man am Tag", "warum fällt meine Wimpernverlängerung aus", "wachsen ausgerissene Wimpern nach", "wie lange brauchen Wimpern zum Nachwachsen", "viele Wimpern ausgefallen"],
  excerpt: "Jeden Morgen ein paar Wimpern zu finden ist normal. Jede Wimper durchläuft drei Phasen, und Extensions fallen mit Ihren Naturwimpern aus, nicht weil etwas falsch läuft.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("co-gai-nhin-len-voi-hang-mi-noi-day"),
    alt: "Eine blonde Frau im Dreiviertelprofil blickt mit offenen Augen nach oben in die Ferne, ihre vollen schwarzen Extensions sind im weichen Licht gut zu sehen",
  },
  takeaways: [
    "**2–5 Wimpern am Tag** zu verlieren ist normal, weil jede Wimper in einer anderen Phase ist.",
    "Jede Wimper durchläuft drei Phasen: **Wachstum** (etwa 4–6 Wochen), **Übergang** (2–3 Wochen) und **Ruhe** (einige Monate), danach fällt sie aus.",
    "Extensions sitzen auf Naturwimpern. Fällt eine Naturwimper aus, geht die Extension mit, und das heißt nicht, dass etwas falsch ist.",
    "Reißen oder zupfen Sie keine Wimpern aus: Die neue Wimper wächst dann langsamer nach.",
    "Das Auffüllen nach 2–3 Wochen schließt die Lücken, die der natürliche Wimpernausfall hinterlässt.",
  ],
  intro: [
    "Wimpern fallen aus, jeden Tag ein paar, und das ist normal. Morgens ein paar Wimpern auf dem Kissen oder der Wange zu finden passiert allen, mit oder ohne Wimpernverlängerung. Jede Wimper hat ihren eigenen Lebenszyklus aus drei Phasen. Ist sie am Ende angekommen, fällt sie aus, damit an ihrer Stelle eine neue wachsen kann.",
    "Dieser Artikel folgt der Lektion „Why losing 2–5 lashes a day is normal“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, einer Reihe kurzer Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Danach verstehen Sie die drei Phasen einer Wimper, wissen, warum Extensions nach und nach ausfallen, und warum ein Auffülltermin alle zwei bis drei Wochen sinnvoll ist.",
  ],
  sections: [
    {
      id: "drei-phasen",
      title: "Der Wachstumszyklus der Wimpern: drei Phasen für jede Wimper",
      blocks: [
        { p: "Eine Wimper wächst nicht ewig. Jede durchläuft drei Phasen: Wachstum, Übergang, dann Ruhe und Ausfall. Die Zahlen unten sind die üblichen Spannen aus der Lektion; bei jedem Menschen weichen sie etwas ab." },
        {
          table: {
            head: ["Phase", "Dauer", "Die Wimper in dieser Zeit"],
            rows: [
              ["Wachstum", "Etwa 4–6 Wochen", "Wird täglich länger, ist noch kurz und fein"],
              ["Übergang", "2–3 Wochen", "Wird nicht mehr länger"],
              ["Ruhe", "Einige Monate", "Bleibt, fällt dann für eine neue Wimper aus"],
            ],
          },
        },
        { h3: "Wachstumsphase" },
        { p: "Etwa vier bis sechs Wochen lang wird die Wimper jeden Tag länger. Eine wachsende Wimper ist noch kurz und fein. Deshalb wählt eine Wimpernstylistin für diese Wimpern leichte Extensions: Eine junge Wimper kann eine lange, schwere Extension noch nicht tragen." },
        { img: { src: img("mi-that-co-soi-dai-khoe-va-soi-ngan-non"), alt: "Nahaufnahme des geschlossenen Auges einer Kundin, an dem lange, kräftige Naturwimpern neben kurzen, feinen Wimpern stehen, die noch wachsen", caption: "Auf jedem Lid stehen immer lange, kräftige und kurze, junge Wimpern." } },
        { h3: "Übergangsphase" },
        { p: "Diese Phase dauert nur zwei bis drei Wochen, und die Wimper wächst nicht mehr. Ziehen oder zupfen Sie jetzt keine Wimpern aus: Eine vor ihrer Zeit ausgerissene Wimper lässt die neue langsamer nachwachsen." },
        { h3: "Ruhephase" },
        { p: "Die Ruhephase dauert einige Monate. Die Wimper wird nicht mehr länger, und am Ende der Phase fällt sie von selbst aus, damit eine neue Wimper ihren Platz einnehmen kann." },
      ],
    },
    {
      id: "warum-2-5-wimpern",
      title: "Wie viele Wimpern verliert man am Tag, und warum 2–5 normal sind",
      blocks: [
        { p: "Die Wimpern eines Lids sind nicht im Gleichtakt. Zu jedem Zeitpunkt wachsen einige, andere sind im Übergang, wieder andere ruhen oder stehen kurz vor dem Ausfall. Deshalb fällt der Wimpernkranz nie auf einmal aus, sondern erneuert sich Wimper für Wimper. Jeden Tag erreichen einige Wimpern das Ende ihres Zyklus, und zwei bis fünf am Tag zu verlieren ist normal." },
        { p: "Eine von selbst ausgefallene Wimper hat an der Wurzel oft eine kleine, helle Verdickung. Hat die Wimper, die Sie finden, dieses kleine Knötchen, war einfach ihre Zeit gekommen." },
        { note: "Fallen Wimpern stellenweise aus, deutlich mehr als sonst, oder zusammen mit Rötung, Juckreiz oder Schwellung am Lidrand, ist das nicht mehr der normale Zyklus. Gehen Sie zum Arzt.", kind: "warn", title: "Wenn es nicht normal ist" },
      ],
    },
    {
      id: "extensions-gehen-mit",
      title: "Warum die Wimpernverlängerung ausfällt: Sie geht mit Ihren Naturwimpern",
      blocks: [
        { p: "Jede Extension sitzt auf einer Naturwimper. Erreicht diese Naturwimper das Ende ihres Zyklus und fällt aus, geht die Extension mit. Sie finden dann eine Extension, an der eine kleinere Naturwimper entlangläuft, mit heller Verdickung an der Wurzel." },
        { img: { src: img("soi-mi-that-rung-tu-nhien-con-mang-soi-noi"), alt: "Auf der Fingerspitze eines schwarzen Handschuhs liegt eine von selbst ausgefallene Naturwimper mit kleiner heller Verdickung an der Wurzel, an der noch eine schwarze Extension hängt", caption: "Eine von selbst ausgefallene Naturwimper, die ihre Extension noch trägt." } },
        { p: "Das bedeutet nicht, dass Extensions oder Kleber schlecht sind. Es ist der Lebenszyklus Ihrer Naturwimpern. Nach zwei bis drei Wochen sind so viele Wimpern ausgefallen, dass der Wimpernkranz licht und ungleichmäßig wirkt, und die verbliebenen sind herausgewachsen, sodass die Klebestelle weiter vom Lid entfernt sitzt. Dann ist es Zeit zum Auffüllen." },
        { img: { src: img("tho-kiem-tra-tung-soi-mi-noi-khi-dam"), alt: "Eine Pinzette in der schwarz behandschuhten Hand einer Wimpernstylistin prüft beim Auffüllen jede Extension am geschlossenen Auge einer Kundin" } },
        { p: "Verlieren Sie mehr, liegt die Ursache meist woanders: Öl rund um die Augen, Reiben, Schlafen auf dem Bauch oder Extensions, die für Ihre Naturwimpern zu schwer sind. Darauf geht der Artikel [ist eine Wimpernverlängerung schädlich](lesson:noi-mi-co-hai-mi-that) ein." },
      ],
    },
    {
      id: "laenger-halten",
      title: "Den Wachstumszyklus nutzen, damit Extensions länger halten",
      blocks: [
        { p: "Eine gute Wimpernstylistin arbeitet mit dem Lebenszyklus Ihrer Naturwimpern. Beim Durchkämmen sieht sie, welche Wimpern lang und kräftig sind und welche noch kurz und jung, und wählt für jede Länge und Stärke. Eine junge Wimper, die zu schwach ist, bleibt bis zum nächsten Auffüllen vielleicht ohne Extension." },
        { img: { src: img("tho-do-do-dai-mi-that-bang-mot-soi-noi"), alt: "Eine Pinzette in der schwarz behandschuhten Hand einer Wimpernstylistin hält am äußeren Augenwinkel einer Kundin eine Extension neben eine Naturwimper, um die Länge zu vergleichen", caption: "Vor der Wahl der Extension vergleicht die Wimpernstylistin die Länge der Naturwimper." } },
        {
          ul: [
            "**Reißen oder zupfen Sie keine Wimpern aus**, auch keine Extension, die hakt. Dabei geht die Naturwimper mit, und die neue wächst langsamer nach.",
            "**Meiden Sie Öl rund um die Augen**, damit der Kleber nicht nachgibt, bevor die Naturwimper ohnehin ausfallen würde.",
            "**Waschen und bürsten Sie die Wimpern sanft**, jeden Tag, wie in [Wimpernverlängerung zu Hause waschen](lesson:rua-mi-noi-tai-nha) beschrieben.",
            "**Lassen Sie nach 2–3 Wochen auffüllen**, damit die Lücken geschlossen und herausgewachsene Extensions entfernt werden.",
          ],
        },
        { img: { src: img("bo-mi-noi-hoan-thien-tren-mat-nham"), alt: "Das geschlossene Auge einer Kundin mit einem vollen, gleichmäßigen Set schwarzer Extensions, unter dem Auge ein weißes Pad" } },
      ],
    },
    {
      id: "haltbarer-stil",
      title: "Einen Stil wählen, der hält",
      blocks: [
        { p: "Weil auf jedem Lid kräftige und junge Wimpern stehen, hält der Stil am längsten, den Ihre eigenen Wimpern tragen können. Kräftige, dichte Wimpern vertragen Volumenfächer; feine Wimpern mit vielen jungen dazwischen passen meist besser zu Classic oder einem leichten Hybrid. Die vier Stile vergleicht [Wimpernverlängerung Arten im Vergleich](lesson:4-kieu-noi-mi), den richtigen Zeitpunkt zum Auffüllen erklärt [Wimpern auffüllen: wie oft](lesson:dam-mi-mong-dung-hen)." },
        { img: { src: img("tho-mi-ghi-ho-so-khach-tren-may-tinh-bang"), alt: "Eine Wimpernstylistin mit Dutt sitzt an einem Marmortisch am Fenster und macht Notizen auf einem Tablet, neben einer Tasse Tee und einer Vase mit weißen Blumen" } },
        { p: "Ein Studio, das mit VaraaAi arbeitet, kann Stil, Länge und Biegung in den internen Notizen Ihres Kundenprofils festhalten, sodass beim nächsten Auffüllen nach demselben Plan gearbeitet wird. Welcher Stil an Ihren Wimpern am längsten hält, erfahren Sie bei Moja Beauty, oder Sie [buchen bei Moja Beauty](/b/moja-beauty) direkt über VaraaAi." },
      ],
    },
  ],
  faq: [
    {
      q: "Wie viele Wimpern am Tag zu verlieren ist normal?",
      a: "Etwa zwei bis fünf Wimpern am Tag zu verlieren ist normal. Jede Wimper ist in einer anderen Phase ihres Lebenszyklus, deshalb stehen immer einige kurz vor dem Ausfall.",
    },
    {
      q: "Welche Phasen hat der Wachstumszyklus der Wimpern?",
      a: "Es sind drei: Wachstum (etwa vier bis sechs Wochen, die Wimper wird täglich länger), Übergang (zwei bis drei Wochen, die Wimper wächst nicht mehr) und Ruhe (einige Monate). Danach fällt die Wimper aus, und eine neue ersetzt sie.",
    },
    {
      q: "Warum fällt meine Wimpernverlängerung immer wieder aus?",
      a: "Extensions sitzen auf Naturwimpern. Erreicht eine Naturwimper das Ende ihres Zyklus und fällt aus, geht die Extension mit. Das ist kein Fehler; Sie brauchen nach zwei bis drei Wochen nur einen Auffülltermin.",
    },
    {
      q: "Wachsen ausgerissene Wimpern nach?",
      a: "Eine vor ihrer Zeit ausgerissene Wimper wächst meist nach, aber langsamer. Deshalb sollten Sie keine Wimpern ausreißen oder zupfen, auch dann nicht, wenn eine Extension hakt.",
    },
    {
      q: "Was tun, wenn mir viele Wimpern ausfallen?",
      a: "Fallen Wimpern stellenweise aus, deutlich mehr als sonst, oder zusammen mit Rötung, Juckreiz oder Schwellung am Lidrand, gehen Sie zum Arzt. Das ist nicht mehr der normale Lebenszyklus einer Wimper.",
    },
    {
      q: "Warum bekommt nicht jede Wimper eine lange Extension?",
      a: "Wachsende Wimpern sind noch kurz und fein und können eine lange, schwere Extension noch nicht tragen. Die Wimpernstylistin wählt für sie leichte Extensions, damit die Naturwimpern nicht nach unten gezogen werden.",
    },
  ],
  related: ["noi-mi-co-hai-mi-that", "dam-mi-mong-dung-hen", "rua-mi-noi-tai-nha", "mi-classic-hieu-dung"],
};

export default article;
