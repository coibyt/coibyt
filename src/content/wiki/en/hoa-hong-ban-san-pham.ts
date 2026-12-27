import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hoa-hong-ban-san-pham/${name}.webp`;
const shot = (name: string) => `/wiki/hoa-hong-ban-san-pham/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-retail-commission",
  lesson: "hoa-hong-ban-san-pham",
  category: "salon",
  title: "Salon retail commission: the math on one bottle and four rules the team can remember",
  metaTitle: "Salon retail commission: a fair way to share it",
  metaDescription:
    "Salon retail commission without arguments: the math on one €20 bottle, four simple rules, a table to test your own percentage and a sales log to copy.",
  keyword: "salon retail commission",
  keywords: ["commission on product sales in a salon", "selling shampoo in a hair salon", "how to split commission between two staff", "salon retail profit example", "salon staff commission rules"],
  excerpt: "Leo says he sold them all. Ella says she recommended them first. Hanna does the math on one bottle in front of the team and sets four rules.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-hoa-hong-ban-san-pham"),
    alt: "Illustration: a hairdresser showing a plain shampoo bottle to a client beside a small shelf on the left, the owner with a calculator on the right",
  },
  takeaways: [
    "Do the math on **one bottle** with the team: €20 price, €12 cost, €2 commission, €6 left before other costs.",
    "Make commission a **share of the price**, so anyone can work it out.",
    "**It goes to the person who gave the advice.** Two people helped? Split it, and say so the same day.",
    "If the client returns the product, the commission comes off too.",
    "If a client doesn't need it, **don't push it**.",
  ],
  intro: [
    "Salon retail commission can start an argument in the first week. Hanna's new salon has a shampoo shelf, and they sell ten bottles. Leo says: “I sold them all.” Ella says: “I recommended them first.” Hanna takes one bottle and does the math with the team.",
    "This article goes with the video lesson “Selling products: how to share the commission” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative, and the prices are examples before tax. The percentage table, the sales log and the sample advice are extra.",
  ],
  sections: [
    {
      id: "math-on-one-bottle",
      title: "The math on one bottle",
      blocks: [
        { img: { src: shot("tinh-mot-chai-dau-goi"), w: 900, h: 980, alt: "Video frame “1 bottle of shampoo”: price before tax €20, cost paid to the supplier €12, commission 10% of the price €2, the salon keeps €6 before other costs, marked as an example", caption: "Once the team sees the numbers, €2 makes sense." } },
        { p: "It's easy to think a €20 bottle earns the salon €20. On paper it looks different:" },
        {
          table: {
            head: ["Item", "Amount", "Left"],
            rows: [
              ["Price before tax", "€20", "€20"],
              ["Paid to the supplier", "€12", "€8"],
              ["Commission, 10% of the price", "€2", "€6"],
            ],
          },
        },
        { p: "The €6 still has to cover broken and expired bottles, the shelf and card fees. In some countries the employer also pays contributions on commission, which leaves less." },
        { p: "Tax comes on top. In Finland the price shown to consumers includes VAT. At the general rate of 25.5 percent in 2026, that's 20 × 1.255 = €25.10 on the shelf. Work out commission from the price before tax, and tell the team so." },
      ],
    },
    {
      id: "what-percent",
      title: "What percent should you pay?",
      blocks: [
        { p: "Ten percent is Hanna's choice, not a standard. Try a few rates on the same bottle and see what your salon can carry:" },
        {
          table: {
            head: ["Commission", "Your tech gets", "Salon keeps per bottle", "Salon keeps on 32 bottles"],
            rows: [
              ["5%", "€1", "€7", "€224"],
              ["10%", "€2", "€6", "€192"],
              ["15%", "€3", "€5", "€160"],
              ["20%", "€4", "€4", "€128"],
            ],
          },
        },
        { p: "Your buying price changes everything. If a product costs you €16 and sells for €20, a 20 percent commission leaves nothing. Look at your products one by one and pick a rate that even the thinnest one can take." },
        { p: "Discounts bite too. At 20 percent off, the bottle sells for €16. Cost is still €12, commission is €1.60, and €2.40 is left where there used to be €6." },
      ],
    },
    {
      id: "who-earns-it",
      title: "Who earns it: the adviser or the person at the till?",
      blocks: [
        { img: { src: shot("ai-tu-van-nay-huong"), w: 900, h: 980, alt: "Video frame for rule two: “Advice earns it. Not the one at the till”", caption: "Taking the payment isn't the same as making the sale." } },
        { p: "Hanna's four rules take a minute to read:" },
        {
          ol: [
            "**Commission is a share of the price.** If it's based on profit, your team has to trust your numbers. With the price, anyone can work it out.",
            "**It goes to the person who gave the advice.** The one at the till doesn't count as the seller.",
            "**If two people helped, split it in half.** That's €1 each per bottle. Say so the same day.",
            "**If a client returns it, the commission comes off too.** That bottle was never really sold.",
          ],
        },
        { p: "And the ten bottles from the first week? There were no rules yet. The peaceful way is to split them all: 10 × €2 = €20, so €10 each. Then start with the new rules and leave the old story alone." },
      ],
    },
    {
      id: "two-people",
      title: "When two people helped, say so the same day",
      blocks: [
        { img: { src: shot("hai-nguoi-chia-doi"), w: 900, h: 980, alt: "Video frame for rule three: “Two helped? Split it. Say so the same day”", caption: "Three weeks later nobody remembers it the same way." } },
        { p: "Ella tells a client that coloured hair likes a mild shampoo. An hour later Leo takes the bottle down and lets her smell it. Both of them helped. Writing that down takes ten seconds when it happens." },
        { p: "Keep a notebook or a sheet at the desk, one line per bottle:" },
        {
          table: {
            head: ["Date", "Product", "Price", "Advice from", "Commission"],
            rows: [
              ["3 March", "Shampoo", "€20", "Leo", "€2"],
              ["3 March", "Shampoo", "€20", "Leo and Ella", "€1 and €1"],
              ["5 March", "Shampoo, returned", "−€20", "Leo", "−€2"],
            ],
          },
        },
        { p: "Write a return as a new line with a minus, and leave the old line where it is. If last month's pay has already gone out, ask your accountant how to correct it, because commission is pay." },
        { p: "Keep the bottles you sell apart from the ones at the basin. In VaraaAi, supplies belong in [stock](lesson:kho-hang), and things clients take home are under [products and orders](lesson:san-pham-don-hang)." },
      ],
    },
    {
      id: "do-not-push",
      title: "The rule that matters most: don't push it",
      blocks: [
        { p: "Commission can make people try too hard. A client who came for a haircut and heard about shampoo three times will think twice about coming back. So mention it once, when she asks or when there's a real reason." },
        { note: "“Your hair is freshly coloured, and I like this one because it's mild. What do you use at home? If you still have some, finish that first.”", kind: "tip", title: "Advice without pressure" },
        { p: "The last sentence may cost you a sale today. The client will remember that you were honest. If your team feels awkward about suggesting things, read [offering extras without being pushy](lesson:moi-them-dich-vu)." },
        { p: "Skip weekly targets, since they get people selling for the number. And don't let anyone promise what a shampoo can't do. If a client has a sore or itchy scalp or is losing a lot of hair, suggest a doctor and leave the bottle on the shelf." },
      ],
    },
    {
      id: "end-of-the-month",
      title: "End of the month: read the log together",
      blocks: [
        { img: { src: shot("hoa-hong-cuoi-thang"), w: 900, h: 980, alt: "Video frame “Commission this month”: Leo 20 bottles times €2 is €40, Ella 12 bottles times €2 is €24, marked as an example", caption: "Everyone can check the sum themselves." } },
        { p: "Leo: 20 bottles × €2 = €40. Ella: 12 × €2 = €24. That's 32 bottles and €64 in commission, and the salon keeps 32 × €6 = €192 before other costs." },
        { p: "Don't only praise the one who sold more. Leo washes hair all day, so shampoo comes up naturally. Ella's clients are more likely to ask about hand cream or cuticle oil." },
        { note: "Commission is part of a person's pay. Tax, contributions and employment rules differ by country. Put your rule in writing, add it to the work agreement and ask an accountant before the first payment. In Finland, check the sector's collective agreement as well.", kind: "warn", title: "Get it in writing" },
        { p: "How you pay for the services themselves is a separate question. See [salary, commission or chair rental](lesson:luong-an-chia-thue-ghe)." },
      ],
    },
  ],
  howTo: {
    title: "Set your commission rule in one meeting",
    id: "set-the-rule",
    after: "end-of-the-month",
    lead: "You need one bottle, a sheet of paper and half an hour.",
    steps: [
      { name: "Do one bottle", text: "Write down the price, the cost, the commission and what is left, where everyone can see." },
      { name: "Pick one percentage", text: "Test it on the product with the smallest margin. If that one can take it, the rest can too." },
      { name: "Read the four rules", text: "Share of the price, advice earns it, two people split it, returns come off." },
      { name: "Put a log at the desk", text: "One line per bottle, filled in when the client buys." },
      { name: "Check it and write it down", text: "Ask an accountant about tax and employment rules, then give everyone a copy." },
    ],
  },
  faq: [
    { q: "What is a normal commission on retail in a salon?", a: "We don't give a benchmark. Hanna uses 10 percent of the price as an example. Test your own rate on the product that costs you the most to buy, and see what's left after tax." },
    { q: "Should commission be based on price or profit?", a: "On price, your team can work it out themselves. On profit, the salon is safer with low-margin products, but you have to show what you paid for them." },
    { q: "Does the receptionist get commission?", a: "By Hanna's rules, not for taking the payment. If the receptionist is the one who advised the client, the commission is theirs like anyone else's." },
    { q: "What happens to commission when a product is returned?", a: "The commission for that bottle comes off. Write it as a minus line. If the wages have been paid, ask your accountant before you correct anything, because the rules differ by country." },
  ],
  related: ["moi-them-dich-vu", "luong-an-chia-thue-ghe", "san-pham-don-hang", "combo-van-co-loi"],
};

export default article;
