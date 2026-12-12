import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/loi-nhuan-mot-bo-mong/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-profit-margin-on-one-set-of-nails",
  lesson: "loi-nhuan-mot-bo-mong",
  category: "salon",
  title: "Nail salon profit margin, worked out on one €60 set of nails",
  metaTitle: "Nail salon profit margin: what is left of a €60 set",
  metaDescription:
    "Nail salon profit margin worked out on one €60 set: pay, rent, supplies, VAT, front desk and fixes, what happens in a slow month, and how to run your numbers.",
  keyword: "nail salon profit margin",
  keywords: ["how much does a nail salon owner make", "nail salon monthly expenses", "cost per set of nails", "is a nail salon profitable", "nail tech commission split", "nail salon slow month"],
  excerpt: "A client pays €60 and the owner keeps €5 in this example. Every cost in one table, what a slow month does to it, and how to do the same math for your salon.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/loi-nhuan-mot-bo-mong/minh-hoa-loi-nhuan-mot-bo-mong.webp",
    alt: "Drawing of a salon owner at a desk full of bills at night on the left and a client in a blue sweater on the right",
  },
  takeaways: [
    "In the video's example a €60 set costs €55 to deliver. **The owner keeps €5, about 8 percent.**",
    "The salon's “more than half” is €36 after pay, and €31 of it goes to rent, VAT, supplies and other costs.",
    "Rent, front desk and software cost the same in a quiet month, so **each set has to carry more**.",
    "If techs are paid by the hour, a small drop in clients can wipe out the margin.",
    "Calmly showing your team the math on one set helps everyone understand the salon.",
  ],
  intro: [
    "People tend to guess a nail salon profit margin from the price list. A client pays €60, so the owner must be doing great. Her techs think so too. In the video Lina asks Hanna, “You keep more than half. You must be doing well?” That night Hanna works out every euro.",
    "This article goes with the video lesson “A client pays €60: how much does the owner keep?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are an example of a five-chair salon in a busy month. Your numbers will differ, but the method carries over.",
  ],
  sections: [
    {
      id: "pay-comes-first",
      title: "First, the person who did the nails",
      blocks: [
        { p: "Lina does the set. Her pay and employer costs come to €24. That leaves €36, the “more than half” she is thinking of. Her side of the sum is finished, and the salon's side is just starting." },
        { img: { src: img("tho-nhan-160k"), alt: "One set of nails: pay and employer costs €24 out of what the client pays, example for 5 chairs in a busy month", caption: "Pay is the largest single cost in the set.", w: 900, h: 980 } },
        { p: "How you pay people changes this line a lot. The next lesson compares [salary, commission and chair rental](lesson:luong-an-chia-thue-ghe). Employment and tax rules differ by country. Finland, for example, has no statutory minimum wage; minimums come from collective agreements. Ask an accountant before you choose a model." },
      ],
    },
    {
      id: "the-other-seven-costs",
      title: "Seven more costs that clients and techs rarely see",
      blocks: [
        { p: "Rent split across every client is €6. Polish, gel, towels and tools are €4. Power, water and heating are €2." },
        { img: { src: img("mat-bang-vat-tu-dien-nuoc"), alt: "One set of nails with more costs added: polish, gel and tools €4, power, water and heating €2, next to pay €24 and rent €6", caption: "Pay, rent, supplies and utilities: €36 so far.", w: 900, h: 980 } },
        { p: "Then VAT at €12, the front desk at €3, software and ads at €2, and fixes and cancellations at €2. The small ones arrive on different days of the month, which makes them easy to forget." },
        { img: { src: img("du-tam-khoan-chi-phi"), alt: "One set of nails with all eight costs: 24 pay, 6 rent, 4 gel, 2 utilities, 12 VAT, 3 front desk, 2 software and ads, 2 fixes and cancellations", caption: "All eight costs inside one €60 set.", w: 900, h: 980 } },
        {
          table: {
            head: ["Cost", "Amount", "Share of €60", "Smaller in a slow month?"],
            rows: [
              ["Pay and employer costs", "€24", "40%", "Only if pay follows the work"],
              ["VAT", "€12", "20%", "Yes, it follows sales"],
              ["Rent", "€6", "10%", "No"],
              ["Polish, gel, towels, tools", "€4", "6.7%", "Yes"],
              ["Front desk", "€3", "5%", "No"],
              ["Power, water, heating", "€2", "3.3%", "Partly"],
              ["Software and ads", "€2", "3.3%", "No"],
              ["Fixes and cancellations", "€2", "3.3%", "Varies"],
              ["**Total costs**", "**€55**", "**91.7%**", ""],
              ["**Owner keeps**", "**€5**", "**8.3%**", ""],
            ],
          },
        },
        { note: "Finland's general VAT rate is 25.5% in 2026. On a €60 price including VAT that is 60 − 60 ÷ 1.255, or about €12.19, rounded to €12 in the video. Rates and exemptions differ by country, and VAT on your purchases is handled separately in the books, so get your own figures from an accountant.", kind: "info", title: "Where the €12 comes from" },
      ],
    },
    {
      id: "what-is-left",
      title: "What is left: €5, when every chair is full",
      blocks: [
        { img: { src: img("chu-con-lai-60k"), alt: "The owner keeps €5, 8%: costs €55, owner €5, marked as an example", caption: "About eight percent, in a busy month.", w: 900, h: 980 } },
        { p: "At 400 sets like this in a month, €2,000 is left. From that the owner still has to cover things that are missing from the table: loan payments, a new lamp, and her own unpaid hours with orders, messages and bookkeeping." },
        { p: "Now take clients away. Rent, front desk and software are €11 per set when the salon is full. With fewer sets, the same bills are divided by a smaller number. The last column assumes techs are on fixed hours, so their pay stays the same as well." },
        {
          table: {
            head: ["Clients compared with a busy month", "Left per set, pay follows the work", "Left per set, pay is fixed"],
            rows: [
              ["100%", "€5.00", "€5.00"],
              ["90%", "about €3.80", "about €1.10"],
              ["80%", "about €2.25", "minus €3.75"],
              ["70%", "about €0.30", "minus €10"],
              ["60%", "minus €2.30", "minus €18.30"],
            ],
          },
        },
        { p: "With fixed pay, this example salon is at zero once it loses about one client in eight. That is why empty slots and no-shows hurt more than they seem to. Related lessons: [deposits](lesson:dat-coc-giu-lich) and [slow months, busy months](lesson:thang-dong-thang-vang)." },
      ],
    },
    {
      id: "where-to-improve",
      title: "Where you can improve the margin",
      blocks: [
        {
          ul: [
            "**Price:** go from €60 to €66 and VAT takes about €1.20 of the extra €6. If other costs stay put, the owner keeps roughly €9.80 instead of €5. If the tech gets 40 percent of the price, it is about €7.40. The lesson on [raising prices](lesson:tang-gia-lam-nail) covers how to tell clients.",
            "**Empty slots:** every extra client in a quiet hour spreads the rent over more sets.",
            "**Supplies:** check stock monthly and stop buying colors nobody picks.",
            "**Fixes and cancellations:** find out why gel lifts, send reminders and write a clear cancellation policy.",
          ],
        },
        { p: "Start with real figures. VaraaAi's [revenue by staff member](lesson:doanh-thu-nhan-vien) shows what each person brought in for a period, and the calendar shows how many visits were completed." },
      ],
    },
    {
      id: "talk-to-your-techs",
      title: "How to talk about money with your techs",
      blocks: [
        { p: "Lina looks at the numbers, goes quiet, then says: “I didn't know you carry that much.” Hanna hasn't complained or told her off for asking. Owners don't need pity. They need the team to understand, so everyone keeps the salon going together." },
        { note: "“That's a fair question. Let me show you where one €60 set goes. This is your part, this is VAT, this is rent and gel. In a full month this much is left. I'm showing you because I'd like us to work out how to fill the quiet hours.”", kind: "tip", title: "A way to open the conversation" },
        { p: "Show one set. Nobody needs to see a colleague's pay or the full accounts. And don't use the table to shut down a request for a raise; that deserves its own answer." },
      ],
    },
  ],
  howTo: {
    title: "Work out your own cost per set in 30 minutes",
    id: "your-cost-per-set",
    after: "where-to-improve",
    lead: "Use a month that is already finished, with real invoices.",
    supplies: ["The month's invoices for rent, utilities and supplies", "Payroll or commission figures", "The number of completed visits"],
    steps: [
      { name: "Count the sets", text: "Open the calendar and count completed visits. If your services vary a lot in length, count hours instead." },
      { name: "Add up the fixed costs", text: "Rent, front desk, software, ads and insurance, divided by the number of sets." },
      { name: "Add the costs of each set", text: "Pay, supplies and VAT. For supplies, divide the month's purchases by the number of sets." },
      { name: "Include fixes and no-shows", text: "Estimate the hours lost, turn them into money and spread them over all sets." },
      { name: "Subtract, then test a slow month", text: "See what is left of the price. Then repeat with 80 and 60 percent of the sets to see how much the salon can take." },
    ],
  },
  faq: [
    { q: "How much does the owner keep from a €60 set of nails?", a: "In the video's example, €5, or about 8 percent, after €55 in costs. That is a busy month in an illustrative five-chair salon, so run the same sum with your own invoices." },
    { q: "Is 8 percent a normal nail salon profit margin?", a: "The video doesn't claim that. It is the result of one worked example. Rent, pay model, tax and price level can move it a long way in either direction." },
    { q: "Why is my salon busy but there is no money left?", a: "Common reasons are a price that hasn't changed for years, frequent discounts and gaps between clients. Splitting one set into its costs shows which of them it is." },
    { q: "Should I show my techs the salon's costs?", a: "Showing the math for one set works well. Keep it calm and factual, and leave out other people's pay." },
    { q: "How often should I redo the calculation?", a: "Glance at visits and fixed costs monthly. Redo the whole thing whenever rent, pay or supply prices change, and check whether your prices still hold." },
  ],
  related: ["tang-gia-lam-nail", "luong-an-chia-thue-ghe", "thang-dong-thang-vang", "doanh-thu-nhan-vien"],
};

export default article;
