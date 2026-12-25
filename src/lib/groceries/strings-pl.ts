// The grocery guide in Polish (strings.ts has the other languages).
import { plCount } from "@/lib/restaurants/strings";
import type { ShopStrings } from "./strings";

const shops = (n: number) => `${n} ${plCount(n, "sklep", "sklepy", "sklepów")}`;
const asianShops = (n: number) => `${n} ${plCount(n, "sklep z azjatycką żywnością", "sklepy z azjatycką żywnością", "sklepów z azjatycką żywnością")}`;

export const pl: ShopStrings = {
  hoursCentre: "Ze strony centrum handlowego lub targu, niepotwierdzone ze sklepem.",
  bySuburb: "Przeglądaj według dzielnic", suburb: "Dzielnica", allSuburbs: "Wszystkie dzielnice", otherSuburbs: "Sklepy w innych dzielnicach", loading: "Wczytywanie listy…",
  home: "Strona główna",
  hub: "Sklepy azjatyckie",
  title: (where) => `Sklepy azjatyckie ${where}`,
  stores: shops,
  intro: (n, c) => `${asianShops(n)}, ${c} ${plCount(c, "miejscowość", "miejscowości", "miejscowości")}. Znajdź świeże zioła, sos rybny, ryż i makaron ryżowy, sprawdź, który sklep jest teraz otwarty i jak do niego dojechać.`,
  cityIntro: (n, first) => `${asianShops(n)}, między innymi ${first}. Godziny otwarcia, asortyment, mapa i dojazd.`,
  need: "Czego szukasz?", needNote: "Filtr pokazuje tylko sklepy, o których asortymencie mamy informacje. Inne też mogą mieć ten produkt.",
  near: "Blisko mnie", openNow: "Teraz otwarte", delivers: "Dostawa lub sklep online", search: "Szukaj sklepu lub produktu",
  country: "Produkty z kraju", allCountries: "Produkty ze wszystkich krajów", city: "Miejscowość", allCities: "Wszystkie miejscowości",
  map: "Pokaż mapę", list: "Pokaż listę", more: "Pokaż więcej", none: "Brak pasujących sklepów. Spróbuj usunąć któryś filtr.", clear: "Wyczyść filtry",
  geoFailed: "Nie udało się ustalić położenia. Zezwól tej stronie na lokalizację i spróbuj ponownie.",
  details: "Zobacz sklep", checked: "Sprawdzone na stronie sklepu", byCity: "Wybierz miejscowość",
  restaurants: (where) => `Restauracje azjatyckie ${where}`, otherCountries: "Sklepy azjatyckie w innych krajach",
  markets: "Targowiska i centra handlowe", inMarket: "Sklepy spożywcze na miejscu", marketHours: "Godziny otwarcia",
  sundayTitle: "Czy sklepy są otwarte w niedziele?", sundayText: (where, dates) => `${where} większość sklepów jest w niedziele zamknięta. Najbliższe niedziele handlowe: ${dates}. Niektóre sklepy, zwłaszcza te, w których obsługuje sam właściciel, są otwarte także w inne niedziele.`,
  sundayRow: "Niedziele handlowe", sundayNote: (day) => `W pozostałe niedziele zamknięte. Najbliższa niedziela handlowa: ${day}.`,
  directions: "Dojazd", call: "Zadzwoń", website: "Strona internetowa", shopOnline: "Sklep online", facebook: "Facebook", instagram: "Instagram",
  hours: "Godziny otwarcia", hoursSite: (d) => `Według strony sklepu, sprawdzono ${d}.`, hoursOsm: "Według OpenStreetMap, niepotwierdzone przez sklep.", hoursSocial: "Według mediów społecznościowych sklepu, godziny mogły się zmienić. Zadzwoń przed wizytą.", hoursUnknown: "Nie znamy godzin otwarcia. Zadzwoń przed wizytą.", special: "Wyjątki", closedDay: "Zamknięte", holiday: "Święto: zapytaj sklep o godziny",
  facts: "W skrócie", phone: "Telefon", origin: "Produkty z krajów", goods: "W ofercie", delivery: "Dostawa", yes: "Tak", fresh: "Dostawa świeżych produktów", vietnamese: "Język wietnamski", vietnameseYes: "Obsługa po wietnamsku", vietnameseSite: "Strona po wietnamsku", approx: "Położenie na mapie jest przybliżone. Kieruj się adresem.", since: "Działa od roku",
  goodsTitle: "Co tu kupisz?", goodsNone: "Nie mamy jeszcze potwierdzonych informacji o asortymencie. Jeśli znasz ten sklep, podziel się tym z innymi.", goodsSource: "Według strony sklepu.", seen: "Widzieli to odwiedzający", seenOn: (d) => `Informacje od odwiedzających, zaktualizowane ${d}. Sklep ich nie potwierdził.`, seenFresh: (d) => `Dostawa świeżych produktów: ${d}`, seenVi: "Obsługa po wietnamsku",
  photos: "Zdjęcia", photoCredit: (h) => `Zdjęcia są wyświetlane bezpośrednio ze strony ${h} i należą do sklepu.`, chainPhotos: "Pokazują sieć i mogą pochodzić z innego sklepu.", photoAlt: (n, i) => `${n}, zdjęcie ${i} ze strony sklepu`, fbTitle: "Sklep na Facebooku",
  nearRestaurants: "Restauracje azjatyckie w pobliżu", nearStores: "Sklepy azjatyckie w pobliżu", otherStores: "Inne sklepy azjatyckie w pobliżu", away: (d) => `${d} stąd`, faq: "Częste pytania",
  checkedOn: (d) => `Sprawdzono na stronie sklepu ${d}.`, unchecked: (d) => `Niepotwierdzone przez sklep. Dane z ${d}. Zadzwoń przed wizytą.`, dataOn: (d) => `Dane zaktualizowano ${d}`, source: "Źródło", osm: "Dane © autorzy OpenStreetMap, licencja ODbL.",
  ownerTitle: "To Twój sklep?", ownerText: "Prześlij nam godziny otwarcia, asortyment, dni dostaw i zdjęcia. Bezpłatnie zaktualizujemy stronę albo usuniemy zdjęcia, jeśli wolisz.", ownerButton: "Jestem właścicielem",
  owner: { title: "Prześlij informacje o sklepie", name: "Imię i nazwisko", email: "E-mail", message: "Co poprawić lub dodać?", hint: "Na przykład godziny otwarcia, produkty, dni dostaw świeżych towarów, dostawa do domu, obsługa po wietnamsku", files: "Dodaj zdjęcia lub ulotkę", filesHint: "Do 5 plików JPG, PNG lub PDF", confirm: "Jestem właścicielem lub przedstawicielem sklepu i mam prawo użyć tych plików.", send: "Wyślij", sending: "Wysyłanie…", close: "Zamknij", remove: "Usuń", thanks: "Dziękujemy. Sprawdzimy informacje i odpowiemy e-mailem.", failed: "Nie udało się wysłać. Sprawdź pola i spróbuj ponownie.", badFile: "Nie można użyć tego pliku. Wybierz zdjęcie lub PDF do 4 MB." },
  tip: { button: "Tutaj można kupić…", title: "Jakie produkty tu widzisz?", pick: "Zaznacz produkty, które są w sklepie", fresh: "W jaki dzień przyjeżdżają świeże produkty?", freshAny: "Nie wiem", vietnamese: "Obsługa po wietnamsku", note: "Coś jeszcze? (opcjonalnie)", noteHint: "Na przykład kolendra wietnamska, pachnotka lub papier ryżowy. Nie podawaj nazwisk ani numerów telefonu.", empty: "Zaznacz co najmniej jedną pozycję lub napisz kilka słów.", send: "Wyślij", sending: "Wysyłanie…", close: "Zamknij", thanks: "Dziękujemy. Informacja pojawi się, gdy ją sprawdzimy.", failed: "Nie udało się wysłać. Spróbuj ponownie.", link: "W uwagach nie może być linków." },
  missing: { heading: "Brakuje jakiegoś sklepu?", text: "Podaj nam nazwę i adres. Sprawdzimy sklep i dodamy go do mapy.", button: "Dodaj brakujący sklep", title: "Dodaj brakujący sklep", store: "Nazwa sklepu", address: "Adres lub miejscowość", link: "Strona lub Facebook (opcjonalnie)", more: "Co sprzedaje? (opcjonalnie)", email: "Twój e-mail (opcjonalnie)", emailHint: "Użyjemy go tylko, gdy będziemy mieć pytanie.", send: "Wyślij", sending: "Wysyłanie…", close: "Zamknij", thanks: "Dziękujemy. Sprawdzimy ten sklep.", failed: "Nie udało się wysłać. Sprawdź pola i spróbuj ponownie." },
};
