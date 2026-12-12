// Like, share and save on directory salons, and the /saved page.
const STRINGS = {
  vi: {
    like: "Thích",
    liked: "Đã thích",
    share: "Chia sẻ",
    copied: "Đã chép link",
    save: "Lưu tiệm",
    saved: "Đã lưu",
    seeSaved: "Xem tiệm đã lưu",
    title: "Tiệm đã lưu",
    hint: "Danh sách này được lưu trên thiết bị bạn đang dùng.",
    empty: "Bạn chưa lưu tiệm nào. Mở trang của một tiệm rồi bấm “Lưu tiệm”.",
    find: "Tìm tiệm",
    remove: "Bỏ lưu",
  },
  en: {
    like: "Like",
    liked: "Liked",
    share: "Share",
    copied: "Link copied",
    save: "Save",
    saved: "Saved",
    seeSaved: "See saved salons",
    title: "Saved salons",
    hint: "This list is kept on the device you are using.",
    empty: "You haven't saved any salons yet. Open a salon's page and tap “Save”.",
    find: "Find a salon",
    remove: "Remove",
  },
  fi: {
    like: "Tykkää",
    liked: "Tykätty",
    share: "Jaa",
    copied: "Linkki kopioitu",
    save: "Tallenna",
    saved: "Tallennettu",
    seeSaved: "Näytä tallennetut salongit",
    title: "Tallennetut salongit",
    hint: "Lista säilyy käyttämälläsi laitteella.",
    empty: "Et ole vielä tallentanut salonkeja. Avaa salongin sivu ja paina ”Tallenna”.",
    find: "Etsi salonki",
    remove: "Poista",
  },
  de: {
    like: "Gefällt mir",
    liked: "Gefällt mir",
    share: "Teilen",
    copied: "Link kopiert",
    save: "Merken",
    saved: "Gemerkt",
    seeSaved: "Gemerkte Salons ansehen",
    title: "Gemerkte Salons",
    hint: "Diese Liste wird auf dem Gerät gespeichert, das Sie gerade nutzen.",
    empty: "Sie haben noch keinen Salon gemerkt. Öffnen Sie die Seite eines Salons und tippen Sie auf „Merken“.",
    find: "Salon suchen",
    remove: "Entfernen",
  },
  pl: {
    like: "Lubię to",
    liked: "Polubione",
    share: "Udostępnij",
    copied: "Skopiowano link",
    save: "Zapisz",
    saved: "Zapisane",
    seeSaved: "Zobacz zapisane salony",
    title: "Zapisane salony",
    hint: "Ta lista jest przechowywana na urządzeniu, z którego korzystasz.",
    empty: "Nie masz jeszcze zapisanych salonów. Otwórz stronę salonu i dotknij „Zapisz”.",
    find: "Znajdź salon",
    remove: "Usuń",
  },
};

/** The directory exists in these languages; the rest of the site's languages read English. */
export function savedLang(locale: string): keyof typeof STRINGS {
  return locale in STRINGS ? (locale as keyof typeof STRINGS) : "en";
}

export function savedStrings(locale: string) {
  return STRINGS[savedLang(locale)];
}
