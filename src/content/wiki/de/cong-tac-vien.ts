import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cong-tac-vien/${name}.webp`;
const shot = (name: string) => `/wiki/cong-tac-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "empfehlungsprogramm-salon-provision-partner",
  lesson: "cong-tac-vien",
  category: "salon",
  title: "Empfehlungsprogramm für Salons: jedem Partner einen eigenen Link geben, die Provision festlegen und vermittelte Kunden verfolgen",
  metaTitle: "Empfehlungsprogramm für Salons: Links, Provision, Auswertung",
  metaDescription:
    "Affiliate-Marketing von VaraaAi im Salon: Partner anlegen, Provision festlegen, eigenen Link oder QR-Code schicken und die offene Provision verfolgen.",
  keyword: "Empfehlungsprogramm für Salons",
  keywords: [
    "Empfehlungsprogramm Provision Salon",
    "Affiliate-Marketing für Salons",
    "Provision für Empfehlungen im Kosmetikstudio",
    "Partner, die Kunden vermitteln",
    "persönlicher Empfehlungslink für jeden Partner",
    "Provision an Empfehlungsgeber auszahlen",
    "QR-Code für Flyer",
  ],
  excerpt: "Jeder Empfehlungsgeber bekommt einen eigenen Link und QR-Code. Eine Buchung über diesen Link wird ihm mit Provision gutgeschrieben, und Sie zahlen selbst aus.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("le-tan-chao-don-khach-duoc-gioi-thieu-den-salon"),
    alt: "Eine lächelnde Rezeptionistin in lila Jacke begrüßt eine Frau im cremefarbenen Mantel am Marmortresen des Salons, dahinter warten mehrere Kundinnen",
  },
  takeaways: [
    "Mitarbeiter, Bekannte oder Stammkundinnen können Kunden empfehlen. Jede Person bekommt **einen eigenen Link und QR-Code**.",
    "Sie legen sie unter **„Marketing“, „Affiliate-Marketing“, „Add partner“** an, mit Name, E-Mail und Provisionssatz.",
    "Die Provision beträgt **5 %, 10 %, 15 %, 20 %** oder einen eigenen Wert und wird auf den Wert der Buchungen über den Link berechnet.",
    "Sie sehen für jeden Partner Klicks auf den Link, Buchungen, Umsatz und offene Provision.",
    "**VaraaAi verfolgt und berechnet die Provision nur.** Auszahlen tun Sie selbst und tragen die Zahlung danach ein.",
  ],
  intro: [
    "Ein Empfehlungsprogramm für Salons bringt neue Kunden, ohne vorab für Werbung zu zahlen: Sie zahlen nur, wenn wirklich jemand bucht. Schwierig war immer die Buchführung. Eine Kundin sagt, eine Freundin habe sie geschickt, am Monatsende erinnert sich niemand an alle Fälle, und gerade die eifrigste Empfehlungsgeberin geht am ehesten leer aus.",
    "Diese Anleitung folgt der Lektion „Affiliates who bring customers“ der VaraaAi Academy. Danach legen Sie einen Partner an, bestimmen seine Provision, schicken ihm seinen eigenen Link oder QR-Code und lesen die Ergebnisse, um zu wissen, wem Sie wie viel schulden.",
  ],
  sections: [
    {
      id: "was-es-ist",
      title: "Was Affiliate-Marketing für Salons ist und wer Partner sein kann",
      blocks: [
        { p: "Affiliate-Marketing ist der förmliche Name für etwas, das jeder Salon schon gemacht hat: Bekannte bitten, Sie weiterzuempfehlen, und sich mit einer Provision bedanken. Die Software ersetzt nur das Notizbuch. Jede Empfehlungsgeberin bekommt ihren eigenen Link. Bucht eine Kundin über diesen Link, schreibt das System die Buchung dieser Person gut, samt Provision." },
        { p: "Die Lektion nennt drei Gruppen, die dem Salon Kunden bringen können: Mitarbeiter, Bekannte und Stammkunden. In der Praxis ist eine gute Empfehlungsgeberin jemand, der Ihre Kundinnen trifft, bevor Sie es tun. Beispiele dieser Anleitung: eine Brautvisagistin, eine Bekannte mit großer Reichweite in sozialen Netzwerken oder eine Ihrer Fachkräfte, die ihre Stammkundinnen mitbringen möchte." },
        { p: "Verwechseln Sie das nicht mit dem Programm [Kunden werben Kunden](lesson:khach-dan-khach). Beide zielen auf Neukunden, passen aber zu unterschiedlichen Empfehlungsgebern:" },
        {
          table: {
            head: ["", "Kunden werben Kunden", "Affiliate-Marketing"],
            rows: [
              ["Wer empfiehlt", "Kundinnen mit der Treuekarte des Salons", "Partner, die Sie anlegen: Mitarbeiter, Bekannte, Stammkunden"],
              ["Belohnung", "Stempel auf der Treuekarte", "Eine prozentuale Provision"],
              ["Wer belohnt", "Das System vergibt die Stempel automatisch", "Sie zahlen; VaraaAi verfolgt nur"],
            ],
          },
        },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutsche Ansicht ist genauso aufgebaut. Der Menüpunkt „Marketing“ und die Schaltfläche „Affiliate-Marketing“ erscheinen auf Deutsch; die Partnerseite selbst zeigt ihre Beschriftungen auch in der deutschen Ansicht auf Englisch. Hier stehen sie so, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "vorbereitung",
      title: "Was Sie vorbereiten, bevor Sie Partner für Empfehlungen gewinnen",
      blocks: [
        { p: "Einen Partner einzutragen dauert eine Minute. Zeit kostet die Absprache mit der Empfehlungsgeberin. Vereinbaren Sie drei Dinge, persönlich oder per Nachricht, bevor Sie den Link anlegen:" },
        {
          ul: [
            "**Den Prozentsatz.** Er wird auf den Wert der Buchungen berechnet, die über den Link kommen.",
            "**Wann Sie zahlen.** Zum Beispiel am Ende jedes Monats. Im Video steht genau das im Feld „Note“ des Beispielpartners.",
            "**Wie Sie zahlen.** VaraaAi überweist kein Geld für Sie, also legen Sie beide fest, wie gezahlt wird.",
          ],
        },
        { p: "Außerdem brauchen Sie Name und E-Mail des Partners. Soll der Link leicht zu merken sein, überlegen Sie sich einen kurzen Code für ihn, etwa seinen Namen mit einer Zahl." },
        { note: "Wie Provisionen verbucht und versteuert werden, unterscheidet sich von Land zu Land, und die Lektion behandelt das nicht. Zahlt Ihr Salon regelmäßig Provisionen, fragen Sie Ihren Steuerberater.", kind: "warn", title: "Provisionen mit dem Steuerberater klären" },
      ],
    },
    {
      id: "provision-festlegen",
      title: "Die Provision für Empfehlungen: worauf sie berechnet wird und welcher Satz passt",
      blocks: [
        { p: "Tippen Sie bei „Commission (%)“ auf einen der vorgegebenen Sätze, 5 %, 10 %, 15 % oder 20 %, oder tragen Sie einen anderen Wert ein. Der Hinweis unter dem Feld erklärt die Rechnung: Es ist ein Anteil am Wert der Buchungen über den Link. Das Beispiel auf dem Bildschirm: eine Buchung über 50,00 € bei 10 % ergibt 5,00 € Provision." },
        { p: "Die Lektion empfiehlt keinen Satz, und das Video nutzt 10 % nur als Beispiel. Wenn Sie selbst entscheiden, lohnt es sich, drei Dinge abzuwägen:" },
        {
          ul: [
            "**Was dem Salon nach der Zahlung bleibt.** Die Provision wird auf den Buchungswert berechnet, während der Salon weiter Produkte und die Arbeitszeit der Fachkraft bezahlt.",
            "**Ob Neukunden wiederkommen.** Eine vermittelte Kundin, die Stammkundin wird, ist ein Vielfaches des ersten Termins wert.",
            "**Fairness zwischen Partnern.** Wer dasselbe tut, sollte denselben Satz bekommen, damit sich niemand verglichen fühlt.",
          ],
        },
        { p: "Jeder Partner hat seinen eigenen Satz, der in der Liste neben seinem Namen steht, etwa „10% commission“. Über das Stiftsymbol neben dem Namen bearbeiten Sie die Angaben des Partners." },
      ],
    },
    {
      id: "link-und-qr",
      title: "Ein persönlicher Empfehlungslink und QR-Code für jeden Partner",
      blocks: [
        { p: "Nach dem Speichern erscheint der Partner unter „Your partners“ mit seinem eigenen Link. Der Partner teilt ihn, Kunden tippen darauf und buchen wie gewohnt. Sie müssen keinen Code eingeben und niemanden nennen, denn der Link trägt diese Information schon." },
        { p: "Das Feld „Link code (optional)“ ist freiwillig. Sein Hinweis sagt: Großbuchstaben und Ziffern, 3–20 Zeichen; leer lassen für einen zufälligen Code. Ein Code mit dem Namen der Empfehlungsgeberin hilft ihr, ihren Link zu erkennen und ihn mit gutem Gefühl zu teilen." },
        { img: { src: shot("partner-qr-code-for-flyers"), alt: "Englisches Fenster mit dem QR-Code der Partnerin Camille Laurent, ein großer QR-Code auf lila Karte golden umrandet, darüber der Salonname und darunter der Link", caption: "Der QR-Code jedes Partners: auf Flyer oder Visitenkarten drucken oder an seinem Tresen auslegen." } },
        { p: "Der QR-Code ist für Orte, an denen niemand einen Link antippen kann. Laden Sie ihn herunter und drucken Sie ihn auf Flyer oder Visitenkarten. Ein Scan öffnet die Buchungsseite, und die Buchung wird dem richtigen Partner gutgeschrieben. Hat ein Partner ein eigenes Geschäft, kann er eine Karte mit dem Code an seinem Tresen auslegen." },
        { note: "Das ist der eigene Link jedes Partners, nicht der allgemeine Buchungslink des Salons aus der Anleitung zum [Teilen des Buchungslinks](lesson:chia-se-link). Buchungen über den allgemeinen Link bringen niemandem eine Provision.", kind: "info", title: "Persönlicher und allgemeiner Link" },
      ],
    },
    {
      id: "auswerten-und-zahlen",
      title: "Ergebnisse verfolgen und die Provision an Empfehlungsgeber auszahlen",
      blocks: [
        { p: "Oben auf der Partnerseite stehen die Summen: Partner, Klicks auf Links, vermittelte Buchungen, vermittelter Umsatz und offene Provision. Sie können sie für 30 Tage, 90 Tage, 12 Monate oder den ganzen Zeitraum ansehen." },
        { img: { src: shot("affiliate-totals-clicks-bookings-commission-owed"), alt: "Englische Summen des Affiliate-Marketings mit den golden umrandeten Kacheln für Partner, Klicks, vermittelte Buchungen und vermittelten Umsatz, darunter die goldene Kachel für offene Provision", caption: "Die goldene Kachel „Commission owed“ zählt stattgefundene Besuche, abzüglich dessen, was Sie schon gezahlt haben." } },
        { p: "Das Kleingedruckte bei „Commission owed“ ist wichtig: Es zählt Besuche, die stattgefunden haben, abzüglich bereits gezahlter Beträge. Darunter hat jeder Partner vier eigene Zahlen. Paarweise gelesen sagen sie viel:" },
        {
          table: {
            head: ["Was Sie sehen", "Was es bedeuten kann"],
            rows: [
              ["Viele Klicks, wenige Buchungen", "Interesse ist da, aber es wird nicht gebucht. Prüfen Sie Ihre Buchungsseite: Leistungen, Preise, freie Zeiten"],
              ["Wenige Klicks", "Der Partner hat den Link kaum geteilt. Fragen Sie, was er braucht, etwa einen QR-Code zum Drucken"],
              ["Gleichmäßige Buchungen und Umsatz", "Ein Partner, den Sie halten sollten. Pünktlich zahlen und danken"],
            ],
          },
        },
        { img: { src: shot("still-owed-all-paid"), alt: "Englische Partnerkarte mit Klicks, Buchungen, Umsatz und Provision, darunter das golden umrandete Feld für den offenen Betrag mit dem Vermerk, dass alles bezahlt ist", caption: "Das Feld „Still owed“ jedes Partners. Ist nichts offen, steht dort „All paid“." } },
        { p: "VaraaAi übernimmt nur die Auswertung. Die Provision zahlen Sie Ihrem Partner so, wie Sie es vereinbart haben. Danach tragen Sie die Zahlung mit „Record payment“ ein, damit Ihre Unterlagen stimmen. Tun Sie das am Tag der Zahlung. Wer ein paar Monate wartet, weiß selbst nicht mehr, bis wohin schon gezahlt ist." },
        { p: "Diese Summen zählen nur Kunden, die über Partner kamen. Für den ganzen Salon sehen Sie sich die [Salon-Kennzahlen auf der Übersichtsseite](lesson:tong-quan) an." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen in der Arbeit mit Partnern",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Ein Partner möchte einen Link, der für Kunden gut lesbar ist", "Beim Anlegen einen „Link code (optional)“ mit seinem Namen festlegen"],
              ["Ein Partner verteilt Flyer und kann keinen Link schicken", "Auf das QR-Symbol neben seinem Link tippen und den Code zum Drucken herunterladen"],
              ["Ein Partner fragt, wie viel er diesen Monat verdient hat", "Provision und „Still owed“ auf seiner Karte ansehen"],
              ["Eine Kundin sagt, sie sei empfohlen worden, hat aber über den allgemeinen Link gebucht", "Nur Buchungen über einen persönlichen Link werden gutgeschrieben. Erinnern Sie Partner daran, immer ihren eigenen Link zu teilen"],
            ],
          },
        },
        { p: "Soll der Ausdruck eines Partners aussehen wie die Plakate des Salons, fügen Sie seinen persönlichen Link in das [Werkzeug für QR-Plakate](lesson:poster-qr) ein, denn der QR-Code des Plakats öffnet den Link, den Sie dort einfügen. Für Stammkundinnen, die Sie gern ohne Provision weiterempfehlen, sind Kunden werben Kunden und die [Treuekarte](lesson:the-tich-diem) die leichtere Wahl." },
      ],
    },
  ],
  howTo: {
    title: "Ein Empfehlungsprogramm für Ihren Salon in VaraaAi einrichten: die Schritte",
    id: "empfehlungsprogramm-schritte",
    after: "vorbereitung",
    lead: "Die sieben Schritte führen vom Öffnen des Affiliate-Marketings bis zur Auszahlung der Provision, in der Reihenfolge des Lektionsvideos.",
    steps: [
      {
        name: "„Marketing“ öffnen, dann „Affiliate-Marketing“",
        text: "Tippen Sie im Unternehmens-Dashboard auf „Marketing“. Oben auf dieser Seite steht die Schaltfläche „Affiliate-Marketing“. Tippen Sie darauf, um die Partnerseite zu öffnen.",
      },
      {
        name: "„Add partner“ antippen",
        text: "Oben auf der Seite stehen eine kurze Einführung und die goldene Schaltfläche „Add partner“. Tippen Sie darauf, um das Formular „Add a new partner“ zu öffnen.",
        image: { src: shot("add-partner-button-affiliate-marketing"), alt: "Englische Seite des Affiliate-Marketings mit der golden umrandeten goldenen Schaltfläche zum Hinzufügen eines Partners, darunter die Zeiträume und die Kacheln für Partner und Klicks" },
      },
      {
        name: "„Partner name“ und E-Mail ausfüllen",
        text: "Tragen Sie bei „Partner name“ den Namen und bei „Email“ die E-Mail-Adresse ein. Nehmen Sie den vollen Namen, dann bleibt die Liste auch mit mehreren Partnern übersichtlich.",
        image: { src: shot("add-a-new-partner-name-and-email"), alt: "Englisches Formular für einen neuen Partner mit den golden umrandeten Feldern für Name und E-Mail, darunter Telefon und die Provisionssätze" },
      },
      {
        name: "Die „Commission (%)“ wählen",
        text: "Tippen Sie auf 5 %, 10 %, 15 % oder 20 % oder tragen Sie im Feld darunter einen anderen Wert ein. Es ist ein Prozentsatz vom Wert der Buchungen über den Link, wählen Sie also den Satz, den Sie beide vereinbart haben.",
        image: { src: shot("choose-commission-percentage"), alt: "Englisches Provisionsfeld mit den Sätzen 5, 10, 15 und 20 Prozent, 10 Prozent ausgewählt, und dem Beispiel einer Buchung über 50 Euro mit 5 Euro Provision" },
      },
      {
        name: "Auf Wunsch einen Link-Code festlegen, dann „Save“ antippen",
        text: "Sie können einen eigenen, leicht merkbaren Link-Code wählen oder das Feld für einen zufälligen Code leer lassen. Im Feld „Note“ halten Sie Ihre Absprache fest, etwa wann die Provision gezahlt wird. Tippen Sie dann auf „Save“.",
        image: { src: shot("set-link-code-for-partner"), alt: "Das golden umrandete englische Feld für den Link-Code mit CAMILLE10 und dem Hinweis zu Großbuchstaben und Ziffern, darunter das Notizfeld und die Schaltfläche zum Speichern" },
      },
      {
        name: "Link kopieren oder QR-Code für den Partner herunterladen",
        text: "Tippen Sie unter „Your partners“ auf das Kopiersymbol, um den eigenen Link des Partners zu bekommen und ihm zu schicken. Tippen Sie auf das QR-Symbol, wenn er einen Code für Flyer oder Visitenkarten braucht.",
        image: { src: shot("copy-partner-link"), alt: "Englische Partnerkarte unter der Partnerliste mit dem golden umrandeten Kopiersymbol neben dem persönlichen Link des Partners" },
      },
      {
        name: "Ergebnisse verfolgen und Zahlungen eintragen",
        text: "Jedes Mal, wenn eine Kundin über den Link bucht, erfasst VaraaAi für jeden Partner Klicks, Buchungen, Umsatz und offene Provision. Sie zahlen selbst. Nach der Zahlung tragen Sie sie mit „Record payment“ ein.",
        image: { src: shot("results-for-each-partner"), alt: "Englische Partnerkarte mit den golden umrandeten Kacheln für Klicks, Buchungen, Umsatz und Provision, darunter das Feld für den offenen Betrag" },
      },
    ],
  },
  faq: [
    {
      q: "Woher weiß das System, welcher Partner eine Kundin vermittelt hat?",
      a: "Jeder Partner hat einen eigenen Link und QR-Code. Eine Buchung über diesen Link wird dem Partner gutgeschrieben, samt Provision.",
    },
    {
      q: "Wer zahlt die Provision an die Partner des Salons?",
      a: "Die Salonbetreiberin oder der Salonbetreiber. VaraaAi verfolgt und berechnet die Provision nur. Tragen Sie die Zahlung danach ein, damit Ihre Unterlagen stimmen; wie Provisionen steuerlich zu behandeln sind, klären Sie mit Ihrem Steuerberater.",
    },
    {
      q: "Worauf wird die Provision eines Partners berechnet?",
      a: "Auf den Wert der Buchungen über den Link des Partners. Sie wählen 5 %, 10 %, 15 %, 20 % oder einen eigenen Wert. Das Beispiel auf dem Bildschirm: eine Buchung über 50,00 € bei 10 % ergibt 5,00 € Provision.",
    },
    {
      q: "Wer kann Empfehlungspartner eines Salons sein?",
      a: "Mitarbeiter, Bekannte oder Stammkunden. Sie legen sie im „Affiliate-Marketing“ als Partner an, und jede Person bekommt einen eigenen Link.",
    },
    {
      q: "Wie bringe ich den Link eines Partners auf einen Flyer?",
      a: "Mit dem QR-Code des Partners. Tippen Sie unter „Your partners“ auf das QR-Symbol, laden Sie den Code herunter und drucken Sie ihn auf Flyer oder Visitenkarten. Ein Scan öffnet die Buchungsseite des Salons.",
    },
    {
      q: "Kann ich jedem Partner einen leicht merkbaren Link-Code geben?",
      a: "Ja. Das Feld „Link code (optional)“ nimmt Großbuchstaben und Ziffern an, 3–20 Zeichen. Bleibt es leer, wird ein zufälliger Code erzeugt.",
    },
  ],
  related: ["khach-dan-khach", "tong-quan", "chia-se-link", "poster-qr"],
};

export default article;
