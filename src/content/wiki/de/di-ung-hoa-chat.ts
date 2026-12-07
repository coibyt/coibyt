import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/di-ung-hoa-chat/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "gelallergie-wimpernkleber-haarfarbe",
  lesson: "di-ung-hoa-chat",
  category: "safety",
  title: "Gelallergie, Wimpernkleber und Haarfarbe: Anzeichen einer Allergie und 5 Regeln zur Vorbeugung",
  metaTitle: "Gelallergie, Wimpernkleber, Haarfarbe: Anzeichen und Schutz",
  metaDescription:
    "Gelallergie, Wimpernkleber, Haarfarbe: Reizung oder Allergie, warum sie spät kommt und bleibt, die Auslöser, fünf Regeln zur Vorbeugung und was im Notfall hilft.",
  keyword: "Gelallergie",
  keywords: [
    "Allergie Wimpernkleber",
    "Haarfärbemittel Allergie",
    "Gelallergie Symptome",
    "Reizung oder Allergie",
    "HEMA Gellack",
    "TPO Verbot EU",
    "Allergietest vor dem Haarefärben",
  ],
  excerpt: "Allergien bei Nägeln, Wimpern und Haaren kommen spät, ohne Vorwarnung und bleiben meist ein Leben lang. Die meisten lassen sich mit fünf kleinen täglichen Gewohnheiten vermeiden.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-lam-dep-xem-chai-hoa-chat-trong-salon"),
    alt: "Eine dunkelhaarige Kosmetikerin mit tiefem Dutt und schwarzen Nitrilhandschuhen hält ein kleines Glasfläschchen auf Augenhöhe und betrachtet es genau",
  },
  takeaways: [
    "Eine **Reizung** schädigt die Haut direkt und heilt ab, wenn der Kontakt aufhört. Bei einer **Allergie** hat sich das Immunsystem einen Stoff gemerkt, und das bleibt meist lebenslang.",
    "Eine allergische Reaktion zeigt sich oft erst 1–3 Tage später und kann an Augenlidern, Gesicht oder Hals auftreten, nicht nur dort, wo das Produkt war.",
    "Bei Gel und Acryl liegt das Risiko im **nicht ausgehärteten Material** und im Feilstaub von Gel, das nicht durchgehärtet war. Es gehört nicht auf die Haut.",
    "Wer schon einmal auf ein Färbemittel oder ein schwarzes Henna-Tattoo reagiert hat, wird nicht gefärbt: keine Haarfarbe, keine Wimpern- oder Augenbrauenfarbe.",
    "Atemnot, geschwollene Lippen oder Gesicht, Schwindel: sofort den Notruf wählen (in der EU 112).",
  ],
  intro: [
    "Eine Gelallergie beginnt meist unauffällig: Juckreiz an den Fingerkuppen und ein paar kleine Bläschen, die die Nageldesignerin auf das häufige Händewaschen schiebt. Einige Monate später sind ihre Augenlider gerötet und geschwollen, obwohl nie Gel in die Nähe der Augen kam. Wenn sie zum Arzt geht, hat sich ihr Körper den Stoff bereits gemerkt, und von da an genügt die kleinste Berührung mit nicht ausgehärtetem Gel, damit alles wiederkommt. Manche erfahrene Nageldesignerin musste deshalb den Beruf aufgeben.",
    "Dieser Artikel folgt der Lektion „Allergies and chemicals: gel, acrylic, lash glue, dye“ aus dem Kurs Hygiene und Sicherheit der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Sie lernen, Reizung und Allergie zu unterscheiden, welche Stoffe bei Nägeln, Wimpern und Haaren am häufigsten Allergien auslösen, die fünf Regeln zur Vorbeugung und was zu tun ist, wenn eine Kundin oder Sie selbst reagieren. Er ersetzt keinen ärztlichen Rat.",
  ],
  sections: [
    {
      id: "reizung-oder-allergie",
      title: "Reizung oder Allergie: worin der Unterschied liegt",
      blocks: [
        { p: "Beide Wörter werden oft verwendet, als meinten sie dasselbe. Sie bezeichnen aber Verschiedenes, und entsprechend unterschiedlich gehen Sie damit um." },
        {
          table: {
            head: ["", "Reizung", "Allergie"],
            rows: [
              ["Was es ist", "Direkte Schädigung der Haut durch Wasser, Seife oder Aceton", "Das Immunsystem hat sich einen Stoff gemerkt und behandelt ihn als Feind"],
              ["Was man sieht", "Trockene, gerötete, rissige Haut an der Kontaktstelle", "Juckreiz, Rötung, Bläschen, Schwellung, schon bei winzigen Mengen"],
              ["Wie es weitergeht", "Kontakt beenden, Haut pflegen, dann heilt es ab", "Meist lebenslang. Es hilft nur, den Stoff ganz zu meiden"],
            ],
          },
        },
        { p: "Beides hängt zusammen. Haut, die durch Reizung schon rissig ist, lässt Chemikalien leichter eindringen; gepflegte Hände sind also Teil der Allergievorbeugung. Hautpflege und die Wahl der Handschuhe behandelt der Artikel [Händehygiene, Handschuhe und Schutzkleidung](lesson:rua-tay-gang-tay)." },
      ],
    },
    {
      id: "warum-allergie-spaet-kommt",
      title: "Warum man nach Jahren mit Gel noch allergisch werden kann",
      blocks: [
        { p: "Eine Allergie kündigt sich nicht an. Jemand kann fünf Jahre lang ohne Probleme mit Gel arbeiten. Doch jedes Mal, wenn nicht ausgehärtetes Material die Haut berührt, merkt sich der Körper ein wenig mehr, bis eines Tages die Schwelle überschritten ist. „Ich mache das seit Jahren, und es ist nie etwas passiert“ beweist deshalb gar nichts." },
        { p: "Die Reaktion kommt außerdem oft verzögert, einen bis drei Tage nach dem Kontakt, sodass viele sie nie mit der Ursache in Verbindung bringen. Sie kann weit entfernt von der Kontaktstelle auftreten: an den Augenlidern, im Gesicht, am Hals. Hände mit Produktresten berühren diese Stellen, und Staub und Dämpfe gelangen ebenfalls dorthin." },
        { img: { src: img("di-ung-gel-sung-do-mi-mat"), alt: "Nahaufnahme eines ungeschminkten Frauengesichts, beide Oberlider leicht geschwollen, rosarot und etwas schuppig", caption: "Gerötete, geschwollene Augenlider können auf eine Allergie gegen Nagelprodukte hinweisen, auch wenn das Produkt nie an die Augen kam." } },
        { note: "Eine Nageldesignerin, die seit Jahren mit Gel arbeitet und nun Juckreiz und Bläschen an den Fingerkuppen hat, sollte sich nicht einreden, nach so langer Zeit könne es keine Allergie sein. Genau so sieht eine typische berufsbedingte Allergie aus, und der richtige Schritt ist ein früher Termin beim Hautarzt.", kind: "info", title: "Der Fall aus dem Quiz der Lektion" },
      ],
    },
    {
      id: "allergieausloeser",
      title: "Welche Stoffe bei Nägeln, Wimpern und Haaren Allergien auslösen",
      blocks: [
        {
          table: {
            head: ["Bereich", "Häufiger Auslöser", "Enthalten in"],
            rows: [
              ["Nägel", "Die Gruppe der Acrylate", "Gellack, Aufbaugel, Acrylflüssigkeit, Nagelkleber"],
              ["Wimpernverlängerung", "Cyanacrylat", "Wimpernkleber, auch solche, die als „sensitiv“ verkauft werden"],
              ["Haar-, Wimpern- und Augenbrauenfarbe", "Der Farbstoff PPD und verwandte Stoffe", "Färbemittel; auch schwarzem Henna wird er oft beigemischt"],
              ["Blondieren", "Feiner Staub von Blondierpulver", "Blondierpulver beim Abfüllen und Anmischen"],
            ],
          },
        },
        { h3: "Nägel: das Risiko liegt im nicht ausgehärteten Material" },
        { p: "Acrylate sind starke Allergieauslöser, solange sie flüssig und nicht ausgehärtet sind. Vollständig ausgehärtet sind sie nahezu unbedenklich. Schützen müssen Sie sich also vor Gel auf der Haut vor dem Aushärten, vor Gelresten an Flaschenhälsen und Pinselstielen und vor Feilstaub aus einer Schicht, die nicht vollständig ausgehärtet war." },
        { h3: "Wimpern: Dämpfe des Klebers" },
        { p: "Wimpernkleber ist Cyanacrylat, aus derselben Familie wie Sekundenkleber. Seine Dämpfe brennen in den Augen, lassen die Nase laufen und können bei der Kundin eine Allergie auslösen. Gefährdet ist auch die Stylistin, die sich jeden Tag stundenlang über den Klebertropfen beugt." },
        { img: { src: img("giot-keo-noi-mi-tren-da-ngoc"), alt: "Eine behandschuhte Hand taucht mit der Pinzette eine Wimpernextension in einen schwarzen Klebertropfen auf einem Jadestein, dahinter liegt die Kundin mit geschlossenen Augen", caption: "Der Klebertropfen befindet sich während der ganzen Behandlung nah am Gesicht der Stylistin." } },
        { h3: "Färbemittel und Blondierung" },
        { p: "Eine PPD-Allergie kann sehr heftig verlaufen, bis zur Schwellung des ganzen Gesichts. Eine Frage lohnt sich deshalb vor jeder Färbung: Hatte die Kundin schon einmal ein schwarzes Henna-Tattoo, zum Beispiel im Urlaub? Schwarzem Henna wird oft genau dieser Stoff beigemischt. Wer darauf reagiert hat, riskiert eine schwere Reaktion auf Haarfarbe." },
        { p: "Blondierpulver steigt als feiner Staub auf. Über lange Zeit eingeatmet, kann es bei Friseurinnen Niesen und pfeifende Atmung verursachen und sogar zu Asthma führen. Duftstoffe und Latexhandschuhe sind weitere Allergieauslöser im Salon." },
        { img: { src: img("bot-tay-toc-bay-bui-min-khi-pha"), alt: "Eine behandschuhte Hand kippt einen Löffel hellblaues Blondierpulver in eine Anrührschale, dabei steigt eine Wolke feinen Staubs auf" } },
      ],
    },
    {
      id: "fuenf-regeln",
      title: "Fünf Regeln gegen Allergien durch Gel, Acryl und Kleber",
      blocks: [
        { p: "Eine Berufsallergie ist kein Pech. Die meisten lassen sich mit kleinen Gewohnheiten vermeiden, die Sie jeden Tag wiederholen." },
        { h3: "1. Nicht ausgehärtetes Material berührt nie die Haut" },
        { p: "Lassen Sie beim Lackieren einen kleinen Abstand zur Haut. Ist doch etwas auf die Haut geraten, entfernen Sie es, bevor die Hand unter die Lampe kommt. Wischen Sie Flaschenhälse, Pinselstiele und Tisch sauber, denn diese Stellen fassen Sie den ganzen Tag an. Die Technik zeigt Schritt für Schritt der Artikel [Gellack auftragen](lesson:son-gel)." },
        { img: { src: img("gat-gel-dinh-da-bang-que-go-truoc-khi-ho"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen hebt mit der schrägen Spitze eines Holzstäbchens einen Streifen roten Gels von der Haut neben einem frisch lackierten Nagel" } },
        { h3: "2. Vollständig aushärten" },
        { p: "Verwenden Sie die Lampe, die Ihr Gelhersteller vorschreibt, härten Sie die volle Zeit aus und tragen Sie dünne Schichten auf. Eine dicke oder zu kurz ausgehärtete Schicht bleibt innen teilweise flüssig, und genau dieser Teil sensibilisiert." },
        { h3: "3. Nitrilhandschuhe, häufig gewechselt" },
        { p: "Handschuhe schützen Ihre Hände, doch Chemikalien dringen mit der Zeit hindurch. Ein Handschuh mit Produkt darauf wird deshalb gewechselt, nicht abgewischt und weitergetragen." },
        { h3: "4. Die Luft sauber halten" },
        { p: "Schalten Sie beim Feilen und Fräsen die Tischabsaugung ein. Lassen Sie die Lüftung laufen. Schließen Sie jede Flasche gleich nach dem Gebrauch und verwenden Sie einen Abfalleimer mit Deckel. Der Hygieneleitfaden der Stadt Helsinki in Finnland verlangt am Arbeitsplatz für Acrylnägel eine ausreichend leistungsfähige Absaugung direkt an der Quelle. Die Lüftung des ganzen Studios behandelt [Tägliche Reinigung im Studio und Eigenkontrollplan](lesson:ve-sinh-tiem)." },
        { img: { src: img("day-nap-chai-va-thung-rac-co-nap"), alt: "Eine behandschuhte Hand schraubt den Deckel auf ein kleines Glasfläschchen, daneben stehen drei verschlossene Tiegel und ein Abfalleimer mit Deckel" } },
        { h3: "5. Wissen, was Sie verwenden" },
        { p: "Kaufen Sie bei Lieferanten innerhalb Europas, mit Etikett und Inhaltsstoffliste. Lassen Sie sich von Ihrem Lieferanten für jedes Produkt das Sicherheitsdatenblatt geben: Darin steht, welche Handschuhe Sie tragen sollten und welche Erste Hilfe nötig ist." },
        { img: { src: img("doc-nhan-thanh-phan-chai-gel"), alt: "Eine junge Nageldesignerin in cremefarbenem Oberteil steht vor einem Regal mit Gellacken und hält ein kleines Fläschchen nah vor die Augen, um das Etikett zu lesen" } },
        { note: "In der Europäischen Union müssen Nagelprodukte mit HEMA auf dem Etikett darauf hinweisen, dass sie nur für den gewerblichen Gebrauch bestimmt sind und allergische Reaktionen hervorrufen können. TPO ist seit dem 1. September 2025 in Nagelprodukten verboten: Studios dürfen es nicht weiter verwenden, auch keine früher gekauften Bestände. Die Vorschriften für Chemikalien unterscheiden sich von Land zu Land, informieren Sie sich also, was dort gilt, wo Sie arbeiten.", kind: "warn", title: "HEMA und TPO in Europa" },
      ],
    },
    {
      id: "allergietest-faerben",
      title: "Allergietest vor dem Färben von Haaren, Wimpern und Augenbrauen",
      blocks: [
        { p: "Für Haar-, Wimpern- und Augenbrauenfarben schreiben viele Hersteller vorher einen Hauttest vor, typischerweise 48 Stunden vor der Behandlung. Halten Sie sich genau an die Anleitung des Produkts und notieren Sie das Datum des Tests." },
        { img: { src: img("thu-phan-ung-thuoc-nhuom-sau-tai"), alt: "Eine behandschuhte Hand tupft mit einem Wattestäbchen einen kleinen Farbpunkt auf die Haut hinter dem Ohr einer Kundin mit hochgestecktem Haar" } },
        {
          ul: [
            "Ein unauffälliger Test ist keine Garantie für immer. Eine Allergie kann bei einem späteren Termin auftreten.",
            "Wer schon einmal auf ein Färbemittel oder auf schwarzes Henna reagiert hat, wird nicht gefärbt; empfehlen Sie, ärztlichen Rat einzuholen. Eine kürzere Einwirkzeit macht es nicht sicher.",
            "In der EU müssen die Etiketten vieler Haarfärbemittel und Wimpernfarben davor warnen, dass sie schwere allergische Reaktionen auslösen können und nicht für Personen unter 16 Jahren bestimmt sind. Lesen Sie das Etikett, bevor Sie ein neues Produkt verwenden.",
          ],
        },
      ],
    },
    {
      id: "kundin-reagiert",
      title: "Was tun, wenn eine Kundin während der Behandlung reagiert",
      blocks: [
        { p: "Achten Sie auf Juckreiz, Brennen, Rötung oder Schwellung an der Stelle, an der Sie arbeiten. Erwähnt die Kundin eines davon, machen Sie nicht weiter, um noch fertig zu werden." },
        {
          ol: [
            "Sofort aufhören.",
            "Das Produkt ganz behutsam von der Haut entfernen.",
            "Mit viel Wasser abspülen. Ist Produkt in die Augen gelangt, die Augen mehrere Minuten mit sauberem Wasser ausspülen.",
            "Der Kundin raten, einen Arzt aufzusuchen, und ihr Produktnamen und Inhaltsstoffliste mitgeben, damit der Arzt weiß, was verwendet wurde.",
            "Den Vorfall notieren: Datum, Produkt, Chargennummer und was Sie getan haben.",
          ],
        },
        { img: { src: img("rua-sach-thuoc-nhuom-bang-nhieu-nuoc"), alt: "Eine Coloristin mit schwarzer Schürze und Handschuhen spült Haar und Kopfhaut einer zurückgelehnten Kundin am Waschbecken gründlich mit der Brause aus", caption: "Spürt eine Kundin beim Färben Brennen oder Juckreiz, wird die Farbe mit viel Wasser ausgespült." } },
        { note: "Atemnot, geschwollene Lippen oder ein geschwollenes Gesicht und Schwächegefühl sind Zeichen einer schweren Reaktion. Hören Sie auf und wählen Sie sofort den Notruf; geben Sie der Kundin nicht erst ein Glas Wasser und warten ab. In der Europäischen Union ist die einheitliche Notrufnummer die 112.", kind: "warn", title: "Wann Sie den Notruf wählen" },
        { p: "Andere Zwischenfälle im Studio, etwa Blutungen oder Chemikalien im Auge, behandelt [Zwischenfälle: Blutungen, allergische Reaktionen, Verbrennungen](lesson:xu-ly-su-co)." },
      ],
    },
    {
      id: "wenn-sie-betroffen-sind",
      title: "Wenn Sie selbst die Allergie haben",
      blocks: [
        { p: "Verschweigen Sie es nicht, und behandeln Sie es nicht selbst, um einfach weiterzuarbeiten. Gehen Sie früh zum Hautarzt. Ein Epikutantest kann den genauen Stoff ermitteln, gegen den Sie allergisch sind. Wer es früh erfährt und die Arbeitsweise umstellt, kann oft im Beruf bleiben." },
        { img: { src: img("tho-nail-di-kham-bac-si-da-lieu"), alt: "Eine Hautärztin im weißen Kittel untersucht in einer hellen Praxis die Hände einer jungen Kosmetikerin unter einer Lupenleuchte" } },
        { h3: "Dokumentieren, mit Einverständnis der Kundin" },
        { p: "Gute Aufzeichnungen ersparen es Ihnen, sich merken zu müssen, wer worauf allergisch ist. Notieren Sie für jede Kundin bekannte Allergien, Testdaten und verwendete Produkte. In VaraaAi gehört das in die internen Notizen im Kundenprofil, die nur das Studio sieht. Die [Kundenkartei](lesson:khach-hang) hat eine eigene Lektion." },
        { p: "Produktnamen und Marken finden Sie auch leichter wieder, wenn die Waren des Studios gleich bei der Lieferung im [Lager](lesson:kho-hang) erfasst werden." },
      ],
    },
  ],
  faq: [
    {
      q: "Woran erkennt man eine Gelallergie?",
      a: "Meist an Juckreiz, Rötung, kleinen Bläschen oder Schwellungen an den Fingerkuppen und rund um die Nägel, die ein bis drei Tage nach dem Kontakt auftreten. Die Reaktion kann sich auch an Augenlidern, Gesicht oder Hals zeigen. Wer diese Anzeichen bemerkt, sollte den Kontakt mit Gel beenden und zum Hautarzt gehen.",
    },
    {
      q: "Geht eine Gelallergie wieder weg?",
      a: "Ist der Körper einmal gegen einen Stoff allergisch, bleibt das meist lebenslang, und von da an löst schon eine winzige Menge eine Reaktion aus. Es hilft nur, diesen Stoff ganz zu meiden. Ein Hautarzt kann mit einem Epikutantest herausfinden, um welchen Stoff es sich genau handelt.",
    },
    {
      q: "Kann man nach Jahren ohne Probleme plötzlich allergisch auf Gel werden?",
      a: "Ja. Eine Allergie kündigt sich nicht an: Jedes Mal, wenn nicht ausgehärtetes Material die Haut berührt, merkt sich der Körper ein wenig mehr, bis eines Tages die Schwelle überschritten ist. Deshalb ist es für erfahrene Nageldesignerinnen genauso wichtig wie für Einsteigerinnen, nicht ausgehärtetes Gel von der Haut fernzuhalten.",
    },
    {
      q: "Kann sensitiver Wimpernkleber eine Allergie auslösen?",
      a: "Ja. Wimpernkleber ist Cyanacrylat, und ein Kleber, der als mild oder sensitiv verkauft wird, enthält trotzdem denselben Stoff. Seine Dämpfe brennen in den Augen, lassen die Nase laufen und können bei der Kundin und bei der Stylistin, die stundenlang über dem Kleber arbeitet, eine Allergie auslösen.",
    },
    {
      q: "Wie lange vor dem Haarefärben macht man einen Allergietest?",
      a: "Viele Hersteller schreiben einen Hauttest typischerweise 48 Stunden vor der Behandlung vor, nach der Anleitung des jeweiligen Produkts. Ein unauffälliger Test ist keine Garantie für immer. Wer schon einmal auf ein Färbemittel oder auf schwarzes Henna reagiert hat, sollte nicht gefärbt werden.",
    },
    {
      q: "Ist TPO in Gellack verboten?",
      a: "In der Europäischen Union ist TPO seit dem 1. September 2025 in Nagelprodukten verboten, auch in Beständen, die ein Studio früher gekauft hat. Die Vorschriften unterscheiden sich von Land zu Land, prüfen Sie also, was dort gilt, wo Sie arbeiten, und lesen Sie die Inhaltsstofflisten der Produkte in Ihrem Regal.",
    },
  ],
  related: ["rua-tay-gang-tay", "khi-nao-khong-lam", "xu-ly-su-co", "gel-hieu-dung"],
};

export default article;
