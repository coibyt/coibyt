import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-tich-diem-co-loi/${name}.webp`;
const shot = (name: string) => `/wiki/the-tich-diem-co-loi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "buy-5-get-1-free-loyalty-card-salon",
  lesson: "the-tich-diem-co-loi",
  category: "salon",
  title: "Buy 5 get 1 free: what that loyalty card really costs your salon",
  metaTitle: "Buy 5 get 1 free: what a salon loyalty card costs",
  metaDescription:
    "Buy 5 get 1 free is a discount of almost 17% for your best clients. See the sum, three changes that cut the cost, and what to tell clients with old cards.",
  keyword: "buy 5 get 1 free",
  keywords: ["salon loyalty card ideas", "nail salon loyalty card", "are loyalty cards worth it for salons", "loyalty reward ideas salon", "free sixth visit discount"],
  excerpt: "The salon is busier, but there's no extra money. Work out what your stamp card costs, then swap the free set for a small gift clients still love.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-the-tich-diem-co-loi"),
    alt: "Illustration of a salon owner: on the left she holds up a blank sign, on the right she sits with a calculator",
  },
  takeaways: [
    "Five visits plus one free is **almost 17% off** for every regular who fills the card.",
    "Swap the free set for **something small clients love**: a hand treatment or art on one nail.",
    "Set **a clear time limit**, such as six visits in six months.",
    "Keep visits **on the computer**, so there's no card to lose.",
    "In the video's example, the gift per client drops from €50 to €8.",
  ],
  intro: [
    "Buy 5 get 1 free is the loyalty card almost every salon starts with. It's easy to explain and cheap to print. Hanna prints a stack of them too. Three months later her salon is busier, but when she counts up the month, there is no extra money.",
    "This article goes with the video lesson “Five visits, one free: does the card pay?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna is an illustrative character and the figures are examples. The comparison tables and the phrases for clients with old cards are extra.",
  ],
  sections: [
    {
      id: "the-real-discount",
      title: "The real discount behind five plus one",
      blocks: [
        { p: "Hanna does the maths. Five sets at €50 bring in €250. The sixth, free, is worth €50." },
        { img: { src: shot("thu-2-trieu-tang-400k"), w: 900, h: 980, alt: "Video frame: sales €250, free set €50, marked as an example", caption: "Five paid sets, then one that brings in nothing." } },
        { p: "Six sets at list price would be €300, and she was paid €250. Fifty divided by 300 is almost 17%. It's tempting to divide by five and say 20%, but the tech works six times, so six is the right number." },
        { img: { src: shot("giam-gan-17-phan-tram"), w: 900, h: 980, alt: "Video frame “A discount for regulars”: almost 17%", caption: "A year-round sale for the clients who already pay full price." } },
        { p: "Whether that hurts depends on what you keep from each set. If it's €10 out of €50, five paid sets leave you €50, and then the sixth still costs product, a tech's time and a chair. The article on [the profit in one set of nails](lesson:loi-nhuan-mot-bo-mong) helps you find your own figure." },
        {
          table: {
            head: ["Card", "Paid visits", "Total visits", "Same as a discount of"],
            rows: [
              ["4 + 1 free", "4", "5", "20%"],
              ["5 + 1 free", "5", "6", "almost 17%"],
              ["9 + 1 free", "9", "10", "10%"],
              ["10 + 1 free", "10", "11", "about 9%"],
            ],
          },
        },
      ],
    },
    {
      id: "busier-but-no-richer",
      title: "Busier, but no richer: three things to check",
      blocks: [
        {
          ul: [
            "**Who fills the cards?** Often the people who came every month anyway. They still come, only now one visit in six is free.",
            "**When are free sets used?** A free set on a quiet Tuesday costs you product and time. On a full Saturday it also takes the chair of someone who would have paid.",
            "**Who pays the tech?** She does the work either way. If your team earns a percentage, agree from the start how free sets are counted.",
          ],
        },
        { p: "Count last month's free sets and note how many fell in busy hours. Ten free sets are €500 at list price. If most of them filled empty hours, your real cost is lower than that." },
      ],
    },
    {
      id: "three-changes",
      title: "The three changes Hanna makes",
      blocks: [
        { h3: "1. A small gift clients love" },
        { p: "A hand treatment, or art on one nail. Both are quick, and she sees the result on her own hand. Offer a choice of two. People like picking, and you avoid giving hand cream to someone who'd rather have a flower." },
        { h3: "2. A clear time limit" },
        { img: { src: shot("sau-lan-trong-sau-thang"), w: 900, h: 980, alt: "Video frame “A clear time limit”: 6 visits in 6 months", caption: "One visit a month is enough to make it." } },
        { p: "Six visits in six months suits someone who comes monthly. Check how often your regulars really come. At one visit every five weeks, six visits take about seven months, so a six-month limit would disappoint them. Tell clients the limit when they get the card. Rules on expiry dates differ by country, so check yours before printing anything." },
        { h3: "3. Visits kept on the computer" },
        { p: "Hanna records visits by phone number. There's no card to lose and no argument about a missing stamp. A spreadsheet works: name, number, date of each visit, expiry date, gift given." },
      ],
    },
    {
      id: "old-gift-new-gift",
      title: "Old gift €50, new gift €8",
      blocks: [
        { img: { src: shot("tien-qua-truoc-va-bay-gio"), w: 900, h: 980, alt: "Video frame “Gift per client”: before €50, now €8, marked as an example", caption: "The same thank-you for much less." } },
        { p: "Here is what it looks like when 20 regulars fill their cards:" },
        {
          table: {
            head: ["For 20 full cards", "A free set", "A small gift"],
            rows: [
              ["Gift per client", "€50", "€8"],
              ["All gifts together", "€1,000", "€160"],
              ["Paid visits per client", "5 (€250)", "6 (€300)"],
              ["Gift as a share of what she receives", "almost 17%", "about 2.6%"],
            ],
          },
        },
        { p: "The last figure is 8 divided by 308: six sets plus the gift. The gifts cost €840 less, but don't book that as profit yet. Some clients will find the new gift less exciting. Watch how many cards get filled over the next few months before you decide." },
        { p: "Hanna's client is still happy: “So next time I get art on one nail?” She remembers the gift, and she is already thinking about her next visit." },
      ],
    },
    {
      id: "moving-from-old-cards",
      title: "Moving from old cards to new ones",
      blocks: [
        { p: "A card you've handed out is a promise. Let clients finish it and give them exactly what it says. Start the new version with new cards only." },
        {
          table: {
            head: ["The client says", "You could answer"],
            rows: [
              ["“Is my old card still good?”", "“Of course. You'll get what it says, and after that we'll start you on the new one.”"],
              ["“Why isn't it a free set any more?”", "“We've switched to a small gift so we can keep our prices steady. On visit six you choose a hand treatment or art on one nail.”"],
              ["“I missed the date by a week.”", "“You'll still get it this time. Next time I'll remind you before it runs out.”"],
              ["“I've lost my card.”", "“No problem, just give me your phone number. It's all on the computer.”"],
            ],
          },
        },
        { p: "VaraaAi has a [free QR stamp card](lesson:the-khach-quen). You choose the number of stamps and write the reward yourself, for example “Art on one nail”. Clients don't need an app. If you'd rather give a percentage off, look at the [loyalty programme in the dashboard](lesson:the-tich-diem)." },
        { note: "A card gives happy clients one more reason to return. If new clients come once and disappear, start with [why new clients don't come back](lesson:khach-moi-khong-quay-lai).", kind: "info", title: "What a card can't fix" },
      ],
    },
  ],
  howTo: {
    title: "Rework your loyalty card in five steps",
    id: "rework-your-card",
    after: "moving-from-old-cards",
    lead: "Set aside one evening, with your price list and the last few months of bookings.",
    steps: [
      { name: "Work out your current card", text: "Divide 1 by the total number of visits, including the free one. Put that next to what you really earn on a set." },
      { name: "Pick a small gift", text: "Ask a few regulars what they'd enjoy. Add up the product and the minutes." },
      { name: "Choose the time limit", text: "Multiply the usual gap between visits by the number of visits, then add a few weeks." },
      { name: "Move to the computer", text: "Enter the stamps clients already have, so nobody loses a visit." },
      { name: "Brief the team", text: "Everyone explains the gift and the limit in the same words. After three months, count full cards and gifts given." },
    ],
  },
  faq: [
    { q: "What percentage discount is buy 5 get 1 free?", a: "Almost 17%. The client gets six and pays for five, so divide one by six. Dividing by five gives 20%, which is wrong." },
    { q: "Should I scrap my five-plus-one card?", a: "Not necessarily. If you keep a healthy amount from each set and have empty hours, it can still suit you. Do the sum first, and consider limiting the free set to quiet days." },
    { q: "What is a good loyalty reward for a nail salon?", a: "Something quick, cheap for you and visible to her. The video uses a hand treatment or art on one nail, costing about €8 in the example." },
    { q: "How long should a loyalty card be valid?", a: "Long enough for someone who comes regularly. The example is six visits in six months. Check the rules on expiry in your country, and say the date when you give out the card." },
  ],
  related: ["the-tich-diem", "the-khach-quen", "loi-nhuan-mot-bo-mong", "khach-moi-khong-quay-lai"],
};

export default article;
