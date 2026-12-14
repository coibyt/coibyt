import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thue-tiem-nail-chuan-bi/${name}.webp`;
const shot = (name: string) => `/wiki/thue-tiem-nail-chuan-bi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-taxes-and-bookkeeping-habits",
  lesson: "thue-tiem-nail-chuan-bi",
  category: "salon",
  title: "Nail salon taxes: four record-keeping habits that make the due date easier",
  metaTitle: "Nail salon taxes: 4 bookkeeping habits for owners",
  metaDescription:
    "Nail salon taxes are easier with records. Four habits: a daily log, photos of receipts, tax money set aside weekly and a reminder two weeks before you file.",
  keyword: "nail salon taxes",
  keywords: ["salon bookkeeping", "how to keep receipts for a salon", "set aside money for taxes self employed", "questions to ask an accountant salon", "salon income and expenses log"],
  excerpt: "The return is due and Hanna can't find a single receipt. Four small habits stop that evening from happening again, with a sample log and questions for your accountant.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-thue-tiem-nail-chuan-bi"),
    alt: "Illustration: on the left a nail salon owner at a desk covered in bills, on the right the owner and an accountant looking at a laptop",
  },
  takeaways: [
    "The hardest part of tax is **having no records**, because then you have to guess a whole year.",
    "Write down money in and money out **every day**.",
    "**Photograph each receipt** while it's in your hand and save it in one folder, by month.",
    "Put a little tax money aside every week, and set a reminder two weeks before the due date.",
    "Rules change and differ by country. Ask the tax office or an accountant, not a group chat.",
  ],
  intro: [
    "Nail salon taxes tend to come up only when the return is nearly due. Hanna spends a whole evening going through drawers, bags and the boot of her car, and the receipts aren't there. Lina watches for a while and asks: “Why not keep them all in one place?”",
    "This article goes with the video lesson “Salon taxes: 4 habits that make the due date easier” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples. It's general information about keeping records, not tax advice. What you pay and when depends on your country and your type of business.",
  ],
  sections: [
    {
      id: "no-records",
      title: "The hardest part is having no records",
      blocks: [
        { p: "A tax form comes with instructions, and there are people you can ask. But nobody else can tell you what the lamp cost in March, or whether that €130 transfer was for polish or for a birthday present." },
        { p: "Missing records cost you time, in evenings spent scrolling through the bank app. They can also cost money: a salon expense you can't prove may not count as one. Ask where you file what is accepted." },
        { p: "So Hanna doesn't start by studying tax law. She starts with four habits that take a few minutes each." },
      ],
    },
    {
      id: "daily-log",
      title: "Habit 1: write down money in and money out, every day",
      blocks: [
        { img: { src: shot("ghi-tien-vo-tien-ra"), w: 900, h: 980, alt: "Video frame for habit one, “Write it down daily”: money in, money out", caption: "A few lines at closing time, while you still remember." } },
        { p: "Paper, a spreadsheet or an app will all do, as long as you open it daily. A sample day:" },
        {
          table: {
            head: ["What", "In", "Out", "Proof"],
            rows: [
              ["Cash from clients", "€120", "", "Cash count at closing"],
              ["Card payments", "€340", "", "Terminal report"],
              ["Gel and wipes", "", "€45", "Photo of the receipt"],
              ["Total", "€460", "€45", "Difference €415"],
            ],
          },
        },
        { p: "The last column matters most. Every line should point to a piece of paper, a photo or a line on a bank statement, so that you can answer a question about it six months later." },
        { p: "In VaraaAi the money taken for each booking is listed under [revenue by staff member](lesson:doanh-thu-nhan-vien), and you can [export it to Excel](lesson:xuat-excel) for your accountant. Costs such as rent and supplies you still log yourself. It's much easier once [salon money and home money are separate](lesson:tach-tien-tiem-tien-nha)." },
      ],
    },
    {
      id: "receipts",
      title: "Habit 2: photograph the receipt right away",
      blocks: [
        { img: { src: shot("chup-hoa-don-ngay"), w: 900, h: 980, alt: "Video frame for habit two, “Photograph receipts”: one folder, by month", caption: "Take the photo before the receipt goes into your bag." } },
        { p: "Right away means while you're still at the till. Till receipts fade, and the ones in a coat pocket end up in the wash. Make sure the photo shows the seller, the date, the items and the total." },
        { ul: [
          "One folder per year, with twelve folders inside, one per month.",
          "One naming style: **date, shop, amount**, such as “03-14 nail supplier 45”.",
          "Save receipts that arrive by email in the same place.",
          "Rent, power, insurance and software count as costs too, so keep those bills as well.",
          "If you buy for home and salon in one trip, ask for two receipts.",
        ] },
        { note: "Don't throw the paper away yet. How long you must keep records, and whether a photo is enough, depends on the country. Ask once and write the answer on the first page of your log.", kind: "warn", title: "Keep the paper until you've asked" },
      ],
    },
    {
      id: "tax-money-aside",
      title: "Habit 3: put tax money aside, a little every week",
      blocks: [
        { img: { src: shot("de-rieng-tien-thue"), w: 900, h: 980, alt: "Video frame for habit three, “Put tax money aside”: a little every week", caption: "Small weekly amounts instead of one large bill." } },
        { p: "A tax bill hurts because it comes all at once. If you have been open for a year, take what you paid last year and divide it by 52. If that was €5,200, the weekly amount is €100. Have you had more clients this year? Then the bill may be higher, so add a margin and check every quarter." },
        { p: "If the salon is new, ask an accountant for an estimate. Another salon's percentage can be wrong for you." },
        { p: "VAT is a separate matter. If you charge it, it's collected from clients on behalf of the state. General VAT in Finland, for instance, is 25.5% in 2026, so about €20 of a €100 set is VAT (100 × 25.5 ÷ 125.5 = 20.32), before you deduct the VAT on your purchases. Other countries have other rates, thresholds and rules." },
        { p: "Keep the money in an extra account called “Tax” and don't borrow from it for a new chair. The savings for [slow months](lesson:thang-dong-thang-vang) are yours. This money is already owed." },
      ],
    },
    {
      id: "due-dates",
      title: "Habit 4: due dates in the calendar, two weeks ahead",
      blocks: [
        { img: { src: shot("nhac-truoc-hai-tuan"), w: 900, h: 980, alt: "Video frame for habit four, “Due date in the calendar”: reminder 2 weeks before", caption: "Two weeks is enough to chase a missing receipt." } },
        { p: "There may be several due dates in a year. Get the list for your own business from the tax office or your accountant and enter them all in one sitting. Set two reminders for each: two weeks before, to collect papers, and three days before, to file." },
        { p: "If a receipt is missing, ask for a copy: “Hello, I bought gel from you on 14 March for €45. Could you send me a copy of the receipt for my bookkeeping? Thank you.”" },
      ],
    },
    {
      id: "who-to-ask",
      title: "Ask the right person, not the rumour",
      blocks: [
        { p: "Owners' groups are full of confident answers: “You don't need to report that.” The person writing may live in another country, run another type of business or remember an old rule. You are the one who signs the return." },
        { p: "One meeting with an accountant can save you a year of worry. Bring the last three months of your log and ask:" },
        { ol: [
          "Which taxes do I report, and when is each one due?",
          "Which costs can I deduct, and what proof do I need?",
          "How long do I keep receipts, and is a photo enough?",
          "How do I record the money I pay myself?",
          "How do I record tips, gift cards and deposits?",
          "How much should I set aside each week?",
        ] },
        { p: "Write down the answers with the date, and ask again next year." },
      ],
    },
  ],
  howTo: {
    title: "Start tonight: receipts in one place",
    id: "start-tonight",
    after: "who-to-ask",
    steps: [
      { name: "Collect the paper", text: "Drawers, bags, car, inbox. Put everything in one box first." },
      { name: "Photograph and sort", text: "Do this month first, then one older month each evening." },
      { name: "Open the log", text: "Four columns, starting today. Don't wait until you've caught up." },
      { name: "Set up the tax transfer", text: "A small amount to a separate account, on the same day every week." },
      { name: "Book the meeting", text: "Ask the six questions and put the due dates in your calendar." },
    ],
  },
  faq: [
    { q: "What taxes does a nail salon pay?", a: "It depends on the country, the business form and often on sales. Ask your tax office or an accountant, and tell them how the salon is registered." },
    { q: "What if I've lost a receipt?", a: "Ask the seller for a copy and keep the bank statement that shows the purchase. Whether a statement alone is accepted depends on local rules, so check." },
    { q: "Do I need an accountant for a small salon?", a: "Some owners keep the daily log and have an accountant check it now and then, others hand over everything. Either way you still take the photos, because an accountant can only work with what you send." },
    { q: "How much should I put aside for taxes each week?", a: "A starting point is last year's total divided by 52. In the example, €5,200 gives €100 a week. For a new salon, ask an accountant for an estimate." },
  ],
  related: ["tach-tien-tiem-tien-nha", "thang-dong-thang-vang", "doanh-thu-nhan-vien", "loi-nhuan-mot-bo-mong"],
};

export default article;
