/** The invitation to join "Share with friends": the card after a booking, and the emails. */
export const JOIN_TEXT = {
  vi: {
    tag: "Dành cho bạn", title: "Mời bạn bè, cả hai cùng có quà", titleOne: "Tặng bạn bè một ưu đãi", friend: "Bạn bè được giảm", friendNote: "cho lần đầu đến tiệm", you: "Bạn được nhận", youNote: "số tiền họ trả, thành điểm",
    use: "Điểm trừ thẳng vào giá lần sau.", more: (p: string, m: number) => `Thêm ${p} mỗi lần bạn bè quay lại trong ${m} tháng.`, places: (n: number) => `Dùng được ở cả ${n} tiệm.`, cta: "Tham gia ngay", free: "Miễn phí. Có sẵn link và bài viết để gửi.",
    small: (f: string, y: string) => `Bạn bè được giảm ${f} lần đầu đến tiệm, bạn nhận ${y} số tiền họ trả, thành điểm.`, smallOne: (f: string) => `Bạn bè được giảm ${f} lần đầu đến tiệm.`, getLink: "Lấy link của tôi", stop: "Không nhận lời mời này nữa",
    stopAsk: "Bạn không muốn thấy lời mời giới thiệu bạn bè trong email nữa?", stopYes: "Đúng, tắt lời mời", stopDone: "Đã tắt. Bạn vẫn nhận email về lịch hẹn như bình thường.", stopBad: "Link này không còn đúng.",
  },
  en: {
    tag: "For you", title: "Invite friends, you both get a treat", titleOne: "Give your friends a treat", friend: "Your friend gets", friendNote: "off their first visit", you: "You get", youNote: "of what they pay, in points",
    use: "Points come straight off your next visit.", more: (p: string, m: number) => `Plus ${p} each time they come back within ${m} months.`, places: (n: number) => `Good at all ${n} salons.`, cta: "Join now", free: "Free. Your link and ready-made posts are waiting.",
    small: (f: string, y: string) => `Your friend gets ${f} off their first visit, and you get ${y} of what they pay, in points.`, smallOne: (f: string) => `Your friend gets ${f} off their first visit.`, getLink: "Get my link", stop: "Don't show me this invitation again",
    stopAsk: "No more invitations to share with friends in your emails?", stopYes: "Yes, stop them", stopDone: "Done. You still get emails about your own bookings.", stopBad: "This link is not valid.",
  },
  fi: {
    tag: "Sinulle", title: "Kutsu ystävä, niin hyödytte molemmat", titleOne: "Anna ystävällesi etu", friend: "Ystäväsi saa", friendNote: "alennusta ensikäynnistä", you: "Sinä saat", youNote: "hänen maksustaan pisteinä",
    use: "Pisteet vähennetään suoraan seuraavasta käynnistäsi.", more: (p: string, m: number) => `Lisäksi ${p} aina, kun ystäväsi palaa ${m} kuukauden aikana.`, places: (n: number) => `Käy kaikissa ${n} salongissa.`, cta: "Liity mukaan", free: "Maksuton. Linkki ja valmiit viestit odottavat.",
    small: (f: string, y: string) => `Ystäväsi saa ${f} alennusta ensikäynnistä, ja sinä saat ${y} hänen maksustaan pisteinä.`, smallOne: (f: string) => `Ystäväsi saa ${f} alennusta ensikäynnistä.`, getLink: "Hae oma linkkini", stop: "En halua enää tätä kutsua",
    stopAsk: "Etkö halua enää nähdä ystäväkutsua sähköposteissasi?", stopYes: "Kyllä, lopeta kutsut", stopDone: "Valmis. Saat edelleen viestit omista varauksistasi.", stopBad: "Linkki ei ole voimassa.",
  },
};
