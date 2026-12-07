import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/fill-mong-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "naegel-auffuellen-wie-oft",
  lesson: "fill-mong-hieu-dung",
  category: "nail",
  title: "Nägel auffüllen: wie oft bei Gel und Acryl, und wann alles herunter muss",
  metaTitle: "Nägel auffüllen: wie oft bei Gel und Acryl, wann neu machen",
  metaDescription:
    "Nägel auffüllen wie oft: warum überfällige Nägel brechen, übliche Abstände bei Gel und Acryl, Auffüllen oder komplett ablösen und warum nie über Ablösungen.",
  keyword: "Nägel auffüllen wie oft",
  keywords: ["Gelnägel auffüllen wie oft", "Acrylnägel auffüllen Abstand", "auffüllen oder neu machen", "abgehobene Gelnägel auffüllen", "Nägel brechen vor dem Auffüllen", "Aufbaugel auffüllen", "Gel auf Acryl"],
  excerpt: "Beim Auffüllen wird eine Gel- oder Acrylmodellage nach einigen Wochen Wachstum wieder ins Gleichgewicht gebracht. Warum pünktlich, wann Auffüllen geht und wann alles herunter muss.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-nail-tu-van-lich-dam-mong-cho-khach"),
    alt: "Eine Nageldesignerin mit schwarzen Handschuhen hält die Hand einer Kundin und erklärt ihr etwas an einem Steintisch in einem eleganten Studio, die brünette Kundin hört lächelnd zu",
  },
  takeaways: [
    "Der Nagel wächst und nimmt das Produkt mit: Am Ansatz erscheint ein Streifen Naturnagel, und **der Apex wandert Richtung Spitze**.",
    "Übliche Abstände: **Aufbaugel etwa alle 3–4 Wochen, Acryl etwa alle 2–3 Wochen**. Schnelles Wachstum oder viel Handarbeit heißt früher kommen.",
    "Aufgefüllt wird, solange das alte Produkt noch gut haftet. Großflächige Ablösungen oder Lufteinschlüsse bedeuten: alles ablösen. Verfärbungen, Schmerzen oder gerötete, geschwollene Haut bedeuten: keine Behandlung, sondern ärztlicher Rat.",
    "**Nie Produkt über eine Ablösung geben.** Die gelöste Stelle wird weggefeilt, bis die verbleibende Kante fest haftet und bündig mit dem Nagel abschließt.",
    "Auffüllen heißt neu ausbalancieren: das alte Produkt dünner feilen, den Nachwuchs bedecken und den Apex über der Stresszone neu aufbauen.",
  ],
  intro: [
    "Nägel auffüllen: wie oft, und warum bittet jedes Studio die Kundin, nach ein paar Wochen wiederzukommen? Wer Aufbaugel oder Acryl trägt, hat bald nachgewachsenen Naturnagel darunter, und die Modellage muss aufgefüllt werden. Richtig gemacht, hält sie sehr lange und bleibt ausgewogen und stabil. Falsch gemacht oder zu lange hinausgezögert, brechen die Nägel und lösen sich, und die Kundin gibt dem Produkt die Schuld.",
    "Dieser Artikel folgt der Lektion „Infills: understand them so the nails stay balanced and strong“ aus dem Nagelkurs der VaraaAi Academy. Danach können Sie einer Kundin erklären, warum pünktliches Auffüllen wichtig ist, wissen, wann Sie auffüllen und wann Sie alles ablösen, und verstehen, warum nie Produkt über eine Ablösung kommt.",
  ],
  sections: [
    {
      id: "wenn-der-nagel-waechst",
      title: "Was mit einer Modellage passiert, während der Nagel wächst",
      blocks: [
        { p: "Der Naturnagel wächst jeden Tag ein Stück und nimmt Gel oder Acryl mit. Am Nagelansatz erscheint ein Streifen neuer Naturnagel, den nichts bedeckt. Er wird Woche für Woche breiter, und dort, wo die alte Schicht endet, entsteht eine kleine Stufe." },
        { img: { src: img("mong-moc-ra-lo-khoang-mong-that-o-chan-mong"), alt: "Nahaufnahme von oben auf einen herausgewachsenen Acrylnagel, am Ansatz ein Streifen heller Naturnagel und dann die Stufe, an der das alte Produkt beginnt", caption: "Nach einigen Wochen: ein Streifen neuer Nagel am Ansatz und eine Stufe, wo das alte Produkt endet." } },
        { p: "Die Lücke sieht jede. Wichtiger ist, was man schwerer sieht: den Apex. Am Tag der Behandlung liegt er genau über der Stresszone, leicht nach hinten versetzt. Mit dem Wachstum wandert auch der Apex langsam zur Spitze. Die dickste Stelle sitzt jetzt vorn, und der Nagel wird lang und kopflastig." },
        { img: { src: img("diem-apex-dung-cho-ngay-moi-lam"), alt: "Ein Nagel mit klarem rosa Gel von der Seite, der höchste Punkt des Gels liegt etwa in der Nagelmitte", caption: "Am Tag der Behandlung: Der höchste Punkt liegt über der Stresszone." } },
        { img: { src: img("apex-troi-ra-dau-mong-sau-vai-tuan"), alt: "Ein herausgewachsener Gelnagel von der Seite, die dickste Stelle des Gels ist zur Spitze gewandert, am Ansatz ist Naturnagel ohne Gel zu sehen", caption: "Ein paar Wochen später: Die dickste Stelle ist nach vorn gewandert, der Nagel ist lang und kopflastig." } },
        { p: "Denken Sie an einen Hebel. Je länger und schwerer die Spitze, desto mehr Kraft geht in die Stresszone, jedes Mal, wenn die Kundin tippt, einen Deckel öffnet oder mit der Hand irgendwo anstößt. Und genau diese Stelle stützt der Apex jetzt nicht mehr. Das Ergebnis ist ein Nagel, der dort quer bricht, oder Produkt, das am Ansatz aufspringt und sich nach und nach löst." },
      ],
    },
    {
      id: "wie-oft",
      title: "Wie oft sollte man Nägel auffüllen lassen",
      blocks: [
        { p: "Warten Sie nicht, bis ein Nagel bricht oder sich löst, bevor Sie den Auffülltermin vergeben. Die beiden Werte unten sind die übliche Spanne." },
        {
          table: {
            head: ["Art der Modellage", "Üblicher Abstand zum Auffüllen"],
            rows: [
              ["Aufbaugel", "Etwa alle 3–4 Wochen"],
              ["Acryl", "Etwa alle 2–3 Wochen"],
            ],
          },
        },
        { p: "Der richtige Abstand für die einzelne Kundin hängt außerdem davon ab, wie schnell ihre Nägel wachsen, was sie mit den Händen tut und welche Marke verwendet wird. Schnell wachsende Nägel oder viel Arbeit mit den Händen bedeuten: früher buchen." },
      ],
    },
    {
      id: "auffuellen-oder-abloesen",
      title: "Auffüllen oder komplett ablösen",
      blocks: [
        { p: "Wenn die Kundin kommt, ist das immer die erste Frage. Die Antwort steckt im Zustand des alten Produkts." },
        {
          table: {
            head: ["Was Sie sehen", "Was Sie tun"],
            rows: [
              ["Das alte Produkt haftet noch fest, nur am Rand eine leichte Ablösung, die sich wegfeilen lässt", "Auffüllen"],
              ["Das alte Produkt hat sich großflächig gelöst, darunter sind Lufteinschlüsse", "Alles ablösen und neu beginnen"],
              ["Ein grüner Fleck oder eine Verfärbung unter der Ablösung, Schmerzen, gerötete geschwollene Haut, ein Nagel, der sich vom Nagelbett löst", "Nicht auffüllen, kein neues Produkt; der Kundin zum Arztbesuch raten"],
            ],
          },
        },
        { img: { src: img("ho-nho-o-mep-chan-mong-con-dam-duoc"), alt: "Nahaufnahme eines rosa Acrylnagels, dessen Kante am Nagelansatz leicht angehoben ist, während der Rest noch fest auf dem Nagel haftet", caption: "Leichte Ablösung am Rand: Die gelöste Stelle wird weggefeilt, dann kann aufgefüllt werden." } },
        { img: { src: img("vet-xanh-duoi-cho-ho-khong-dam"), alt: "Nahaufnahme eines Acrylnagels, der sich nahe der Nagelhaut löst, darunter auf dem Naturnagel ein kleiner olivgrüner Fleck", caption: "Ein grüner Fleck unter einer Ablösung kann auf eine Infektion hindeuten: nicht auffüllen, keine Farbe darüber, sondern der Rat zum Arztbesuch." } },
        { p: "Die Anzeichen, bei denen Sie ablehnen, beschreibt die Lektion [Wann Sie nicht behandeln](lesson:khi-nao-khong-lam). Wie Sie das alte Produkt entfernen, ohne den Naturnagel zu schädigen, steht im Artikel [Gel richtig entfernen](lesson:thao-gel)." },
      ],
    },
    {
      id: "nie-ueber-abloesungen",
      title: "Warum Sie nie über eine Ablösung auffüllen",
      blocks: [
        { p: "Die Situation kennt jede: eine kleine Ablösung, ein voller Tag, also kommt Gel oder Acryl darüber, um sie zu versiegeln. Das sieht gut aus. Unter dem gelösten Teil sind aber schon Wasser, Fett und Schmutz eingedrungen. Wer darüber baut, schließt sie ein, warm und feucht. Dort können sich Bakterien und Pilze vermehren, und der Naturnagel darunter leidet. Auch die neue Schicht löst sich sehr schnell wieder." },
        { note: "Wo sich etwas gelöst hat, feilen Sie alles weg, bis die verbleibende Kante fest haftet, dünn ist und bündig mit dem Nagel abschließt. Hebeln Sie den gelösten Teil nicht ab, denn dabei reißen Schichten des Naturnagels mit.", kind: "warn", title: "Die Regel bei Ablösungen" },
      ],
    },
    {
      id: "gleiches-system",
      title: "Gel auf Gel, Acryl auf Acryl",
      blocks: [
        { p: "Aufgefüllt wird mit derselben Produktart wie die alte Schicht. Wollen Sie zwei verschiedene Arten oder zwei Marken kombinieren, prüfen Sie, ob der Hersteller das als kompatibel angibt. Viele Marken bieten ein ganzes System, in dem Haftschicht, Gel und Top Coat zusammengehören. Wahllos gemischt, haften sie manchmal nicht oder härten nicht gleichmäßig aus." },
        { p: "Was die beiden Systeme unterscheidet, können Sie in [Was ist BIAB](lesson:builder-gel-hieu-dung) und [Was sind Acrylnägel](lesson:dap-bot-hieu-dung) nachlesen." },
      ],
    },
    {
      id: "neu-ausbalancieren",
      title: "Auffüllen heißt neu ausbalancieren",
      blocks: [
        { p: "Die Lücke an der Nagelhaut zu füllen ist der einfache Teil. Die wichtigste Aufgabe beim Auffüllen ist, den Aufbau wieder an die richtige Stelle zu bringen:" },
        {
          ol: [
            "Das alte Produkt dünner feilen, vor allem die dicke Stelle, die nach vorn gewandert ist.",
            "Sind die Nägel zu lang geworden, kürzen, in der Form, die die Kundin gewählt hat.",
            "Den Nachwuchs bedecken.",
            "Den Apex über der Stresszone neu aufbauen, leicht nach hinten versetzt.",
          ],
        },
        { img: { src: img("lop-cu-da-dua-mong-truoc-khi-dam"), alt: "Nahaufnahme von oben auf einen Gelnagel, der dünner auf eine gleichmäßig matte Oberfläche gefeilt wurde, die schwarzen Handschuhe der Nageldesignerin mit Feilstaub bedeckt", caption: "Das alte Produkt wird dünn und gleichmäßig matt gefeilt, bevor die neue Schicht kommt." } },
        { p: "Nach dem Auffüllen sollte der Nagel von der Seite genauso aussehen wie am ersten Tag. Ein häufiger Fehler ist, Mal für Mal aufzufüllen, ohne die alte Schicht dünner zu feilen, und jedes Mal eine weitere Schicht daraufzusetzen. Die Modellage wird dicker, steifer und wirkt schwer, die natürliche Form geht ganz verloren. Hat sich das alte Produkt an vielen Stellen gelöst oder ist es verfärbt, lösen Sie alles ab und beginnen von vorn. Das tut den Nägeln der Kundin gut." },
        { note: "Sehen Sie sich die Modellage vor dem Start von der Seite an und suchen Sie den höchsten Punkt. Wohin er gewandert ist, dort feilen Sie dünner, und von dort muss der neue Apex wieder nach hinten.", kind: "tip", title: "Erst lesen, dann feilen" },
      ],
    },
    {
      id: "sicher-feilen",
      title: "Sicher feilen an der Nagelhaut, Staub und Allergie",
      blocks: [
        { p: "Der Bereich an der Nagelhaut verlangt größte Sorgfalt. Dort liegt neuer Naturnagel, noch dünn und weich. Führen Sie nur ganz leicht einen Buffer darüber, um den Glanz abzunehmen." },
        {
          ul: [
            "**Nie in den Naturnagel feilen.** Mit jedem Auffüllen wird der Nagel ein wenig dünner, die Kundin spürt Hitze und Schmerz, und der Nagel wird nach und nach schwächer.",
            "**Nie die Haut anfeilen.** Das erzeugt eine offene Wunde, ein Einfallstor für Bakterien.",
            "Ob Handfeile oder elektrische Feile: Halten Sie die Spitze der Feile immer von der Haut fern.",
          ],
        },
        { img: { src: img("tho-nail-deo-khau-trang-dua-mong-co-may-hut"), alt: "Eine Nageldesignerin mit Schutzbrille, Maske und schwarzen Handschuhen bearbeitet die Nägel einer Kundin mit einer elektrischen Feile neben einer Absaugöffnung im Tisch", caption: "Auffüllen heißt viel feilen: Absaugung am Tisch, Maske und Handschuhe. Eine elektrische Feile nur, wenn Sie dafür geschult sind." } },
        { p: "Auffüllen bedeutet viel Feilen und damit viel Staub. Schalten Sie die Absaugung am Tisch ein und tragen Sie Maske und Handschuhe. Bürsten Sie den Staub ab, statt ihn wegzupusten. Staub von nicht vollständig ausgehärtetem Gel und Gel auf der Haut können beide Allergien auslösen, bei der Kundin wie bei Ihnen. Mehr dazu in der Lektion [Allergien und Chemikalien](lesson:di-ung-hoa-chat). Die Vorschriften zu Produkten und Staubabsaugung unterscheiden sich von Land zu Land; für Gele gilt in der EU seit dem 1. September 2025 ein Verbot von TPO in Nagelprodukten." },
      ],
    },
    {
      id: "naechster-termin",
      title: "Was Sie der Kundin sagen, und der nächste Auffülltermin",
      blocks: [
        { p: "Eine Modellage, die pünktlich aufgefüllt und jedes Mal neu ausbalanciert wird, hält sehr lange, und die Naturnägel bleiben gesund. Eine überfällige Modellage wird kopflastig und bricht oder löst sich früher oder später. Dann muss sie oft komplett herunter, und die Kundin verliert mehr Zeit und Geld. Vereinbaren Sie den nächsten Auffülltermin also, bevor die Kundin geht, und erklären Sie, warum." },
        { p: "In VaraaAi buchen Sie den nächsten Termin direkt am Empfang im [Terminkalender](lesson:lich-hen) und können der Kundin eine Bestätigung und eine Erinnerung per E-Mail schicken lassen. Notieren Sie in ihrer [Kundenkartei](lesson:khach-hang), welche Nägel sich bei ihr gern lösen oder brechen, damit Sie wissen, was Sie beim nächsten Mal anpassen. Die Handgriffe zeigt der Praxisartikel [Gelnägel auffüllen](lesson:fill-mong)." },
      ],
    },
  ],
  faq: [
    {
      q: "Was bedeutet Nägel auffüllen?",
      a: "Beim Auffüllen wird eine Modellage aus Aufbaugel oder Acryl nach einigen Wochen Wachstum erneuert. Die Nageldesignerin feilt Ablösungen weg, macht das alte Produkt dünner, bedeckt den Nachwuchs am Ansatz und baut den Apex über der Stresszone neu auf, statt alles abzulösen und neu zu beginnen.",
    },
    {
      q: "Wie oft sollte man Nägel auffüllen lassen?",
      a: "Üblich sind bei Aufbaugel etwa 3–4 Wochen und bei Acryl etwa 2–3 Wochen. Es hängt davon ab, wie schnell die Nägel wachsen, was die Kundin beruflich tut und welche Marke verwendet wird. Schnell wachsende Nägel oder viel Handarbeit bedeuten früher buchen.",
    },
    {
      q: "Warum brechen Nägel, wenn das Auffüllen überfällig ist?",
      a: "Weil das Wachstum den Apex zur Spitze trägt. Die lange, schwere Spitze wirkt wie ein Hebel, und die Stresszone wird vom Apex nicht mehr gestützt. Dort bricht der Nagel quer, oder das Produkt springt am Ansatz auf.",
    },
    {
      q: "Kann man abgehobene Nägel auffüllen?",
      a: "Ja, wenn das alte Produkt noch fest haftet und sich nur am Rand leicht gelöst hat. Die gelöste Stelle wird weggefeilt, bis die Kante fest haftet, dann wird aufgefüllt. Bei großflächigen Ablösungen oder Lufteinschlüssen muss alles herunter. Über eine Ablösung kommt nie neues Produkt.",
    },
    {
      q: "Was bedeutet ein grüner Fleck unter abgelöstem Gel oder Acryl?",
      a: "Eine Verfärbung unter einer Ablösung kann auf eine Infektion hindeuten. Nicht auffüllen, kein neues Produkt auftragen und nicht mit Farbe abdecken. Die Nageldesignerin bricht ab und rät der Kundin, das ärztlich abklären zu lassen.",
    },
    {
      q: "Kann man Acryl mit Gel auffüllen?",
      a: "Die Regel ist, dieselbe Produktart zu verwenden: Gel auf Gel, Acryl auf Acryl. Für eine andere Art oder Marke prüfen Sie, ob der Hersteller sie als kompatibel angibt, denn wahllos gemischt haften die Produkte womöglich nicht oder härten nicht gleichmäßig aus.",
    },
  ],
  related: ["fill-mong", "builder-gel-hieu-dung", "dap-bot-hieu-dung", "thao-gel-hieu-dung"],
};

export default article;
