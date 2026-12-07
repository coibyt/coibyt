import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tai-khoan/${name}.webp`;
const shot = (name: string) => `/wiki/tai-khoan/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "konto-fuer-terminbuchung-erstellen",
  lesson: "tai-khoan",
  category: "booking",
  title: "Konto für die Terminbuchung erstellen: bei VaraaAi registrieren, anmelden und das Passwort zurücksetzen",
  metaTitle: "Konto für Terminbuchung erstellen: VaraaAi in einer Minute",
  metaDescription:
    "Konto für die Terminbuchung bei VaraaAi erstellen: kostenlos in einer Minute registrieren, anmelden, vergessenes Passwort zurücksetzen, Kontobereiche finden.",
  keyword: "Konto für Terminbuchung erstellen",
  keywords: [
    "VaraaAi registrieren",
    "VaraaAi anmelden",
    "Passwort vergessen VaraaAi",
    "Passwort zurücksetzen Buchungskonto",
    "ist ein VaraaAi Konto kostenlos",
    "E-Mail und Passwort ändern",
  ],
  excerpt: "Kostenlos in einer Minute registrieren, anmelden, ein vergessenes Passwort zurücksetzen und verstehen, wofür die Bereiche Ihres Kontos da sind.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-thu-gian-tai-spa-sau-khi-co-tai-khoan-varaaai"),
    alt: "Eine Frau im weißen Bademantel entspannt am Pool eines eleganten Spas, während eine Mitarbeiterin ihr ein Tablett mit Tee bringt",
  },
  takeaways: [
    "Ein Konto bei VaraaAi ist **kostenlos** und in etwa einer Minute erstellt.",
    "Sie füllen fünf Felder aus: „Vollständiger Name“, „E-Mail“, „Telefonnummer“, „Passwort“ und „Passwort bestätigen“.",
    "Angebote sind Ihre Entscheidung: Haken bei „By email“, bei „By text message“, bei beiden oder bei keinem.",
    "Passwort vergessen? Auf der Anmeldeseite den Link zum Zurücksetzen antippen, E-Mail eingeben und dem **Link in Ihrem Postfach** folgen.",
    "Angemeldet tippen Sie oben auf **Ihren Namen**, um alle Bereiche Ihres Kontos zu öffnen; im Profil ändern Sie E-Mail und Passwort.",
  ],
  intro: [
    "Ein Konto für die Terminbuchung bei VaraaAi zu erstellen dauert etwa eine Minute und kostet nichts. Mit dem Konto sehen Sie Ihre Buchungen jederzeit wieder, stornieren selbst, wenn etwas dazwischenkommt, sammeln Stempel auf Treuekarten und schreiben dem Salon, ohne anzurufen.",
    "Diese Anleitung folgt der Lektion „Create an account and sign in“ der VaraaAi Academy. Danach können Sie sich registrieren, bei späteren Besuchen anmelden, ein vergessenes Passwort selbst zurücksetzen und wissen, wofür jeder Bereich Ihres Kontos gedacht ist.",
  ],
  sections: [
    {
      id: "wofuer-das-konto",
      title: "Wofür Sie ein VaraaAi-Konto brauchen",
      blocks: [
        { p: "Salons suchen und Preise vergleichen können Sie auch ohne Anmeldung. Nützlich wird das Konto in dem Moment, in dem Sie einen Termin haben: Alles dazu liegt an einem Ort, und das meiste, wofür man früher im Salon anrufen musste, erledigen Sie selbst." },
        {
          ul: [
            "**Buchungen ansehen:** Datum, Uhrzeit, Leistung und Adresse des Salons stehen unter [Meine Buchungen](lesson:lich-hen-cua-toi).",
            "**Selbst stornieren:** Innerhalb der Frist, die der Salon erlaubt, sagen Sie den Termin ab, ohne jemanden fragen zu müssen.",
            "**Stempel sammeln:** Ihr Stammsalon aktiviert für Sie eine [Treuekarte](lesson:the-thanh-vien), und die Karte liegt in Ihrem Konto.",
            "**Dem Salon schreiben:** Fragen zu Preisen, freien Zeiten oder zum Besuch stellen Sie im [Chat mit dem Salon](lesson:chat-voi-salon).",
          ],
        },
        { note: "Haben Sie schon einmal bei VaraaAi gebucht und im Schritt mit Ihren Daten Name, Telefonnummer, E-Mail und ein Passwort eingegeben, wurde Ihr Konto genau dabei angelegt. Eine zweite Registrierung ist nicht nötig: Melden Sie sich einfach mit dieser E-Mail und diesem Passwort an.", kind: "info", title: "Schon einmal gebucht?" },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi. Die deutschen Seiten sind genauso aufgebaut. Die meisten Beschriftungen erscheinen auf Deutsch, einige noch auf Englisch; wo die deutsche Ansicht eine Beschriftung zeigt, steht sie hier in Anführungszeichen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "bereiche-des-kontos",
      title: "Die Bereiche Ihres Kontos nach der Anmeldung",
      blocks: [
        { p: "Sobald Sie angemeldet sind, steht Ihr Name oben auf der Seite. Ein Tipp darauf öffnet ein Menü. Von hier aus erreichen Sie alles, was bei VaraaAi zu Ihnen gehört." },
        {
          table: {
            head: ["Bereich", "Wofür er da ist"],
            rows: [
              ["Profil (erster Menüpunkt)", "Foto, E-Mail und Passwort ändern"],
              ["Meine Buchungen", "Jeden Termin ansehen, stornieren und nach dem Besuch eine Bewertung schreiben"],
              ["Treuekarten", "Die Treuekarten Ihrer Stammsalons öffnen, Stempel und QR-Code sehen"],
              ["Posteingang", "Ihre Unterhaltungen mit Salons nachlesen"],
              ["Gefolgt", "Die Salons, denen Sie folgen"],
              ["Neuigkeiten", "Neue Beiträge der Salons, denen Sie folgen"],
            ],
          },
        },
        { img: { src: img("khach-mo-tai-khoan-varaaai-tren-dien-thoai"), alt: "Eine blonde Frau mit pflaumenfarbenem Schal sitzt am Fenster eines Cafés und schaut neben einer Tasse Kaffee auf ihr Handy", caption: "Ein Tipp auf Ihren Namen genügt, und jeder Bereich Ihres Kontos öffnet sich auf dem Handy." } },
        { p: "Das Profil lohnt einen Blick direkt nach der Registrierung, um zu prüfen, ob Ihre E-Mail-Adresse stimmt. Ein einziges falsches Zeichen, und weder Buchungsbestätigungen noch ein Link zum Zurücksetzen des Passworts erreichen Sie." },
      ],
    },
    {
      id: "e-mail-und-passwort",
      title: "E-Mail und Passwort so wählen, dass später nichts hakt",
      blocks: [
        { p: "Die E-Mail-Adresse ist die wichtigste Angabe im Konto. Mit ihr melden Sie sich an, an sie gehen die Buchungsbestätigungen, und wenn Sie Ihr Passwort vergessen, landet der Link zum Zurücksetzen dort. Nehmen Sie eine Adresse, die Sie auf dem Handy wirklich lesen, kein altes Postfach, das Sie nie öffnen." },
        { p: "Das Passwort tippen Sie zweimal ein, in „Passwort“ und „Passwort bestätigen“. Beide müssen Zeichen für Zeichen übereinstimmen, also langsam tippen und auf Großbuchstaben achten. Ein Passwort nur für VaraaAi, anders als das Ihres E-Mail-Postfachs oder Ihrer Bank, ist bei jedem Online-Konto eine gute Gewohnheit." },
        { note: "Gegen Ende des Formulars steht die Frage „How would you like to receive marketing messages?“ mit zwei Kästchen: „By email“ und „By text message“. Lassen Sie einen Haken stehen, wenn Sie von Angeboten der Salons hören möchten, und entfernen Sie beide, bevor Sie auf „Konto erstellen“ drücken, wenn nicht.", kind: "tip", title: "Angebote nur, wenn Sie wollen" },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen beim Registrieren und Anmelden",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Sie haben Ihr Passwort vergessen", "Auf der Anmeldeseite den Link zum Zurücksetzen über dem Passwortfeld antippen, E-Mail eingeben und den Link anfordern. Die E-Mail öffnen und ein neues Passwort wählen"],
              ["Die E-Mail zum Zurücksetzen kommt nicht an", "Prüfen, ob Sie dieselbe E-Mail wie bei der Registrierung eingegeben haben, und im Spam-Ordner nachsehen"],
              ["Sie sind auf der Registrierungsseite, haben aber schon ein Konto", "Unter „Konto erstellen“ in der Zeile „Schon ein Konto?“ auf „Anmelden“ drücken"],
              ["Sie sind auf der Anmeldeseite, haben aber noch kein Konto", "Unter „Anmelden“ in der Zeile „Noch kein Konto?“ auf „Registrieren“ drücken"],
              ["Sie möchten E-Mail oder Passwort ändern", "Anmelden, oben auf Ihren Namen tippen und das Profil öffnen"],
              ["Sie möchten Ihr Foto ändern", "Ebenfalls im Profil"],
            ],
          },
        },
        { p: "Ein neues Konto anzulegen, nur weil das Passwort weg ist, sollten Sie vermeiden. Ihre Buchungen, Treuekarten und Nachrichten mit Salons gehören zum alten Konto; das Passwort zurückzusetzen ist der kürzeste Weg zurück." },
      ],
    },
    {
      id: "nach-der-registrierung",
      title: "Was Sie nach der Registrierung tun",
      blocks: [
        { p: "Meist ist der erste Schritt ein Termin. Öffnen Sie [die Salonsuche](/search), wählen Sie Leistung und Ort und folgen Sie der Anleitung [Beauty-Termin online buchen](lesson:dat-lich-online). Weil Sie angemeldet sind, müssen Sie Ihre Daten am Ende nicht noch einmal eintippen." },
        { p: "Wenn Sie oft buchen, [installieren Sie die VaraaAi-App auf dem Handy](lesson:cai-app), dann öffnet sie sich direkt vom Startbildschirm. Haben Sie einen Lieblingssalon gefunden, können Sie [dem Salon folgen](lesson:theo-doi-salon), damit seine neuen Beiträge unter „Neuigkeiten“ erscheinen." },
      ],
    },
  ],
  howTo: {
    title: "Konto erstellen, anmelden und Passwort zurücksetzen: die Schritte",
    id: "konto-schritte",
    after: "wofuer-das-konto",
    lead: "Die ersten drei Schritte sind die Registrierung, die Sie nur einmal machen. Die letzten drei wiederholen sich: anmelden und, falls nötig, das Passwort zurücksetzen.",
    steps: [
      {
        name: "Oben rechts auf „Registrieren“ drücken",
        text: "Öffnen Sie [varaaai.com](/) auf dem Handy oder Computer. Oben rechts stehen zwei Schaltflächen, „Anmelden“ und „Registrieren“. Drücken Sie „Registrieren“, dann öffnet sich die Seite „Konto erstellen“.",
        image: { src: shot("press-sign-up-top-right"), alt: "Englische Ansicht von VaraaAi auf einem Tablet: oben rechts ist die Schaltfläche zum Registrieren hervorgehoben, darunter das Formular zum Erstellen des Kontos" },
      },
      {
        name: "Ihre Daten eintragen",
        text: "Füllen Sie „Vollständiger Name“, „E-Mail“, „Telefonnummer“, „Passwort“ und „Passwort bestätigen“ aus. Nehmen Sie eine E-Mail, die Sie wirklich nutzen, denn Buchungsbestätigungen und Links zum Zurücksetzen des Passworts gehen dorthin. Das Bestätigungsfeld muss genau mit dem Passwort übereinstimmen.",
        image: { src: shot("create-your-account-form"), alt: "Englisches Registrierungsformular mit den Feldern für vollständigen Namen, E-Mail, Telefonnummer, Passwort und Passwortbestätigung" },
      },
      {
        name: "Angebote wählen und „Konto erstellen“ drücken",
        text: "Unter den Feldern stehen zwei Kästchen, „By email“ und „By text message“. Setzen Sie den Haken dort, wo Sie Angebote erhalten möchten, oder entfernen Sie beide. Drücken Sie dann „Konto erstellen“. Der kleine Text darunter sagt, dass Sie mit dem Fortfahren den Nutzungsbedingungen und der Datenschutzerklärung von VaraaAi zustimmen.",
        image: { src: shot("marketing-messages-and-create-account"), alt: "Ende des englischen Registrierungsformulars mit den hervorgehobenen Kästchen für Angebote per E-Mail und per SMS über der Schaltfläche zum Erstellen des Kontos" },
      },
      {
        name: "Bei späteren Besuchen anmelden",
        text: "Beim nächsten Mal drücken Sie oben auf „Anmelden“. Auf der Seite „Bei VaraaAi anmelden“ geben Sie die „E-Mail“ und das „Passwort“ von der Registrierung ein und drücken die Schaltfläche „Anmelden“. Steht Ihr Name oben, sind Sie in Ihrem Konto.",
        image: { src: shot("sign-in-to-varaaai-email-password"), alt: "Englische Anmeldeseite von VaraaAi mit den golden hervorgehobenen Feldern für E-Mail und Passwort und der Schaltfläche zum Anmelden darunter" },
      },
      {
        name: "Passwort vergessen: den Link über dem Passwortfeld antippen",
        text: "Wenn Ihnen das Passwort nicht einfällt, raten Sie nicht immer wieder. Auf der Anmeldeseite steht rechts über dem Feld „Passwort“ ein Link für vergessene Passwörter. Ein Tipp darauf öffnet die Seite zum Zurücksetzen.",
        image: { src: shot("forgot-password-link-on-sign-in"), alt: "Englische Anmeldeseite von VaraaAi, auf der der Link für ein vergessenes Passwort rechts neben der Passwort-Beschriftung golden hervorgehoben ist" },
      },
      {
        name: "Link anfordern und neues Passwort wählen",
        text: "Tragen Sie die E-Mail Ihres Kontos ein und drücken Sie die Schaltfläche, die den Link zum Zurücksetzen sendet. Öffnen Sie Ihr Postfach, suchen Sie die gerade eingegangene E-Mail und folgen Sie ihren Schritten zu einem neuen Passwort. Danach melden Sie sich auf der Anmeldeseite mit dem neuen Passwort an.",
        image: { src: shot("reset-your-password-send-reset-link"), alt: "Englische Seite zum Zurücksetzen des Passworts mit einem E-Mail-Feld und der golden hervorgehobenen Schaltfläche zum Senden des Links" },
      },
    ],
  },
  faq: [
    {
      q: "Kostet ein VaraaAi-Konto etwas?",
      a: "Nein. Kundinnen und Kunden erstellen ihr Konto und nutzen VaraaAi völlig kostenlos. Bezahlt wird nur die Behandlung, und zwar an den Salon.",
    },
    {
      q: "Muss ich mich registrieren, bevor ich buchen kann?",
      a: "Nein. Bei der ersten Buchung geben Sie im Schritt mit Ihren Daten Name, Telefonnummer, E-Mail und ein Passwort ein, und Ihr Konto wird dabei angelegt. Wer sich vorher registriert, spart sich diesen Schritt nur, weil er schon angemeldet ist.",
    },
    {
      q: "Wie setze ich ein vergessenes VaraaAi-Passwort zurück?",
      a: "Tippen Sie auf der Anmeldeseite auf den Link für vergessene Passwörter über dem Passwortfeld, geben Sie die E-Mail Ihres Kontos ein und fordern Sie den Link an. VaraaAi schickt ihn an diese Adresse; öffnen Sie die E-Mail und wählen Sie mit ihren Schritten ein neues Passwort.",
    },
    {
      q: "Wo ändere ich meine E-Mail oder mein Passwort?",
      a: "Melden Sie sich an, tippen Sie oben auf Ihren Namen und öffnen Sie den ersten Menüpunkt, Ihr Profil. Dort ändern Sie Foto, E-Mail und Passwort.",
    },
    {
      q: "Bekomme ich nach der Registrierung Werbung?",
      a: "Das entscheiden Sie selbst. Das Registrierungsformular fragt, ob Sie Marketingnachrichten per E-Mail („By email“) oder per SMS („By text message“) möchten. Entfernen Sie beide Haken, wenn Sie keine wollen.",
    },
    {
      q: "Wo finde ich nach der Anmeldung meine Buchungen und Treuekarten?",
      a: "Tippen Sie oben auf der Seite auf Ihren Namen. Im Menü stehen unter anderem Ihr Profil, „Meine Buchungen“, „Treuekarten“, „Posteingang“, „Gefolgt“ und „Neuigkeiten“. Ihre Termine finden Sie unter „Meine Buchungen“, Ihre Karten unter „Treuekarten“.",
    },
  ],
  related: ["dat-lich-online", "cai-app", "lich-hen-cua-toi", "chat-voi-salon"],
};

export default article;
