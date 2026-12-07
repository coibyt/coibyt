import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/website-salon/${name}.webp`;
const shot = (name: string) => `/wiki/website-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "website-fuer-friseur-kostenlos-erstellen",
  lesson: "website-salon",
  category: "marketing",
  title: "Website für Friseur, Nagel- und Kosmetikstudio kostenlos: in 8 Schritten zur eigenen Salon-Website mit Buchen-Button",
  metaTitle: "Website für Friseur kostenlos: in 8 Schritten mit Buchung",
  metaDescription:
    "So bauen Friseure, Nagel-, Wimpern- und Kosmetikstudios bei VaraaAi ihre eigene Website: Farben wählen, Hero-Bereich texten, Abschnitte schalten, veröffentlichen.",
  keyword: "Website für Friseur kostenlos",
  keywords: [
    "Salon-Website erstellen",
    "Website für Nagelstudio",
    "Homepage Kosmetikstudio ohne Webdesigner",
    "Friseur-Website mit Online-Terminbuchung",
    "Landingpage für den Salon",
    "Salon-Website veröffentlichen",
    "was auf die Startseite eines Salons gehört",
  ],
  excerpt: "Farbset wählen, ein paar Zeilen für den Hero-Bereich schreiben, die gewünschten Abschnitte einschalten und veröffentlichen. Leistungen, Team und Bewertungen kommen aus vorhandenen Daten.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-toc-tao-kieu-cho-khach-trong-salon-co-dien"),
    alt: "Ein Friseur in weißer Jacke stylt einer blonden Kundin am hohen Fenster eines Salons mit vergoldeten Spiegeln und Kronleuchter die Haare",
  },
  takeaways: [
    "Ihre Salon-Website liegt im Dashboard unter **„Landingpage“**. Sie bauen sie selbst, ohne Webdesigner.",
    "Wählen Sie unter **„Website colours“** einen Stil, und die ganze Website wechselt auf einmal die Farbe.",
    "Abschnitte mit dem Hinweis **„Automatic“** (Leistungen, Team, Bewertungen) nutzen die Daten, die Ihr Salon schon hat. Nichts muss doppelt getippt werden.",
    "Solange die Website ein **Entwurf** ist, sehen Kundinnen sie nicht. Erst wenn Sie **„Publish“** einschalten, kann sie jeder öffnen.",
    "Mit „Copy link“ holen Sie die Adresse, um sie Kundinnen zu schicken oder auf Facebook, Instagram und Google Maps einzutragen.",
  ],
  intro: [
    "Viele Salonbetreiber möchten eine Website für Friseur, Nagel- oder Kosmetikstudio kostenlos haben, scheitern aber an der ersten Frage: Wer baut sie, und wer pflegt sie bei jeder Preisänderung? Für einen Salon, der schon bei VaraaAi ist, liegt die Antwort im Dashboard. Leistungen, Mitarbeiter und Bewertungen werden zu einer Website mit Buchen-Button zusammengesetzt; Ihnen bleibt nur, Farben zu wählen und eine kurze Vorstellung zu schreiben.",
    "Diese Anleitung folgt der Lektion „Your salon's own website“ der VaraaAi Academy. Sie wählen ein Farbset, texten den Hero-Bereich, legen fest, welche Abschnitte auf der Startseite erscheinen, veröffentlichen die Website und schicken den Link an Kundinnen.",
  ],
  sections: [
    {
      id: "warum-eigene-website",
      title: "Warum ein Friseursalon, Nagel- oder Kosmetikstudio eine eigene Website braucht",
      blocks: [
        { p: "Neue Kundinnen schauen sich einen Salon meist online an, bevor sie hineingehen. Sie wollen wissen, wie er aussieht, was er anbietet, was es kostet und was andere sagen. Eine Social-Media-Seite beantwortet einen Teil davon, aber die Informationen verteilen sich über alte Beiträge. Eine Website bündelt alles unter einer Adresse." },
        { p: "Die Website aus dieser Lektion zeigt Salonnamen, Vorstellung, Leistungen mit Preisen, Team, Bewertungen und eine Schaltfläche zum Buchen, die immer sichtbar bleibt. Kundinnen lesen und buchen sofort, ohne zum Telefon oder zu einer Nachricht zu wechseln." },
        { img: { src: shot("salon-website-on-a-phone"), alt: "Die Website des Salons Lumi Beauty Paris auf dem Handy mit großer, golden umrandeter englischer Überschrift über einer kurzen Vorstellung", caption: "Die Website, die Kundinnen sehen: Salonname oben, Überschrift, Vorstellung und die Schaltfläche zum Buchen." } },
        { p: "Beauftragen müssen Sie niemanden. Alles geschieht auf einer Seite des Dashboards, und VaraaAi ist für Salonbetreiber kostenlos." },
        { note: "Die Bildschirmfotos zeigen die englische Version. Die deutsche Ansicht ist genauso aufgebaut. Der Website-Editor erscheint dort teils auf Deutsch, teils noch auf Englisch; in Anführungszeichen steht jeweils die Beschriftung, die Sie in der deutschen Ansicht sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "vorbereitung",
      title: "Was Sie bereithalten, bevor Sie die Salon-Website erstellen",
      blocks: [
        { p: "Der größte Teil des Inhalts stammt aus dem, was Ihr Salon schon hat. Bevor Sie die „Landingpage“ öffnen, prüfen Sie drei vorhandene Dinge und bereiten drei vor, die Sie selbst schreiben:" },
        {
          table: {
            head: ["Was Sie brauchen", "Woher es kommt"],
            rows: [
              ["Leistungen mit Preisen", "Unter „Dienstleistungen“ eingetragen, die Website übernimmt sie"],
              ["Team: Foto, Name und Titel", "Aus der Mitarbeiterliste Ihres Salons"],
              ["Bewertungen von Kundinnen", "Freigegebene Bewertungen mit Ihrer Durchschnittsnote"],
              ["Titel und einige Zeilen Vorstellung", "Schreiben Sie im Hero-Bereich"],
              ["Slider-Bilder, bis zu 5", "Fotos vom Salon oder Ihren besten Arbeiten, von Ihnen hochgeladen"],
              ["Text auf dem Button", "Legen Sie unter „Button-Beschriftung“ fest, etwa Jetzt buchen"],
            ],
          },
        },
        { p: "Ist die Leistungsliste noch leer oder haben Ihre Mitarbeiter keine Fotos, erledigen Sie das zuerst. Lesen Sie dazu die Anleitungen zu den [Leistungen des Salons](lesson:dich-vu) und zur [Mitarbeiterverwaltung](lesson:nhan-vien). Auch die Reihenfolge der Leistungen zählt: Der Abschnitt „Signature services“ zeigt die ersten 6 Leistungen in der Reihenfolge, in die Sie sie gezogen haben." },
      ],
    },
    {
      id: "website-farben",
      title: "Website-Farben passend zum Salon wählen",
      blocks: [
        { p: "„Website colours“ bietet fünf Stile. Ein Tipp auf einen davon färbt die ganze Website auf einmal um; probieren Sie also jeden aus und schauen Sie, welcher Ihrem Salon am ähnlichsten ist. Zu jedem Farbset steht auf dem Bildschirm eine kurze englische Beschreibung:" },
        {
          table: {
            head: ["Farbset", "Beschreibung auf dem Bildschirm"],
            rows: [
              ["Rose", "Soft and feminine (sanft und feminin)"],
              ["Champagne", "Elegant and warm (elegant und warm)"],
              ["Black & Gold", "Luxurious and bold (luxuriös und kräftig)"],
              ["Emerald", "Natural and refined (natürlich und edel)"],
              ["Lavender", "Modern and subtle (modern und dezent)"],
            ],
          },
        },
        { img: { src: shot("five-website-colour-sets"), alt: "Die Farbsets der Website mit Rose und Champagne oben, darunter Black and Gold, Emerald und Lavender golden umrandet" } },
        { note: "Nehmen Sie das Farbset, das den echten Farben Ihres Salons am nächsten kommt: Wände, Stühle, Logo. Eine Kundin, die erst die Website sieht und dann hereinkommt, erkennt den Ort wieder, den sie gerade auf dem Handy gesehen hat.", kind: "tip", title: "Nach dem Salon wählen, nicht nach Geschmack" },
      ],
    },
    {
      id: "hero-bereich",
      title: "Was in den Hero-Bereich der Startseite gehört",
      blocks: [
        { p: "Der Hero-Bereich ist der erste Eindruck. Er besteht aus einem Layout, drei Textfeldern, Slider-Bildern und einem Button. Die drei Textfelder haben drei verschiedene Aufgaben:" },
        {
          table: {
            head: ["Feld", "Was hinein gehört", "Beispiel im Video"],
            rows: [
              ["„Small line above the title“", "Art des Salons und Ort", "Nail & Lash Studio · Paris"],
              ["„Titel“", "Eine kurze Zeile zum Angebot", "Refined beauty in the heart of Paris"],
              ["„Text“", "Zwei Sätze: was Sie machen, wie der Raum wirkt, wie man bucht", "Nails, lashes and skincare in a calm, luxurious setting. Book online in under a minute."],
            ],
          },
        },
        { p: "Für das „Layout“ gibt es vier Möglichkeiten: „Full-screen photo“, „Bild rechts“, „Bild links“ und „Nur Text“. Haben Sie gute Fotos vom Salon, lassen Sie dem Foto den Platz. Gefällt Ihnen noch kein Foto, beginnen Sie mit „Nur Text“ und ändern es später." },
        { p: "„Slider-Bilder (bis zu 5)“ nimmt bis zu fünf Fotos auf, die auf der Startseite automatisch wechseln. Laut Hinweis auf dem Bildschirm erscheint ohne hochgeladene Bilder ein Standardbild. Echte Fotos Ihres Salons überzeugen mehr; ersetzen Sie es, sobald Sie können." },
        { p: "Am Ende des Bereichs stehen „Button-Beschriftung“, der Text auf dem Button, und „Button führt zu“, das Ziel. Im Video lautet der Button Book now und führt zur Buchungsseite. Drücken Sie „Speichern“, bevor Sie zu den weiteren Abschnitten scrollen." },
      ],
    },
    {
      id: "abschnitte-startseite",
      title: "Abschnitte der Startseite: was sich selbst füllt und was Sie schreiben",
      blocks: [
        { p: "Unter dem Hero-Bereich folgt die Liste der übrigen Abschnitte der Startseite. Jeder hat rechts einen Schalter zum Ein- und Ausblenden. Abschnitte mit „Automatic“ übernehmen vorhandene Daten Ihres Salons." },
        {
          table: {
            head: ["Abschnitt", "Was er zeigt", "Daten"],
            rows: [
              ["About", "Ihre Geschichte und was den Salon besonders macht", "Schreiben Sie selbst"],
              ["Signature services", "Ihre ersten 6 Leistungen in der gezogenen Reihenfolge", "Automatisch"],
              ["Highlights", "Angebote, Pakete oder Gründe für Ihren Salon", "Schreiben Sie selbst"],
              ["Gallery", "Bis zu 8 Fotos von Räumen und besten Arbeiten", "Fotos laden Sie hoch"],
              ["Team", "Foto, Name und Titel aus der Mitarbeiterliste", "Automatisch"],
              ["Customer reviews", "Freigegebene Bewertungen mit Durchschnittsnote", "Automatisch"],
            ],
          },
        },
        { img: { src: shot("team-and-reviews-marked-automatic"), alt: "Die Abschnitte Highlights, Gallery, Team und Customer reviews mit je einem Schalter rechts, Team und Customer reviews mit dem Hinweis Automatic", caption: "„Team“ und „Customer reviews“ tragen den Hinweis „Automatic“ und zeigen, wie viele Einträge sie enthalten." } },
        { p: "Die Schalter verhindern einen typischen Fehler selbstgebauter Websites: leere Abschnitte. Ein neuer Salon ohne Bewertungen schaltet „Customer reviews“ aus und wieder ein, sobald Bewertungen da sind. Wer allein arbeitet, kann „Team“ ausschalten, wenn der Abschnitt nicht nötig scheint." },
        { img: { src: shot("customer-reviews-on-salon-website"), alt: "Der Bewertungsbereich einer Salon-Website mit 5,0 Sternen im Durchschnitt aus 2 Bewertungen und dem Kommentar einer Kundin, der sorgfältige Arbeit und freundliches Personal lobt" } },
      ],
    },
    {
      id: "entwurf-und-veroeffentlichen",
      title: "Entwurf, Veröffentlichung und Link an Kundinnen schicken",
      blocks: [
        { p: "Eine neue Website beginnt als Entwurf. Der Status sagt, dass Kundinnen sie noch nicht sehen, und nur Sie schauen sie sich mit der Schaltfläche „Preview“ an. So bearbeiten Sie in Ruhe, ohne dass jemand eine halb fertige Seite sieht." },
        { p: "Sind Sie zufrieden, schalten Sie „Publish“ ein. Der Status wechselt auf „Live“, und aus der Vorschau-Schaltfläche wird „View website“. Ab jetzt kann jeder mit dem Link die Website öffnen." },
        { img: { src: shot("publish-switch-website-live"), alt: "Die Karte der Salon-Website mit dem Status Live, der Schaltfläche zum Ansehen der Website und dem eingeschalteten, golden umrandeten Schalter zum Veröffentlichen" } },
        { p: "Mit „Copy link“ holen Sie die Adresse der Website. Schicken Sie sie an Kundinnen oder tragen Sie sie auf Facebook, Instagram und Google Maps ein, damit alle, die Sie irgendwo finden, auf derselben Seite landen. Weitere Wege, einen Link vor Kundinnen zu bringen, zeigen die Anleitungen zum [Buchungslink des Salons](lesson:chia-se-link) und zum [QR-Code-Plakat für die Terminbuchung](lesson:poster-qr)." },
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Sie haben den Link geschickt, aber die Kundin kann ihn nicht öffnen", "Prüfen, ob „Publish“ eingeschaltet ist. Als Entwurf ist die Website für Kundinnen unsichtbar"],
              ["Leistungen erscheinen in der falschen Reihenfolge", "Unter „Dienstleistungen“ neu sortieren; die Website zeigt die ersten 6"],
              ["Ein Abschnitt der Startseite ist leer", "Abschnitt ausschalten und wieder einschalten, wenn Inhalt da ist"],
              ["Sie möchten die Farbe der ganzen Website ändern", "Unter „Website colours“ ein anderes Set wählen"],
            ],
          },
        },
      ],
    },
  ],
  howTo: {
    title: "Website für den Salon kostenlos bei VaraaAi erstellen: die Schritte",
    id: "salon-website-schritte",
    after: "vorbereitung",
    lead: "Die acht Schritte führen von oben nach unten durch die „Landingpage“, in der Reihenfolge des Videos.",
    steps: [
      {
        name: "„Landingpage“ öffnen",
        text: "Tippen Sie im Dashboard auf „Landingpage“. Ganz oben steht die Karte „Salon website“; bis zur Veröffentlichung zeigt ihr Status, dass Kundinnen die Seite noch nicht sehen. Jede Änderung bis dahin sehen nur Sie.",
      },
      {
        name: "„Website colours“ wählen",
        text: "Tippen Sie unter „Website colours“ auf einen Stil: Rose, Champagne, Black & Gold, Emerald oder Lavender. Die ganze Website wechselt sofort die Farbe. Im Video ist „Champagne“ ausgewählt.",
        image: { src: shot("choose-website-colours-champagne"), alt: "Bereich der Website-Farben mit den Farbsets Rose, Champagne mit Häkchen ausgewählt, Black and Gold und Emerald" },
      },
      {
        name: "Layout für den Hero-Bereich wählen",
        text: "Scrollen Sie zum Hero-Bereich und wählen Sie ein Layout: Foto über die ganze Breite, Bild rechts, Bild links oder nur Text. Das ist das Erste, was Kundinnen beim Öffnen sehen; nehmen Sie das Layout, das zu Ihren Fotos passt.",
        image: { src: shot("hero-layout-and-title-for-salon-website"), alt: "Die vier golden umrandeten Layout-Optionen für Vollbildfoto, Bild rechts, Bild links und nur Text, darunter die Felder für die kleine Zeile und den Titel" },
      },
      {
        name: "Kleine Zeile, „Titel“ und „Text“ ausfüllen",
        text: "Tippen Sie die kleine Zeile über dem Titel, dann den „Titel“ und die Vorstellung unter „Text“. Schreiben Sie kurz und klar, was der Salon macht und wo. Kundinnen lesen das in wenigen Sekunden und entscheiden, ob sie weiterscrollen.",
      },
      {
        name: "Slider-Bilder hochladen, „Button-Beschriftung“ festlegen und speichern",
        text: "Laden Sie bis zu fünf Slider-Bilder hoch. Legen Sie unter „Button-Beschriftung“ den Text des Buttons fest, zum Beispiel Jetzt buchen, und drücken Sie „Speichern“, bevor Sie weiterscrollen.",
        image: { src: shot("slider-images-and-button-label"), alt: "Die golden umrandeten Upload-Felder für bis zu fünf Slider-Bilder mit einem Salonfoto, darunter das Feld für die Button-Beschriftung mit dem englischen Text zum Buchen" },
      },
      {
        name: "Abschnitte der Startseite ein- oder ausschalten",
        text: "Nutzen Sie bei den Abschnitten der Startseite den Schalter rechts: About, Signature services, Highlights, Gallery, Team, Customer reviews. Abschnitte mit „Automatic“ übernehmen die Daten Ihres Salons, Sie tippen nichts erneut.",
        image: { src: shot("switch-home-page-sections-on-or-off"), alt: "Liste der Abschnitte der Startseite, Signature services mit dem Hinweis Automatic golden umrandet, jeder Abschnitt mit einem Schalter rechts" },
      },
      {
        name: "Website mit „Preview“ prüfen",
        text: "Gehen Sie zurück zur Karte „Salon website“ und öffnen Sie die Website mit „Preview“, nach der Veröffentlichung mit „View website“. Lesen Sie den Titel noch einmal, schauen Sie die Fotos an und scrollen Sie bis zum Ende, damit kein Abschnitt leer ist.",
        image: { src: shot("view-website-button-and-publish-switch"), alt: "Die Karte der Salon-Website mit der golden umrandeten Schaltfläche zum Ansehen der Website neben dem Schalter zum Veröffentlichen" },
      },
      {
        name: "„Publish“ einschalten und „Copy link“ drücken",
        text: "Sind Sie zufrieden, schalten Sie „Publish“ ein. Die Salon-Website ist online, und jeder kann sie öffnen. Mit „Copy link“ schicken Sie die Adresse an Kundinnen oder tragen sie auf Facebook, Instagram und Google Maps ein.",
        image: { src: shot("copy-link-salon-website-address"), alt: "Die Karte der Salon-Website mit dem Status Live und der golden umrandeten Schaltfläche zum Kopieren des Links neben der Website-Adresse" },
      },
    ],
  },
  faq: [
    {
      q: "Brauche ich einen Webdesigner für eine Salon-Website bei VaraaAi?",
      a: "Nein. Sie bauen sie selbst unter „Landingpage“ im Dashboard: Farben wählen, Hero-Bereich texten, gewünschte Abschnitte einschalten und veröffentlichen. Leistungen, Team und Bewertungen kommen aus den vorhandenen Daten Ihres Salons.",
    },
    {
      q: "Ab wann sehen Kundinnen meine Salon-Website?",
      a: "Erst wenn Sie „Publish“ einschalten. Vorher ist die Website ein Entwurf, den Kundinnen nicht sehen; nur Sie schauen ihn sich mit „Preview“ an.",
    },
    {
      q: "Was bedeutet der Hinweis „Automatic“ bei einem Abschnitt der Startseite?",
      a: "Ein Abschnitt mit „Automatic“ nutzt Daten, die Ihr Salon schon hat. Leistungen, Team und Bewertungen kommen aus dem Dashboard, Sie tippen sie nicht noch einmal.",
    },
    {
      q: "Wo ändere ich die Farben der ganzen Salon-Website?",
      a: "Unter „Website colours“ auf der Seite „Landingpage“. Tippen Sie auf einen Stil, etwa „Champagne“, und die ganze Website wechselt auf einmal die Farbe.",
    },
    {
      q: "Wie viele Slider-Bilder kann eine Salon-Website haben?",
      a: "Der Hero-Bereich nimmt bis zu 5 Slider-Bilder auf, die auf der Startseite automatisch wechseln. Laden Sie keine hoch, erscheint ein Standardbild.",
    },
    {
      q: "Wie schicke ich die Adresse meiner Salon-Website an Kundinnen?",
      a: "Drücken Sie nach dem Veröffentlichen auf der Karte „Salon website“ auf „Copy link“. Schicken Sie den Link an Kundinnen oder tragen Sie ihn auf Facebook, Instagram und Google Maps Ihres Salons ein.",
    },
  ],
  related: ["chia-se-link", "fanpage", "bang-gia", "ho-so-salon"],
};

export default article;
