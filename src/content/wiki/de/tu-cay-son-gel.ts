import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tu-cay-son-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "gellack-abknibbeln-folgen-was-tun",
  lesson: "tu-cay-son-gel",
  category: "tips",
  title: "Gellack abknibbeln: was es mit dem Naturnagel macht und wie sich der Nagel erholt",
  metaTitle: "Gellack abknibbeln: Folgen für den Nagel und was jetzt hilft",
  metaDescription:
    "Wer Gellack abknibbelt, reißt Schichten des Naturnagels mit ab: rau, weiß, dünn und brüchig. Wie das Studio Gel richtig entfernt und wie Sie den Nagel pflegen.",
  keyword: "Gellack abknibbeln",
  keywords: [
    "Gellack abgezogen was tun",
    "warum man Gellack nicht abziehen sollte",
    "Nägel dünn nach Gellack abziehen",
    "Nägel nach Gellack aufbauen",
    "Gellack entfernen im Studio",
    "weiße Flecken auf Nägeln nach Gellack",
  ],
  excerpt: "Das Gel hebt sich ein wenig, also ziehen Sie es ab: Diese Sekunden kosten eine Schicht Ihres Naturnagels. Was der Nagel durchmacht, wie das Studio Gel entfernt und wie Sie ihn danach pflegen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tu-cay-son-gel-do-bang-mong-tay"),
    alt: "Nahaufnahme der Hände einer Frau, der Daumennagel der einen Hand hebelt ein Stück roten Gellack vom Nagel der anderen Hand ab",
  },
  takeaways: [
    "Gel haftet sehr fest an der **obersten Schicht** des Naturnagels. Wer das Gel abzieht, reißt diese Schicht mit ab.",
    "Danach ist der Nagel **rau, weißfleckig, dünn und weich**: Er bricht und spaltet sich leicht und kann sogar berührungsempfindlich sein.",
    "Richtig ist das **Entfernen im Studio**: Die Nageldesignerin feilt die Farbe herunter, weicht das Gel mit Remover auf und schiebt das Aufgeweichte sanft ab.",
    "Schon abgeknibbelt? **Schneiden Sie die Nägel kurz** und **tragen Sie jeden Tag Nagelhautöl auf**.",
    "Ein dünn gewordener Nagel wird nicht von selbst wieder dicker; er wird nach und nach stabiler, während **neuer Nagel nachwächst**.",
  ],
  intro: [
    "Gellack abknibbeln: Fast jede, die regelmäßig Gel trägt, hat es schon getan. Eine Kante hebt sich, die Hände haben gerade nichts zu tun, und in Sekunden löst sich ein ganzes Stück Gel. Dieser befriedigende Moment hat seinen Preis. Das Gel geht nicht allein ab, es nimmt einen Teil Ihres Naturnagels mit, und der Nagel braucht Monate, um das Verlorene nachwachsen zu lassen.",
    "Dieser Artikel folgt der Lektion „What peeling off gel polish does to your nails“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, kurzen Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Sie erfahren, warum Abziehen den Nagel schwächt, wie ein Studio Gel fachgerecht entfernt und wie Sie Ihre Nägel pflegen, wenn es schon passiert ist.",
  ],
  sections: [
    {
      id: "warum-abziehen-schadet",
      title: "Warum Abziehen den Nagel dünner macht",
      blocks: [
        { p: "Ihr Nagel ist keine einzige feste Platte. Er besteht aus vielen hauchdünnen Keratinschichten, die übereinanderliegen. Unter der Lampe ausgehärtet, haftet Gel sehr fest an der obersten davon." },
        { p: "Ziehen Sie daran, trennt sich das Gel nicht sauber vom Nagel. Es reißt an der schwächsten Stelle, und die liegt meist zwischen den Nagelschichten. Das Ergebnis: An der Unterseite des Gelstücks in Ihrer Hand klebt eine dünne Schicht Nagel." },
        { note: "Die meisten Nagelschäden entstehen beim Entfernen, nicht beim Auftragen. Schuld ist das Abziehen und Abkratzen, nicht das Gel selbst.", kind: "info", title: "Was viele nicht wissen" },
      ],
    },
    {
      id: "naegel-nach-dem-abziehen",
      title: "So sehen die Nägel nach dem Abziehen aus",
      blocks: [
        { p: "Diese Anzeichen sehen Sie direkt nach dem Abziehen:" },
        {
          ul: [
            "Die Nageloberfläche ist **rau** statt glatt.",
            "Es gibt **weiße Flecken**, wo Nagelschichten abgegangen sind.",
            "Der Nagel ist **dünner und weicher** und biegt sich schon bei leichtem Druck.",
            "Er **bricht und spaltet sich** leicht an der Spitze.",
            "Er kann sich bei Berührung **empfindlich** anfühlen.",
          ],
        },
        { img: { src: img("mong-san-trang-mong-di-sau-khi-cay-gel"), alt: "Nahaufnahme eines Naturnagels nach dem Abziehen von Gel, die Oberfläche ist rau mit weißen Flecken und einigen Resten von rotem Gel", caption: "Beispiel, wie es nicht sein sollte: eine raue, weiße, dünn gewordene Nageloberfläche nach dem Abziehen von Gel." } },
        { p: "Ein Unterschied ist wichtig: Wirkt ein Nagel direkt nach dem fachgerechten Entfernen im Studio etwas weiß und trocken, fehlt ihm meist nur vorübergehend Feuchtigkeit, und Öl hilft. Raue weiße Flecken nach dem Abziehen sind dagegen Nagelschichten, die wirklich fehlen." },
        { p: "Ein dünn gewordener Nagel kann nicht von selbst wieder dicker werden. Sie müssen warten, bis neuer Nagel nachwächst. Laut dem Artikel [Nägel nach Gellack kaputt](lesson:thao-gel-hieu-dung) aus dem Kurs für Nageldesignerinnen wachsen Fingernägel etwa 3 mm im Monat, ein komplett neuer Nagel braucht etwa 4–6 Monate." },
      ],
    },
    {
      id: "gellack-entfernen-im-studio",
      title: "So entfernt das Studio Gellack",
      blocks: [
        { p: "Richtig ist es, das Entfernen Ihrer Nageldesignerin zu überlassen. Fachgerechtes Entfernen geht nicht im Eiltempo, und kein Schritt besteht aus kräftigem Kratzen." },
        { img: { src: img("tho-dua-bot-lop-mau-gel-truoc-khi-u"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen feilt mit einer geraden Feile leicht die Oberfläche eines roten Gelnagels, die übrigen Nägel glänzen noch", caption: "Erster Schritt: Glanz und einen Teil der Farbe abfeilen, damit der Remover ins Gel eindringen kann." } },
        {
          ol: [
            "**Die oberste Schicht abfeilen.** Der glänzende Top Coat wirkt wie ein Regenmantel, durch den der Remover nicht kommt. Gefeilt wird, bis der Glanz weg ist, und nicht bis auf den Naturnagel.",
            "**Mit Remover einwickeln.** Ein nagelgroßes Stück Watte wird mit Remover getränkt, auf den Nagel gelegt und mit Folie umwickelt oder mit einem Clip gehalten. Die Einwirkzeit richtet sich nach der Herstellerangabe.",
            "**Warten, bis das Gel weich ist.** Mit genug Zeit quillt das Gel auf, bekommt Risse und hebt sich von selbst vom Nagel. Wo es noch haftet, wird weiter eingeweicht, nicht gekratzt.",
            "**Sanft abschieben.** Mit einem Holzstäbchen schiebt die Nageldesignerin das aufgeweichte Gel Richtung Spitze. Die Oberfläche des Naturnagels bleibt unversehrt.",
          ],
        },
        { img: { src: img("dat-bong-tham-dung-dich-thao-gel-len-mong"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen legt ein mit Remover getränktes Wattepad auf den roten Gelnagel einer Kundin, daneben liegen Folie und eine Flasche Remover" } },
        { img: { src: img("quan-giay-bac-u-mem-son-gel"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen wickelt Folie eng um die Fingerkuppe einer Kundin, um das Gel aufzuweichen, zwei Finger sind schon eingewickelt" } },
        { img: { src: img("gel-phong-len-tu-tach-khoi-mong"), alt: "Nahaufnahme eines Nagels nach dem Einweichen, das rote Gel ist aufgequollen, in Flocken gerissen und löst sich von selbst vom Naturnagel", caption: "Nach ausreichendem Einweichen quillt das Gel auf und reißt von selbst. Erst jetzt wird es abgeschoben, nicht früher." } },
        { img: { src: img("day-nhe-gel-da-mem-bang-que-go"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen schiebt mit einem Rosenholzstäbchen aufgeweichtes rotes Gel sanft zur Spitze des Nagels einer Kundin" } },
        { p: "Jeden Schritt aus Sicht der Nageldesignerin zeigt der Artikel [Gellack richtig entfernen](lesson:thao-gel)." },
      ],
    },
    {
      id: "schon-abgeknibbelt",
      title: "Gellack schon abgezogen? Was Sie jetzt tun",
      blocks: [
        { p: "Machen Sie sich nicht zu viele Sorgen, der Nagel erholt sich. Ihre Aufgabe ist es, den geschwächten Teil zu schützen, bis er herausgewachsen ist." },
        {
          table: {
            head: ["Was Sie tun", "Warum"],
            rows: [
              ["Nägel kurz schneiden", "Dünne, lange Nägel brechen und spalten leicht"],
              ["Jeden Tag Nagelhautöl auftragen", "Hält Nagel und Haut geschmeidig, weniger trocken und spröde"],
              ["Gelreste nicht abknibbeln", "Jedes Abziehen nimmt eine weitere Schicht mit"],
              ["Den Rest im Studio entfernen lassen", "Eingeweicht und abgeschoben, kein weiterer Nagelverlust"],
            ],
          },
        },
        { img: { src: img("nho-dau-duong-len-mong-sau-khi-thao"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen träufelt direkt nach dem Entfernen des Gels mit einer Pipette einen Tropfen goldenes Nagelhautöl auf den Naturnagel einer Kundin", caption: "Jeden Tag ein Tropfen Öl, in den Nagel und die Haut rundherum einmassiert." } },
        { p: "Ist ein Nagel sehr schmerzhaft, ungewöhnlich verfärbt, löst er sich vom Nagelbett oder ist die Haut rundherum gerötet und geschwollen, fragen Sie eine Ärztin, einen Arzt oder in der Apotheke, bevor Sie wieder Gel auftragen lassen. Wann eine Pause sinnvoll ist, erklärt der Artikel [müssen Nägel zwischen Gelbehandlungen atmen](lesson:mong-co-can-tho)." },
        { note: "Meist beginnt das Abziehen mit einer Kante, die sich leicht gehoben hat. Wer die Gewohnheiten meidet, durch die Gel früh abhebt, kommt gar nicht erst in Versuchung. Lesen Sie dazu [warum sich Gelnägel lösen: 5 Gewohnheiten](lesson:5-thoi-quen-gel-bong).", kind: "tip", title: "An der Ursache ansetzen" },
      ],
    },
    {
      id: "termin-buchen",
      title: "Gel hebt sich? Entfernen oder Auffüllen buchen",
      blocks: [
        { p: "Sehen Sie, dass sich das Gel hebt, buchen Sie am besten sofort, bevor es Sie so sehr stört, dass Sie es abziehen. Bei VaraaAi [buchen Sie online](lesson:dat-lich-online) in wenigen Schritten: Gel-Entfernung oder Auffüllen wählen, Uhrzeit wählen, fertig. Die Lektion stammt von Moja Beauty in Helsinki; dort buchen Sie Auffüllen oder Entfernen über [die Buchungsseite von Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Ist es schlimm, Gellack abzuknibbeln?",
      a: "Ja, es schadet dem Nagel. Gel haftet sehr fest an der obersten Schicht des Naturnagels, und wer es abzieht, reißt diese dünne Nagelschicht mit ab. Danach ist der Nagel meist rau, weißfleckig, dünn, weich und bricht leicht.",
    },
    {
      q: "Was tun, wenn ich den Gellack abgezogen habe?",
      a: "Schneiden Sie die Nägel kurz, damit der dünne Nagel weniger bricht, und tragen Sie jeden Tag Öl auf Nagel und Haut auf. Knibbeln Sie verbliebene Gelreste nicht ab, sondern lassen Sie sie im Studio entfernen. Der Nagel wird nach und nach stabiler, während neuer Nagel nachwächst.",
    },
    {
      q: "Wie lange brauchen Nägel, um sich nach dem Abziehen von Gel zu erholen?",
      a: "Ein dünn gewordener Nagel wird nicht von selbst wieder dicker; Sie müssen warten, bis neuer Nagel nachwächst und ihn ersetzt. Fingernägel wachsen etwa 3 mm im Monat, ein komplett neuer Nagel braucht etwa 4–6 Monate.",
    },
    {
      q: "Wie wird Gellack im Studio entfernt?",
      a: "Die Nageldesignerin feilt Glanz und einen Teil der Farbe ab, legt mit Remover getränkte Watte auf den Nagel, umwickelt sie mit Folie oder hält sie mit einem Clip und lässt sie nach Herstellerangabe einwirken. Ist das Gel weich, aufgequollen und gerissen, wird es mit einem Holzstäbchen sanft abgeschoben, und der Naturnagel bleibt unversehrt.",
    },
    {
      q: "Warum sind meine Nägel nach Gellack weiß?",
      a: "Nach fachgerechtem Entfernen sind leicht weiße, trockene Nägel meist nur vorübergehend ausgetrocknet, und Nagelhautöl hilft. Raue weiße Flecken nach dem Abziehen von Gel zeigen dagegen, dass Nagelschichten abgerissen wurden, und dann heißt es warten, bis neuer Nagel nachwächst.",
    },
  ],
  related: ["5-thoi-quen-gel-bong", "mong-co-can-tho", "gel-biab-bot-gelx", "thao-gel-hieu-dung"],
};

export default article;
