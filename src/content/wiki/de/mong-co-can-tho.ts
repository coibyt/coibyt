import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mong-co-can-tho/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "naegel-atmen-lassen-gel-pause",
  lesson: "mong-co-can-tho",
  category: "tips",
  title: "Nägel atmen lassen: Brauchen Nägel eine Pause zwischen Gelbehandlungen?",
  metaTitle: "Nägel atmen lassen? Wann eine Pause vom Gel sinnvoll ist",
  metaDescription:
    "Müssen Nägel zwischen Gelbehandlungen atmen? Was Nägel wirklich schädigt, wann Sie aufhören und ärztlich nachfragen sollten und wie Nägel mit Gel gesund bleiben.",
  keyword: "Nägel atmen lassen",
  keywords: [
    "Pause zwischen Gellack nötig",
    "dauerhaft Gelnägel schädlich",
    "wann brauchen Nägel eine Pause",
    "Nägel brüchig nach Gel",
    "Gelnägel bei Nagelpilz",
    "Nägel gesund halten mit Gel",
  ],
  excerpt: "Nägel atmen nicht, „atmen lassen“ macht sie also nicht gesünder. Geschwächt werden sie durch falsches Entfernen und Feilen, und es gibt Momente, in denen Sie wirklich pausieren sollten.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-nail-soi-mong-khach-bang-den-lup"),
    alt: "Eine Nageldesignerin in schwarzer Kleidung und schwarzen Handschuhen untersucht die Nägel einer Kundin genau durch eine runde Lupenleuchte an einem Marmortisch in einem eleganten Studio",
  },
  takeaways: [
    "**Nägel atmen nicht.** Der sichtbare Teil des Nagels besteht aus Keratin und braucht keine Luft.",
    "Versorgt wird der Nagel von der **Nagelwurzel unter der Haut**, über Blutgefäße.",
    "Dünn werden Nägel durch **Abziehen von Gel, zu starkes Feilen der Oberfläche und falsches Entfernen**.",
    "Pausieren Sie, wenn ein Nagel **dünn, schmerzhaft, auffällig verfärbt ist oder Sie Nagelpilz vermuten**, und fragen Sie vor dem Weitermachen eine Ärztin, einen Arzt oder in der Apotheke.",
    "Richtig gemacht, mit **täglich Öl und Entfernen im Studio**, können Sie Gel durchgehend tragen, und Ihre Nägel bleiben in gutem Zustand.",
  ],
  intro: [
    "Nägel atmen lassen: Sollten Sie die Nägel nach ein paar Gelbehandlungen eine Weile unlackiert lassen, damit sie „atmen“ können? Diesen Rat hören viele von Freundinnen und Familie. Die kurze Antwort: Nägel atmen nicht. Das heißt nicht, dass sie nie eine Pause brauchen. Sie brauchen sie aus anderen Gründen, und wer die wirklichen Gründe kennt, hält seine Nägel gesund.",
    "Dieser Artikel folgt der Lektion „Do nails need to ‚breathe‘ between gel manicures?“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, kurzen Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Danach wissen Sie, woher der Nagel seine Versorgung bekommt, was ihm wirklich schadet, wann Sie aufhören sollten und wie Sie Ihre Nägel zwischen den Terminen pflegen.",
  ],
  sections: [
    {
      id: "naegel-atmen-nicht",
      title: "Die Tatsache: Nägel atmen nicht",
      blocks: [
        { p: "Der harte Teil des Nagels, den Sie sehen und lackieren, heißt Nagelplatte. Er besteht aus Keratin in vielen dünnen, übereinanderliegenden Schichten und braucht keine Luft. Gel darauf „erstickt“ ihn nicht." },
        { p: "Versorgt wird der Nagel von der Nagelwurzel, dem Teil, der am Nagelansatz unter der Haut verborgen liegt. Dort bringen Blutgefäße Nährstoffe, dort entsteht neuer Nagel und wird nach und nach Richtung Fingerspitze geschoben. Ob der Nagel kräftig oder schwach nachwächst, hat also nichts damit zu tun, ob seine Oberfläche frei bleibt." },
        { img: { src: img("mat-cat-dau-ngon-tay-goc-mong-va-mach-mau"), alt: "Illustration eines Längsschnitts durch eine Fingerspitze mit der Nagelplatte oben, der unter einer Hautfalte verborgenen Nagelwurzel und Blutgefäßen darunter", caption: "Oben liegt die Nagelplatte. Versorgt wird der Nagel von der Wurzel unter der Haut, über Blutgefäße." } },
        { note: "Ein paar Wochen ohne Lack machen die Nägel nicht „gesünder“, wie viele glauben. Sehen sie nach einer Pause besser aus, liegt das meist daran, dass der geschädigte Teil herausgewachsen und abgeschnitten ist, oder daran, dass die Nägel nicht mehr falsch entfernt werden.", kind: "info", title: "Was bringt „atmen lassen“ dann?" },
      ],
    },
    {
      id: "was-naegel-schadet",
      title: "Was Nägel nach Gel wirklich brüchig macht",
      blocks: [
        { p: "Werden Nägel nach einer Zeit mit Gel dünner, fehlen ihnen Schichten, nicht Luft. Das sind die drei häufigsten Wege dorthin:" },
        {
          table: {
            head: ["Was passiert", "Was es mit dem Nagel macht"],
            rows: [
              ["Gel selbst abziehen", "Das Gel nimmt die oberste Keratinschicht mit"],
              ["Oberfläche zu stark feilen", "Jeder Termin trägt eine weitere Schicht ab"],
              ["Falsches Entfernen", "Kratzen oder Schleifen, bevor das Gel weich ist, dünnt den Nagel aus"],
            ],
          },
        },
        { img: { src: img("cha-nham-nhe-mat-mong-truoc-khi-son-gel"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen mattiert den Naturnagel einer Kundin leicht mit einem weißen Buffer, im Hintergrund steht eine Gellampe", caption: "Vor dem Gel muss nur der Glanz weg. Stärkeres Feilen lässt das Gel nicht besser haften, es macht nur den Nagel dünner." } },
        { p: "Ein dünn gewordener Nagel wird nicht von selbst wieder dicker; Sie müssen warten, bis neuer Nagel nachwächst. Fingernägel wachsen etwa 3 mm im Monat, ein komplett neuer Nagel braucht etwa 4–6 Monate. Wie ein Nagel nach dem Abziehen aussieht, zeigt der Artikel [Gellack abknibbeln](lesson:tu-cay-son-gel)." },
        { img: { src: img("mong-mong-tach-lop-o-dau-mong"), alt: "Nahaufnahme eines kurzen, dünnen Naturnagels mit gespaltener, leicht weißer Spitze auf der schwarz behandschuhten Hand einer Nageldesignerin" } },
        { p: "Wirkt ein Nagel dagegen direkt nach fachgerechtem Entfernen leicht weiß und trocken, hat ihm meist nur der Remover vorübergehend Feuchtigkeit entzogen. Nach ein paar Tagen Nagelhautöl ist er weniger trocken." },
        { img: { src: img("mong-trang-kho-sau-khi-thao-gel"), alt: "Nahaufnahme eines Naturnagels direkt nach dem Entfernen von Gel, die Oberfläche ist leicht weiß und trocken, er liegt auf den schwarz behandschuhten Fingern einer Nageldesignerin", caption: "Weiß und trocken nach dem Entfernen: meist vorübergehend ausgetrocknet, nicht geschädigt." } },
      ],
    },
    {
      id: "wann-pause",
      title: "Wann brauchen Nägel eine Pause?",
      blocks: [
        { p: "Zum Atmen brauchen Nägel keine Pause, aber es gibt Momente, in denen Sie mit Gel aufhören sollten. Dann nämlich, wenn mit dem Nagel etwas nicht stimmt:" },
        {
          ul: [
            "Der Nagel ist **dünn**, weich und biegt sich schon bei leichtem Druck.",
            "Der Nagel oder die Haut rundherum **schmerzt**.",
            "Der Nagel ist **auffällig verfärbt**: gelblich, grünlich oder bräunlich, oder mit ungewöhnlichen Streifen.",
            "Sie **vermuten Nagelpilz**, oder der Nagel löst sich vom Nagelbett.",
          ],
        },
        { img: { src: img("mong-doi-mau-can-hoi-bac-si"), alt: "Nahaufnahme eines Naturnagels, der sich an der Spitze gelb verfärbt und Anzeichen zeigt, sich vom Nagelbett zu lösen, auf der schwarz behandschuhten Hand einer Nageldesignerin", caption: "Ein verfärbter Nagel, der sich vom Nagelbett löst: aufhören und ärztlich oder in der Apotheke nachfragen." } },
        { note: "Zeigen Ihre Nägel eines dieser Anzeichen, fragen Sie eine Ärztin, einen Arzt oder in der Apotheke, bevor Sie weitermachen. Nageldesignerinnen stellen keine Diagnosen, und ein sorgfältiges Studio lehnt die Arbeit an einem auffälligen Nagel ab, bis er untersucht wurde.", kind: "warn", title: "Erst ärztlich abklären" },
        { p: "Halten Sie die Nägel während der Pause kurz, damit die dünnen weniger brechen, tragen Sie jeden Tag Nagelhautöl auf und warten Sie, bis neuer Nagel nachwächst. Sind die Nägel wieder in Ordnung oder gibt die Ärztin oder der Arzt grünes Licht, können Sie zu Ihrer gewohnten Routine zurückkehren." },
      ],
    },
    {
      id: "gesund-mit-gel",
      title: "Dauerhaft Gel tragen und die Nägel gesund halten",
      blocks: [
        { p: "Die Lektion sagt es schlicht: Richtig gemacht kann Gel durchgehend getragen werden, und die Nägel bleiben in Ordnung. „Richtig“ heißt ein paar einfache Gewohnheiten:" },
        {
          ol: [
            "**Tragen Sie jeden Tag Nagelhautöl auf** Nagel und Haut rundherum auf, auch während Sie Gel tragen.",
            "**Lassen Sie Gel im Studio entfernen**, erst aufgeweicht und dann sanft abgeschoben, ohne Abziehen und ohne Kratzen.",
            "**Benutzen Sie Ihre Nägel nicht als Werkzeug**, und tragen Sie bei langer nasser Arbeit Handschuhe.",
            "**Lassen Sie pünktlich auffüllen**, damit das Gel nicht zur Spitze wandert und der Nagel leichter bricht.",
          ],
        },
        { img: { src: img("nho-dau-duong-quanh-mong-son-gel"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen träufelt einen Tropfen goldenes Nagelhautöl auf die Haut am Ansatz des roten Gelnagels einer Kundin, die Hand liegt auf einem Handkissen" } },
        { p: "Sind Ihre Nägel von Natur aus dünn und brechen oft, fragen Sie Ihre Nageldesignerin nach BIAB: Die Schicht aus Aufbaugel verhindert, dass der Nagel im Alltag ständig zurückgebogen wird. Den Unterschied erklärt der Artikel [Gellack oder BIAB](lesson:gel-biab-bot-gelx). Die Gewohnheiten, durch die sich Gel früh löst und die zum Abziehen verleiten, finden Sie unter [warum sich Gelnägel lösen](lesson:5-thoi-quen-gel-bong)." },
      ],
    },
    {
      id: "im-studio-fragen",
      title: "Vor dem nächsten Termin im Studio fragen",
      blocks: [
        { p: "Sie sind unsicher, ob Ihre Nägel in Ordnung sind oder ob Sie pausieren sollten? Fotografieren Sie Ihre Nägel und [schreiben Sie dem Salon](lesson:chat-voi-salon), bevor Sie [online buchen](lesson:dat-lich-online). Die Lektion stammt von Moja Beauty in Helsinki; Leistungen und Termine finden Sie auf [der Buchungsseite von Moja Beauty](/b/moja-beauty). Aus Sicht der Nageldesignerin erklärt der Artikel [Nägel nach Gellack kaputt](lesson:thao-gel-hieu-dung) genauer, warum Nägel dünn werden und wann sie einer Kundin zu einer Pause rät." },
      ],
    },
  ],
  faq: [
    {
      q: "Müssen Nägel atmen?",
      a: "Nein. Der sichtbare Teil des Nagels besteht aus Keratin und braucht keine Luft. Versorgt wird der Nagel von der Wurzel unter der Haut über Blutgefäße, Gel auf der Oberfläche nimmt ihm also keine Luft weg.",
    },
    {
      q: "Braucht man eine Pause zwischen Gellack-Terminen?",
      a: "Nicht, wenn Ihre Nägel gesund sind und das Gel fachgerecht aufgetragen und entfernt wird. Pausieren Sie, wenn ein Nagel dünn, schmerzhaft oder auffällig verfärbt ist oder Sie Nagelpilz vermuten, und fragen Sie vor dem Weitermachen ärztlich oder in der Apotheke nach.",
    },
    {
      q: "Ist es schädlich, dauerhaft Gelnägel zu tragen?",
      a: "Richtig gemacht kann Gel durchgehend getragen werden, und die Nägel bleiben in Ordnung. Entscheidend ist, das Gel im Studio entfernen zu lassen, es nie abzuziehen, die Nageloberfläche nicht zu stark feilen zu lassen und zwischen den Terminen jeden Tag Nagelhautöl aufzutragen.",
    },
    {
      q: "Warum sind meine Nägel nach Gel dünn und brüchig?",
      a: "Nägel werden dünner, weil Schichten abgetragen wurden, nicht weil ihnen Luft fehlt. Die drei häufigsten Ursachen sind abgezogenes Gel, zu starkes Feilen der Oberfläche und falsches Entfernen. Ein dünn gewordener Nagel wird erst stabiler, wenn neuer Nagel nachwächst.",
    },
    {
      q: "Kann man bei Nagelpilz Gelnägel machen lassen?",
      a: "Besser nicht. Ist ein Nagel auffällig verfärbt oder verdickt oder vermuten Sie Nagelpilz, hören Sie auf und fragen Sie zuerst ärztlich oder in der Apotheke nach. Kehren Sie erst zum Gel zurück, wenn der Nagel untersucht wurde und Sie das Okay bekommen haben.",
    },
  ],
  related: ["tu-cay-son-gel", "5-thoi-quen-gel-bong", "gel-biab-bot-gelx", "thao-gel-hieu-dung"],
};

export default article;
