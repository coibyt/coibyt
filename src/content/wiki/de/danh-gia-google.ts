import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/danh-gia-google/${name}.webp`;
const shot = (name: string) => `/wiki/danh-gia-google/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "google-bewertungen-bekommen-salon",
  lesson: "danh-gia-google",
  category: "marketing",
  title: "Google-Bewertungen bekommen als Salon: Bewertungen freigeben, Kundinnen antworten und zufriedene Kundinnen zu Google einladen",
  metaTitle: "Google-Bewertungen bekommen: so geht es für Salons",
  metaDescription:
    "Bewertungen bei VaraaAi verwalten: jede vor der Veröffentlichung freigeben, mit Vorlagen antworten und den Google-Maps-Link für mehr Bewertungen eintragen.",
  keyword: "Google Bewertungen bekommen Salon",
  keywords: [
    "mehr Google Bewertungen Nagelstudio",
    "auf Kundenbewertungen antworten",
    "Antwort auf 5-Sterne-Bewertung Beispiel",
    "auf schlechte Bewertung reagieren Salon",
    "Google Maps Bewertungen Kosmetikstudio",
    "Bewertungsanfrage per E-Mail nach dem Termin",
    "Bewertungen vor der Veröffentlichung freigeben",
  ],
  excerpt: "Kundinnen bekommen nach jedem abgeschlossenen Termin eine Bitte um Bewertung per E-Mail. Sie geben frei, antworten mit Vorlagen, und Ihr Google-Maps-Link lädt Zufriedene auch zu Google ein.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-nu-cuoi-nhin-dien-thoai-trong-salon"),
    alt: "Eine junge Frau mit blondem Bob und cremefarbenem Pullover lächelt in einem Salon auf ihr Handy, über dem Bildschirm leuchtet ein Geschenksymbol",
  },
  takeaways: [
    "Kundinnen bekommen nach jedem abgeschlossenen Termin **automatisch eine E-Mail mit der Bitte um eine Bewertung**. Sie müssen nichts verschicken.",
    "Eine neue Bewertung erscheint auf der Seite Ihres Salons **erst, wenn Sie „Publish“ drücken**.",
    "Die goldene Schaltfläche über der Liste veröffentlicht alle wartenden Bewertungen mit 4–5 Sternen auf einmal.",
    "Antworten Sie mit einer von drei Vorlagen, „Thank you“, „Appreciate it“ oder „Apology“, passen Sie den Text an und drücken Sie „Post reply“.",
    "Tragen Sie Ihren **Google-Maps-Link in den „Einstellungen“** ein, damit zufriedene Kundinnen auch zu einer Bewertung bei Google eingeladen werden.",
  ],
  intro: [
    "Der bequemste Weg, als Salon Google-Bewertungen zu bekommen: Die Bitte darum kommt nach jedem Besuch von selbst, statt dass Sie ab und zu daran denken, eine Kundin persönlich zu fragen. Neue Kundinnen lesen oft Bewertungen, bevor sie einen Salon wählen, und ein paar ehrliche Zeilen von Menschen, die schon da waren, wiegen mehr als alles, was Sie über sich selbst schreiben.",
    "Diese Anleitung folgt der Lektion „Reviews and Google“ der VaraaAi Academy. Sie lernen, jede Bewertung freizugeben, bevor sie auf Ihrer Salonseite erscheint, Kundinnen mit fertigen Vorlagen zu antworten und die Einladung einzuschalten, die zufriedene Kundinnen auch um eine Bewertung bei Google bittet.",
  ],
  sections: [
    {
      id: "woher-bewertungen-kommen",
      title: "Woher Bewertungen kommen: die automatische Bewertungsanfrage per E-Mail",
      blocks: [
        { p: "Das Schwierige am Bitten um Bewertungen ist, daran zu denken. Die Mitarbeiterin ist schon mit der nächsten Kundin beschäftigt, und wer gerade bezahlt hat, möchte los. Bei VaraaAi muss niemand daran denken: Nach jedem abgeschlossenen Termin bekommen Kundinnen automatisch eine E-Mail mit der Bitte um eine Bewertung." },
        { img: { src: shot("automatic-review-requests"), alt: "Die Bewertungsseite auf einem Tablet mit dem golden umrandeten Kasten zu automatischen Bewertungsanfragen unter dem Feld für mehr Google-Bewertungen und seiner Schaltfläche zu den Einstellungen", caption: "Der Kasten „Automatic review requests“: Kundinnen bekommen nach jeder abgeschlossenen Buchung eine E-Mail, ohne Ihr Zutun." } },
        { p: "In diesem Satz stecken zwei Bedingungen. Der Termin muss im System stehen, und er muss als abgeschlossen markiert sein. Ein Salon, der seinen Kalender sauber führt, wie in der Anleitung zur [Terminverwaltung](lesson:lich-hen) gezeigt, schickt die Anfrage genau an die Menschen, die wirklich da waren." },
        { p: "Was die Kundin sieht, wenn sie Sterne vergibt und einen Kommentar schreibt, zeigt die Anleitung [Salon bewerten](lesson:viet-danh-gia)." },
        { note: "Die Bildschirmfotos zeigen die englische Version. Die Seite „Bewertungen“ ist in der deutschen Ansicht genauso aufgebaut, ihre Beschriftungen erscheinen dort aber noch auf Englisch; deshalb stehen sie hier auf Englisch, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "bewertungsseite",
      title: "Die Seite „Bewertungen“: Durchschnitt, wartende Bewertungen und Antwortquote",
      blocks: [
        { p: "Öffnen Sie „Bewertungen“, und oben auf der Seite stehen drei Zahlen. Direkt darunter folgen Ihre Durchschnittsbewertung und die Verteilung Ihrer Bewertungen auf die einzelnen Sternstufen." },
        {
          table: {
            head: ["Zahl", "Was sie bedeutet", "Was Sie tun"],
            rows: [
              ["Durchschnittsbewertung", "Durchschnittliche Sterne von 5 über alle Bewertungen", "Auf die Entwicklung achten statt sich über eine einzelne Bewertung zu sorgen"],
              ["„Awaiting approval“", "Bewertungen, die Kundinnen geschickt haben und die Sie weder veröffentlicht noch ausgeblendet haben", "Regelmäßig prüfen, damit neue Bewertungen bald sichtbar werden"],
              ["„Response rate“", "Anteil der Bewertungen, auf die der Salon geantwortet hat", "Je mehr Sie antworten, desto höher steigt sie"],
            ],
          },
        },
        { p: "Darunter liegen die Filter „All“, „Awaiting“, „Unanswered“, „Published“ und „Hidden“. „Awaiting“ und „Unanswered“ sind Ihre Aufgabenliste. Außerdem gibt es ein Suchfeld für Kundennamen oder Wörter aus der Bewertung und ganz unten einen Bereich „Ratings by staff“ mit den Bewertungen je Mitarbeiterin." },
        { img: { src: shot("review-filters-all-awaiting-unanswered"), alt: "Die Filterzeile mit allen, wartenden und unbeantworteten Bewertungen golden umrandet, darunter Suchfeld, Menüs für Sterne und Sortierung und die goldene Schaltfläche zum Veröffentlichen", caption: "Der hellgoldene Kasten erinnert daran, dass neue Bewertungen erst nach der Veröffentlichung auf Ihrer Salonseite erscheinen." } },
      ],
    },
    {
      id: "bewertungen-freigeben",
      title: "Bewertungen freigeben, bevor sie auf der Salonseite erscheinen",
      blocks: [
        { p: "Eine neue Bewertung wird nicht von selbst öffentlich. Sie wartet mit dem Status „Awaiting“, bis Sie entscheiden. Für jede Bewertung haben Sie zwei Möglichkeiten: „Publish“, um sie zu veröffentlichen, oder „Hide“, wenn der Inhalt nicht passt." },
        { p: "Warten mehrere gute Bewertungen, müssen Sie sie nicht einzeln veröffentlichen. Die goldene Schaltfläche über der Liste veröffentlicht alle wartenden Bewertungen mit 4–5 Sternen auf einmal und zeigt an, wie viele es sind." },
        { img: { src: shot("publish-pending-4-5-star-reviews-gold-button"), alt: "Die golden umrandete goldene Schaltfläche, die eine wartende Bewertung mit 4–5 Sternen veröffentlicht, über einer noch nicht freigegebenen Fünf-Sterne-Bewertung von Nam" } },
        { note: "„Hide“ ist für Inhalte gedacht, die nicht passen. Eine kritische Bewertung mit echtem Anlass ist etwas anderes: Veröffentlicht und mit einer ruhigen, höflichen Antwort versehen, zeigt sie neuen Kundinnen, wie der Salon mit Problemen umgeht. Gelesen werden die Sterne und die Antwort des Salons.", kind: "tip", title: "Nicht jede Beschwerde ausblenden" },
      ],
    },
    {
      id: "auf-bewertungen-antworten",
      title: "Auf Kundenbewertungen antworten: drei fertige Vorlagen",
      blocks: [
        { p: "Drücken Sie unter einer Bewertung „Reply“, öffnen sich die „Reply templates“ mit drei Möglichkeiten. Auf dem Bildschirm zeigt jede Vorlage, zu welcher Sternzahl sie passt:" },
        {
          table: {
            head: ["Vorlage", "Passt zu", "Was Sie ergänzen"],
            rows: [
              ["„Thank you (5★)“", "Einer Bewertung mit 5 Sternen", "Die Behandlung oder den Namen der Mitarbeiterin nennen"],
              ["„Appreciate it (4★)“", "Einer Bewertung mit 4 Sternen", "Sagen, welchen Punkt der Rückmeldung Sie aufgreifen"],
              ["„Apology (≤3★)“", "Einer Bewertung mit 3 Sternen oder weniger", "Sagen, was der Salon anders machen wird, und die Kundin einladen, sich zu melden"],
            ],
          },
        },
        { p: "Eine Vorlage ist nur ein Anfang. Die Lektion rät, eine zu wählen und anzupassen, denn derselbe Satz unter jeder Bewertung verrät, dass niemand sie wirklich gelesen hat. Ein Detail aus genau diesem Besuch genügt, damit die Antwort persönlich wird. Die Vorlagen selbst sind auf Englisch; schreiben Sie Ihre Antwort in der Sprache, in der die Kundin geschrieben hat." },
        { img: { src: shot("salons-reply-under-customer-review"), alt: "Eine veröffentlichte Fünf-Sterne-Bewertung von Nam mit der golden umrandeten Dankesantwort des Salons direkt darunter und der Schaltfläche zum Bearbeiten der Antwort", caption: "Die Antwort des Salons erscheint direkt unter der Bewertung. Darunter steht „Edit reply“." } },
        { p: "Antworten Sie auf gute Bewertungen ebenso wie auf kritische. Eine Kundin, die sich Zeit für ein paar freundliche Zeilen genommen hat, fühlt sich geschätzt, wenn der Salon antwortet. Beschwert sich eine Kundin, notieren Sie das Problem außerdem in den internen Notizen Ihrer [Kundenkartei](lesson:khach-hang), damit das ganze Team es beim nächsten Mal weiß." },
      ],
    },
    {
      id: "google-bewertungen",
      title: "Mehr Google-Maps-Bewertungen: den Link in den Einstellungen eintragen",
      blocks: [
        { p: "Bewertungen auf Ihrer VaraaAi-Salonseite helfen Menschen, die Sie bei VaraaAi schon gefunden haben. Bewertungen bei Google helfen Menschen, die bei Google und Google Maps nach einem Salon suchen. Beides arbeitet zusammen, und die Lektion zeigt, wie Sie es verbinden." },
        { p: "Auf der Seite „Bewertungen“ gibt es ein Feld „Get more Google reviews“. Es fordert Sie auf, Ihren Google-Maps-Link in den Einstellungen einzutragen, um Kundinnen zu einer Bewertung bei Google einzuladen, und hat eine Schaltfläche „Open Settings“. Der Google-Maps-Link ist die Webadresse des Eintrags Ihres Salons bei Google Maps. Ist er eingetragen, werden zufriedene Kundinnen auch zu einer Bewertung bei Google eingeladen." },
        { img: { src: shot("get-more-google-reviews-open-settings"), alt: "Das dunkle, golden umrandete Feld für mehr Google-Bewertungen mit seiner Schaltfläche zu den Einstellungen, darunter der Kasten zu automatischen Bewertungsanfragen", caption: "„Open Settings“ führt zu der Stelle, an der Sie den Google-Maps-Link Ihres Salons eintragen." } },
        { p: "Google bezahlen Sie dafür nichts. Nötig ist nur, dass Ihr Salon schon bei Google Maps zu finden ist. Wissen Sie nicht genau, wie Ihr Salon derzeit bei Google aussieht, hilft der [kostenlose Check von Website, Google und Facebook](lesson:kiem-tra-salon) beim Nachsehen." },
        { note: "Die E-Mail erledigt die regelmäßige Arbeit. Ein Wort am Tresen, wenn die Kundin gerade fertig und mit dem Ergebnis zufrieden ist, wirkt trotzdem auf seine Weise, etwa: „Wenn es Ihnen gefallen hat, kommt gleich eine E-Mail. Ein paar Zeilen würden uns viel bedeuten.“", kind: "tip", title: "Auch persönlich erwähnen" },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen bei der Verwaltung von Bewertungen",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Eine Kundin sagt, sie hat bewertet, aber Ihre Seite zeigt nichts", "Filter „Awaiting“ öffnen und „Publish“ drücken. Eine Bewertung erscheint erst nach der Veröffentlichung"],
              ["Mehrere gute Bewertungen warten", "Die goldene Schaltfläche drücken, die alle wartenden Bewertungen mit 4–5 Sternen veröffentlicht"],
              ["Sie bekommen eine niedrige Bewertung", "Genau lesen, „Reply“ drücken, die Vorlage „Apology“ wählen und an den Vorfall anpassen"],
              ["Sie möchten eine gepostete Antwort umschreiben", "Unter der Antwort des Salons „Edit reply“ drücken"],
              ["Sie möchten mehr Bewertungen bei Google", "Im Feld „Get more Google reviews“ auf „Open Settings“ drücken und den Google-Maps-Link eintragen"],
            ],
          },
        },
        { p: "Eine unbeantwortete Nachricht wird leicht zu einer schlechten Bewertung. Die Anleitung zum [KI-Chatbot für Salons](lesson:tin-nhan-ai) zeigt, wie Kundinnen immer eine Antwort bekommen, auch wenn Sie gerade die Hände voll haben." },
      ],
    },
  ],
  howTo: {
    title: "Bewertungen freigeben, beantworten und Google-Bewertungen bekommen: die Schritte",
    id: "bewertungen-schritte",
    after: "bewertungsseite",
    lead: "Die sechs Schritte folgen dem Video der Lektion, vom Öffnen der Seite „Bewertungen“ bis zur Verbindung mit Google.",
    steps: [
      {
        name: "„Bewertungen“ öffnen",
        text: "Drücken Sie im Dashboard des Salons auf „Bewertungen“. Oben sehen Sie „Response rate“, die Zahl unter „Awaiting approval“ und die Bewertungen der letzten 30 Tage, darunter Ihre Durchschnittsbewertung. Die Zahl unter „Awaiting approval“ zeigt, wie viele Bewertungen auf Sie warten.",
        image: { src: shot("reviews-overview-response-rate-awaiting-approval"), alt: "Die drei golden umrandeten Kästen für Antwortquote, wartende Bewertungen und die letzten 30 Tage über einer Durchschnittsbewertung von 5,0 von 5 mit der Verteilung der Sterne" },
      },
      {
        name: "Die wartenden Bewertungen filtern",
        text: "Drücken Sie den Filter „Awaiting“, um nur noch nicht veröffentlichte Bewertungen zu sehen. Die anderen Filter heißen „Unanswered“, „Published“ und „Hidden“. Lesen Sie jede Bewertung, bevor Sie entscheiden.",
      },
      {
        name: "„Publish“ oder „Hide“ drücken",
        text: "Drücken Sie bei jeder Bewertung „Publish“, um sie auf Ihrer Salonseite zu veröffentlichen, oder „Hide“, wenn der Inhalt nicht passt. Eine neue Bewertung erscheint auf Ihrer Salonseite erst, wenn Sie sie veröffentlichen.",
        image: { src: shot("publish-button-awaiting-review"), alt: "Eine golden umrandete, noch wartende Fünf-Sterne-Bewertung von Nam mit den Schaltflächen zum Antworten, Veröffentlichen und Ausblenden am unteren Rand" },
      },
      {
        name: "Alle wartenden Bewertungen mit 4–5 Sternen auf einmal veröffentlichen",
        text: "Warten mehrere gute Bewertungen, drücken Sie die goldene Schaltfläche über der Liste. Sie veröffentlicht alle wartenden Bewertungen mit 4 und 5 Sternen in einem Zug, und Sie schauen sich nur die niedrigeren Bewertungen einzeln an.",
      },
      {
        name: "„Reply“ drücken, Vorlage wählen und „Post reply“ drücken",
        text: "Drücken Sie unter der Bewertung „Reply“. Wählen Sie eine Vorlage, „Thank you“, „Appreciate it“ oder „Apology“, und passen Sie sie an die Kundin an. Drücken Sie dann „Post reply“. Ihre Antwort erscheint direkt unter der Bewertung.",
        image: { src: shot("reply-templates-thank-you-appreciate-apology"), alt: "Die drei englischen Antwortvorlagen für 5 Sterne, 4 Sterne und 3 Sterne oder weniger, eine Dankesnachricht im Textfeld und die goldene Schaltfläche zum Posten der Antwort" },
      },
      {
        name: "Den Google-Maps-Link in den „Einstellungen“ eintragen",
        text: "Drücken Sie im Feld „Get more Google reviews“ auf „Open Settings“ und tragen Sie den Google-Maps-Link Ihres Salons ein. Ab dann werden zufriedene Kundinnen zusätzlich zu einer Bewertung bei Google eingeladen, neben der automatischen E-Mail nach jedem abgeschlossenen Termin.",
      },
    ],
  },
  faq: [
    {
      q: "Wie bekomme ich Kundinnen dazu, meinen Salon bei Google zu bewerten?",
      a: "Tragen Sie den Google-Maps-Link Ihres Salons in den „Einstellungen“ ein. Auf der Seite „Bewertungen“ führt die Schaltfläche „Open Settings“ im Feld „Get more Google reviews“ direkt dorthin. Ist der Link eingetragen, werden zufriedene Kundinnen auch zu einer Bewertung bei Google eingeladen.",
    },
    {
      q: "Muss ich jeder Kundin selbst eine Bitte um Bewertung schicken?",
      a: "Nein. Kundinnen bekommen nach jedem abgeschlossenen Termin automatisch eine E-Mail mit der Bitte um eine Bewertung. Sie müssen nichts tun.",
    },
    {
      q: "Erscheinen Bewertungen von Kundinnen automatisch auf meiner Salonseite?",
      a: "Nein. Eine neue Bewertung erscheint auf Ihrer Salonseite erst, wenn Sie „Publish“ drücken. Sie geben jede Bewertung frei, bevor sie öffentlich wird, und können mit „Hide“ Inhalte ausblenden, die nicht passen.",
    },
    {
      q: "Sollte ein Salon auf 5-Sterne-Bewertungen antworten?",
      a: "Ja. Wer auch auf gute Bewertungen antwortet, gibt Kundinnen das Gefühl, geschätzt zu werden. Drücken Sie „Reply“, wählen Sie die Vorlage „Thank you“, passen Sie sie an und drücken Sie „Post reply“.",
    },
    {
      q: "Wie reagiert ein Salon auf eine schlechte Bewertung?",
      a: "Drücken Sie „Reply“ und wählen Sie die Vorlage „Apology“, die für Bewertungen mit 3 Sternen oder weniger gedacht ist. Passen Sie sie an das an, was bei dieser Kundin tatsächlich passiert ist, und drücken Sie „Post reply“. Die Antwort erscheint direkt unter der Bewertung.",
    },
    {
      q: "Wie veröffentliche ich mehrere gute Bewertungen auf einmal?",
      a: "Drücken Sie die goldene Schaltfläche über der Liste der Bewertungen. Sie veröffentlicht alle wartenden Bewertungen mit 4–5 Sternen in einem Zug.",
    },
  ],
  related: ["tin-nhan-ai", "khach-hang", "viet-danh-gia", "kiem-tra-salon"],
};

export default article;
