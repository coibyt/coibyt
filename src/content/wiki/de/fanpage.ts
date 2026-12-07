import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/fanpage/${name}.webp`;
const shot = (name: string) => `/wiki/fanpage/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salon-angebote-posten-fanpage",
  lesson: "fanpage",
  category: "marketing",
  title: "Salon-Angebote posten: mit der VaraaAi-Fanpage Stammkundinnen über Aktionen und neue Arbeiten informieren",
  metaTitle: "Salon-Angebote posten: die VaraaAi-Fanpage richtig nutzen",
  metaDescription:
    "So posten Salons auf der VaraaAi-Fanpage: Text schreiben, Label wählen, Buchen-Button setzen, Fotos oder Video ergänzen, Beiträge planen und oben anheften.",
  keyword: "Salon Angebote posten",
  keywords: [
    "Fanpage für den Salon bei VaraaAi",
    "Angebot Nagelstudio posten",
    "Stammkundinnen über Aktionen informieren",
    "Beitrag planen Salon",
    "Beitrag oben anheften",
    "was posten als Friseur oder Kosmetikstudio",
    "Buchen-Button unter dem Beitrag",
  ],
  excerpt: "Text schreiben, Label wählen, einen Buchen-Button und ein Foto ergänzen und posten. Wer dem Salon folgt, sieht den Beitrag sofort im eigenen Feed.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-quen-gap-nhau-tai-khu-cho-cua-salon"),
    alt: "Zwei Frauen begrüßen sich lachend mit einer Umarmung im sonnigen Wartebereich eines Salons, dahinter sitzen zwei Kundinnen mit Kaffeetassen auf lila Stühlen",
  },
  takeaways: [
    "Jeder Salon bei VaraaAi hat eine **eigene Fanpage**. Wer dem Salon folgt, sieht neue Beiträge sofort im Feed.",
    "Die Fanpage ist öffentlich: Neben den Followern kann jeder die Beiträge auf der Fanpage Ihres Salons lesen.",
    "Setzen Sie unter ein Angebot den Button **„Book now“**, damit Kundinnen mit einem Tipp auf Ihrer Buchungsseite landen.",
    "**„Schedule“** veröffentlicht einen Beitrag zum gewählten Datum und zur gewählten Uhrzeit. **„Pin to top“** ist für wichtige Beiträge.",
    "Nach dem Posten zeigt „View fanpage“ die Seite aus Sicht der Kundinnen, „Copy link“ holt die Adresse zum Teilen.",
  ],
  intro: [
    "Salon-Angebote zu posten klingt einfach. Entscheidend ist aber, ob der Beitrag die Richtigen erreicht. Sie haben neue Looks oder ein Wochenendangebot, und wissen sollten es vor allem die Kundinnen, die schon einmal da waren. Bei VaraaAi hat jeder Salon genau dafür eine eigene Fanpage: Sie posten, und wer dem Salon folgt, sieht es sofort im Feed.",
    "Diese Anleitung folgt der Lektion „Fanpage: post for your followers“ der VaraaAi Academy. Sie posten mit Label, Foto und Buchen-Button, wissen, wann Sie planen und wann Sie anheften, und sehen die Fanpage Ihres Salons so, wie Kundinnen sie sehen.",
  ],
  sections: [
    {
      id: "was-ist-die-fanpage",
      title: "Was die Salon-Fanpage bei VaraaAi ist und wer Ihre Beiträge sieht",
      blocks: [
        { p: "Die Fanpage ist der Nachrichtenkanal Ihres Salons bei VaraaAi. Die Zeile oben auf der Seite im Dashboard fasst es zusammen: Angebote, neue Arbeiten und Neuigkeiten posten. Zwei Gruppen lesen Ihre Beiträge:" },
        {
          ul: [
            "**Kundinnen, die dem Salon folgen.** Neue Beiträge erscheinen sofort in ihrem Feed, ohne dass sie suchen müssen.",
            "**Alle, die die Fanpage Ihres Salons öffnen.** Die Fanpage ist öffentlich, auch wer Ihnen nicht folgt, kann die Beiträge lesen.",
          ],
        },
        { p: "Der Wert liegt in der ersten Gruppe. Die meisten Follower sind Kundinnen, die schon einmal bei Ihnen waren, also genau die, die am ehesten wiederkommen, wenn sie von etwas Neuem hören. Wie Kundinnen einem Salon folgen und ihren Feed lesen, zeigt die Anleitung [Einem Salon folgen für Angebote](lesson:theo-doi-salon)." },
        { img: { src: shot("salon-fanpage-as-customers-see-it"), alt: "Die Fanpage von Lumi Beauty Paris aus Sicht der Kundinnen mit Titelbild, rundem Logo, Zahl der Beiträge und Follower und den golden umrandeten Schaltflächen zum Folgen und Buchen", caption: "Die Fanpage aus Kundensicht: Salonname, Zahl der Beiträge und Follower und direkt darunter die Schaltfläche zum Buchen." } },
        { p: "Oben auf der Seite „Fanpage“ im Dashboard stehen vier Zahlen: „Posts“, „Followers“, „Likes“ und „Comments“. Sie zeigen, wie viele Menschen Ihr nächster Beitrag erreicht." },
        { note: "Die Bildschirmfotos zeigen die englische Version. Die Fanpage-Seite im Dashboard erscheint auch in der deutschen Ansicht noch auf Englisch; deshalb stehen die Beschriftungen hier auf Englisch, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "vor-dem-posten",
      title: "Was Sie vor dem Posten für Ihren Salon entscheiden",
      blocks: [
        { p: "Das Posten geht schnell, wenn Sie vorher über diese vier Punkte nachgedacht haben:" },
        {
          ul: [
            "**Worum es im Beitrag geht.** Ein Beitrag sollte eine einzige Nachricht tragen: ein Angebot, einen neuen Look oder eine Mitteilung.",
            "**Welches Foto oder Video dazu passt.** Ein Beitrag kann mehrere Fotos enthalten. Echte Fotos aus Ihrem Salon und echte Arbeiten Ihres Teams überzeugen mehr als Bilder aus dem Internet.",
            "**Was Kundinnen nach dem Lesen tun sollen.** Buchen, Produkte ansehen oder anrufen. Die Antwort entscheidet, welcher Button unter den Beitrag kommt.",
            "**Jetzt posten oder später.** Soll der Beitrag zu einem anderen Zeitpunkt erscheinen, nutzen Sie „Schedule“.",
          ],
        },
        { note: "Der Button „Book now“ führt zur Buchungsseite Ihres Salons. Prüfen Sie, ob die Leistung aus dem Beitrag mit richtigem Namen und Preis in Ihren [Leistungen des Salons](lesson:dich-vu) steht, damit Kundinnen sie gleich nach dem Tipp finden.", kind: "info", title: "Bevor Sie einen Buchen-Button setzen" },
      ],
    },
    {
      id: "label-und-button",
      title: "Das passende Label und den passenden Button wählen",
      blocks: [
        { p: "Das „Label“ zeigt Kundinnen, welche Art Beitrag sie vor sich haben, bevor sie den Text lesen. Im veröffentlichten Beitrag steht das Label direkt über dem Text. Es gibt vier Labels und „No label“:" },
        {
          table: {
            head: ["Label", "Vorschlag"],
            rows: [
              ["„Offer“ (Angebot)", "Befristete Aktionen, Rabatte, ein Geschenk zur Behandlung"],
              ["„New work“ (neue Arbeit)", "Fotos von Nägeln, Frisuren oder Wimpern, die Ihr Team gerade gemacht hat"],
              ["„News“ (Neuigkeiten)", "Geänderte Öffnungszeiten, freie Tage, eine neue Leistung"],
              ["„Beauty tip“ (Beauty-Tipp)", "Hinweise zur Pflege nach der Behandlung"],
            ],
          },
        },
        { img: { src: shot("choose-post-label-offer-new-work"), alt: "Die golden umrandeten Label-Optionen ohne Label, Angebot, neue Arbeit ausgewählt, Neuigkeiten und Beauty-Tipp, darunter die Button-Optionen" } },
        { p: "Der „Button“ ist das, was die Kundin als Nächstes tun soll. Es gibt drei Buttons und „None“:" },
        {
          table: {
            head: ["Button", "Am besten für"],
            rows: [
              ["„Book now“", "Angebote und neue Arbeiten. Ein Tipp führt direkt zur Buchungsseite"],
              ["„Shop products“", "Beiträge über Produkte, die Ihr Salon verkauft"],
              ["„Call now“", "Beiträge, bei denen Kundinnen direkt mit dem Salon sprechen müssen"],
              ["„None“", "Mitteilungen, bei denen Kundinnen nichts tun müssen"],
            ],
          },
        },
        { img: { src: shot("button-under-post-book-now"), alt: "Die golden umrandeten Button-Optionen ohne Button, Buchen ausgewählt, Produkte ansehen und Anrufen, darunter die Schaltflächen für Fotos, Video, Planen, Anheften und Posten" } },
        { note: "Setzen Sie unter jedes Angebot den Button „Book now“, damit Kundinnen mit einem Tipp buchen. Ohne Button müssen sie Ihre Buchungsseite selbst suchen, und viele verschieben es auf später und vergessen es.", kind: "tip", title: "Ein Angebot braucht immer einen Button" },
      ],
    },
    {
      id: "planen-und-anheften",
      title: "Beitrag planen und oben auf der Fanpage anheften",
      blocks: [
        { p: "Zwei kleine Schaltflächen neben „Photos“ und „Video“ lösen zwei verschiedene Aufgaben." },
        { h3: "„Schedule“: schreiben, wenn Zeit ist, posten, wenn es zählt" },
        { p: "Drücken Sie „Schedule“, wählen Sie Datum und Uhrzeit, und der Beitrag erscheint genau dann. Viele Salonbetreiber haben erst nach Ladenschluss die Hände frei. Dann schreiben Sie den Beitrag und planen ihn für den nächsten Tag, statt mitten in einer vollen Schicht ans Handy denken zu müssen." },
        { h3: "„Pin to top“: einen wichtigen Beitrag oben halten" },
        { p: "Jeder neue Beitrag schiebt die älteren nach unten. Bei einem wichtigen Beitrag, etwa einem Angebot, das den ganzen Monat läuft, drücken Sie „Pin to top“, damit er beim Öffnen der Fanpage zuerst erscheint." },
        { img: { src: shot("schedule-and-pin-to-top"), alt: "Das Eingabefeld für Beiträge mit der golden umrandeten Schaltfläche zum Planen neben Fotos 1/6, Video und Anheften, darunter die Schaltfläche zum Posten", caption: "Die Schaltflächen unter dem Eingabefeld: „Photos“, „Video“, „Schedule“, „Pin to top“ und „Post“." } },
      ],
    },
    {
      id: "angebot-schreiben",
      title: "Ein Angebot fürs Nagelstudio schreiben, das Buchungen bringt",
      blocks: [
        { p: "Der Beispielbeitrag im Video der Lektion ist ein kompaktes Muster: ein Dezemberangebot mit 15 % Rabatt auf alle Gel-Leistungen bei Online-Buchung vor dem 20., am Ende ein Gruß im Namen von Lumi Beauty Paris. Die 15 % sind nur ein Beispiel aus dem Video, der Aufbau lohnt aber die Nachahmung." },
        {
          table: {
            head: ["Der Beitrag beantwortet", "Im Beispiel des Videos"],
            rows: [
              ["Was ist das Angebot", "Ein Rabatt in Prozent"],
              ["Für welche Leistung", "Alle Gel-Leistungen"],
              ["Unter welcher Bedingung", "Online gebucht"],
              ["Bis wann", "Vor dem 20."],
            ],
          },
        },
        { p: "Ein Beitrag, der diese vier Punkte abdeckt, erspart Kundinnen die Rückfrage per Nachricht. Ergänzen Sie das Label „Offer“, ein Foto und den Button „Book now“." },
        { img: { src: shot("december-offer-post-with-book-now"), alt: "Ein Beitrag von Lumi Beauty Paris mit dem englischen Text des Dezemberangebots, einem Foto einer entspannten Kundin im Spa und der Schaltfläche zum Buchen darunter" } },
        { p: "Die Fanpage erreicht Kundinnen, die dem Salon schon folgen. Für alle anderen brauchen Sie weitere Kanäle, etwa Ihren [Buchungslink](lesson:chia-se-link) oder [E-Mail-Marketing](lesson:email-marketing)." },
      ],
    },
    {
      id: "nach-dem-posten",
      title: "Nach dem Posten: Fanpage ansehen, Link teilen und typische Situationen",
      blocks: [
        { p: "Der Beitrag erscheint sofort auf der Fanpage Ihres Salons, mit Foto und dem gewählten Button. Kundinnen können ihn liken, kommentieren und teilen, und die vier Zahlen oben auf der Seite „Fanpage“ ändern sich entsprechend." },
        { img: { src: shot("like-comment-share-on-post"), alt: "Unterer Teil eines Beitrags mit dem Spa-Foto, der Schaltfläche zum Buchen und den golden umrandeten Schaltflächen zum Liken, Kommentieren und Teilen" } },
        { p: "Mit „View fanpage“ sehen Sie die Seite genau wie Kundinnen. Mit „Copy link“ holen Sie die Adresse der Fanpage, um sie per Nachricht zu schicken oder auf den Social-Media-Kanälen Ihres Salons einzutragen. Wer den Link öffnet, kann die Beiträge lesen, denn die Fanpage ist öffentlich." },
        { img: { src: shot("view-fanpage-and-copy-link"), alt: "Oberer Teil der Fanpage im Dashboard mit der Schaltfläche zum Ansehen der Fanpage und der golden umrandeten Schaltfläche zum Kopieren des Links über dem Beitragszähler mit 1", caption: "Nach dem ersten Beitrag zeigt der Zähler „Posts“ oben auf der Seite „Fanpage“ eine 1." } },
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Der Beitrag soll morgen erscheinen", "„Schedule“ drücken und Datum und Uhrzeit wählen"],
              ["Ein Angebot rutscht durch neue Beiträge nach unten", "Beim Angebot „Pin to top“ drücken"],
              ["Kundinnen lesen, buchen aber nicht", "Unter „Button“ die Option „Book now“ wählen"],
              ["Sie möchten sehen, wie Kundinnen die Fanpage sehen", "„View fanpage“ drücken"],
              ["Die Fanpage hat wenige Follower", "„Copy link“ drücken und den Link an Stammkundinnen schicken"],
            ],
          },
        },
        { p: "Möchten Sie zusätzlich eine vollständige Vorstellungsseite mit Leistungen, Team und Bewertungen, lesen Sie die Anleitung zur [kostenlosen Website für Ihren Salon](lesson:website-salon). Die „Landingpage“ steht im Dashboard direkt neben der „Fanpage“." },
      ],
    },
  ],
  howTo: {
    title: "Salon-Angebote auf der VaraaAi-Fanpage posten: die Schritte",
    id: "fanpage-beitrag-schritte",
    after: "vor-dem-posten",
    lead: "Die sieben Schritte folgen dem Video der Lektion, vom Eingabefeld bis zum Blick auf die fertige Fanpage.",
    steps: [
      {
        name: "„Fanpage“ öffnen",
        text: "Tippen Sie im Dashboard auf „Fanpage“. Oben stehen Ihre Beiträge, Follower, Likes und Kommentare. Das Feld zum Schreiben eines Beitrags liegt direkt darunter.",
        image: { src: shot("posts-followers-likes-comments"), alt: "Oberer Teil der Fanpage mit den vier golden umrandeten Zählern für Beiträge, Follower, Likes und Kommentare, darunter das Eingabefeld für Beiträge" },
      },
      {
        name: "Text in das Eingabefeld schreiben",
        text: "Tippen Sie den Beitrag in das Feld, das nach Neuigkeiten aus dem Salon fragt. Schreiben Sie kurz und stellen Sie das Wichtigste in den ersten Satz: welches Angebot, für welche Leistung, bis wann. Wer durch den Feed scrollt, liest nur die ersten Zeilen.",
        image: { src: shot("write-salon-post-text"), alt: "Das golden umrandete Eingabefeld mit einem englischen Text über neue mandelförmige Nägel in Winterfarben, darunter ein Foto und die Label-Optionen" },
      },
      {
        name: "Ein „Label“ wählen",
        text: "Tippen Sie auf eines der vier Labels: „Offer“, „New work“, „News“ oder „Beauty tip“. Das Label steht über dem Beitragstext und hilft Kundinnen, die Art der Nachricht vor dem Lesen zu erkennen.",
      },
      {
        name: "Einen „Button“ wählen",
        text: "Wählen Sie den Button, auf den Kundinnen nach dem Lesen tippen: „Book now“, „Shop products“ oder „Call now“. Bei einem Angebot nehmen Sie „Book now“, damit Kundinnen direkt auf Ihrer Buchungsseite landen.",
      },
      {
        name: "Mit „Photos“ oder „Video“ Bilder hinzufügen",
        text: "Tippen Sie auf „Photos“ oder „Video“ und wählen Sie die Datei. Ein Beitrag kann mehrere Fotos enthalten; im Video zeigt der Zähler neben „Photos“ nach dem ersten Bild 1/6. Hinzugefügte Fotos erscheinen direkt unter dem Text, sodass Sie sie prüfen können.",
        image: { src: shot("photo-added-to-salon-post"), alt: "Ein gerade hinzugefügtes, golden umrandetes Spa-Foto unter dem Beitragstext, darunter die Optionen für Label und Button" },
      },
      {
        name: "Bei Bedarf „Schedule“ oder „Pin to top“ drücken",
        text: "Soll der Beitrag zu einem anderen Zeitpunkt erscheinen, tippen Sie auf „Schedule“ und wählen Datum und Uhrzeit. Bei einem wichtigen Beitrag tippen Sie auf „Pin to top“. Beides ist freiwillig; alltägliche Beiträge überspringen diesen Schritt.",
      },
      {
        name: "„Post“ drücken, dann „View fanpage“",
        text: "Tippen Sie auf „Post“. Der Beitrag erscheint sofort auf der Fanpage Ihres Salons, mit Foto und dem Button „Book now“. Tippen Sie danach auf „View fanpage“, um die Seite aus Kundensicht zu sehen, oder auf „Copy link“, um sie zu verschicken.",
        image: { src: shot("post-button-on-fanpage"), alt: "Die schwarze, golden umrandete Schaltfläche zum Posten unten im Eingabefeld, darüber die Schaltflächen für Fotos, Video, Planen und Anheften" },
      },
    ],
  },
  faq: [
    {
      q: "Wer sieht die Beiträge auf der Fanpage eines Salons bei VaraaAi?",
      a: "Kundinnen, die dem Salon folgen, sehen neue Beiträge sofort in ihrem Feed. Die Fanpage ist außerdem der öffentliche Kanal des Salons, also kann jeder die Beiträge darauf lesen.",
    },
    {
      q: "Wie plane ich einen Beitrag für morgen?",
      a: "Tippen Sie im Eingabefeld auf „Schedule“ und wählen Sie Datum und Uhrzeit. Der Beitrag erscheint genau dann, ohne dass Sie die App noch einmal öffnen müssen.",
    },
    {
      q: "Mit welchem Button unter einem Beitrag buchen Kundinnen am schnellsten?",
      a: "Mit „Book now“. Ein Tipp führt direkt zur Buchungsseite Ihres Salons, deshalb gehört dieser Button unter jedes Angebot.",
    },
    {
      q: "Welche Labels kann ein Fanpage-Beitrag haben?",
      a: "Es gibt vier Labels: „Offer“, „New work“, „News“ und „Beauty tip“, also Angebot, neue Arbeit, Neuigkeiten und Beauty-Tipp. Passt keines, wählen Sie „No label“.",
    },
    {
      q: "Wann nutze ich „Pin to top“?",
      a: "Bei einem wichtigen Beitrag, den Kundinnen zuerst sehen sollen, etwa einem laufenden Angebot. Tippen Sie vor dem Posten im Eingabefeld auf „Pin to top“.",
    },
    {
      q: "Wie schicke ich Kundinnen die Fanpage meines Salons?",
      a: "Tippen Sie auf der Seite „Fanpage“ im Dashboard auf „Copy link“ und schicken Sie die Adresse an Kundinnen. Mit „View fanpage“ sehen Sie die Seite vorher aus Kundensicht.",
    },
  ],
  related: ["website-salon", "chia-se-link", "email-marketing", "theo-doi-salon"],
};

export default article;
