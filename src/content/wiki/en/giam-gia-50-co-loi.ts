import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/giam-gia-50-co-loi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "is-a-50-percent-salon-discount-worth-it",
  lesson: "giam-gia-50-co-loi",
  category: "marketing",
  title: "Is a 50% salon discount worth it? The math, and three better offers",
  metaTitle: "Is a 50% salon discount worth it? Do the math first",
  metaDescription:
    "A salon discount of 50% can turn every client into a loss. See the sum on a €40 set, a table of discount levels, and three offers that still leave money.",
  keyword: "salon discount",
  keywords: ["nail salon promotion ideas", "salon 50% off", "how much discount can I give", "fill quiet hours salon", "second visit offer", "salon break-even price"],
  excerpt: "At half price a €40 set loses €3 in our example, so a full salon only loses faster. Here is the sum and what to offer instead.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/giam-gia-50-co-loi/minh-hoa-giam-gia-50-co-loi.webp",
    alt: "Illustration: the salon owner holding a calculator on the left, four tired techs sitting on stools on the right",
  },
  takeaways: [
    "A discount cuts the price. **Gel and wages cost the same as before.**",
    "In the example a €40 set leaves €17. At half price it **loses €3**.",
    "Ten clients at half price means €30 gone, even with all five chairs full.",
    "Try a small discount in quiet hours, a little extra at the same price, or a perk on the second visit.",
    "Before you cut a price, do one sum: after all costs, what's left?",
  ],
  intro: [
    "A big salon discount in the window across the street makes any owner nervous. In the video the sign says 50 percent off, and Hanna wonders, “Should we do it too?” Lina hands her a calculator: “Do the math first.”",
    "This article belongs to the video lesson “Is a 50% discount worth it? Do the math before the sign goes up” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples. Run the same sum with your own prices before you decide anything.",
  ],
  sections: [
    {
      id: "half-price-sum",
      title: "What is left of a €40 set at half price",
      blocks: [
        { p: "The regular price is €40 without VAT. Materials take €3 and wages with side costs take €20. That leaves €17 for rent, power, software and the owner. If you have never split a price like this, start with [the profit on one set of nails](lesson:loi-nhuan-mot-bo-mong)." },
        { p: "At half price you receive €20. The gel still costs €3 and the tech still works the same hour, so costs stay at €23. You lose €3 on the set, before rent." },
        { img: { src: img("giam-50-con-lai"), alt: "Bar at 50% off: the price without VAT is €20, while wages of 20 and gel at 3 add up to more than the price", w: 900, h: 980, caption: "Wages alone use up the whole price." } },
        { p: "A full salon does not repair this. Ten clients at €3 down is €30 gone. At the regular price the same ten clients would have left €170, so you are €200 behind ten normal bookings." },
        { img: { src: img("so-khach-phai-lam"), alt: "Ten clients at half price: 10 times minus €3 equals minus €30", w: 900, h: 980 } },
      ],
    },
    {
      id: "discount-table",
      title: "How much discount can a salon give?",
      blocks: [
        { p: "Here is the same €40 set with €23 of costs at several discount levels. The last column shows how many clients you need to match the €170 that ten regular clients leave." },
        {
          table: {
            head: ["Discount", "Price without VAT", "Left per set", "Clients to reach €170"],
            rows: [
              ["None", "€40", "€17", "10"],
              ["10%", "€36", "€13", "14"],
              ["20%", "€32", "€9", "19"],
              ["30%", "€28", "€5", "34"],
              ["40%", "€24", "€1", "170"],
              ["50%", "€20", "-€3", "Never"],
            ],
          },
        },
        { p: "The break-even price is €23, which is a discount of 42.5%. Past that point each new booking makes the loss bigger. Long before it, at 30%, you already need more than three times the clients." },
        { note: "Use prices without VAT in this sum, because the tax is not yours to keep. In Finland the general rate is 25.5% in 2026 (vero.fi), so a price of €40 without VAT is €50.20 on the price list. If you are elsewhere, check your own rate.", kind: "info", title: "VAT first" },
      ],
    },
    {
      id: "three-other-offers",
      title: "Three offers that still leave money",
      blocks: [
        { img: { src: img("ba-cach-khac"), alt: "Three other ways: small discount in quiet hours, a little extra at the same price, and a perk on the second visit so clients come back", w: 900, h: 980 } },
        { h3: "1. A small discount in quiet hours" },
        { p: "Hanna takes 10% off on Tuesday mornings. The price is €36, costs are €23, and €13 is left. That chair would be empty anyway, so every extra client helps." },
        { img: { src: img("giam-10-sang-thu-ba"), alt: "Bar at 10% off on Tuesday morning: price without VAT €36, wages 20, gel 3, and 13 left over", w: 900, h: 980 } },
        { p: "There is a second effect if your techs are paid by the hour. On an empty Tuesday you pay the wage whether a client comes or not. One client at €36 with €3 of materials then brings in €33 you would not have had. This only works when the hour really would have been empty. A Saturday client who moves to a cheaper Tuesday has simply been given a discount." },
        { h3: "2. A little extra, same price" },
        { p: "Add something quick that uses little product: hand cream and a short massage, two small gems, one free nail repair. If it costs you €1 and hardly any time, the €40 set still leaves €16, and your price list stays untouched. Nobody has to hear later that the price went back up." },
        { h3: "3. A perk on the second visit" },
        { p: "Put the reward on the next appointment, so it goes to people who return. A [digital loyalty card](lesson:the-khach-quen) does the counting for you, and it is free in VaraaAi. A note on the client's next booking works too." },
      ],
    },
    {
      id: "what-to-say",
      title: "What to say when a client mentions the cheaper salon",
      blocks: [
        { p: "Stay friendly and leave the other salon out of it. Then offer something real." },
        {
          ul: [
            "At the desk: “Yes, I saw the sign. We keep our price so we can give you the full hour. If Tuesday morning suits you, I can do 10% off.”",
            "To regulars by message: “Hi Anna, we have two free times on Tuesday morning, 10% off. You can pick one here: [your booking link].”",
            "As she leaves: “If you come back within four weeks, the hand treatment is on us. Shall I book you in now?”",
          ],
        },
        { p: "To find your quiet hours, look at the last four weeks in your [booking calendar](lesson:lich-hen) and count empty chairs by morning and afternoon. Then limit the offer to those hours, in writing, with an end date." },
        { note: "Rules on advertising sale prices differ by country. Check with your consumer authority before you print a “was / now” sign, and never raise the old price just to cut it.", kind: "warn" },
      ],
    },
  ],
  howTo: {
    title: "Check a discount before you announce it",
    id: "check-a-discount",
    after: "discount-table",
    lead: "Ten minutes, one calculator, one service at a time.",
    steps: [
      { name: "Write down the price without VAT", text: "Use the service you plan to discount." },
      { name: "Add the costs of one visit", text: "Materials plus wages with side costs. In the example, 3 + 20 = €23." },
      { name: "Subtract costs from the new price", text: "If the answer is near zero or negative, stop here." },
      { name: "Count the clients you need", text: "Divide what you earn today by what is left per set. Compare it with your chairs and hours." },
      { name: "Test for four weeks", text: "Pick one quiet morning, set an end date, and write down how many new clients came back." },
    ],
  },
  faq: [
    { q: "Is a 50% salon discount ever profitable?", a: "Only if your costs per visit are below half the price. In the example they are €23 on a €40 set, so half price loses €3 each time. Do the sum with your own wages and materials." },
    { q: "How much discount can a nail salon afford?", a: "It depends on what is left after costs. In our example 10% off leaves €13 of €17, and you need 14 clients to match ten regular ones. At 30% you would need 34." },
    { q: "What should I do if a nearby salon cuts its prices?", a: "Do your own math before reacting. Then try a small discount in quiet hours, a little extra, or a perk on the second visit, and message your existing clients first." },
    { q: "Is a free extra better than a discount?", a: "Often it is cheaper, as long as it is quick. An extra that takes 20 more minutes costs wages, so time it before you promise it." },
    { q: "How do I get discount clients to come back?", a: "Give the perk on the second visit and book that visit before the client leaves. The first visit then pays its own costs." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "khach-moi-khong-quay-lai", "thang-dong-thang-vang", "tang-gia-lam-nail"],
};

export default article;
