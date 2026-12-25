// The grocery guide in German (strings.ts has the other languages).
import type { ShopStrings } from "./strings";

const shops = (n: number) => (n === 1 ? "1 Laden" : `${n} Läden`);
const asianShops = (n: number) => (n === 1 ? "1 Laden für asiatische Lebensmittel" : `${n} Läden für asiatische Lebensmittel`);

export const de: ShopStrings = {
  hoursCentre: "Von der Seite des Einkaufszentrums oder Marktes, nicht vom Laden bestätigt.",
  bySuburb: "Nach Stadtteil", suburb: "Stadtteil", allSuburbs: "Alle Stadtteile", otherSuburbs: "Läden in anderen Stadtteilen", loading: "Liste wird geladen…",
  home: "Startseite",
  hub: "Asiamärkte",
  title: (where) => `Asiamärkte ${where}`,
  stores: shops,
  intro: (n, c) => `${asianShops(n)} in ${c} Orten. Finden Sie frische Kräuter, Fischsauce, Reis und Reisnudeln und sehen Sie, welcher Laden jetzt geöffnet hat und wie Sie hinkommen.`,
  cityIntro: (n, first) => `${asianShops(n)}, darunter ${first}. Öffnungszeiten, Sortiment, Karte und Anfahrt.`,
  need: "Was brauchen Sie?", needNote: "Der Filter zeigt nur Läden, über deren Sortiment wir etwas wissen. Andere führen das Produkt vielleicht auch.",
  near: "In meiner Nähe", openNow: "Jetzt geöffnet", delivers: "Lieferung oder Onlineshop", search: "Laden oder Produkt suchen",
  country: "Waren aus", allCountries: "Waren aus allen Ländern", city: "Ort", allCities: "Alle Orte",
  map: "Karte zeigen", list: "Liste zeigen", more: "Mehr anzeigen", none: "Kein passender Laden gefunden. Entfernen Sie einen Filter.", clear: "Filter löschen",
  geoFailed: "Ihr Standort ließ sich nicht ermitteln. Erlauben Sie dieser Seite den Standort und versuchen Sie es noch einmal.",
  details: "Laden ansehen", checked: "Mit der Seite des Ladens abgeglichen", byCity: "Nach Ort suchen",
  restaurants: (where) => `Asiatische Restaurants ${where}`, otherCountries: "Asiamärkte in anderen Ländern",
  markets: "Märkte und Großhandelszentren", inMarket: "Lebensmittelläden auf dem Gelände", marketHours: "Öffnungszeiten des Marktes",
  sundayTitle: "Haben Asiamärkte sonntags geöffnet?", sundayText: (where, dates) => `${where} bleiben die meisten Läden sonntags geschlossen. Die nächsten verkaufsoffenen Sonntage: ${dates}.`,
  sundayRow: "Verkaufsoffene Sonntage", sundayNote: (day) => `An anderen Sonntagen geschlossen. Nächster verkaufsoffener Sonntag: ${day}.`,
  directions: "Route", call: "Anrufen", website: "Website", shopOnline: "Onlineshop", facebook: "Facebook", instagram: "Instagram",
  hours: "Öffnungszeiten", hoursSite: (d) => `Laut Seite des Ladens, geprüft am ${d}.`, hoursOsm: "Laut OpenStreetMap, vom Laden nicht bestätigt.", hoursSocial: "Laut Facebook- oder Instagram-Seite des Ladens. Rufen Sie zur Sicherheit vorher an.", hoursUnknown: "Die Öffnungszeiten kennen wir nicht. Rufen Sie vor dem Besuch an.", special: "Ausnahmen", closedDay: "Geschlossen", holiday: "Feiertag: Bitte beim Laden nachfragen",
  facts: "Auf einen Blick", phone: "Telefon", origin: "Waren aus", goods: "Im Sortiment", delivery: "Lieferung", yes: "Ja", fresh: "Frische Ware kommt", vietnamese: "Vietnamesisch", vietnameseYes: "Beratung auf Vietnamesisch", vietnameseSite: "Website auf Vietnamesisch", approx: "Die Position auf der Karte ist ungefähr. Richten Sie sich nach der Adresse.", since: "Besteht seit",
  goodsTitle: "Was gibt es hier?", goodsNone: "Zum Sortiment haben wir noch keine bestätigten Angaben. Wenn Sie schon hier waren, sagen Sie es anderen weiter.", goodsSource: "Laut Seite des Ladens.", seen: "Von Besuchern gesehen", seenOn: (d) => `Hinweise von Besuchern, aktualisiert am ${d}. Vom Laden nicht bestätigt.`, seenFresh: (d) => `Frische Ware kommt: ${d}`, seenVi: "Beratung auf Vietnamesisch",
  photos: "Bilder", photoCredit: (h) => `Die Bilder werden direkt von ${h} geladen und gehören dem Laden.`, chainPhotos: "Sie zeigen die Kette und stammen vielleicht aus einer anderen Filiale.", photoAlt: (n, i) => `${n}, Bild ${i} von der Website des Ladens`, fbTitle: "Der Laden auf Facebook",
  nearRestaurants: "Asiatische Restaurants in der Nähe", nearStores: "Asiamärkte in der Nähe", otherStores: "Weitere Asiamärkte in der Nähe", away: (d) => `${d} entfernt`, faq: "Häufige Fragen",
  checkedOn: (d) => `Mit der Seite des Ladens abgeglichen am ${d}.`, unchecked: (d) => `Vom Laden nicht bestätigt. Daten vom ${d}. Rufen Sie vor dem Besuch an.`, dataOn: (d) => `Daten vom ${d}`, source: "Quelle", osm: "Daten © OpenStreetMap-Mitwirkende, ODbL-Lizenz.",
  ownerTitle: "Ist das Ihr Laden?", ownerText: "Schicken Sie uns Öffnungszeiten, Sortiment, Liefertage und Bilder. Wir aktualisieren die Seite kostenlos und entfernen auf Wunsch Angaben.", ownerButton: "Ich bin Inhaber oder Inhaberin",
  owner: { title: "Angaben zum Laden senden", name: "Ihr Name", email: "E-Mail", message: "Was sollen wir ändern oder ergänzen?", hint: "Zum Beispiel Öffnungszeiten, Produkte, Liefertage für frische Ware, Lieferung nach Hause, Beratung auf Vietnamesisch", files: "Bilder oder Prospekt hinzufügen", filesHint: "Bis zu 5 Dateien (JPG, PNG oder PDF)", confirm: "Mir gehört der Laden oder ich vertrete ihn, und ich darf diese Dateien verwenden.", send: "Senden", sending: "Wird gesendet…", close: "Schließen", remove: "Entfernen", thanks: "Danke. Wir prüfen die Angaben und antworten per E-Mail.", failed: "Senden hat nicht geklappt. Prüfen Sie die Felder und versuchen Sie es noch einmal.", badFile: "Diese Datei geht nicht. Wählen Sie ein Bild oder ein PDF unter 4 MB." },
  tip: { button: "Das gibt es hier…", title: "Was haben Sie hier gesehen?", pick: "Wählen Sie aus, was Sie gesehen haben", fresh: "An welchem Tag kommt frische Ware?", freshAny: "Weiß ich nicht", vietnamese: "Beratung auf Vietnamesisch", note: "Noch etwas? (freiwillig)", noteHint: "Zum Beispiel Vietnamesischer Koriander, Perilla oder Reispapier. Bitte keine Namen oder Telefonnummern.", empty: "Wählen Sie mindestens einen Punkt oder schreiben Sie ein paar Worte.", send: "Senden", sending: "Wird gesendet…", close: "Schließen", thanks: "Danke. Der Hinweis erscheint, sobald wir ihn geprüft haben.", failed: "Senden hat nicht geklappt. Versuchen Sie es noch einmal.", link: "Der Text darf keine Links enthalten." },
  missing: { heading: "Fehlt ein Laden?", text: "Nennen Sie uns Namen und Adresse. Wir prüfen den Laden und tragen ihn in die Karte ein.", button: "Laden melden", title: "Fehlenden Laden melden", store: "Name des Ladens", address: "Adresse oder Ort", link: "Website oder Facebook (freiwillig)", more: "Was wird verkauft? (freiwillig)", email: "Ihre E-Mail (freiwillig)", emailHint: "Nur für Rückfragen.", send: "Senden", sending: "Wird gesendet…", close: "Schließen", thanks: "Danke. Wir prüfen diesen Laden.", failed: "Senden hat nicht geklappt. Prüfen Sie die Felder und versuchen Sie es noch einmal." },
};
