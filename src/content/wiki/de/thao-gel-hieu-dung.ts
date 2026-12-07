import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thao-gel-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "naegel-nach-gellack-kaputt",
  lesson: "thao-gel-hieu-dung",
  category: "nail",
  title: "Nägel nach Gellack kaputt? Warum Nägel beim Entfernen dünn werden und wann sie eine Pause brauchen",
  metaTitle: "Nägel nach Gellack kaputt? Ursachen und was hilft",
  metaDescription:
    "Nägel nach Gellack kaputt: warum der Schaden beim Entfernen entsteht, Soak-off-Gel und Hartgel, was Aceton mit Haut und Nagel macht, wann eine Pause hilft.",
  keyword: "Nägel nach Gellack kaputt",
  keywords: [
    "Gellack abziehen schädlich",
    "dünne Nägel nach Gellack",
    "wie lange wachsen Nägel nach",
    "Soak-off Gel oder Hartgel",
    "Aceton schädlich für die Haut",
    "Nagelpause nach Gellack",
    "Gellack abfräsen",
  ],
  excerpt: "Die meisten Nagelschäden entstehen beim Entfernen, nicht beim Auftragen, durch Abziehen und Abkratzen. Warum das so ist und wie Gel abgelöst wird, damit die Nägel kräftig bleiben.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("u-acetone-thao-gel-quan-giay-bac-nam-ngon"),
    alt: "Die Hand einer Kundin liegt auf einem Armpolster, alle fünf Fingerkuppen sind zum Ablösen des Gels fest in Alufolie gewickelt, daneben steht eine kleine Sanduhr",
  },
  takeaways: [
    "Die meisten Nagelschäden entstehen **beim Entfernen**, nicht beim Auftragen. Schuld sind Abziehen und Abkratzen, nicht das Gel selbst.",
    "Ein dünn gewordener Nagel wird nicht wieder dick. Fingernägel wachsen etwa 3 mm im Monat, ein komplett neuer Nagel braucht also ungefähr 4–6 Monate.",
    "Bestimmen Sie vor Beginn das Produkt: **Soak-off-Gel** wird in Aceton weich, **Hartgel** löst sich nicht und muss abgefeilt werden.",
    "Das Gel muss von selbst aufquellen, aufreißen und sich abheben. Wo es noch haftet, neu einwickeln und länger einwirken lassen, nie kratzen.",
    "Aceton ist leicht entzündlich, auch seine Dämpfe: mit Lüftung arbeiten, fern von Flammen und Hitze, die Flasche gleich nach dem Gebrauch schließen.",
  ],
  intro: [
    "Nägel nach Gellack kaputt, dünn, rau und empfindlich: Mit diesem Satz setzen sich viele Kundinnen an den Tisch, halten die Hände hin und sagen, ihre Nägel seien in letzter Zeit so schwach, das müsse am Gel liegen. Fragt man etwas genauer nach, stellt sich heraus, dass sie beim letzten Mal eine abstehende Ecke bemerkt und den ganzen Lack zu Hause abgezogen hat, oder dass eine eilige Nageldesignerin ihn mit dem Schieber abgekratzt hat. Meist ruiniert die falsche Art des Entfernens den Nagel, nicht das Gel.",
    "Dieser Artikel folgt der Lektion „Gel removal: understand it so the nail survives“ aus dem Nagelkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist; sie ist der Theorieteil zum Thema Gel entfernen. Sie verstehen danach, was mit der Nagelplatte passiert, wenn Gel abgezogen wird, warum der Top Coat aufgebrochen werden muss, was Aceton mit Haut und Nagel macht und wann Sie einer Kundin eine Pause empfehlen. Die praktischen Schritte stehen in [Gellack entfernen: Anleitung](lesson:thao-gel).",
  ],
  sections: [
    {
      id: "warum-naegel-leiden",
      title: "Warum Nägel nach dem Entfernen von Gellack dünn und schwach sind",
      blocks: [
        { p: "Die Nagelplatte besteht aus Keratin in sehr vielen dünnen Schichten, gestapelt wie die Seiten eines Buches. Ausgehärtetes Gel verbindet sich sehr fest mit der obersten Schicht, oft fester, als die Schichten des Nagels untereinander zusammenhalten." },
        { p: "Wird Gel abgezogen, geht es deshalb nicht sauber ab. Es reißt mehrere Schichten des Naturnagels mit und hinterlässt weiße, raue Stellen auf einem Nagel, der jetzt dünn und schwach ist. Kräftiges Abkratzen mit einem Metallschieber richtet auf anderem Weg denselben Schaden an." },
        { img: { src: img("mong-mong-san-trang-sau-khi-cao-gel"), alt: "Nahaufnahme eines Nagels, von dem das Gel abgekratzt wurde, die Oberfläche fleckig mit rauen weißen Stellen und einigen Resten roten Gels", caption: "Das Ergebnis von Gewalt: eine weiße, raue Oberfläche, an der die oberen Nagelschichten fehlen." } },
        { img: { src: img("tu-lot-son-gel-o-nha"), alt: "Nahaufnahme zweier Frauenhände, ein Fingernagel der einen Hand hebelt roten Gellack an einem Nagel der anderen Hand hoch und zieht ihn ab", caption: "So nicht: eine abstehende Ecke entdecken und den Rest abziehen." } },
        { note: "Eine Ecke, die sich schon gelöst hat, ist keine Einladung, den Rest abzuhebeln. Das übrige Gel haftet weiterhin fest am Naturnagel.", kind: "warn", title: "Abgehobenes Gel hat noch nicht losgelassen" },
      ],
    },
    {
      id: "nachwachsen",
      title: "Werden dünne Nägel wieder dick, und wie lange wachsen Nägel nach",
      blocks: [
        { p: "Der Teil des Nagels, der dünn geworden ist, wird nicht wieder dick. Die Nagelplatte ist abgestorbenes Gewebe; sie heilt nicht wie Haut. Der einzige Weg zurück ist, abzuwarten, bis neuer Nagel herausgewachsen ist und den alten ersetzt." },
        { p: "Fingernägel wachsen langsam, nur etwa 3 mm im Monat. Bis ein komplett neuer Nagel da ist, dauert es also vier bis sechs Monate. Eine Minute schnelles Abziehen, und die Kundin zahlt ein halbes Jahr dafür." },
        { p: "Diese Zahl ist auch die ehrliche Antwort, wenn eine Kundin fragt, wann ihre Nägel wieder kräftig sind. Öl hält Nagel und Haut geschmeidig, kann aber verlorenen Nagel nicht ersetzen." },
      ],
    },
    {
      id: "soak-off-oder-hartgel",
      title: "Soak-off-Gel oder Hartgel: warum der Unterschied beim Entfernen zählt",
      blocks: [
        { p: "Um Gel richtig zu entfernen, müssen Sie zuerst wissen, was auf dem Nagel ist. Es gibt zwei Gruppen, und sie werden auf völlig unterschiedliche Weise abgelöst." },
        {
          table: {
            head: ["Gruppe", "Was dazugehört", "Wie es abgeht"],
            rows: [
              ["Soak-off-Gel", "Die meisten Gellacke und manche weichen Aufbaugele", "In Aceton einweichen, bis es weich wird, dann sanft abschieben"],
              ["Hartgel", "Produkte, die Aceton nicht aufspaltet, egal wie lange es einwirkt", "Dünn abfeilen und eine dünne Schicht Base stehen lassen"],
            ],
          },
        },
        { p: "Kommt eine Kundin aus einem anderen Studio und Sie wissen nicht, was sie trägt, fragen Sie nach, testen Sie zuerst an einem Nagel und lesen Sie immer die Entfernungsanleitung des Herstellers." },
        { h3: "Der Top Coat ist der Regenmantel des Lacks" },
        { p: "Top Coat ist so gemacht, dass er Chemikalien und Kratzern widersteht. Ist er unversehrt, kommt das Aceton nicht hinein; nach einer halben Stunde Einwirkzeit ist das Gel noch unberührt, die Nageldesignerin wird ungeduldig und greift zum Schieber. Feilen Sie deshalb vor dem Einweichen mit einer 180er Feile leicht, bis der Glanz ganz weg ist. Feilen Sie nur den Top Coat an: Hören Sie auf, sobald der Staub die Farbe des Lacks annimmt, und feilen Sie nie in den Naturnagel." },
        { img: { src: img("lop-top-gel-da-dua-mat-do-bong"), alt: "Nahaufnahme eines leicht angefeilten roten Gelnagels mit gleichmäßig matter Oberfläche ohne Glanz, die Fingerkuppe von einem schwarzen Handschuh gestützt", caption: "Der Top Coat ist aufgebrochen: eine gleichmäßig matte Oberfläche, in die das Aceton eindringen kann." } },
        { h3: "Die Chemie arbeiten lassen, nicht die Hände" },
        { p: "Ein mit Aceton getränktes Pad wird genau auf den Nagel gelegt und dann fest mit Alufolie umwickelt oder mit einem Clip gehalten. Das Einweichen dauert meist 10–15 Minuten, doch jede Marke ist anders, also gilt die Anleitung des Produkts. Beim Öffnen sollte das Gel von selbst aufgequollen und aufgerissen sein, und ein sanfter Schub mit dem Holzstäbchen löst es. Wo es noch haftet, wird nicht gekratzt. Neu einwickeln und ein paar Minuten länger einwirken lassen. Fünf Minuten mehr Geduld retten den Nagel der Kundin." },
        { h3: "Gellack abfräsen" },
        { p: "Die Fräse gehört nur in gut ausgebildete Hände. In unsicheren Händen schneidet sie in Sekunden in den Naturnagel: Die Kundin spürt Brennen, und auf dem Nagel bleiben Rillen und Ringe zurück. Wer es richtig macht, hält sich an eine Regel: nicht alles abtragen, immer eine sehr dünne Schicht Base stehen lassen. Diese Schicht schützt den Naturnagel und wächst mit ihm heraus. Sind Sie nicht an der Fräse geschult, feilen Sie von Hand. Das dauert länger, ist aber sicher." },
        { img: { src: img("thao-gel-bang-may-mai"), alt: "Eine behandschuhte Hand hält eine Nagelfräse, deren zylindrischer Aufsatz die Oberfläche eines roten Gelnagels einer Kundin berührt", caption: "Die Fräse trägt Gel sehr schnell ab und ist deshalb nur etwas für geschulte Nageldesignerinnen." } },
      ],
    },
    {
      id: "aceton",
      title: "Was Aceton mit Haut und Nägeln macht, und warum es nicht in die Nähe von Flammen gehört",
      blocks: [
        { p: "Aceton löst Gel sehr gut, entzieht aber auch Haut und Nägeln Fett und Wasser. Deshalb sehen Nägel nach dem Entfernen weiß und trocken aus. Das ist vorübergehende Austrocknung, kein Schaden, und Öl hilft." },
        { img: { src: img("mong-that-kho-trang-sau-khi-thao-gel"), alt: "Nahaufnahme eines unlackierten Naturnagels mit matter, leicht heller Oberfläche, die Fingerkuppe von einer Hand im schwarzen Handschuh gestützt", caption: "Ein Nagel direkt nach dem Ablösen sieht durch die vorübergehende Austrocknung oft etwas weiß und trocken aus." } },
        { p: "Zwei Wege, die Wirkung von Aceton auf die Haut zu verringern:" },
        {
          ul: [
            "Vor dem Einweichen Öl oder Creme auf die Haut rund um den Nagel geben, aber nicht auf die Nagelplatte.",
            "Nur ein kleines Pad verwenden, genau in der Größe des Nagels. Das Aceton soll nicht den ganzen Finger umspülen.",
          ],
        },
        { h3: "Zwei Dinge über Aceton, die Sie auswendig wissen sollten" },
        {
          ol: [
            "**Aceton ist leicht entzündlich, und auch seine Dämpfe fangen Feuer.** Am Platz, an dem Gel entfernt wird: keine Kerzen, keine offene Flamme, nicht rauchen. Aceton nie über einer Flamme oder in der Mikrowelle erwärmen.",
            "**In einem geschlossenen Raum verursachen Acetondämpfe Kopfschmerzen und Schwindel.** Lassen Sie die Lüftung laufen, schließen Sie die Flasche gleich nach dem Gebrauch und werfen Sie benutzte Watte in einen Abfalleimer mit Deckel.",
          ],
        },
        { img: { src: img("chai-acetone-va-nen-dang-chay-tren-ban"), alt: "Eine gläserne Pumpflasche mit klarer Flüssigkeit auf einem Steintisch neben Wattepads und Alufolie, ganz in der Nähe brennt eine Kerze", caption: "Ein Bild, das an keinen Arbeitsplatz zum Gel-Entfernen gehört: eine brennende Kerze neben einer Flasche Aceton." } },
      ],
    },
    {
      id: "staub-und-handschuhe",
      title: "Feilstaub und Handschuhe: der Teil, der Sie selbst schützt",
      blocks: [
        { p: "Beim Feilen oder Fräsen von Gel gelangt Staub in die Luft. War das Gel nicht vollständig ausgehärtet, enthält auch der Staub noch nicht ausgehärtetes Material, und das löst Allergien aus. Eine solche Allergie kommt langsam, bleibt aber meist ein Leben lang." },
        {
          ul: [
            "Beim Entfernen von Gel Handschuhe tragen.",
            "Eine Staubabsaugung verwenden, wenn vorhanden.",
            "Staub nicht mit der bloßen Hand wegwischen und nicht wegpusten.",
            "Nitrilhandschuhe werden in Aceton schnell angegriffen; wechseln Sie sie, sobald sie nass sind.",
          ],
        },
        { img: { src: img("dua-gel-tren-mieng-hut-bui-tai-ban"), alt: "Eine Nageldesignerin mit Maske und schwarzen Handschuhen feilt den Nagel einer Kundin direkt über einer runden, in den Tisch eingelassenen Staubabsaugung" } },
        { p: "Wie eine Gelallergie entsteht, erklärt [Gelallergie und Chemikalien im Studio](lesson:di-ung-hoa-chat), und die Wahl und den Wechsel der Handschuhe [Händehygiene und Handschuhe](lesson:rua-tay-gang-tay)." },
      ],
    },
    {
      id: "nagelpause",
      title: "Wann die Nägel eine Pause vom Gellack brauchen",
      blocks: [
        { p: "Mit dem Ablösen ist die Arbeit nicht vorbei. Es ist der einzige Moment, in dem Sie den Naturnagel der Kundin sehen, also schauen Sie genau hin." },
        {
          table: {
            head: ["Was Sie sehen", "Was zu tun ist"],
            rows: [
              ["Ein leicht weißer, trockener Nagel, der nicht schmerzt", "Vorübergehende Austrocknung. Öl auftragen; ein gesunder Nagel kann neu gemacht werden"],
              ["Ein dünner, weicher Nagel, der bei Druck schmerzt", "Eine Weile Pause vom Gel empfehlen, dazu täglich Öl"],
              ["Nagelplatte löst sich vom Nagelbett, grüne oder gelbe Verfärbung, Verdickung, Bröckeln; Haut rund um den Nagel geschwollen, gerötet, schmerzhaft oder mit Eiter", "Aufhören, nicht überlackieren, um es zu verstecken, und zum Arzt raten"],
            ],
          },
        },
        { p: "Oft heißt es, Nägel bräuchten eine Pause, um zu „atmen“. Tatsächlich atmen Nägel nicht; sie werden von unten über das Blut versorgt. Eine Pause braucht der Nagel, damit der geschädigte Teil vollständig herauswachsen kann." },
        { img: { src: img("mong-doi-mau-tach-nen-sau-khi-thao-gel"), alt: "Nahaufnahme eines Naturnagels mit einer vergilbten Stelle, die sich an der Seite leicht abhebt, die Fingerkuppe von einem schwarzen Handschuh gestützt", caption: "Ein verfärbter Nagel, der sich vom Nagelbett löst: nicht überlackieren, sondern zum Arzt raten." } },
        { p: "Nageldesignerinnen sind keine Ärztinnen: Wir stellen keine Diagnosen und behandeln nicht. Sagen Sie der Kundin behutsam, was Sie sehen, und empfehlen Sie, es abklären zu lassen. Wie Sie das sagen, ohne sie zu kränken, steht in [Kontraindikationen: wann Sie nicht behandeln](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "hygiene-notizen",
      title: "Hygiene nach dem Entfernen und Notizen für den nächsten Termin",
      blocks: [
        { p: "Alufolie, Watte, Holzstäbchen und Feilen: für jede Kundin neu, nach dem Gebrauch in den Müll. Metallschieber werden wie jedes andere Metallinstrument gereinigt, desinfiziert und sterilisiert. Wiederverwendbare Clips zum Einweichen werden nach jeder Kundin gereinigt und desinfiziert. Die Vorschriften zu Chemikalien, Lüftung und Abfall unterscheiden sich nach Land und Ort; fragen Sie bei der zuständigen Behörde nach, in Deutschland beim Gesundheitsamt." },
        { p: "Welches Gel eine Kundin trägt und wie die Nägel nach dem Ablösen aussehen, lohnt sich aufzuschreiben. In VaraaAi notieren Sie das in der [Kundenkartei](lesson:khach-hang), damit Sie beim nächsten Mal nicht erneut testen müssen, und [legen das Ablösen als eigene Leistung an](lesson:dich-vu), mit eigener Zeit, damit niemand hetzen muss." },
        { note: "Gut ist eine Nageldesignerin, deren Kundinnen nach vielen Jahren mit Gel noch so kräftige, gesunde Nägel haben wie am ersten Tag. Zum Entfernen von Gel braucht es keine Kraft in den Händen, sondern Verständnis und Geduld.", kind: "tip", title: "Woran man Können erkennt" },
      ],
    },
  ],
  faq: [
    {
      q: "Macht das Entfernen von Gellack die Nägel kaputt?",
      a: "Richtig gemacht, wird der Naturnagel dabei nicht dünner. Der meiste Schaden entsteht, wenn Gel abgezogen oder abgekratzt wird, weil ausgehärtetes Gel die oberen Schichten der Nagelplatte mitreißt. Richtig entfernen heißt: Top Coat aufbrechen, lange genug in Aceton einweichen und das Gel sich von selbst lösen lassen.",
    },
    {
      q: "Ist es schädlich, Gellack zu Hause abzuziehen?",
      a: "Ja. Ausgehärtetes Gel haftet sehr fest an den oberen Keratinschichten, sodass beim Abziehen echter Nagel mit abgeht. Zurück bleiben weiße, raue Stellen, und der Nagel wird dünn und schwach. Hebt sich eine Ecke, ist es am besten, ins Studio zu gehen und den Lack richtig ablösen zu lassen.",
    },
    {
      q: "Wie lange brauchen Nägel, um sich nach Gellack zu erholen?",
      a: "Ein dünn gewordener Nagel wird nicht wieder dick; er muss herauswachsen und durch neuen Nagel ersetzt werden. Fingernägel wachsen etwa 3 mm im Monat, ein komplett neuer Nagel braucht also ungefähr 4–6 Monate. In der Zwischenzeit täglich Öl verwenden.",
    },
    {
      q: "Warum geht mein Gel trotz Aceton nicht ab?",
      a: "Dafür gibt es zwei häufige Gründe. Entweder wurde der Top Coat nicht aufgefeilt, sodass das Aceton nicht eindringen konnte, oder es ist ein Hartgel, das sich in Aceton nicht löst und abgefeilt werden muss. In keinem der beiden Fälle wird mit Gewalt gekratzt.",
    },
    {
      q: "Sind weiße, trockene Nägel nach dem Entfernen von Gel geschädigt?",
      a: "Meist nicht. Aceton entzieht Haut und Nägeln Fett und Wasser, deshalb sieht ein frisch freigelegter Nagel durch vorübergehende Austrocknung weiß und trocken aus. Öl hilft. Ein Zeichen, dass der Nagel eine Pause braucht, ist ein dünner, weicher Nagel, der bei Druck schmerzt.",
    },
    {
      q: "Müssen Nägel nach Gellack eine Pause machen, um zu atmen?",
      a: "Nägel atmen nicht; sie werden von unten über das Blut versorgt. Ein gesunder Nagel kann direkt nach dem Ablösen neu gemacht werden. Ein dünner oder schmerzender Nagel sollte eine Weile Pause vom Gel bekommen, damit der geschädigte Teil herauswachsen kann.",
    },
  ],
  related: ["thao-gel", "gel-hieu-dung", "son-gel", "builder-gel-hieu-dung"],
};

export default article;
