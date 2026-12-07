import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/san-pham-don-hang/${name}.webp`;
const shot = (name: string) => `/wiki/san-pham-don-hang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salonprodukte-online-verkaufen",
  lesson: "san-pham-don-hang",
  category: "salon",
  title: "Salonprodukte online verkaufen: den eigenen Salon-Shop eröffnen und Bestellungen in 8 Schritten bearbeiten",
  metaTitle: "Salonprodukte online verkaufen: Shop und Bestellungen",
  metaDescription:
    "So verkaufen Salons Pflegeprodukte bei VaraaAi: Fotos und Preise anlegen, Lieblinge oben anheften, den Shop-Link teilen und Bestellungen zur Abholung bearbeiten.",
  keyword: "Salonprodukte online verkaufen",
  keywords: [
    "Produkte im Salon verkaufen",
    "Onlineshop für den Salon",
    "Pflegeprodukte im Nagelstudio verkaufen",
    "Produktbestellungen im Salon verwalten",
    "online bestellen, im Salon abholen",
    "Produkte auf der Salonseite anlegen",
    "Verkauf von Heimpflege im Kosmetikstudio",
  ],
  excerpt: "Fotos, Name, Beschreibung und Preis anlegen, und das Produkt steht im Onlineshop Ihres Salons. Kunden bestellen online, holen im Salon ab, Sie schließen die Bestellung ab.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("san-pham-cham-soc-tren-ke-da-cua-salon"),
    alt: "Eine Pipettenflasche mit Öl und ein Cremetiegel auf einer Marmorplatte neben einem lila Samthandtuch und einem goldgerahmten Spiegel",
  },
  takeaways: [
    "Der Salon-Shop funktioniert nach dem Prinzip **online bestellen, im Salon abholen**: kein Verpacken, kein Versand.",
    "Jedes Produkt kann **bis zu 8 Fotos** haben, das erste ist das Titelbild.",
    "Mit **„Featured“** heften Sie ein Produkt oben im Shop an. Mit **„Sold out“** bleibt es sichtbar, kann aber nicht bestellt werden.",
    "Holt die Kundin ab, öffnen Sie die Bestellungen und drücken die Schaltfläche, die die Bestellung als **übergeben und abgeschlossen** markiert. Erst dann zählt sie zum Umsatz.",
    "Lassen Sie den Haken bei **„Email the customer“** stehen, dann bekommt die Kundin bei jedem Schritt der Bestellung eine E-Mail.",
  ],
  intro: [
    "Wer Salonprodukte online verkaufen möchte, will meist über das Regal neben der Kasse hinaus, das Kundinnen nur in den paar eiligen Minuten beim Bezahlen sehen. Dabei möchte eine Kundin nach der Behandlung oft etwas für zu Hause mitnehmen, und am meisten vertraut sie dem Rat der Fachkraft, die sie gerade betreut hat.",
    "Diese Anleitung folgt der Lektion „Sell products and manage orders“ der VaraaAi Academy. Danach stellen Sie ein Produkt selbst in den Onlineshop Ihres Salons, nutzen die Schalter für die Sichtbarkeit, schicken Kunden den Link zum Shop und bearbeiten eine Bestellung vom Eingang bis zur Abholung im Salon.",
  ],
  sections: [
    {
      id: "warum-produkte-verkaufen",
      title: "Warum sich der Verkauf von Pflegeprodukten im Salon lohnt",
      blocks: [
        { p: "Neue Nägel oder ein guter Haarschnitt halten nur, wenn die Kundin zu Hause richtig pflegt. Die Fachkraft empfiehlt ein Nagelhautöl, eine Handcreme oder das passende Shampoo, und dann muss die Kundin es woanders suchen. Hat der Salon genau das empfohlene Produkt, wird aus dem Rat etwas, das die Kundin sofort umsetzen kann." },
        { p: "Das Problem mit dem Regal im Salon: Kundinnen sehen es nur, solange sie da sind. Ein paar Wochen später, wenn das Öl leer ist, fällt ihnen der Produktname nicht mehr ein, und nur zum Fragen vorbeizukommen ist umständlich. Ein Onlineshop hält dieses Regal immer offen: Fotos ansehen, Beschreibung lesen, auf dem Handy bestellen und beim nächsten Besuch abholen." },
        { p: "Mit VaraaAi hat der Salon einen eigenen Shop direkt auf seiner Seite. Die Zeile oben auf der Produktseite fasst das Prinzip zusammen: Kunden bestellen online und holen im Salon ab. Es gibt keinen Versand, also kann auch ein kleiner Salon den Shop ohne zusätzliches Personal führen. Wie das auf Kundenseite aussieht, zeigt die Anleitung [Einem Salon folgen und Produkte kaufen](lesson:theo-doi-salon)." },
        { note: "Die Produktseite ist für Waren, die Sie an Kunden verkaufen. Lacke, Flüssigkeiten und Verbrauchsmaterial, die das Team bei der Arbeit nutzt, verwalten Sie an anderer Stelle; siehe die Anleitung zur [Lagerverwaltung im Salon](lesson:kho-hang).", kind: "info", title: "Nicht dasselbe wie Ihr Materiallager" },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutsche Ansicht ist genauso aufgebaut. Produktseite, Produktformular und Bestellseite zeigen ihre Beschriftungen auch in der deutschen Ansicht auf Englisch, deshalb stehen sie hier so, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "vorbereitung",
      title: "Was Sie vorbereiten, bevor Sie Produkte auf der Salonseite anlegen",
      blocks: [
        { p: "Die Seite für ein neues Produkt ist in „Photos“, „Details“, „Pricing“ und „Visibility“ gegliedert. Halten Sie Folgendes bereit, dann dauert jedes Produkt nur wenige Minuten:" },
        {
          ul: [
            "**Produktfotos.** Bis zu 8 Fotos als JPG, PNG oder WebP, jedes höchstens 5 MB. Das erste ist das Titelbild, das Kunden sehen, bevor sie tippen.",
            "**Den Produktnamen** mit Größe oder Inhalt, damit Kunden zwei Größen desselben Produkts unterscheiden.",
            "**Die Marke.** Dieses Feld ist freiwillig.",
            "**Eine Beschreibung.** Der Hinweis im Feld schlägt drei Dinge vor: Nutzen, wichtige Inhaltsstoffe und Anwendung.",
            "**Den Preis** und, wenn das Produkt reduziert ist, den **regulären Preis**.",
          ],
        },
        { note: "Beginnen Sie mit wenigen Produkten, die Ihr Team ohnehin nach jedem Termin empfiehlt. Kundinnen haben davon gehört und sie im Salon gesehen, also bestellen sie diese am leichtesten.", kind: "tip", title: "Welche Produkte zuerst" },
      ],
    },
    {
      id: "fotos-und-beschreibung",
      title: "Fotos, Name und Beschreibung, denen Kunden vertrauen",
      blocks: [
        { p: "Wer online bestellt, kann den Tiegel nicht in die Hand nehmen. Fotos und Beschreibung müssen das übernehmen. Weil das erste Foto das Titelbild ist, wählen Sie eine klare Aufnahme des ganzen Produkts vor ruhigem Hintergrund. Die weiteren Fotos zeigen das Etikett mit den Inhaltsstoffen, die Textur der Creme oder die echte Größe neben einer Hand." },
        {
          table: {
            head: ["Feld", "Was Sie eintragen"],
            rows: [
              ["„Product name“", "Den Namen, den Kunden verwenden, mit Größe. Beispiel aus dem Video: Lumi cuticle oil 15 ml"],
              ["„Brand“", "Den Hersteller, falls Kunden nach der Marke fragen. Darf leer bleiben"],
              ["„Description“", "Wofür es ist, wichtige Inhaltsstoffe, wie und wann man es anwendet"],
              ["„Price“", "Den Preis, den die Kundin im Salon bezahlt"],
              ["„Regular price (when on sale)“", "Nur ausfüllen, wenn das Produkt reduziert ist"],
            ],
          },
        },
        { p: "Schreiben Sie die Beschreibung so, wie Sie es einer Kundin auf dem Stuhl erklären würden: wann auftragen, wie viel und was vermeiden. Nennen Sie nur den Nutzen, den der Hersteller auf der Verpackung angibt, und versprechen Sie keine Behandlungsergebnisse." },
        { p: "Unten auf der Seite steht „Customers will see“, eine Vorschau der Produktkarte mit Titelbild und Namen, genau wie im Shop. Prüfen Sie sie vor dem Speichern, dann fallen Tippfehler oder ein schlecht zugeschnittenes Titelbild rechtzeitig auf." },
      ],
    },
    {
      id: "featured-sold-out-hide",
      title: "„Featured“, „Sold out“, „Hide from shop“: welcher Schalter wann",
      blocks: [
        { p: "Der Bereich „Visibility“ hat drei Schalter. Sie entscheiden, ob Kunden das Produkt sehen, wo sie es sehen und ob sie es bestellen können." },
        {
          table: {
            head: ["Schalter", "Wenn eingeschaltet", "Wofür"],
            rows: [
              ["„Featured“", "Das Produkt steht oben im Shop bei den Kundenlieblingen", "Bestseller, Neuheiten, reduzierte Artikel"],
              ["„Sold out“", "Das Produkt bleibt sichtbar, kann aber nicht bestellt werden", "Vorübergehend vergriffen, kommt wieder"],
              ["„Hide from shop“", "Nur Sie sehen es, im Dashboard", "Noch nicht verkaufsbereit oder noch in Arbeit"],
            ],
          },
        },
        { p: "Der Unterschied zwischen „Sold out“ und „Hide from shop“ erspart Ihnen einen peinlichen Moment: Eine Kundin bestellt, vereinbart einen Abholtag und erfährt erst dann, dass der Artikel aus ist. Geht etwas wirklich aus, schalten Sie noch am selben Tag „Sold out“ ein. Stammkundinnen sehen das Produkt weiter im Shop und wissen, dass es wiederkommt." },
        { img: { src: shot("salon-product-list"), alt: "Englische Produktliste des Salons mit einer Handcreme 50 ml für 14,00 Euro und einem Nagelhautöl 15 ml für 18,00 Euro, das als hervorgehoben markiert ist, jeweils mit Ziehgriff links", caption: "Gespeicherte Produkte erscheinen in Ihrer Liste. Mit dem Griff links ändern Sie die Reihenfolge; in dieser Reihenfolge sehen Kunden den Shop." } },
        { p: "Heften Sie nicht zu viele Artikel an. Ist alles hervorgehoben, wissen Kunden nicht mehr, was Sie empfehlen. Die übrigen Produkte folgen der Reihenfolge, die Sie in der Liste per Ziehen festlegen." },
        { img: { src: shot("customer-favourites-in-shop"), alt: "Englische Ansicht des Salon-Shops aus Kundensicht mit dem Bereich der Kundenlieblinge, den Empfehlungen der Fachkräfte und einer Karte für ein Nagelhautöl 15 ml für 18,00 Euro mit dem Hinweis neu" } },
      ],
    },
    {
      id: "bestellungen",
      title: "Produktbestellungen im Salon verwalten, von der Bestellung bis zur Abholung",
      blocks: [
        { p: "Bestellt eine Kundin, erscheint die Bestellung unter „Orders“; die gleichnamige Schaltfläche steht oben auf der Produktseite und öffnet die Seite „Product orders“. Jede Bestellung ist eine Karte mit vier Angaben: wer bestellt hat, was bestellt wurde, wie bezahlt wird und die Notiz der Kundin. Im Video wird die Beispielbestellung bar im Salon bezahlt, und die Kundin schreibt, dass sie am Samstagnachmittag abholt." },
        { p: "Die Karte hat drei verbundene Stufen: „Ordered“, „Confirmed“ und „Completed“. Die hervorgehobene Stufe zeigt, wo die Bestellung steht. Oben auf der Seite sind die Bestellungen außerdem nach Status sortiert, etwa „To confirm“ und „Confirmed“, dazu ein Suchfeld für Kunde, Produkt oder Bestellnummer." },
        { img: { src: shot("email-the-customer-checkbox-orders"), alt: "Englische Bestellseite mit dem angehakten Kästchen für die E-Mail an die Kundin, darunter die Export-Schaltfläche und eine bestätigte Bestellung über 18,00 Euro, bar im Salon bezahlt", caption: "„Email the customer“ steht direkt unter dem Suchfeld. Lassen Sie den Haken gesetzt." } },
        { p: "Lesen Sie die Notiz der Kundin genau. Nennt sie Tag und Uhrzeit, liegt das Produkt mit ihrem Namen am Empfang bereit. Kommt sie, übergeben Sie es, kassieren wie in der Bestellung angegeben und drücken die goldene Schaltfläche, die die Bestellung als übergeben und abgeschlossen markiert. Die Bestellung wandert zu den abgeschlossenen und zählt zum Umsatz. Brauchen Sie einen Beleg, drücken Sie „Print slip“." },
        { p: "Mit dem Haken bei „Email the customer“ bekommt die Kundin bei jedem Schritt eine E-Mail. Sie weiß, dass der Salon die Bestellung gesehen hat und das Produkt bereitliegt, und Sie sparen sich Nachfragen." },
      ],
    },
    {
      id: "situationen-und-werbung",
      title: "Typische Situationen und wie Kunden den Shop finden",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Ein Artikel ist vorübergehend vergriffen", "„Sold out“ einschalten. Das Produkt bleibt sichtbar, kann aber nicht bestellt werden"],
              ["Ein Artikel ist reduziert", "Den neuen Preis bei „Price“ und den alten bei „Regular price (when on sale)“ eintragen"],
              ["Sie möchten den Shop wie Kunden sehen", "Oben auf der Produktseite „View shop“ drücken"],
              ["Eine Kundin holt nicht ab und sagt ab", "Die Bestellung unter „Orders“ öffnen und „Cancel order“ drücken"],
              ["Sie brauchen eine Liste Ihrer Bestellungen", "Die Bestellseite hat die Schaltfläche „Export to Excel (CSV)“"],
            ],
          },
        },
        { p: "Ein Shop mit Produkten muss auch bekannt sein. „Copy link“ gibt Ihnen die Adresse des Shops zum Weiterschicken. Drei gute Stellen dafür: Ihre Antwort, wenn eine Kundin etwas kaufen möchte, ein [Beitrag auf der Fanpage](lesson:fanpage) über eine Neuheit und eine [Werbe-E-Mail](lesson:email-marketing) an Ihre Stammkunden mit einer Schaltfläche, die zum Shop führt." },
        { p: "Im Salon ist der natürlichste Weg noch immer ein Satz der Fachkraft beim Abschied: Das hier zu Hause verwenden, und wenn es leer ist, auf der Salonseite bestellen und abholen. Hat der Salon eine [eigene Website](lesson:website-salon), finden Stammkundinnen den Shop noch leichter wieder." },
      ],
    },
  ],
  howTo: {
    title: "Salonprodukte über Ihren VaraaAi-Shop online verkaufen: die Schritte",
    id: "produkte-verkaufen-schritte",
    after: "vorbereitung",
    lead: "Die ersten sechs Schritte legen ein Produkt an, die letzten zwei teilen den Shop und bearbeiten eine Bestellung. Die Reihenfolge folgt dem Lektionsvideo.",
    steps: [
      {
        name: "Die Produktseite öffnen und „Add product“ drücken",
        text: "Öffnen Sie im Menü des Unternehmens-Dashboards die Produkte; die Seite trägt den Titel „Products“. Oben stehen „View shop“, „Copy link“, „Orders“ und „Add product“, darunter einige Zahlen wie Artikel im Verkauf und Aufrufe. Drücken Sie „Add product“, um das Formular zu öffnen.",
        image: { src: shot("add-product-view-shop-copy-link"), alt: "Englische Produktseite im Dashboard mit der golden umrandeten Schaltfläche zum Hinzufügen eines Produkts neben Shop ansehen, Link kopieren und Bestellungen, darunter die Kacheln für Artikel im Verkauf und Aufrufe" },
      },
      {
        name: "Fotos hinzufügen",
        text: "Ziehen Sie unter „Photos“ Bilder in das Feld oder klicken Sie, um sie vom Gerät auszuwählen. Bis zu 8 sind möglich, das erste ist das Titelbild. Setzen Sie Ihr klarstes Foto an den Anfang, denn das sehen Kunden, bevor sie ein Wort lesen.",
        image: { src: shot("add-product-photos-up-to-8"), alt: "Das leere, golden umrandete Fotofeld mit dem englischen Hinweis zum Ablegen oder Auswählen von Bildern und dem Vermerk, dass das erste Foto das Titelbild ist und bis zu 8 Fotos möglich sind" },
      },
      {
        name: "„Product name“, „Brand“ und „Description“ ausfüllen",
        text: "Tragen Sie unter „Details“ den „Product name“ und die „Brand“ ein. Schreiben Sie bei „Description“ Nutzen, wichtige Inhaltsstoffe und Anwendung. Wer online bestellt, kann niemanden fragen, also sollte die Beschreibung die Fragen beantworten, die im Salon üblich sind.",
        image: { src: shot("product-name-brand-description"), alt: "Der englische Detailbereich mit den golden umrandeten Feldern für Produktname und freiwillige Marke, darunter die Felder für Gruppe und Beschreibung" },
      },
      {
        name: "Preis und regulären Preis eintragen",
        text: "Scrollen Sie zu „Pricing“, wählen Sie die Währung und tragen Sie den Preis ein. Ist das Produkt reduziert, kommt der alte Preis zusätzlich in „Regular price (when on sale)“. Ohne Rabatt bleibt dieses Feld leer.",
        image: { src: shot("product-price-and-regular-price"), alt: "Der englische Preisbereich mit der Währung EUR und dem golden umrandeten Preisfeld mit dem Wert 18, darunter das Feld für den regulären Preis bei Rabatt" },
      },
      {
        name: "Bei Bedarf „Featured“ oder „Sold out“ einschalten",
        text: "Schalten Sie unter „Visibility“ „Featured“ ein, um das Produkt oben im Shop anzuheften. Ist es aus, schalten Sie „Sold out“ ein: Das Produkt bleibt sichtbar, kann aber nicht bestellt werden. Beide Schalter lassen sich jederzeit ändern.",
        image: { src: shot("featured-and-sold-out-switches"), alt: "Der englische Sichtbarkeitsbereich mit dem golden umrandeten Schalter zum Hervorheben, darunter die Schalter für ausverkauft und für das Ausblenden im Shop" },
      },
      {
        name: "„Save product“ drücken",
        text: "Prüfen Sie unten die Vorschau „Customers will see“ und drücken Sie dann „Save product“. Das Produkt erscheint in Ihrer Liste und im Shop des Salons.",
        image: { src: shot("customers-will-see-save-product"), alt: "Das Ende des englischen Produktformulars mit den Sichtbarkeitsschaltern, dem Videofeld und der golden umrandeten Schaltfläche zum Speichern neben Abbrechen" },
      },
      {
        name: "„View shop“ oder „Copy link“ drücken",
        text: "Gehen Sie zurück nach oben auf die Produktseite. „View shop“ zeigt den Shop so, wie Kunden ihn sehen; „Copy link“ kopiert die Adresse, um sie per Nachricht oder in sozialen Netzwerken zu schicken. Öffnen Sie den Shop einmal auf Ihrem eigenen Handy, bevor Sie den Link verteilen.",
      },
      {
        name: "„Orders“ öffnen und die Bestellung als übergeben markieren",
        text: "Geht eine Bestellung ein, öffnen Sie „Orders“ und sehen, wer was bestellt hat, wie bezahlt wird und die Notiz der Kundin. Holt sie ab, drücken Sie die goldene Schaltfläche, die die Bestellung als übergeben und abgeschlossen markiert, und bei Bedarf „Print slip“. Schließen Sie eine Bestellung erst ab, wenn das Produkt wirklich in der Hand der Kundin ist, denn abgeschlossene Bestellungen zählen zum Umsatz.",
        image: { src: shot("order-handed-over-print-slip"), alt: "Eine bestätigte, bar im Salon bezahlte Bestellung mit Name der Kundin, Nagelhautöl und ihrer Notiz, daneben die golden umrandete Schaltfläche zum Abschließen und die Schaltfläche zum Drucken des Belegs" },
      },
    ],
  },
  faq: [
    {
      q: "Wo bekommen Kunden die Produkte, die sie bei einem Salon auf VaraaAi kaufen?",
      a: "Im Salon. Der Shop funktioniert nach dem Prinzip online bestellen, im Salon abholen, es muss also nichts verschickt werden. Die Kundin bestellt online und holt das Produkt im Salon ab.",
    },
    {
      q: "Wie viele Fotos kann ein Produkt haben?",
      a: "Bis zu 8 Fotos pro Produkt. Das erste Foto ist das Titelbild, setzen Sie also das klarste und beste an den Anfang.",
    },
    {
      q: "Was bewirkt der Schalter „Featured“?",
      a: "Das Produkt wird oben im Shop angeheftet, Kunden sehen es zuerst. Nutzen Sie ihn für die wenigen Artikel, die Sie am meisten zeigen möchten, etwa Bestseller oder Neuheiten.",
    },
    {
      q: "Soll ich ein vorübergehend vergriffenes Produkt löschen?",
      a: "Nein. Schalten Sie „Sold out“ ein: Das Produkt bleibt im Shop sichtbar, kann aber nicht bestellt werden. Ist Ware da, schalten Sie es wieder aus, und Kunden können wieder bestellen.",
    },
    {
      q: "Die Kundin hat die Bestellung abgeholt. Was drücke ich?",
      a: "Drücken Sie bei dieser Bestellung die goldene Schaltfläche, die sie als übergeben und abgeschlossen markiert. Die Bestellung wandert zu den abgeschlossenen und zählt zum Umsatz. Brauchen Sie einen Beleg, drücken Sie zusätzlich „Print slip“.",
    },
    {
      q: "Erfahren Kunden, wenn sich ihre Bestellung ändert?",
      a: "Ja, wenn auf der Bestellseite der Haken bei „Email the customer“ gesetzt ist. Die Kundin bekommt dann bei jedem Schritt der Bestellung eine E-Mail.",
    },
  ],
  related: ["email-marketing", "the-qua-tang-salon", "kho-hang", "fanpage"],
};

export default article;
