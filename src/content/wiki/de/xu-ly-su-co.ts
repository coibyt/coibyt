import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xu-ly-su-co/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "erste-hilfe-kosmetikstudio",
  lesson: "xu-ly-su-co",
  category: "safety",
  title: "Erste Hilfe im Kosmetikstudio: blutende Schnitte, Produkt im Auge, Wachsverbrennungen und Ohnmacht",
  metaTitle: "Erste Hilfe im Kosmetikstudio: Schnitt, Auge, Verbrennung",
  metaDescription:
    "Erste Hilfe im Kosmetikstudio: die erste Minute bei Schnitt, Kleber oder Chemikalien im Auge, Verbrennung durch heißes Wachs oder Ohnmacht, dazu das Protokoll.",
  keyword: "Erste Hilfe im Kosmetikstudio",
  keywords: [
    "Nagelhaut geschnitten blutet",
    "Wimpernkleber im Auge was tun",
    "Verbrennung durch Wachs behandeln",
    "Kundin beim Waxing ohnmächtig",
    "Unfallprotokoll Kosmetikstudio",
    "Verbandkasten Kosmetikstudio Inhalt",
    "Nageldesignerin mit Hautzange verletzt",
  ],
  excerpt: "Die erste Minute eines Zwischenfalls im Studio: ein blutender Schnitt, Produkt im Auge, eine Verbrennung, eine Ohnmacht, eine Stichverletzung. Und was danach zu tun ist.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-lam-dep-mo-hop-so-cuu-trong-salon"),
    alt: "Eine blonde Kosmetikerin in cremefarbenem Oberteil steht an einer weißen Steinarbeitsplatte und öffnet einen weißen Erste-Hilfe-Kasten mit grünem Kreuz",
  },
  takeaways: [
    "Jeder Zwischenfall beginnt gleich: **Arbeit unterbrechen**, **ruhig bleiben** und bei Lebensgefahr zuerst den Notruf wählen (in der EU 112).",
    "Ein blutender Schnitt: frische Handschuhe, saubere Mullkompresse direkt auf den Schnitt drücken und ruhig halten, bis die Blutung steht.",
    "Produkt im Auge: sofort mit sanft fließendem, sauberem Wasser **mindestens 20 Minuten** spülen, dann ärztliche Hilfe holen und die Flasche mitnehmen.",
    "Hitzeverbrennungen: mindestens 10 Minuten, besser 20, unter kühlem fließendem Wasser kühlen. Kein Eis, keine Creme, kein Öl, keine Zahnpasta.",
    "Danach: der Kundin die Wahrheit sagen, noch am selben Tag das Protokoll schreiben und den Erste-Hilfe-Kasten auffüllen.",
  ],
  intro: [
    "Erste Hilfe im Kosmetikstudio braucht niemand gern, doch wer lange genug im Beruf ist, erlebt sie: ein Schnitt, der blutet, ein Tropfen Chemikalie im Auge, eine Kundin, die plötzlich blass wird und umkippt. In diesem Moment hat niemand Zeit, etwas nachzulesen. Gut reagieren diejenigen, die die erste Minute vorher schon im Kopf durchgespielt haben.",
    "Dieser Artikel folgt der Lektion „Incidents: bleeding, allergic reactions, burns“ aus dem Kurs Hygiene und Sicherheit der VaraaAi Academy, deren Video auf Englisch kommentiert ist, und geht die Zwischenfälle einzeln durch, jeweils mit dem, was zu tun ist, wenn wieder Ruhe eingekehrt ist. Er ersetzt keinen Erste-Hilfe-Kurs. In jedem Studio sollte jemand in Erster Hilfe ausgebildet sein.",
  ],
  sections: [
    {
      id: "drei-dinge",
      title: "Drei Dinge, die bei jedem Zwischenfall gleich sind",
      blocks: [
        {
          ol: [
            "**Arbeit unterbrechen.** Versuchen Sie nicht, den Nagel oder das Wimpernset noch fertig zu machen.",
            "**Ruhig bleiben.** Die Kundin liest an Ihrem Gesicht ab, ob sie Angst haben muss.",
            "**Bei Lebensgefahr zuerst den Notruf wählen.** In der Europäischen Union ist die einheitliche Nummer die 112.",
          ],
        },
        { note: "Atemnot, geschwollene Lippen oder Gesicht, eine Blutung, die nicht aufhört, eine Kundin, die nicht wieder zu sich kommt: Dann rufen Sie sofort den Rettungsdienst, ohne abzuwarten, ob es vorbeigeht. Erste-Hilfe-Empfehlungen und Meldepflichten bei Unfällen unterscheiden sich von Land zu Land.", kind: "warn", title: "Wann Sie sofort den Notruf wählen" },
        { p: "Legen Sie die Notrufnummer und die Adresse des Studios gut sichtbar an den Empfang, damit die Person, die anruft, sie ablesen kann und sich nicht erinnern muss." },
      ],
    },
    {
      id: "blutender-schnitt",
      title: "Sie haben die Kundin geschnitten und es blutet",
      blocks: [
        { p: "Das ist der häufigste Zwischenfall, meist mit der Hautzange. Die Reihenfolge lautet: zuerst die Kundin, dann die Ausrüstung." },
        {
          ol: [
            "Unterbrechen und frische Handschuhe anziehen.",
            "Eine saubere Mullkompresse direkt auf den Schnitt drücken und ruhig halten, bis die Blutung steht. Nicht ständig anheben, um nachzusehen.",
            "Die Wunde mit sauberem Wasser abspülen, trocken tupfen und abdecken.",
            "Der Kundin sagen, dass sie die Wunde sauber und trocken halten und zum Arzt gehen soll, wenn sie in den nächsten Tagen anschwillt, sich rötet oder stärker schmerzt.",
          ],
        },
        { img: { src: img("ep-gac-len-vet-cat-chay-mau-o-ngon-tay"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen drückt eine gefaltete weiße Mullkompresse seitlich an die Fingerkuppe einer Kundin, daneben ein offener Erste-Hilfe-Kasten", caption: "Die Kompresse direkt auf den Schnitt drücken und ruhig halten." } },
        { p: "Stoppt der Druck die Blutung nicht, rufen Sie den Rettungsdienst." },
        { h3: "Erst danach die Ausrüstung" },
        {
          ul: [
            "Eine Fläche, an der Blut ist, wird immer desinfiziert.",
            "Das Instrument, das den Schnitt verursacht hat, wird erst wieder benutzt, wenn es gereinigt und sterilisiert ist, wie in [Instrumente nach jedem Kunden aufbereiten](lesson:ve-sinh-dung-cu) beschrieben.",
            "Einwegklingen und Nadeln kommen in einen Abwurfbehälter für spitze und scharfe Gegenstände.",
          ],
        },
        { img: { src: img("khu-khuan-mat-ban-va-hop-dung-vat-sac-nhon"), alt: "Eine Hand im schwarzen Handschuh wischt einen Steintisch mit einem Desinfektionstuch ab, daneben eine Schale mit benutzten Hautzangen und ein Abwurfbehälter" } },
      ],
    },
    {
      id: "produkt-im-auge",
      title: "Wimpernkleber, Farbe oder Aceton im Auge: was tun",
      blocks: [
        { p: "Gerät Kleber, Farbe, Aceton oder Desinfektionsmittel ins Auge, kommt es vor allem darauf an, sofort und lange zu spülen. Mit trockener Watte abtupfen und weitermachen ist die falsche Reaktion." },
        {
          ol: [
            "Sauberes, nicht heißes Wasser sanft und ohne Unterbrechung mindestens 20 Minuten über das geöffnete Auge laufen lassen.",
            "Trägt die Kundin Kontaktlinsen, bitten Sie sie, diese herauszunehmen, wenn sie kann.",
            "Sagen Sie der Kundin, dass sie nicht reiben soll. Reiben verschlimmert den Schaden.",
            "Sofort ärztliche Hilfe holen und die Produktflasche mitnehmen, damit der Arzt das Etikett lesen kann.",
          ],
        },
        { img: { src: img("rua-mat-khi-hoa-chat-ban-vao-mat"), alt: "Eine Kundin im cremefarbenen Bademantel neigt den Kopf über ein Waschbecken, während eine Kosmetikerin mit schwarzen Handschuhen einen sanften Wasserstrahl über ihr Auge gießt", caption: "Das Wasser läuft sanft über das geöffnete Auge, der Kopf ist so geneigt, dass es abfließt." } },
        { note: "Bei einer starken Chemikalie spülen Sie weiter und rufen gleichzeitig den Rettungsdienst. Warten Sie nicht, bis Sie mit dem Spülen fertig sind.", kind: "warn" },
        { h3: "Wenn eine Kundin auf ein Produkt reagiert" },
        { p: "Spürt die Kundin während der Behandlung Juckreiz, Brennen, Rötung oder Schwellung, hören Sie auf, entfernen das Produkt ganz behutsam und spülen mit viel Wasser. Gefahrenzeichen sind Atemnot, eine heisere Stimme, geschwollene Lippen oder ein geschwollenes Gesicht und Schwindel. Sehen Sie diese, rufen Sie sofort den Rettungsdienst. Fragen Sie, ob die Kundin einen Adrenalin-Autoinjektor bei sich hat, helfen Sie ihr in die Haltung, in der sie am leichtesten atmet, und bleiben Sie bei ihr. Ursachen und Vorbeugung behandelt [Allergien und Chemikalien](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "verbrennungen",
      title: "Verbrennungen durch heißes Wachs, Chemikalien und Hitze unter der Lampe",
      blocks: [
        { p: "Verbrennungen im Kosmetikstudio haben drei Quellen: zu heißes Wachs oder Werkzeug, Chemikalien wie Blondierung oder Dauerwellflüssigkeit, die die Kopfhaut verätzen, und Nägel, die sich unter der Gellampe erhitzen." },
        { h3: "Hitzeverbrennungen: sofort unter kühles fließendes Wasser" },
        { p: "Halten Sie die Verbrennung unter kühles fließendes Wasser. Aktuelle Erste-Hilfe-Empfehlungen nennen mindestens 10 Minuten, besser 20. Der gleichmäßige kühle Wasserstrom zieht die Hitze aus der Haut. Nehmen Sie Ringe und Armbänder in der Nähe der Verbrennung ab, bevor die Stelle anschwillt." },
        { img: { src: img("xa-nuoc-mat-len-vet-bong-sap-wax"), alt: "Eine Hand im schwarzen Handschuh hält den Unterarm einer Kundin unter einen kühlen Wasserhahn, das Wasser läuft über eine kleine gerötete Stelle an der Innenseite des Handgelenks" } },
        {
          table: {
            head: ["Richtig", "Falsch"],
            rows: [
              ["Mindestens 10 Minuten, besser 20, unter kühlem fließendem Wasser", "Eis auflegen"],
              ["Ringe und Armbänder abnehmen, bevor die Stelle anschwillt", "Creme, Öl oder Zahnpasta auftragen"],
              ["Nach dem Kühlen saubere Frischhaltefolie locker auflegen", "Blasen aufstechen oder die Folie fest um den Arm wickeln"],
            ],
          },
        },
        { img: { src: img("che-vet-bong-bang-mang-boc-thuc-pham"), alt: "Eine Kosmetikerin mit schwarzen Handschuhen legt ein Stück durchsichtige Frischhaltefolie locker über den Unterarm einer Kundin, der auf einem weißen Handtuch liegt", caption: "Die Folie liegt locker auf der Verbrennung und wird nicht um den Arm gewickelt." } },
        { h3: "Wann eine Verbrennung zum Arzt muss" },
        {
          ul: [
            "Eine Verbrennung mit Blasen, die größer ist als die Handfläche der Kundin.",
            "Eine tiefe Verbrennung.",
            "Eine Verbrennung im Gesicht oder über einem Gelenk.",
            "Jede Verätzung durch Chemikalien.",
          ],
        },
        { h3: "Chemikalien auf der Haut und Hitze unter der Lampe" },
        { p: "Bei Chemikalien auf der Haut spülen Sie lange mit viel Wasser, entfernen getränkte Handtücher oder Kleidung und tragen nichts auf. Sagt eine Kundin, dass es unter der Gellampe heiß wird, lassen Sie sie die Hand sofort herausnehmen. Dieses Brennen zeigt, dass die Gelschicht zu dick oder der Nagel dünn geworden ist." },
      ],
    },
    {
      id: "ohnmacht",
      title: "Eine Kundin wird beim Waxing oder beim Aufstehen ohnmächtig",
      blocks: [
        { p: "Ohnmachten kommen beim Waxing häufig vor, ebenso wenn jemand nach langem Liegen zu schnell aufsteht, und bei Menschen, die kein Blut sehen können. Meist gibt es Vorzeichen: Die Kundin sagt, ihr sei schwindlig, sie wird blass oder bricht in Schweiß aus." },
        {
          ol: [
            "Die Kundin sofort hinlegen, bevor sie fällt.",
            "Die Beine hochlagern.",
            "Den Kragen lockern und ein Fenster für frische Luft öffnen.",
            "Ist sie wieder bei sich, noch etwas liegen lassen, dann ganz langsam aufsetzen.",
          ],
        },
        { img: { src: img("khach-xiu-nam-ke-cao-hai-chan"), alt: "Eine Kundin liegt auf dem Rücken auf einer flachen Spa-Liege, beide Beine auf zwei Kissen hochgelagert, daneben steht eine Kosmetikerin in cremefarbenem Oberteil, das Fenster ist offen" } },
        { p: "Die meisten Menschen kommen in weniger als einer Minute wieder zu sich. Ist die Kundin nach einer Minute nicht wach, atmet sie nicht normal, hat sie einen Krampfanfall oder Brustschmerzen, rufen Sie den Rettungsdienst." },
      ],
    },
    {
      id: "stichverletzung",
      title: "Wenn Sie sich an einem benutzten Instrument stechen oder schneiden",
      blocks: [
        { p: "Ein kleiner Stich mit einer Hautzange, die gerade an einer Kundin benutzt wurde, ist keine Nebensache. Manche Infektionen werden über das Blut übertragen, und eine vorbeugende Behandlung wirkt nur, wenn sie früh beginnt." },
        {
          ol: [
            "Die Wunde unter fließendem Wasser sanft bluten lassen. Nicht fest drücken und nicht daran saugen.",
            "Mit Seife und viel Wasser waschen, dann abdecken.",
            "Sofort der Studioleitung Bescheid geben.",
            "Noch am selben Tag einen Arzt oder den Betriebsarzt kontaktieren.",
          ],
        },
        { p: "Alkohol daraufsprühen und die Sache vergessen ist die falsche Reaktion. Ob Sie mit einer Wunde an der Hand weiter an Kundschaft arbeiten dürfen, steht in [Wann Sie nicht behandeln sollten](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "nach-der-ersten-minute",
      title: "Nach der ersten Minute: Ehrlichkeit, Protokoll und Erste-Hilfe-Kasten",
      blocks: [
        { h3: "Der Kundin die Wahrheit sagen" },
        { p: "Erklären Sie, was passiert ist, was Sie getan haben und worauf die Kundin achten soll. Entschuldigen Sie sich aufrichtig, ohne jemandem die Schuld zu geben und ohne etwas zu verschweigen." },
        { h3: "Das Protokoll noch am selben Tag schreiben" },
        { p: "Ins Protokoll gehören Datum und Uhrzeit, wer behandelt hat, was passiert ist, das Produkt mit Chargennummer, was Sie getan und was Sie der Kundin geraten haben. Informieren Sie dann die Studioleitung. Sie prüft, ob nach den Regeln vor Ort die Versicherung oder eine Behörde benachrichtigt werden muss." },
        { img: { src: img("ghi-bien-ban-su-co-trong-ngay"), alt: "Eine Hand mit einem goldenen Stift schreibt in ein cremefarbenes Notizbuch, das auf einem Steintisch liegt, daneben ein kleiner weißer Erste-Hilfe-Kasten" } },
        { p: "In VaraaAi vermerken Sie in den internen Notizen im Kundenprofil, dass es einen Zwischenfall gab und was Sie geraten haben; diese Notizen sieht nur das Studio. Mehr dazu in der Lektion zur [Kundenkartei](lesson:khach-hang). Das vollständige Protokoll wird dort aufbewahrt, wo die Inhaberin oder der Inhaber es festgelegt hat." },
        { h3: "Was in den Erste-Hilfe-Kasten eines Studios gehört" },
        {
          ul: [
            "Pflaster in mehreren Größen, sterile Mullkompressen, Mullbinden und Heftpflaster.",
            "Augenkompressen.",
            "Einmalhandschuhe und eine Schere.",
            "Kochsalzlösung zum Spülen von Augen und Wunden.",
            "Eine Erste-Hilfe-Anleitung.",
          ],
        },
        { img: { src: img("tui-so-cuu-cua-tiem-lam-dep"), alt: "Ein Erste-Hilfe-Set auf Stein ausgebreitet: Pflaster in mehreren Größen, Mullkompressen, Mullbinde, Heftpflaster, Augenkompressen, Schere, Handschuhe und Kochsalzampullen" } },
        { p: "Tabletten und Medikamente gehören nicht hinein. Bewahren Sie den Kasten an einem Ort auf, den alle kennen, kontrollieren Sie ihn regelmäßig auf Verbrauchtes und Abgelaufenes und füllen Sie ihn nach jeder Benutzung sofort auf." },
        { h3: "Die meisten Zwischenfälle lassen sich vermeiden" },
        {
          ul: [
            "Die Wachstemperatur an Ihrem eigenen Handgelenk prüfen, bevor das Wachs die Kundin berührt.",
            "Bei Chemikalien in Gesichtsnähe die Augen der Kundin sorgfältig abdecken.",
            "Nicht hetzen und während der Arbeit nicht aufs Handy schauen.",
          ],
        },
        { img: { src: img("thu-nhiet-do-sap-wax-len-co-tay"), alt: "Eine Hand im schwarzen Handschuh hält einen Holzspatel mit goldenem Wachs und tupft es auf die Innenseite eines nackten Handgelenks neben einem Wachswärmer", caption: "Vor jedem Auftrag auf die Kundin das Wachs am eigenen Handgelenk testen." } },
        { p: "Besuchen Sie einen Erste-Hilfe-Kurs und frischen Sie ihn alle paar Jahre auf. Sicheres Waxing hat eine eigene Lektion: [Waxing Schritt für Schritt](lesson:spa-waxing)." },
      ],
    },
  ],
  faq: [
    {
      q: "Was tun, wenn man die Nagelhaut der Kundin geschnitten hat und es blutet?",
      a: "Unterbrechen, frische Handschuhe anziehen, eine saubere Mullkompresse direkt auf den Schnitt drücken und ruhig halten, bis die Blutung steht. Dann mit sauberem Wasser abspülen, trocken tupfen und abdecken. Flächen mit Blut desinfizieren und das Instrument reinigen und sterilisieren, bevor es wieder benutzt wird. Stoppt der Druck die Blutung nicht, den Rettungsdienst rufen.",
    },
    {
      q: "Was tun, wenn Wimpernkleber ins Auge gelangt ist?",
      a: "Sofort spülen: sauberes, nicht heißes Wasser sanft und ohne Unterbrechung mindestens 20 Minuten über das geöffnete Auge laufen lassen. Nicht reiben und Kontaktlinsen möglichst herausnehmen. Dann sofort ärztliche Hilfe holen und die Kleberflasche mitnehmen, damit der Arzt das Etikett lesen kann.",
    },
    {
      q: "Hilft Eis oder Zahnpasta bei einer Verbrennung durch heißes Wachs?",
      a: "Nein. Kühlen Sie die Verbrennung mindestens 10 Minuten, besser 20, unter kühlem fließendem Wasser. Kein Eis, keine Creme, kein Öl, keine Zahnpasta und keine Blasen aufstechen. Nach dem Kühlen saubere Frischhaltefolie locker auflegen.",
    },
    {
      q: "Warum brennen die Nägel unter der Gellampe?",
      a: "Das ist ein Zeichen, dass die Gelschicht zu dick oder der Nagel dünn geworden ist. Die Kundin nimmt die Hand sofort aus der Lampe, und beim nächsten Mal werden dünnere Schichten aufgetragen.",
    },
    {
      q: "Was ist zu tun, wenn eine Kundin im Studio ohnmächtig wird?",
      a: "Sofort hinlegen, die Beine hochlagern, den Kragen lockern und frische Luft hereinlassen. Die meisten kommen in weniger als einer Minute wieder zu sich; dann ausruhen lassen und ganz langsam aufsetzen. Ist sie nach einer Minute nicht wach, atmet nicht normal, hat einen Krampfanfall oder Brustschmerzen, den Rettungsdienst rufen.",
    },
    {
      q: "Muss eine Nageldesignerin zum Arzt, wenn sie sich an der benutzten Hautzange verletzt hat?",
      a: "Ja. Die Wunde unter fließendem Wasser sanft bluten lassen, ohne fest zu drücken oder daran zu saugen, mit Seife und viel Wasser waschen und abdecken. Der Studioleitung Bescheid geben und noch am selben Tag einen Arzt oder den Betriebsarzt kontaktieren, denn der Schutz vor Infektionen, die über das Blut übertragen werden, wirkt nur, wenn er früh beginnt.",
    },
  ],
  related: ["di-ung-hoa-chat", "khi-nao-khong-lam", "ve-sinh-dung-cu", "ve-sinh-tiem"],
};

export default article;
