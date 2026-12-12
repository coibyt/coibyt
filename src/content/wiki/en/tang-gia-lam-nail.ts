import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tang-gia-lam-nail/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-raise-nail-prices-and-tell-clients",
  lesson: "tang-gia-lam-nail",
  category: "salon",
  title: "How to raise nail prices and tell your clients without losing sleep over it",
  metaTitle: "How to raise nail prices and tell your clients",
  metaDescription:
    "How to raise nail prices without panic: work out how many clients you can lose, copy a price increase message, and keep the old price for regulars at first.",
  keyword: "raise nail prices",
  keywords: ["price increase message to clients", "nail salon price increase", "how much to charge for a gel manicure", "will clients leave if I raise prices", "salon price increase notice", "nail salon discounts"],
  excerpt: "Go from €50 to €55 and 91 visits bring in what 100 used to. The math, three steps for telling clients and messages you can copy.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/tang-gia-lam-nail/minh-hoa-tang-gia-lam-nail.webp",
    alt: "Drawing of a salon owner in a maroon top holding a calculator on the left and a pleased client looking at her phone on the right",
  },
  takeaways: [
    "Raise prices by 10 percent and you can have about 9 percent fewer visits **for the same sales**.",
    "Cut prices by 20 percent and you need **a quarter more clients**, plus the work that comes with them.",
    "**Give a month's notice** in three places: the desk, a message to regulars and the booking page.",
    "**Give the real reason**, such as better gel and free fixes within seven days.",
    "**Let regulars keep the old price for two more months** so they feel valued.",
  ],
  intro: [
    "Most owners know they should raise nail prices long before they do it. Hanna's gel manicure has been €50 for three years. Rent has gone up, gel has gone up, wages have gone up, and the price has stood still.",
    "This article goes with the video lesson “Raising prices when you're scared clients will leave” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna is an illustrative character and the figures are examples. Use the table and messages with your own numbers.",
  ],
  sections: [
    {
      id: "standing-still-costs-money",
      title: "A price that stands still is already costing you",
      blocks: [
        { p: "When costs rise and the price doesn't, the difference comes out of what the owner takes home. Nobody sends you a notice about it." },
        { img: { src: img("chi-phi-tang-gia-dung-yen"), alt: "Three rows marked Up: rent is higher every year, gel and tools cost more to buy, wages rise because good people need raises. Below: price, no change", caption: "Three costs going up, one price standing still.", w: 900, h: 980 } },
        { p: "Compare an invoice from three years ago with this month's. Suppose rent, supplies and pay now come to €3 more per set (an example). At 100 visits a month you are earning €300 less for the same work. To find your own cost per set, use the method in [profit on one set of nails](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
    {
      id: "do-the-math-first",
      title: "Do the math: how many clients could you lose?",
      blocks: [
        { p: "Hanna's worry is “What if my regulars leave?” So she counts. 100 visits at €50 make €5,000. At €55 she needs 91 visits for the same sales, which is nine fewer sets to do." },
        { img: { src: img("so-sanh-300k-va-330k"), alt: "Bar chart: €50 with 100 visits makes €5,000, €55 with only 91 visits makes €5,005, 9 fewer sets, marked as an example", caption: "The same sales from nine fewer sets.", w: 900, h: 980 } },
        { p: "The formula is your current sales divided by the new price. This table starts from 100 visits at €50 and rounds up." },
        {
          table: {
            head: ["Change", "New price", "Visits needed for €5,000", "Compared with 100"],
            rows: [
              ["Up 5%", "€52.50", "96", "4 fewer"],
              ["Up 10%", "€55", "91", "9 fewer"],
              ["Up 15%", "€57.50", "87", "13 fewer"],
              ["Up 20%", "€60", "84", "16 fewer"],
              ["Down 10%", "€45", "112", "12 more"],
              ["Down 20%", "€40", "125", "25 more"],
            ],
          },
        },
        { p: "The last two rows show why discounts are tiring. At 20 percent off you need a quarter more clients just to stand still, with more gel and more hours. Regulars also learn to wait for the next sale. There is a separate lesson on [whether 50% off pays](lesson:giam-gia-50-co-loi)." },
        { note: "The table covers sales only. If your prices include VAT, part of every increase goes to the tax authority. At Finland's general rate of 25.5% (2026), a €5 increase leaves about €3.98 before other costs. Use your own country's rate and check with your accountant.", kind: "info", title: "Remember the tax in the price" },
      ],
    },
    {
      id: "a-month-of-notice",
      title: "Step 1: give a month's notice in three places",
      blocks: [
        { p: "The worst moment to learn about a new price is at the till. A month gives most regulars one visit at the old price and time to think." },
        { img: { src: img("bao-truoc-mot-thang-ba-cho"), alt: "Give a month's notice: a sign at the desk with the new price and start date, a message to regulars on WhatsApp or Messenger, and a note on the booking page", caption: "Three places, the same start date in each.", w: 900, h: 980 } },
        {
          ul: [
            "**At the desk:** the new price and the start date. VaraaAi's free [price list](lesson:bang-gia) tool makes a printable one.",
            "**In a message:** regulars should hear it from you before they read it on a sign.",
            "**On the booking page:** add a line to the service description, then change the price in your [service menu](lesson:dich-vu) on the day.",
          ],
        },
        { note: "“Hi! From 1 February our gel manicure will be €55. We've switched to a better gel, and we fix any problems for free within 7 days. As a regular you keep the €50 price until the end of March. Thank you for coming to us!”", kind: "tip", title: "Price increase message for regulars" },
      ],
    },
    {
      id: "real-reason-and-old-price",
      title: "Steps 2 and 3: the real reason, and a thank-you to regulars",
      blocks: [
        { p: "Hanna's reason is short and easy to check: better gel and a 7-day free fix. Only say what is true. If nothing in the service has changed, say that rent and supplies have gone up for three years. Long apologies make people nervous. If you don't have a redo rule yet, [write one first](lesson:mong-bong-loi-tai-ai)." },
        { img: { src: img("gia-cu-cho-khach-quen"), alt: "Old price for regulars: regulars pay the old price of €50 for 2 more months, new clients pay the new price of €55", caption: "Regulars get two more months, new clients start at the new price.", w: 900, h: 980 } },
        { p: "What does the thank-you cost? If 60 of your 100 visits are regulars, a month looks like this: 60 × €50 + 40 × €55 = €5,200. That is still more than the old €5,000." },
        { p: "Will some clients leave? In the video a few do, and most stay. When someone asks for a discount, be kind and clear:" },
        {
          ul: [
            "“The new price is the same for everyone, and you keep the old one until the end of March.”",
            "“If you'd like to spend less, we can do plain gel without art. I'll tell you the price.”",
            "“I understand. You're always welcome back.”",
          ],
        },
        { p: "Brief your techs before the clients hear anything. They'll get most of the questions, and they will want to know whether their own pay changes. A price also says what your people's skill is worth." },
      ],
    },
  ],
  howTo: {
    title: "A three-month price increase timeline",
    id: "price-increase-timeline",
    after: "real-reason-and-old-price",
    lead: "Pick the start date and work backwards.",
    steps: [
      { name: "Five weeks before: calculate", text: "Work out the cost per set, choose the new price and divide current sales by it to find your break-even number of visits." },
      { name: "Four weeks before: team, then clients", text: "Tell the techs first. Then put up the sign, message your regulars and update the booking page." },
      { name: "Start date: switch", text: "Change the price in your service menu, replace the printed list and remove old price photos from social media." },
      { name: "First two months: old price for regulars", text: "Note who keeps the old price and until when, so every tech charges the right amount." },
      { name: "After two months: review", text: "Compare visits and sales with the months before. Put a yearly price review in your calendar." },
    ],
  },
  faq: [
    { q: "How much should I raise my nail prices?", a: "The video goes from €50 to €55, which is 10 percent. Start from your own costs and local prices. Small, regular increases are usually easier to explain than one big jump after many years." },
    { q: "Will I lose clients if I raise my prices?", a: "Probably a few. In the example, 91 visits at €55 bring in as much as 100 visits at €50. Work out your own number first, then compare it with what really happens." },
    { q: "How far ahead should I tell clients?", a: "Hanna gives a month, so a client who comes every four weeks hears about it before the change. Put the start date on the sign, in the message and on the booking page." },
    { q: "What about bookings made before the increase?", a: "Honoring the price the client saw when booking is the simplest choice. Rules on advertised prices differ by country, so check yours." },
    { q: "Is a promotion better than a price increase?", a: "Compare the numbers. With 20 percent off you need 125 visits instead of 100 for the same sales. If your techs are already busy, there is no room for those extra 25." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "giam-gia-50-co-loi", "vi-sao-bo-mong-gia-khac-nhau", "bang-gia"],
};

export default article;
