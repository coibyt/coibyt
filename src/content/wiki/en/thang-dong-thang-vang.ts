import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thang-dong-thang-vang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-slow-season-how-much-to-save",
  lesson: "thang-dong-thang-vang",
  category: "salon",
  title: "Salon slow season: how much to save in the busy months",
  metaTitle: "Salon slow season: how much should you save?",
  metaDescription:
    "Get ready for your salon slow season: split busy-month money into four jars, build three months of fixed costs, and use the quiet weeks for useful work.",
  keyword: "salon slow season",
  keywords: ["salon cash flow", "salon emergency fund", "salon slow in January", "salon fixed costs", "how much should a salon owner pay herself", "what to do when the salon is slow"],
  excerpt: "December brings €28,000, January €12,000, and fixed costs stay at €15,000. Four jars keep Hanna's salon from coming up short again.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/thang-dong-thang-vang/minh-hoa-thang-dong-thang-vang.webp",
    alt: "Illustration: the salon owner working at the nail table on the left, and sitting at a desk covered in bills on the right",
  },
  takeaways: [
    "Busy-month sales already have work to do: next month's rent and wages are in there.",
    "Split the money into **four jars**: fixed costs, supplies and taxes, savings, your own pay.",
    "Aim for **three months of fixed costs**. At €15,000 a month that is €45,000.",
    "€5,000 from each busy month gets there in nine goes.",
    "Use slow weeks to message old clients, fix tools and practice.",
  ],
  intro: [
    "Every owner knows the salon slow season is coming, and it still catches people out. Right before Christmas Hanna's salon is fully booked and sales hit €28,000. She is so happy that she buys a new chair, and a new phone too. Then January brings in €12,000.",
    "This article accompanies the video lesson “Busy months and slow months: how much should a salon save?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters. All figures are examples, given without VAT.",
  ],
  sections: [
    {
      id: "why-money-runs-out",
      title: "Why the money runs out after a record month",
      blocks: [
        { p: "Sales can drop fast. Rent, wages and power do not move. Hanna's fixed costs are €15,000 whether the chairs are full or empty, so January's €12,000 leaves her €3,000 short, and that is before buying any gel." },
        { img: { src: img("truoc-va-sau-tet"), alt: "Two bars: sales of €28,000 in December and €12,000 in January after Christmas, marked as an example", w: 900, h: 980, caption: "Sales fall by €16,000. Fixed costs stay put." } },
        { p: "Lina asks the obvious question: “But didn't we make 28,000 last month?” They did. Put the two months together and there is €40,000 of sales against €30,000 of fixed costs, so €10,000 is left for supplies, taxes and Hanna. The salon is healthy. The money simply went out before the quiet month arrived." },
      ],
    },
    {
      id: "four-jars",
      title: "Split busy-month money into four jars",
      blocks: [
        { p: "From then on Hanna splits the money first and spends second." },
        {
          table: {
            head: ["Jar", "What it pays for", "Example", "Share of €28,000"],
            rows: [
              ["1. Fixed costs", "Rent, wages, power", "€15,000", "about 54%"],
              ["2. Supplies and taxes", "Orders and taxes", "€5,000", "about 18%"],
              ["3. Savings", "Slow months", "€5,000", "about 18%"],
              ["4. The owner's pay", "What's left", "€3,000", "about 11%"],
            ],
          },
        },
        { img: { src: img("chia-tien-bon-hu"), alt: "Four jars: fixed costs €15,000, supplies and taxes €5,000, savings €5,000, the owner's pay €3,000", w: 900, h: 980 } },
        { p: "Savings come before the owner's pay on purpose. A jar that gets whatever remains at the end usually gets nothing. Your own pay still belongs on the list, because a salon that pays everyone except you has a pricing problem." },
        { p: "The jars can be real bank accounts. One extra account for jars two and three is enough. Move the money on the day you close the month." },
        { note: "VAT you collect is not salon income. In Finland the general rate is 25.5% in 2026 (vero.fi), so €28,000 of sales without VAT carries €7,140 of VAT on top, before deductions for your purchases. Keep it apart from the four jars. Tax rules differ by country, so ask your accountant what to set aside.", kind: "warn", title: "Keep VAT out of the jars" },
      ],
    },
    {
      id: "how-much-is-enough",
      title: "How much is enough?",
      blocks: [
        { p: "Aim for three months of fixed costs. For Hanna that is 3 × 15,000 = €45,000. It sounds like a lot, but nobody has to find it at once. Put away €5,000 in each busy month and nine busy months cover it." },
        { img: { src: img("quy-ba-thang-chi-phi"), alt: "The sum for three months of fixed costs: 3 times 15,000 equals €45,000, marked as an example", w: 900, h: 980 } },
        { p: "What does that buy? If the salon had to close and nothing came in, €45,000 pays three months of fixed costs. If you only hit months like Hanna's January, each €3,000 short, it covers fifteen of them." },
        { p: "A smaller example: two chairs, €5,000 of fixed costs a month. The target is €15,000. Saving €1,000 in each busy month takes fifteen of them, so set nearer goals. One month of costs first, then two, then three." },
      ],
    },
    {
      id: "slow-month-jobs",
      title: "What to do when the salon is quiet",
      blocks: [
        { img: { src: img("viec-nen-lam-thang-vang"), alt: "Slow month list: message old clients and invite them back, fix tools and practice, because there is no time when you are busy", w: 900, h: 980 } },
        {
          ul: [
            "**Message old clients.** The [client list](lesson:khach-hang) in VaraaAi can show who has not been in for a long time. Write to them by name and mention their last set.",
            "**Fix and clean.** Lamps, drills, chairs, dust filters. Count the stock and throw out expired product.",
            "**Practice.** One technique a week, with your strongest tech teaching. Photograph the results for your salon page.",
            "**Plan holidays.** Time off in January costs you less than time off in December. Agree on it with the team, within the employment rules where you are.",
          ],
        },
        { p: "A message you can copy: “Hi Maria, it's Lina from the salon. How did the milky pink set hold up? We have free times on Wednesday morning and Thursday afternoon if you'd like a fresh one.” It offers no discount, and it does not need one. If you do want a campaign, run the numbers in [is a 50% discount worth it](lesson:giam-gia-50-co-loi) first." },
      ],
    },
    {
      id: "plan-the-year",
      title: "Mark the slow months before they come",
      blocks: [
        { p: "Take the last twelve months of sales and mark the high and low ones. A salon near a school may be dead in July while one by the beach is packed. If you are new, start writing the figures down this month. The [overview page](lesson:tong-quan) in VaraaAi helps you follow bookings and sales." },
        { p: "Once the pattern is on paper, big purchases have a natural place: after the jars are filled, and not in the week before the quiet season. Hanna can still buy the chair. To see how much each set adds to your fixed costs, read [the profit on one set of nails](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
  ],
  howTo: {
    title: "Build your slow-season fund",
    id: "build-the-fund",
    after: "how-much-is-enough",
    lead: "Start on the day you close the books for a busy month.",
    steps: [
      { name: "Add up fixed costs", text: "Rent, wages with side costs, power, insurance, software. Use a three-month average." },
      { name: "Multiply by three", text: "That is your target. Write it where you do the books." },
      { name: "Open a separate account", text: "Keep the fund away from the account you pay bills from." },
      { name: "Move the money first", text: "Fill the jars before you spend, with savings ahead of your own pay." },
      { name: "Check every quarter", text: "Divide the fund by one month of fixed costs. The answer is how many months your salon could last." },
    ],
  },
  faq: [
    { q: "How much should a salon keep in savings?", a: "The video suggests three months of fixed costs. With €15,000 a month that is €45,000. If you are starting from zero, make one month your first goal." },
    { q: "What counts as a fixed cost in a salon?", a: "Anything you pay even when no client walks in: rent, agreed wages, power, insurance, software. Gel and other supplies rise and fall with bookings, so they go in the second jar." },
    { q: "Why is January slow for salons?", a: "In the example, clients get their nails done before Christmas and spend less afterwards. Your own calendar is a better guide than any rule, so compare the same months from earlier years." },
    { q: "How much should a salon owner pay herself?", a: "In the example €3,000 is left after the other three jars. Yours will differ. Choose a fixed amount you can keep up in slow months, and ask an accountant how to draw it in your type of company." },
    { q: "Should I discount in the slow season?", a: "A small discount in hours that would be empty can work. Work out what is left after wages and materials first, and contact your existing clients before you pay for ads." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "giam-gia-50-co-loi", "khach-hang", "nghi-mot-tuan-tiem-van-chay"],
};

export default article;
