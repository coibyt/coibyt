import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lam-tho-hay-mo-tiem/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "should-i-open-my-own-nail-salon",
  lesson: "lam-tho-hay-mo-tiem",
  category: "salon",
  title: "Should I open my own nail salon? Owner or employee, side by side",
  metaTitle: "Should I open my own nail salon? 3 questions to ask",
  metaDescription:
    "Should you open your own nail salon or stay an employee? Compare money, hours and pressure, add up a whole year, and answer three questions before you sign.",
  keyword: "open my own nail salon",
  keywords: ["nail tech or salon owner", "salon owner income", "how much money to open a nail salon", "rent a chair in a salon", "booth rental nail tech", "opening a salon checklist"],
  excerpt: "Lina asks if she should open her own salon. Hanna draws a table and asks three questions back. You can do the same exercise tonight.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/lam-tho-hay-mo-tiem/minh-hoa-lam-tho-hay-mo-tiem.webp",
    alt: "Illustration: a nail tech with a ponytail holding a nail brush on the left, and the salon owner deep in thought on the right",
  },
  takeaways: [
    "An employee has steady pay and goes home after the shift. An owner decides everything and takes the bad months too.",
    "In the example an employee makes €2,300 a month. An owner might make €4,000, or lose €1,000.",
    "Ask three things: **six months of costs saved, able to handle a month with no income, happy managing people**.",
    "If one is missing, another year as an employee isn't time lost.",
    "The middle way is to **rent one chair** in an existing salon.",
  ],
  intro: [
    "“Should I open my own nail salon?” is a question many techs ask after a busy week, when they can see how much money crosses the desk. Lina asks Hanna exactly that. Hanna doesn't answer right away. She takes a sheet of paper and draws a table.",
    "This article goes with the video lesson “Open your own nail salon or stay an employee? 3 questions to ask” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. Nobody here will tell you to quit or to stay. You get a way to work it out.",
  ],
  sections: [
    {
      id: "side-by-side",
      title: "Employee and owner, side by side",
      blocks: [
        {
          table: {
            head: ["", "Employee", "Owner"],
            rows: [
              ["Money", "About €2,300 a month, fairly steady", "Might make €4,000, or lose €1,000"],
              ["Hours", "Home after the shift", "Still doing the books at home"],
              ["Pressure", "The nails", "Rent, team, clients"],
              ["What you get", "You focus on the craft", "You decide"],
            ],
          },
        },
        { img: { src: img("so-tien-tho-va-chu"), alt: "Money compared: an employee fairly steady at €2,300, an owner anywhere from minus €1,000 to €4,000 a month, example", w: 900, h: 980 } },
        { h3: "Add up the whole year" },
        { p: "A €4,000 month looks great on its own. Over twelve months the employee makes 2,300 × 12 = €27,600. For the owner it depends on how many months go well:" },
        {
          table: {
            head: ["The owner's year", "Sum", "Total", "Against €27,600"],
            rows: [
              ["9 good months, 3 bad", "9 × 4,000 − 3 × 1,000", "€33,000", "€5,400 more"],
              ["8 good months, 4 bad", "8 × 4,000 − 4 × 1,000", "€28,000", "€400 more"],
              ["7 good months, 5 bad", "7 × 4,000 − 5 × 1,000", "€23,000", "€4,600 less"],
            ],
          },
        },
        { p: "This is only arithmetic on the two figures from the video. Real years have plenty of middling months. Still, it shows how little separates the two: one month going wrong changes who earned more. Any extra also has to pay back the money you put in at the start. Compare like with like, too: an owner's income and an employee's wage are taxed and insured differently." },
      ],
    },
    {
      id: "hours-and-pressure",
      title: "Hours and pressure",
      blocks: [
        { p: "When the employee's last client leaves, the day is over. The owner goes home and answers messages, orders gel and does the books. If you have small children or a second job, write down where those hours will come from." },
        { img: { src: img("so-gio-giac"), alt: "Hours compared: an employee goes home after the shift, an owner is still doing the books at home", w: 900, h: 980 } },
        { p: "The worry changes as well. A tech thinks about the set in front of her. An owner thinks about the rent due on Friday, the tech who called in sick and the client who wants a redo, all in one morning. Some people are good at that. Others are happiest with a brush in their hand, and that is a perfectly good career." },
        { img: { src: img("so-ap-luc"), alt: "Pressure compared: an employee worries about the nails, an owner about rent, team and clients", w: 900, h: 980 } },
        { note: "Ask your owner if you can help with orders, the schedule and the books for a month. You will learn whether you can stand that work, and it costs you nothing.", kind: "tip", title: "Try it first" },
      ],
    },
    {
      id: "three-questions",
      title: "Hanna's three questions",
      blocks: [
        { img: { src: img("ba-cau-tu-hoi"), alt: "Ask yourself 3 things: 6 months of costs saved, OK with a losing month, like managing people", w: 900, h: 980 } },
        { h3: "1. Do you have six months of costs saved?" },
        { p: "Count rent, wages and supplies. If a small salon of your own would cost, for example, €4,000 a month to run, six months is €24,000. The rent deposit, furniture and renovation come on top. Saving €500 a month takes 48 months. Saving €800 takes 30." },
        { h3: "2. Can you handle a month with no income?" },
        { p: "Your home still needs rent, food and loan payments. If one month without pay would put you in debt, build a separate cushion for the household and keep it apart from the salon's money." },
        { h3: "3. Do you like managing people?" },
        { p: "It means teaching, reminding and solving problems. Think of the last time a colleague's work was not good enough. Did you talk to her, or did you quietly fix it yourself? This can be learned, but you should want to learn it." },
        { p: "Three times yes, and you can start planning. If one is missing, wait a bit and work on that one." },
      ],
    },
    {
      id: "rent-a-chair",
      title: "The middle way: rent a chair",
      blocks: [
        { p: "You pay for one place in a salon, bring your own clients and set your own prices, without running the whole business. Say the chair costs €500 a month and each set leaves €45 after materials. You need 500 ÷ 45, so 12 sets, to cover the chair. After that the money goes toward your own pay, taxes and insurance." },
        { p: "Put the practical things in writing: who keeps the client list, who buys materials, opening hours, notice period. The article on [wages, commission and chair rental](lesson:luong-an-chia-thue-ghe) compares the three models." },
        { note: "Rules on chair rental, permits, tax and insurance differ by country. In Finland, whether a chair renter counts as an employee or an entrepreneur is judged on the whole picture (vero.fi), and the name of the contract does not settle it. Check with the tax authority or an accountant before you sign.", kind: "warn" },
      ],
    },
    {
      id: "use-the-year",
      title: "If you decide to wait, use the year",
      blocks: [
        { p: "Lina thinks for a while: “Then this year, I'll start saving.” Hanna smiles: “When you open your salon, I'll come and help.” A year of waiting is well spent if you:" },
        {
          ul: [
            "Move a fixed sum to savings on payday.",
            "Write down your own sales each month. If your salon uses [revenue per tech](lesson:doanh-thu-nhan-vien), the numbers are already there.",
            "Learn to work out [the profit on one set of nails](lesson:loi-nhuan-mot-bo-mong), rent and wages included.",
            "Take on one owner's job each quarter: orders, the schedule, complaints, price talks.",
            "Be honest with your boss about your plans, and check your contract before you contact any of the salon's clients.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Draw your own table in one evening",
    id: "draw-your-table",
    after: "three-questions",
    lead: "One sheet, two columns, your real numbers.",
    steps: [
      { name: "Write down your last 12 months of pay", text: "Add it up, tips included, and divide by twelve." },
      { name: "List the costs of the salon you want", text: "Ask for real rents in the area. Add power, supplies, wages and insurance." },
      { name: "Find the break-even point", text: "Divide the monthly costs by what one set leaves. That is how many sets you must do." },
      { name: "Test a bad month", text: "Halve the number of clients and count again. How many such months would your savings cover?" },
      { name: "Answer the three questions", text: "Write yes or not yet. For every “not yet”, add one step and a date to look at it again." },
    ],
  },
  faq: [
    { q: "How much money do I need to open a nail salon?", a: "The video's rule is six months of costs in savings. At an example €4,000 a month that is €24,000, plus the deposit, furniture and renovation. Rents vary a lot, so ask for real prices where you plan to open." },
    { q: "Do salon owners earn more than nail techs?", a: "Some months they do. In the example an owner might make €4,000 in one month and lose €1,000 in another, while the employee gets a steady €2,300. With eight good months the year comes out almost level." },
    { q: "Is renting a chair a good first step?", a: "It can be. You test having your own clients and prices with a much smaller bill. Check the contract and the rules in your country, because tax and employment status are not the same everywhere." },
    { q: "What if I am good at nails but dislike managing people?", a: "Then stay with the craft, or rent a chair and work alone. An employee gets to focus on the work, and you can still raise your income with skill and regular clients." },
    { q: "When am I ready to open my own salon?", a: "When you can say yes three times: six months of costs are saved, you can cope with a month without pay, and you like managing people. Then start the detailed plan." },
  ],
  related: ["luong-an-chia-thue-ghe", "loi-nhuan-mot-bo-mong", "thang-dong-thang-vang", "tho-gioi-muon-nghi"],
};

export default article;
