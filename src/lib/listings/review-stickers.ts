/** The stickers of directory reviews (ListingReview.sticker). Keep the keys: they are stored. */
export const REVIEW_STICKERS = {
  love: { emoji: "😍", vi: "Mê luôn!", en: "Love it!", fi: "Ihana!", de: "Liebe ich!", pl: "Uwielbiam!", cs: "Miluju to!", th: "รักเลย!", ja: "最高!", fr: "J’adore !" },
  pretty: { emoji: "💅", vi: "Xinh xỉu!", en: "So pretty!", fi: "Upea!", de: "So schön!", pl: "Przepięknie!", cs: "Nádhera!", th: "สวยมาก!", ja: "かわいい!", fr: "Trop beau !" },
  top: { emoji: "🔥", vi: "Đỉnh quá!", en: "On fire!", fi: "Huippu!", de: "Der Hammer!", pl: "Rewelacja!", cs: "Paráda!", th: "สุดยอด!", ja: "すごい!", fr: "Au top !" },
  worth: { emoji: "🤑", vi: "Đáng tiền!", en: "Worth it!", fi: "Hintansa väärti!", de: "Das Geld wert!", pl: "Warte swojej ceny!", cs: "Stojí za to!", th: "คุ้มค่า!", ja: "お値段以上!", fr: "Ça vaut le prix !" },
  relax: { emoji: "😴", vi: "Thư giãn!", en: "So relaxing!", fi: "Rentouttavaa!", de: "So entspannend!", pl: "Pełen relaks!", cs: "Čistý relax!", th: "ผ่อนคลาย!", ja: "癒やされた!", fr: "Très relaxant !" },
  queen: { emoji: "👑", vi: "Nữ hoàng!", en: "Like a queen!", fi: "Kuningatar!", de: "Wie eine Königin!", pl: "Jak królowa!", cs: "Jako královna!", th: "เหมือนราชินี!", ja: "お姫さま気分!", fr: "Comme une reine !" },
  back: { emoji: "🏃‍♀️", vi: "Sẽ quay lại!", en: "I'll be back!", fi: "Tulen uudestaan!", de: "Ich komme wieder!", pl: "Wrócę tu!", cs: "Zase přijdu!", th: "จะมาอีก!", ja: "また行きます!", fr: "Je reviendrai !" },
  slow: { emoji: "🐢", vi: "Hơi lâu…", en: "A bit slow…", fi: "Vähän hidasta…", de: "Etwas langsam…", pl: "Trochę wolno…", cs: "Trochu pomalé…", th: "ช้านิดหน่อย…", ja: "少し長かった…", fr: "Un peu lent…" },
  pricey: { emoji: "💸", vi: "Hơi đắt…", en: "A bit pricey…", fi: "Vähän kallista…", de: "Etwas teuer…", pl: "Trochę drogo…", cs: "Trochu drahé…", th: "แพงนิดหน่อย…", ja: "少し高め…", fr: "Un peu cher…" },
  hmm: { emoji: "🙈", vi: "Chưa ưng…", en: "Not for me…", fi: "Ei minun juttuni…", de: "Nicht meins…", pl: "To nie dla mnie…", cs: "Není to pro mě…", th: "ยังไม่ถูกใจ…", ja: "好みと違った…", fr: "Pas pour moi…" },
} as const;
export type ReviewSticker = keyof typeof REVIEW_STICKERS;

export const MAX_REVIEW_PHOTOS = 3;
export const MAX_REVIEW_VIDEO = 50 * 1024 * 1024;
