import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/vay-tien-mo-tiem/${name}.webp`;
const shot = (name: string) => `/wiki/vay-tien-mo-tiem/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "loan-to-open-a-salon",
  lesson: "vay-tien-mo-tiem",
  category: "salon",
  title: "A loan to open a salon: work out what you can pay back before you ask how much you can get",
  metaTitle: "A loan to open a salon: what can you pay back?",
  metaDescription:
    "Thinking of a loan to open a salon? Start from your slowest month. Three steps to a monthly payment you can manage, two loans compared and what to ask.",
  keyword: "loan to open a salon",
  keywords: ["salon business loan", "how much should I borrow for a salon", "salon loan monthly payment", "total cost of a loan", "questions to ask before a business loan"],
  excerpt: "The bank says Hanna can borrow €20,000. She looks at her slowest month, decides she can pay about €400 a month, and borrows €6,000. The sums are here to copy.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-vay-tien-mo-tiem"),
    alt: "Illustration: a salon owner and an adviser at a laptop on the left, the owner thinking on the right",
  },
  takeaways: [
    "The bank decides what you can borrow. Only you know **what you can pay back**.",
    "Use your **slowest month**, because the payment is due in that month too.",
    "Hanna pays at most one third of what is left in that month. It's her own rule of thumb, so set yours.",
    "Ask for **the total you will pay, interest and fees included**. In the example, €6,000 costs €6,840.",
    "Let someone who knows numbers read the papers before you sign.",
  ],
  intro: [
    "When you ask for a loan to open a salon, it feels great to hear “you can borrow twenty thousand”. Hanna is a little short for her second salon, and for a moment she can breathe. Lina is thrilled: “Take it all, then you can relax!” That evening Hanna does the sums, and the number she picks is a lot smaller.",
    "This article goes with the video lesson “A loan for your salon: what can you pay each month?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters and amounts are examples. This is general information, not financial advice. Loan terms differ by country and lender, so talk to an accountant or a financial adviser before you sign.",
  ],
  sections: [
    {
      id: "borrow-or-pay-back",
      title: "What you can borrow and what you can pay back",
      blocks: [
        { p: "A lender looks at your papers, your income and what you own, and names a figure. They don't see how quiet February gets, or that the water heater is on its last legs. You have to bring that to the table yourself." },
        { p: "Borrowing extra “to relax” has a price too. You pay interest on money that just sits there, and money that sits there tends to get spent. So first find out how much is missing. In [what it costs to open a salon](lesson:mo-tiem-can-bao-nhieu-tien) Hanna needs 32,000 euros and has 30,000." },
      ],
    },
    {
      id: "slowest-month",
      title: "Step 1: look at your slowest month",
      blocks: [
        { img: { src: shot("thang-vang-nhat"), w: 900, h: 980, alt: "Video frame: “The slowest month, €1,200 left”, marked as an example", caption: "The payment is the same in a slow month." } },
        { p: "Anyone can make a payment in December. Hanna opens last year's books and looks for the weakest month. After rent, wages and supplies, the old salon had 1,200 euros left." },
        { p: "You need twelve months of figures to find yours. If you don't have them, start now with [five numbers a week](lesson:nam-con-so-moi-tuan). If you live on the salon's profit, take off what goes to your household first." },
      ],
    },
    {
      id: "one-third",
      title: "Step 2: pay only part of it",
      blocks: [
        { img: { src: shot("chi-tra-mot-phan-ba"), w: 900, h: 980, alt: "Video frame: “Only one third, €400 a month”, marked as an example", caption: "One third is the limit Hanna chose for herself." } },
        { p: "Hanna dares to pay one third: 1,200 divided by 3 is 400 euros a month. The rest stays for a broken machine, a sick tech or a month that is slower still. One third is her rule in this story. It is no official standard, and with no cushion in the bank you might choose less." },
        { p: "Test it on a worse month as well. Say next year's slowest month leaves only 900 euros. After a payment of 380, there is 520 left. That's tight, but she doesn't have to borrow again." },
      ],
    },
    {
      id: "ask-for-the-total",
      title: "Step 3: ask what you pay in total",
      blocks: [
        { p: "“It's only 380 a month” sounds light. The next questions are for how many months, and what that adds up to. This is Hanna's loan:" },
        { img: { src: shot("khoan-vay-cua-chi-thu"), w: 900, h: 980, alt: "Table of Hanna's loan: borrowed €6,000, not €20,000; each month €380 for 18 months; total to pay, loan plus interest, €6,840; marked as an example", caption: "380 × 18 = 6,840 euros." } },
        { p: "380 × 18 = 6,840 euros, so borrowing 6,000 costs her 840. With the total in hand you can compare offers. Here is a second loan next to it, also an example:" },
        {
          table: {
            head: ["", "Loan A (Hanna's)", "Loan B (extra example)"],
            rows: [
              ["Borrowed", "€6,000", "€6,000"],
              ["Each month", "€380", "€290"],
              ["Months", "18", "26"],
              ["Total to pay", "€6,840", "€7,540"],
              ["Cost of borrowing", "€840", "€1,540"],
            ],
          },
        },
        { p: "Loan B is 90 euros lighter each month and 700 euros dearer in the end. It can still be the right one, for instance if your slowest month can't carry more than 300. Just know that you're paying 700 euros for the easier months." },
        { img: { src: shot("hoi-tong-so-tien"), w: 900, h: 980, alt: "Video frame: “Ask for the total: loan plus interest”", caption: "Ask about fees at the same time." } },
      ],
    },
    {
      id: "what-if-she-took-it-all",
      title: "What if Hanna had taken all €20,000?",
      blocks: [
        { p: "Scale up the same loan: 20,000 divided by 6,000, times 380, is about 1,267 euros a month. Her slowest month leaves 1,200. In that month she would be paying the bank out of her own pocket, even though the salon made money. A longer loan would bring the payment down and the total up." },
        { p: "With 6,000 borrowed she has 30,000 + 6,000 = 36,000 euros. Opening and three slow months take 32,000, which leaves 4,000 for surprises. Keep in mind that payments start while the new place is still quiet: 3 × 380 = 1,140 euros in the first three months. Hanna plans to take that from the old salon's profit. If this is your first salon, add it to your running costs." },
        { note: "Borrowing to open a salon is one thing. Borrowing to pay wages in a salon that loses money every month only moves the problem. Look at prices, hours and rent first.", kind: "warn", title: "Stop for a moment" },
      ],
    },
    {
      id: "questions-to-bring",
      title: "Questions to bring to the meeting",
      blocks: [
        { p: "Copy these to your phone and write down the answers on the spot:" },
        {
          ul: [
            "“What will I pay in total, with interest and all fees?”",
            "“Is the interest fixed, or can it change? What would the payment be if it goes up?”",
            "“Does it cost anything to pay the loan back early?”",
            "“What happens if I'm a month late, and who do I call?”",
            "“What do I have to put up as security? If the salon closes, what do I still owe personally?”",
            "“Can I take the contract home and read it?”",
          ],
        },
        { p: "The question about security is the one people feel awkward about, so ask it first. A loan from family needs paper too: how much, which day of the month, and what happens if you're late. If that person would rather share the profit than get the money back, you're talking about [a business partner](lesson:hun-von-voi-ban), and that takes a different agreement." },
        { p: "Bring a year of income and expenses with you. If you use VaraaAi, [revenue per tech](lesson:doanh-thu-nhan-vien) gives you the sales side. You still need your own record of the expenses." },
      ],
    },
  ],
  howTo: {
    title: "Find your monthly payment in ten minutes",
    id: "find-your-payment",
    after: "ask-for-the-total",
    lead: "Have the last twelve months of income and expenses in front of you.",
    steps: [
      { name: "Find the lowest month", text: "Take sales minus every cost, including what goes to your household. Circle the month with the least left." },
      { name: "Choose your share", text: "Hanna uses one third. Choose an amount that still lets you sleep in that month." },
      { name: "Multiply", text: "Monthly payment times number of months, plus fees. That is the real price of the loan." },
      { name: "Try a worse month", text: "Take a quarter off your lowest month and check whether you could still pay." },
    ],
  },
  faq: [
    { q: "How much should I borrow to open a salon?", a: "Enough to cover what's missing plus a margin, with a payment your slowest month can carry. Hanna is 2,000 short, borrows 6,000 and pays 380 a month. Your figures will differ, so go through them with an accountant." },
    { q: "It's my first salon, so I have no slowest month. What now?", a: "Use your current income. Assume the salon makes no profit for the first months and ask where each payment would come from. If you can't answer, borrow less or wait a bit." },
    { q: "Is a lower monthly payment a better loan?", a: "Not always. Lower payments usually run for longer, so the total can be higher. Compare the totals for the same amount borrowed." },
    { q: "Who should I ask before signing?", a: "Your accountant, or an adviser who earns nothing from that loan. Bring the contract and a year of income and expenses." },
  ],
  related: ["mo-tiem-can-bao-nhieu-tien", "hun-von-voi-ban", "thang-dong-thang-vang", "nam-con-so-moi-tuan"],
};

export default article;
