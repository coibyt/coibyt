import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/combo-van-co-loi/${name}.webp`;
const shot = (name: string) => `/wiki/combo-van-co-loi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-package-deals-that-make-money",
  lesson: "combo-van-co-loi",
  category: "marketing",
  title: "Salon package deals that still make money: how much can you take off?",
  metaTitle: "Salon package deals: how much can you take off?",
  metaDescription:
    "Salon package deals with the math done first: 20% off leaves €10 of €27, a €5 discount leaves €22. A simple formula, slow-hour rules and a monthly check.",
  keyword: "salon package deals",
  keywords: ["salon combo pricing", "blow-dry and gel polish package", "salon slow hours offer", "how to price a salon bundle", "salon discount calculation"],
  excerpt: "Mia wants 20% off a blow-dry with gel polish. Hanna gets out the calculator and builds a package that saves the client money and still pays the salon.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-combo-van-co-loi"),
    alt: "Illustration: a salon owner working something out on a calculator on the left, two techs laughing over a milk tea on the right",
  },
  takeaways: [
    "In the example, 20% off the price takes **more than half of what the salon keeps**: €27 drops to €10.",
    "Work out the discount from **what is left**, not as a percentage of the price.",
    "Pair services that two people can do **at the same time**.",
    "Sell the package in **slow hours only**.",
    "Do the math again every month and drop a package that makes nothing.",
  ],
  intro: [
    "Most salon package deals start the same way: add up two prices and take twenty percent off. Mia has just that in mind. “Blow-dry plus gel polish, twenty percent off!” It sounds fun, and Hanna likes the idea. She just wants to do the math first.",
    "This article goes with the video lesson “A blow-dry and gel polish package: what can you take off?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples before tax. The formula, the price per chair hour and the monthly check are extra.",
  ],
  sections: [
    {
      id: "sold-separately",
      title: "What does the salon keep at full price?",
      blocks: [
        { img: { src: shot("bang-gia-tung-mon"), w: 900, h: 980, alt: "Video frame “Sold separately”: wash and blow-dry 45 min €40, gel polish 40 min €45, together €85 before tax, marked as an example", caption: "Start from the normal prices, with nothing taken off." } },
        { p: "A wash and blow-dry is €40 and gel polish is €45. Together that's €85. The two services cost the salon €58 in supplies, work and rent, so €27 is left." },
        { p: "That €27 is the only money you can give away. The €58 has to be paid whatever the client pays you. If you don't know your costs yet, work those out first, with the method in [prices in a new salon](lesson:gia-tiem-moi) or [what one set of nails really earns](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
    {
      id: "twenty-percent-off",
      title: "20% off: the client saves a fifth, you lose more than half",
      blocks: [
        { img: { src: shot("tiem-con-lai-so-sanh"), w: 900, h: 980, alt: "Video frame “What the salon keeps”: a bar of €27 when sold separately and a much shorter bar of €10 at 20% off, marked as an example", caption: "Same work, much shorter bar." } },
        { p: "Twenty percent of €85 is €17. The client pays €68, the costs are still €58, and €10 is left. All of the €17 came out of your €27." },
        { p: "Here are the three ways side by side. The last column shows how many you have to sell to keep €270, which is what ten full-price clients leave:" },
        {
          table: {
            head: ["Offer", "Client pays", "Salon keeps", "Sales needed for €270"],
            rows: [
              ["Sold separately", "€85", "€27", "10"],
              ["Package, €5 off", "€80", "€22", "13"],
              ["Package, 20% off", "€68", "€10", "27"],
            ],
          },
        },
        { p: "Seventeen more clients to wash, dry, polish and clean up after, for the same money. If you're tempted to go even lower, read [is a 50% discount worth it?](lesson:giam-gia-50-co-loi) before the sign goes up." },
      ],
    },
    {
      id: "discount-what-is-left",
      title: "Step 1: discount from what is left",
      blocks: [
        { img: { src: shot("combo-bot-tu-phan-con-lai"), w: 900, h: 980, alt: "Video frame “Discount what's left”: combo €80, the salon keeps €22", caption: "Five euros off, and a round price." } },
        { p: "Hanna looks at the €27 and asks how much of it she wants to keep. She takes five euros off. The package is €80 and the salon keeps €22." },
        { p: "You can do the same with one line: **the most you can take off = both prices − both costs − what you want to keep**. If you want to keep at least €20, that's 85 − 58 − 20 = €7. Seven euros is your limit." },
        { p: "Then advertise the amount and not a percentage. “Blow-dry and gel polish, €5 less together” is easy to understand, and nobody holds it up against the “20% off” sign down the street. Remember the tax: in many countries, prices shown to consumers must include it." },
      ],
    },
    {
      id: "same-time",
      title: "Step 2: pair services you can do at the same time",
      blocks: [
        { p: "One after the other, the two services take 45 + 40 = 85 minutes. If the hairdresser does the hair while a tech does the hands, the client leaves sooner and the chair is free sooner. Say it takes your team 50 minutes together:" },
        {
          table: {
            head: ["How", "Time", "Salon keeps", "Per chair hour"],
            rows: [
              ["One after the other", "85 min", "€27", "About €19"],
              ["Package, same time", "50 min", "€22", "About €26"],
            ],
          },
        },
        { p: "The package is cheaper and the chair still earns more per hour, as long as somebody sits down in it afterwards. Wages don't go down, because two people are still doing their full share." },
        { p: "Plan the order. A hairdryer can blow hair and dust into gel that isn't cured, so agree who does what and when. There is more on that in [hair and nails in one visit](lesson:lam-toc-va-mong-cung-buoi). Two services done by the same person save little time, so take less off those." },
      ],
    },
    {
      id: "slow-hours",
      title: "Steps 3 and 4: slow hours, and a check every month",
      blocks: [
        { img: { src: shot("ban-vao-gio-vang"), w: 900, h: 980, alt: "Video frame “Slow hours only”: Tuesday to Thursday, before 3 pm", caption: "A full Saturday doesn't need a package." } },
        { p: "On an empty Wednesday morning, €22 is better than nothing. On a Saturday afternoon somebody would have paid full price for that chair, so the package simply costs you €5. Hanna sells hers from Tuesday to Thursday, before three o'clock. Look at your own calendar for your own slow hours." },
        { p: "In VaraaAi you can add the package as its own line under [services](lesson:dich-vu), with its own price and minutes. Put the hours in the name: “Blow-dry + gel polish, Tue–Thu before 3 pm”." },
        { p: "At the end of the month, ask four questions. Say you sold 20 packages:" },
        {
          table: {
            head: ["Question", "Example", "What to do"],
            rows: [
              ["How much did they leave?", "20 × 22 = €440", "Write it down for next month"],
              ["Who would have bought both anyway?", "8 clients, so 8 × 5 = €40 given away", "If that's nearly everyone, the package isn't helping"],
              ["Have costs gone up?", "€2 more in supplies leaves €20 each", "Change the price or the pairing"],
              ["Did it creep into busy hours?", "5 were on Saturday afternoon", "Remind the team of the hours"],
            ],
          },
        },
        { note: "“I have a package tomorrow: blow-dry and gel polish for 80 euros, done at the same time, so you're not here all day. Separately it's 85. Would ten or one suit you?”", kind: "tip", title: "A line for the front desk (put your price with tax in it)" },
        { p: "If a client only wants one of the two, that's fine. [Offering an extra without being pushy](lesson:moi-them-dich-vu) covers how to ask." },
      ],
    },
  ],
  howTo: {
    title: "Build a package in twenty minutes",
    id: "build-a-package",
    after: "slow-hours",
    lead: "You need paper, a calculator and your price list.",
    steps: [
      { name: "Pick two services", text: "Choose two that clients often want together and that two people can do at once." },
      { name: "Add up prices and costs", text: "Prices minus costs is what's left. In the example, 85 minus 58 is 27." },
      { name: "Decide what you keep", text: "Write down the least the salon should keep per package. Only the rest can go to the client." },
      { name: "Choose the hours", text: "Look at the last four weeks in your calendar and find the times that stay empty." },
      { name: "Set a review date", text: "Put one day at the end of the month in the calendar. Then keep it, change it or drop it." },
    ],
  },
  faq: [
    { q: "How much discount should a salon package have?", a: "Start with euros, not percent. Take both prices, subtract the costs and what you want to keep. In the example Hanna takes €5 off €85, about 6 percent." },
    { q: "Why does 20% off cost the salon more than half?", a: "Costs don't shrink with the price. The client saves €17, and all of it comes out of the €27 the salon would have kept." },
    { q: "Which services work well together?", a: "Two services that two people can do at once, such as a blow-dry and a manicure. The client sits for less time and the chair is free sooner." },
    { q: "Should I sell packages at the weekend?", a: "Only if your weekends are quiet. A package is there to fill empty chairs. When the chairs are full, it lowers the price for people who would have come anyway." },
  ],
  related: ["giam-gia-50-co-loi", "moi-them-dich-vu", "gia-tiem-moi", "lam-toc-va-mong-cung-buoi"],
};

export default article;
