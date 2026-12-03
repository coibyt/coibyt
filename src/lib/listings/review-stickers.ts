/** The stickers of directory reviews (ListingReview.sticker). Keep the keys: they are stored. */
export const REVIEW_STICKERS = {
  love: { emoji: "😍", vi: "Mê luôn!", en: "Love it!", fi: "Ihana!", de: "Liebe ich!" },
  pretty: { emoji: "💅", vi: "Xinh xỉu!", en: "So pretty!", fi: "Upea!", de: "So schön!" },
  top: { emoji: "🔥", vi: "Đỉnh quá!", en: "On fire!", fi: "Huippu!", de: "Der Hammer!" },
  worth: { emoji: "🤑", vi: "Đáng tiền!", en: "Worth it!", fi: "Hintansa väärti!", de: "Das Geld wert!" },
  relax: { emoji: "😴", vi: "Thư giãn!", en: "So relaxing!", fi: "Rentouttavaa!", de: "So entspannend!" },
  queen: { emoji: "👑", vi: "Nữ hoàng!", en: "Like a queen!", fi: "Kuningatar!", de: "Wie eine Königin!" },
  back: { emoji: "🏃‍♀️", vi: "Sẽ quay lại!", en: "I'll be back!", fi: "Tulen uudestaan!", de: "Ich komme wieder!" },
  slow: { emoji: "🐢", vi: "Hơi lâu…", en: "A bit slow…", fi: "Vähän hidasta…", de: "Etwas langsam…" },
  pricey: { emoji: "💸", vi: "Hơi đắt…", en: "A bit pricey…", fi: "Vähän kallista…", de: "Etwas teuer…" },
  hmm: { emoji: "🙈", vi: "Chưa ưng…", en: "Not for me…", fi: "Ei minun juttuni…", de: "Nicht meins…" },
} as const;
export type ReviewSticker = keyof typeof REVIEW_STICKERS;

export const MAX_REVIEW_PHOTOS = 3;
export const MAX_REVIEW_VIDEO = 50 * 1024 * 1024;
