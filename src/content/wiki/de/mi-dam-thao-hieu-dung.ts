import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-dam-thao-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "wimpernverlaengerung-auffuellen-was-wird-entfernt",
  lesson: "mi-dam-thao-hieu-dung",
  category: "lash",
  title: "Wimpernverlängerung auffüllen: was beim Refill herunterkommt, warum Extensions nie gezupft werden und wann alles runter muss",
  metaTitle: "Wimpernverlängerung auffüllen: was beim Refill passiert",
  metaDescription:
    "Wimpernverlängerung auffüllen meist nach 2–3 Wochen: warum ein Set licht wird, was beim Refill herunterkommt, warum nie ziehen und wann alles runter muss.",
  keyword: "Wimpernverlängerung auffüllen",
  keywords: [
    "Wimpern Refill",
    "herausgewachsene Wimpern entfernen",
    "Wimpernverlängerung mit Öl entfernen",
    "Wimpern Remover Creme oder Gel",
    "Wimpernverlängerung komplett entfernen wann",
    "Wimpernverlängerung fällt auf einer Seite aus",
    "Wimpern nach dem Entfernen licht",
  ],
  excerpt: "Kundinnen kommen meist nach 2–3 Wochen wieder. Warum ein Set licht wird, welche Extensions beim Auffüllen herunterkommen, warum keine gezupft wird und wann alles runter muss.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-mi-chuan-bi-kem-thao-mi-ben-cua-so-studio"),
    alt: "Eine Wimpernstylistin mit hohem Dutt, cremefarbenem Oberteil und schwarzen Handschuhen sitzt an einem Marmortisch und nimmt mit einem winzigen Pinsel rosa Creme-Remover aus einem kleinen Tiegel",
  },
  takeaways: [
    "Eine Wimpernverlängerung wird meist nach etwa **2–3 Wochen** aufgefüllt, je nachdem, wie schnell die Wimpern der Kundin ausfallen und wie sie sie zu Hause pflegt.",
    "Beim Auffüllen kommen drei Arten herunter: **herausgewachsene Extensions**, Verklebungen und lose sitzende. Saubere Extensions, die noch nah am Lid sitzen, bleiben.",
    "**Nie ziehen, zupfen oder abknibbeln:** Wer an der Extension zieht, reißt die Naturwimper mit aus dem Follikel.",
    "Zum Entfernen wird die Verbindung mit einem professionellen Remover gelöst und die Extension abgestreift. Kein Öl am Auge, es sei denn, der Produkthersteller sagt es ausdrücklich.",
    "Remover darf nie ins Auge gelangen. Spürt die Kundin ein Brennen, sofort aufhören und den Remover abwischen.",
  ],
  intro: [
    "Eine Wimpernverlängerung auffüllen gehört zum Alltag jeder Wimpernstylistin, und die erste Frage der Kundin nach dem Set lautet fast immer: Wann muss ich wiederkommen? Meist nach etwa 2–3 Wochen. Diese Zahl ergibt sich aus dem Lebenszyklus der Naturwimper. Wer ihn versteht, weiß auch, welche Extensions beim Auffüllen herunterkommen, warum eine Extension nie gezogen wird und wann es besser ist, das ganze Set zu entfernen, statt weiter aufzufüllen.",
    "Dieser Artikel folgt der Lektion „Refills and removal: understand them so natural lashes stay healthy“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Ein schönes Set zu kleben ist das eine; die Naturwimpern einer Kundin über Monate und Jahre gesund zu halten, ist etwas anderes, und das hängt zum großen Teil davon ab, wie Sie auffüllen und entfernen. Am Ende können Sie all das Ihren Kundinnen in eigenen Worten erklären.",
  ],
  sections: [
    {
      id: "warum-auffuellen",
      title: "Warum eine Wimpernverlängerung aufgefüllt werden muss",
      blocks: [
        { p: "Das Auffüllen, oft auch Refill genannt, ist der Termin zwischen zwei Neusets: Die Wimpernstylistin entfernt Extensions, die nicht mehr da sitzen, wo sie sollen, und setzt neue dort, wo der Kranz licht geworden ist. Vom Tag des Sets an passieren am Lid der Kundin drei Dinge gleichzeitig:" },
        {
          ul: [
            "Jeden Tag fallen im Rahmen ihres Zyklus einige Naturwimpern aus, und ihre Extensions gehen mit.",
            "Andere Wimpern wachsen weiter, die Klebestelle wandert vom Lid weg.",
            "Neue Babywimpern wachsen nach, noch ohne Extension.",
          ],
        },
        { p: "Nach etwa **2–3 Wochen** wirkt das Set lichter, mit Lücken und ein paar herausgewachsenen Wimpern, die abstehen. Dann braucht die Kundin einen Auffülltermin. Der Abstand ist von Person zu Person verschieden, je nachdem, wie schnell die Wimpern ausfallen und wie sie gepflegt werden. Den Wimpernzyklus erklärt der Artikel [Was sind Classic Wimpern](lesson:mi-classic-hieu-dung) genauer; was Sie Kundinnen dazu sagen, steht im Ratgeber [Wimpern auffüllen: wie oft](lesson:dam-mi-mong-dung-hen)." },
        { img: { src: img("bo-mi-noi-sau-ba-tuan-can-dam-lai"), alt: "Nahaufnahme eines geschlossenen Auges auf weißem Pad mit einem etwa drei Wochen alten Wimpernset, der Kranz lichter, einige herausgewachsene Extensions stehen ab und kreuzen sich", caption: "Ein Set nach etwa drei Wochen: lichter, mit Lücken und einigen abstehenden, herausgewachsenen Wimpern." } },
        { h3: "Zu lange gewartet ist kein Auffüllen mehr" },
        { p: "Wartet eine Kundin zu lange, sind zu wenige Extensions übrig, viele sind lang herausgewachsen und verdreht, und aus dem Auffüllen wird fast ein Neuset. Jedes Studio legt selbst fest, wie lange ein Abstand noch als Auffüllen gilt. Am einfachsten kommen Kundinnen pünktlich wieder, wenn der Auffülltermin gleich nach dem Set gebucht wird." },
      ],
    },
    {
      id: "set-lesen",
      title: "Warum Extensions ausfallen: das Set beim Auffüllen lesen",
      blocks: [
        { p: "Jedes Auffüllen ist eine Gelegenheit, die Wimpern wie ein Tagebuch zu lesen. Wo Extensions verloren gingen, verrät, wie die Kundin in den letzten Wochen mit ihrem Set gelebt hat." },
        {
          table: {
            head: ["Wo die Wimpern fehlen", "Häufige Ursache"],
            rows: [
              ["Vor allem an einem Auge", "Die Kundin schläft auf dieser Seite"],
              ["Eine ganze Stelle im äußeren Augenwinkel", "Möglicherweise Reiben oder ein ölhaltiger Make-up-Entferner"],
              ["Gleichmäßig überall", "Kleber, Luftfeuchtigkeit im Raum und die Reinigung beim letzten Termin prüfen"],
            ],
          },
        },
        { p: "Fragen Sie die Kundin, sehen Sie genau hin und schreiben Sie es auf. Wer die Ursache findet, hat beim nächsten Mal eine bessere Haltbarkeit." },
        { img: { src: img("tho-mi-ghi-ly-do-rung-mi-vao-ho-so-khach"), alt: "Eine Wimpernstylistin sitzt an einem Marmortisch am Fenster und tippt Notizen in ein Tablet, neben ihr eine Tasse Tee und eine Vase mit weißen Blumen", caption: "Die Ursache für ausgefallene Wimpern nach jedem Auffüllen notieren." } },
        { note: "Notieren Sie jede Ursache für Wimpernverlust in den internen Notizen im [Kundenprofil](lesson:khach-hang) in VaraaAi. Wer das nächste Auffüllen macht, weiß dann, worauf zu achten ist.", kind: "tip", title: "Das Logbuch des Studios" },
      ],
    },
    {
      id: "was-herunterkommt",
      title: "Beim Auffüllen: was herunterkommt und was bleibt",
      blocks: [
        {
          table: {
            head: ["Extension", "Erkennungszeichen", "Vorgehen"],
            rows: [
              ["Herausgewachsen", "Die Klebestelle sitzt weit vom Lid entfernt; die Extension hat sich zur Seite gedreht, steht ab oder kreuzt die Nachbarwimper", "Entfernen"],
              ["Verklebt", "Zwei Wimpern zusammengeklebt", "Entfernen"],
              ["Lose", "Sitzt nicht fest", "Entfernen"],
              ["Noch sauber", "Nah am Lid, in der richtigen Richtung", "Bleibt"],
            ],
          },
        },
        { p: "Eine herausgewachsene Extension, die bleibt, sieht unschön aus. Ihr Gewicht hängt an der Spitze der Naturwimper, zieht und verdreht sie. Wie einzelne Extensions mit einem Tupfer Creme-Remover entfernt werden, zeigt die Praxisanleitung [Wimpernverlängerung entfernen und auffüllen](lesson:mi-dam-thao)." },
      ],
    },
    {
      id: "nie-ziehen",
      title: "Warum Extensions nie gezogen, gezupft oder zu Hause entfernt werden",
      blocks: [
        { p: "Das ist der wichtigste Punkt der ganzen Lektion. Der Kleber hält die Extension fest an der Naturwimper; wer an der Extension zieht, reißt die Naturwimper vor ihrer Zeit aus dem Follikel. Passiert das immer wieder, werden die Follikel geschädigt: Die Wimpern wachsen lichter und schwächer nach, manchmal gar nicht mehr." },
        { img: { src: img("thoi-quen-sai-tu-but-mi-noi-o-nha"), alt: "Eine blonde Kundin schaut stirnrunzelnd in einen Spiegel und zieht mit bloßem Daumen und Zeigefinger an den Extensions eines Auges", caption: "Beispiel für eine schlechte Angewohnheit: Extensions zu Hause abzupfen. Stört eine Wimper, ins Studio kommen." } },
        { p: "Kundinnen, die zu Hause an ihren Wimpern zupfen, richten denselben Schaden an. Sagen Sie es ihnen sehr deutlich: Auch wenn eine Wimper stört, nicht selbst entfernen, sondern ins Studio kommen. Ein richtiges Entfernen dauert nur kurz; ein falsches zu Hause kann eine ganze Reihe Naturwimpern kosten." },
        { h3: "Wimpernverlängerung mit Öl entfernen: warum nicht" },
        { p: "Manche lösen den Kleber am Auge mit Öl, etwa mit einem ölhaltigen Make-up-Entferner. Tun Sie das nicht, es sei denn, der Produkthersteller sagt es ausdrücklich. Öl schwächt den Kleber ungleichmäßig und lässt sich schlecht kontrollieren, es gelangt leicht ins Auge und hinterlässt einen Film, auf dem das nächste Set schlecht haftet." },
        { img: { src: img("dau-tay-trang-va-sua-rua-mat-tao-bot"), alt: "Eine Hand drückt auf den Pumpspender einer bernsteinfarbenen Flasche Reinigungsöl auf einer Marmorablage, daneben ein ölgetränktes Wattepad und eine Flasche Reinigungsschaum", caption: "Reinigungsöl ist kein Wimpern-Remover. Täglich an den Augen verwendet, kann es Extensions außerdem früh lösen." } },
        { p: "Richtig ist nur ein Weg: die Verbindung mit einem professionellen Wimpern-Remover lösen und die Extension dann sanft abstreifen." },
      ],
    },
    {
      id: "remover",
      title: "Wimpern-Remover als Creme, Gel oder Flüssigkeit",
      blocks: [
        {
          table: {
            head: ["Art", "Verhalten am Auge"],
            rows: [
              ["Creme und Gel", "Dick, bleiben dort, wo Sie sie auftragen, und sind deshalb leichter zu kontrollieren"],
              ["Flüssig", "Läuft leichter, verlangt große Vorsicht"],
            ],
          },
        },
        { img: { src: img("chat-thao-mi-dang-kem-gel-va-long"), alt: "Ein Marmortablett mit Goldrand, darauf ein Tiegel rosa Creme-Remover, ein Tiegel klares Gel, eine kleine Pipettenflasche, Wattestäbchen und eine Pinzette", caption: "Wimpern-Remover als Creme, Gel und Flüssigkeit, dazu Einweg-Wattestäbchen." } },
        { p: "Ganz gleich, welche Art: Menge, Einwirkzeit und womit abgewischt wird, richten sich nach der Anleitung des Herstellers. Dieser Artikel nennt keine Einwirkzeit, denn jedes Produkt ist anders." },
        { note: "Remover darf nie ins Auge gelangen, ohne Ausnahme. Die Kundin hält die Augen während des ganzen Entfernens fest geschlossen. Spürt sie ein Brennen, hören Sie sofort auf, wischen den Remover ab und gehen vor wie im Artikel [Erste Hilfe im Kosmetikstudio](lesson:xu-ly-su-co).", kind: "warn", title: "Die Regel für Remover" },
      ],
    },
    {
      id: "komplett-entfernen",
      title: "Wann eine Wimpernverlängerung komplett entfernt wird",
      blocks: [
        {
          ul: [
            "Die Haltbarkeit ist schlecht, die Wimpern fallen fleckig aus, und auch nach mehreren Auffüllterminen sieht es nicht gut aus.",
            "Die Kundin möchte ihren Wimpern eine Pause gönnen oder keine Extensions mehr tragen.",
            "Die Kundin reagiert nach der Behandlung: rote, geschwollene oder juckende Augen. Alles entfernen und ihr raten, ärztlichen Rat einzuholen.",
            "Nach vielen Auffüllterminen in Folge ist das Set unordentlich und ungleichmäßig geworden. Entfernen und neu anfangen ist besser, als noch ein Auffüllen zu erzwingen.",
          ],
        },
        { p: "Anzeichen einer Kleberallergie und das Vorgehen stehen im Artikel zu [Allergien und Chemikalien](lesson:di-ung-hoa-chat)." },
        { h3: "Nach dem Entfernen wirken die Naturwimpern lichter als in Erinnerung" },
        { p: "Ist das Set herunter, wirken die Naturwimpern meist lichter und kürzer, als die Kundin sie in Erinnerung hat. Das liegt nicht daran, dass das Entfernen ihnen geschadet hätte: Sie hat sich an den Anblick der Extensions gewöhnt. Sagen Sie es ihr vorher behutsam, damit sie vor dem Spiegel nicht erschrickt." },
        { p: "Zwei Dinge tun Sie nie: ein Set halb entfernen und so lassen, oder der Kundin raten, die Wimpern zu Hause mit Öl oder den Fingern abzunehmen. Möchte sie sie loswerden, bitten Sie sie ins Studio." },
      ],
    },
    {
      id: "haltbarkeit",
      title: "Was Sie Kundinnen sagen, damit die Extensions länger halten",
      blocks: [
        { p: "Der meiste frühe Wimpernverlust kommt von Gewohnheiten zu Hause. Eine Kundin, die ihre Wimpern gut pflegt, hat leichtere Auffülltermine und gesündere Naturwimpern." },
        {
          ul: [
            "Nicht reiben, nicht an den Extensions zupfen.",
            "Ölfreie Produkte rund um die Augen.",
            "Die Wimpern sanft waschen und täglich mit einem sauberen Bürstchen bürsten.",
            "Keine Wimpernzange und keine wasserfeste Mascara, denn die lässt sich sehr schwer entfernen.",
            "Auf dem Rücken oder leicht seitlich schlafen, nicht mit dem Gesicht im Kissen.",
          ],
        },
        { img: { src: img("chai-mi-noi-moi-ngay-bang-choi-sach"), alt: "Eine blonde Kundin in cremefarbenem Seidenmantel steht in einem Marmorbad und bürstet ihre Extensions mit einem sauberen Wimpernbürstchen", caption: "Die Wimpern täglich mit einem sauberen Bürstchen bürsten." } },
        { img: { src: img("ngu-nam-ngua-de-giu-mi-noi"), alt: "Eine Frau schläft mit geschlossenen Augen auf dem Rücken auf einem champagnerfarbenen Seidenkissen, ihre Extensions liegen frei, daneben eine Schlafmaske aus Seide", caption: "Auf dem Rücken schlafen: So werden die Wimpern nicht ins Kissen gedrückt." } },
        { p: "Bevor die Kundin geht, buchen Sie in VaraaAi ihren nächsten [Auffülltermin](lesson:lich-hen). Die Pflegehinweise lassen sich ihr zusätzlich als [Nachricht](lesson:tin-nhan-ai) schicken, damit sie sie bei Bedarf nachlesen kann." },
        { note: "Die Abstände zum Auffüllen sind übliche Spannen und unterscheiden sich von Kundin zu Kundin. Art, Menge und Einwirkzeit des Removers richten sich immer nach der Anleitung des Herstellers. Bei einer Reaktion raten Sie der Kundin, ärztlichen Rat einzuholen. Die Vorschriften für Kosmetikbehandlungen und -produkte unterscheiden sich von Land zu Land; informieren Sie sich, was dort gilt, wo Sie arbeiten. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung oder Zulassung.", kind: "info", title: "Hinweis" },
      ],
    },
  ],
  faq: [
    {
      q: "Wie oft muss eine Wimpernverlängerung aufgefüllt werden?",
      a: "Meist nach etwa 2–3 Wochen, je nachdem, wie schnell die Wimpern einer Kundin ausfallen und wie sie sie zu Hause pflegt. Wird zu lange gewartet, sind zu wenige Extensions übrig, viele sind herausgewachsen und verdreht, und das Auffüllen wird fast zum Neuset. Jedes Studio legt selbst fest, wie lange ein Abstand noch als Auffüllen gilt.",
    },
    {
      q: "Welche Extensions werden beim Auffüllen entfernt?",
      a: "Herausgewachsene Extensions, deren Klebestelle weit vom Lid sitzt oder die sich verdreht haben, abstehen oder die Nachbarwimper kreuzen, außerdem Verklebungen und lose sitzende Extensions. Saubere Extensions nah am Lid bleiben. Entfernt wird mit einem professionellen Remover, nie durch Ziehen.",
    },
    {
      q: "Kann man eine Wimpernverlängerung mit Kokosöl oder Reinigungsöl entfernen?",
      a: "Öl sollte am Auge nicht verwendet werden, um Wimpernkleber zu lösen, es sei denn, der Produkthersteller sagt es ausdrücklich. Es schwächt den Kleber ungleichmäßig, lässt sich schlecht kontrollieren, gelangt leicht ins Auge und hinterlässt einen Film, auf dem das nächste Set schlecht haftet.",
    },
    {
      q: "Schadet das Entfernen einer Wimpernverlängerung den Naturwimpern?",
      a: "Beim richtigen Entfernen wird der Kleber zuerst gelöst, sodass die Extension von der Naturwimper gleitet, und nichts wird gezogen. Danach wirken die Naturwimpern oft lichter und kürzer, als die Kundin sie in Erinnerung hat, weil sie sich an die Extensions gewöhnt hat. Geschädigt werden Naturwimpern, wenn Extensions gezogen, gezupft oder abgeknibbelt werden.",
    },
    {
      q: "Wann sollte eine Wimpernverlängerung komplett entfernt statt aufgefüllt werden?",
      a: "Wenn die Haltbarkeit schlecht ist und auch Auffüllen nicht mehr gut aussieht, wenn die Kundin eine Pause möchte, wenn das Set nach vielen Auffüllterminen in Folge unordentlich und ungleichmäßig geworden ist oder wenn sie mit roten, geschwollenen oder juckenden Augen reagiert. Bei einer Reaktion kommt alles herunter, und sie sollte ärztlichen Rat einholen.",
    },
    {
      q: "Warum fallen die Extensions an einem Auge mehr aus?",
      a: "Meist, weil die Kundin auf dieser Seite schläft. Fehlt eine ganze Stelle im äußeren Augenwinkel, kann das von Reiben oder einem ölhaltigen Make-up-Entferner kommen. Ist der Verlust überall gleichmäßig, sollte die Wimpernstylistin Kleber, Luftfeuchtigkeit im Raum und die Reinigung beim letzten Termin prüfen.",
    },
  ],
  related: ["mi-dam-thao", "mi-classic-hieu-dung", "mi-chuan-bi-hieu-dung", "lash-lift-hieu-dung"],
};

export default article;
