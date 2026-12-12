import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/vi-sao-bo-mong-gia-khac-nhau/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "why-nail-sets-cost-different-prices",
  lesson: "vi-sao-bo-mong-gia-khac-nhau",
  category: "salon",
  title: "Why nail prices differ between sets, and how to explain it to a client",
  metaTitle: "Why nail prices differ and how to explain it to clients",
  metaDescription:
    "Why nail prices differ between a €50 and a €120 set: time, materials and skill, a simple per-hour sum, and ready-made answers to “why is it so expensive?”",
  keyword: "nail prices",
  keywords: ["why are nails so expensive", "how to price nail art", "how to price a nail set", "explain prices to salon clients", "nail salon price list", "gel nails price per hour"],
  excerpt: "One set is €50 and another is €120. Here are the three reasons, the per-hour sum behind them, and sentences any tech in your salon can use.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/vi-sao-bo-mong-gia-khac-nhau/minh-hoa-vi-sao-bo-mong-gia-khac-nhau.webp",
    alt: "Illustration: a client thinking on the left, and the salon owner in a maroon top and gold apron doing nails at a table on the right",
  },
  takeaways: [
    "Two sets cost different amounts because of **time, materials and skill**. Name those three and skip “it's prettier”.",
    "Work out the money per hour: **(price − materials) ÷ hours**. In the example it is €45 for the €50 set and €44 for the €120 set.",
    "When the hourly figures are close, your price list is fair and your techs can say the price calmly.",
    "Finish with a question: **“Is it for a party, or for everyday work?”** Then let the client choose.",
  ],
  intro: [
    "Clients compare nail prices line by line, and sooner or later one of them asks: “Why is this one 50, and that one 120?” It is a fair question. If the tech blushes and mumbles, the client leaves thinking the number was made up on the spot.",
    "This article goes with the video lesson “Why do nail sets cost different prices? How to answer clients” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, Lina and the client are illustrative characters, and the figures are examples. Put your own numbers in their place.",
  ],
  sections: [
    {
      id: "its-prettier",
      title: "Why “it's prettier” does not help",
      blocks: [
        { p: "In the video Lina is caught off guard and says, “Well, it's prettier.” The client cannot check that. Pretty is a matter of taste, so all she takes away is a gap of 70 euros." },
        { p: "Most people who ask are not trying to haggle. They want to know what the extra money buys. Hanna puts both sample sets side by side on the table and points at three things the client can see or count. Keep two or three real samples at the desk that match lines on your price list. They save a lot of talking." },
      ],
    },
    {
      id: "three-differences",
      title: "The three things behind the price",
      blocks: [
        { h3: "1. Time" },
        { p: "The €50 set takes one hour. The €120 set takes two and a half. While Lina works on the longer set, nobody else can sit in that chair, so one client has to carry the whole two and a half hours." },
        { img: { src: img("thoi-gian-lam-hai-bo"), alt: "Two bars comparing time: the €50 set takes 1 hour and the €120 set takes 2.5 hours, marked as an example", w: 900, h: 980, caption: "Time makes the biggest difference." } },
        { h3: "2. Materials" },
        { p: "One-color gel polish costs about 5 euros for the set. Builder gel, gems and glitter cost about 10. That is a small part of the price, so do not build your whole answer on it. A client who hears “the gems are expensive” will wonder why 5 euros of extra product became 70 euros." },
        { img: { src: img("vat-lieu-hai-bo"), alt: "Materials compared: one-color gel polish for the €50 set costs €5, builder gel, gems and glitter for the €120 set cost €10", w: 900, h: 980 } },
        { h3: "3. Skill" },
        { p: "Every nail in the bigger set is painted by hand, and it took Lina two years to learn that. Nobody can see those two years, so say it once, in one sentence: “I paint these freehand. It took me two years to get all ten nails even.”" },
      ],
    },
    {
      id: "price-per-hour",
      title: "The per-hour sum: is the €120 set a rip-off?",
      blocks: [
        { p: "Do this sum yourself before you teach anyone what to say. Take the price, subtract materials, divide by the hours of work." },
        {
          table: {
            head: ["", "€50 set", "€120 set"],
            rows: [
              ["Materials", "€5", "€10"],
              ["Left after materials", "€45", "€110"],
              ["Working time", "1 h", "2.5 h"],
              ["Left per hour", "**€45**", "**€44**"],
            ],
          },
        },
        { img: { src: img("tien-con-lai-moi-gio"), alt: "Per 1 hour of work: (50 - 5) divided by 1 hour is €45, and (120 - 10) divided by 2.5 hours is €44", w: 900, h: 980, caption: "One euro apart per hour." } },
        { p: "The two are almost the same. The bigger set is longer, and that is most of the story. Keep in mind that €45 is not profit: wages, rent and power still come out of it, as shown in [the profit on one set of nails](lesson:loi-nhuan-mot-bo-mong)." },
        { note: "The example leaves VAT out. If your list prices include it, take it off first. With Finland's general rate of 25.5% (vero.fi, 2026), €50 is €39.84 without VAT and €120 is €95.62. The hourly figures become about €34.84 and €34.25, so the two sets are still level. Other countries have other rates.", kind: "info", title: "Do your prices include VAT?" },
        { h3: "Use the sum to price a new design" },
        { p: "Say you want to keep €45 an hour, and a new design takes an hour and a half with €7 of materials. The price is 45 × 1.5 + 7 = €74.50, so about €75. If you listed it at €55, you would keep only (55 − 7) ÷ 1.5 = €32 an hour. Then either the price goes up or the design gets simpler." },
      ],
    },
    {
      id: "what-to-say",
      title: "What to say when a client asks “why so expensive?”",
      blocks: [
        { p: "Next time Lina says: “I paint these by hand. It takes two and a half hours, and I place each gem.” It is short, it is true, and there is no apology in it. Then she asks: “Is it for a party, or for everyday work?”" },
        { img: { src: img("cau-gioi-thieu-bo-mong"), alt: "Two speech bubbles from Lina: I paint these by hand, 2.5 hours, and I place each gem one by one", w: 900, h: 980 } },
        { p: "For everyday wear the €50 set is plenty, and Lina says so. The client decides and feels good about it. Here are more lines your team can borrow:" },
        {
          ul: [
            "On the difference: “This one is an hour, one color. That one is two and a half hours, with builder gel and hand-painted art.”",
            "On the price: “I understand. For every day, this plain set is neat and simple. Would you like to see it?”",
            "On a budget: “We could paint two nails and keep the rest plain. I'll give you the price before we start.”",
            "On another salon's price: “I can't speak for their work. Here the price covers builder gel, painting and gems, and this is a real sample.”",
          ],
        },
        { note: "Never run down the cheaper set to sell the bigger one. The client who picks €50 may be the one who comes every month.", kind: "warn" },
      ],
    },
    {
      id: "on-the-price-list",
      title: "Put the reason on the price list",
      blocks: [
        { p: "A list with only names and numbers invites the question. Add the time and one line of content: “Gel polish, one color, 1 h, €50” and “Builder gel, hand-painted art, gems, 2.5 h, €120”." },
        { p: "In VaraaAi you enter the duration and price for every [service](lesson:dich-vu), and clients see both when they book. The free [price list tool](lesson:bang-gia) makes a sheet to print for the desk. If your sums show that you charge too little, read [how to raise your nail prices](lesson:tang-gia-lam-nail) before you change the list." },
      ],
    },
  ],
  howTo: {
    title: "Get the whole team to explain prices the same way",
    id: "explain-prices",
    after: "what-to-say",
    lead: "Do it once on a quiet morning.",
    steps: [
      { name: "Pick two sets", text: "Take your simplest set and the one clients ask about most. Make real samples of both." },
      { name: "Time them", text: "Use the average of three to five real appointments, from sitting down to standing up." },
      { name: "Do the per-hour sum", text: "Price minus materials, divided by hours. Look again at any set that is far from the others." },
      { name: "Write one sentence per set", text: "It should name the time, the materials and what is done by hand." },
      { name: "Practice in pairs", text: "One tech plays the client. End every answer with the party or everyday question." },
    ],
  },
  faq: [
    { q: "How do I explain nail prices to a client?", a: "Name three things she can check: how long it takes, what materials go in, and what is done by hand. Then ask what the nails are for, and suggest the set that fits." },
    { q: "How do I price hand-painted nail art?", a: "Multiply the hourly amount you want to keep by the hours it takes, then add materials. At an example €45 an hour, a set that takes 1.5 hours and uses €7 of materials comes to about €75." },
    { q: "Should I recommend a cheaper set?", a: "Yes, if it suits the client. In the video the €50 set is plenty for everyday wear. The client chooses for herself and is happy with the choice." },
    { q: "Is the more expensive set more profitable?", a: "Not in this example. After materials it leaves €44 an hour against €45 for the simple set. Wages and rent still have to be paid from both." },
    { q: "Can two techs have different prices for the same set?", a: "They can, when the skill gap is real and the client sees the price before she books. Show it next to each tech's name so nobody is surprised at the till." },
  ],
  related: ["tang-gia-lam-nail", "loi-nhuan-mot-bo-mong", "bang-gia", "giam-gia-50-co-loi"],
};

export default article;
