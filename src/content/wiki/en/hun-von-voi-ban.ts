import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hun-von-voi-ban/${name}.webp`;
const shot = (name: string) => `/wiki/hun-von-voi-ban/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "opening-a-salon-with-a-friend",
  lesson: "hun-von-voi-ban",
  category: "salon",
  title: "Opening a salon with a friend: five things to put on paper before any money moves",
  metaTitle: "Opening a salon with a friend: 5 things on paper",
  metaDescription:
    "Opening a salon with a friend? Write down five things first: who puts in what, profit and loss, who decides, wages, and how one of you can leave.",
  keyword: "opening a salon with a friend",
  keywords: ["salon partnership agreement", "business partner for a salon", "how to split profit in a salon", "salon partner wants to leave", "going into business with a friend"],
  excerpt: "Nina has been Hanna's friend for fifteen years and wants in. They write down five things, and at number four they find out they had been picturing different things.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-hun-von-voi-ban"),
    alt: "Illustration: a salon owner and her best friend in an orange blazer reading a sheet of paper together on the left, the owner talking with a tech at a table on the right",
  },
  takeaways: [
    "Write down five things: **who puts in what, profit and loss, who decides, wages, and what happens when one of you leaves**.",
    "Whoever works in the salon gets paid. **Wages first, profit after that.**",
    "Talk about losses at the start. Sharing a profit is the easy part.",
    "Agree now how a partner is paid back, and how fast.",
    "Have a legal expert read it **before you sign and before you transfer money**.",
  ],
  intro: [
    "Opening a salon with a friend usually begins with a happy phone call. Hanna's best friend Nina rings: “Let me be your partner!” They've known each other for fifteen years, so who needs paperwork? Hanna almost says yes. Then she thinks of a salon nearby. Two friends opened it together, and now they don't even say hello.",
    "This article goes with the video lesson “Business with a friend: what goes on paper?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters and figures are examples. This is general information, not legal advice. Business forms, liability for debts and tax differ by country, so have a local expert read your agreement before you sign.",
  ],
  sections: [
    {
      id: "who-puts-in-what",
      title: "1. Who puts in money, and who puts in work?",
      blocks: [
        { img: { src: shot("ai-gop-gi"), w: 900, h: 980, alt: "Video frame for the first point: “Who puts in what? Money or work”", caption: "A name and a number on every line." } },
        { p: "Write down how much each of you pays, on what date and into which account. If someone brings chairs or machines, agree on their value and write that too. Work needs the same detail: how many days a week, doing what, starting when." },
        { p: "Clear up one word straight away. Is this money an **investment** or a **loan**? A loan is paid back whether the salon does well or not. An investor shares the good and the bad. Some people say “partner” while quietly expecting all their money back next year. If your friend needs to be sure of getting it back, write it up as [a loan](lesson:vay-tien-mo-tiem) instead." },
      ],
    },
    {
      id: "profit-and-loss",
      title: "2. How do you share a profit, and who carries a loss?",
      blocks: [
        { img: { src: shot("loi-va-lo"), w: 900, h: 980, alt: "Video frame for the second point: “Profit and loss. Who carries a loss?”", caption: "The second question is the one people skip." } },
        { p: "Say Hanna puts in 60% and Nina 40%, and they share in the same proportion. A profit of 1,000 euros gives Hanna 600 and Nina 400. A loss of 1,000 means Hanna covers 600 and Nina 400. That seems fair. Now ask what happens after three such months in a row, and how much each of you is willing to add before you stop and talk." },
        { p: "Also write down how often you pay out profit and how much stays in the salon first. If you empty the account every month, there's nothing left for [the slow season](lesson:thang-dong-thang-vang). The salon needs its own account as well, so shared money never runs through [one person's wallet](lesson:tach-tien-tiem-tien-nha)." },
      ],
    },
    {
      id: "who-decides",
      title: "3. Who decides what?",
      blocks: [
        { p: "Deciding everything together is exhausting, and one person deciding everything leads to quarrels. Split it by type. The table is a template and the amounts are examples:" },
        {
          table: {
            head: ["Decision", "Who decides", "When to ask the other"],
            rows: [
              ["Hiring and the schedule", "Hanna", "Before letting someone go or raising everyone's pay"],
              ["Prices", "Hanna suggests", "Every time the price list changes"],
              ["Purchases under €500", "Whoever is in the salon", "No need, just keep the receipt"],
              ["Purchases over €500", "Both", "Always, before paying"],
              ["Loans and leases", "Both", "Always, and both read the papers"],
            ],
          },
        },
        { p: "Add one line for when you disagree. For example, you sleep on it for two nights and then ask a third person you both trust. Write that person's name down now, while nobody is angry." },
      ],
    },
    {
      id: "wages-first",
      title: "4. Work gets paid: wages first, then profit",
      blocks: [
        { img: { src: shot("luong-truoc-loi-sau"), w: 900, h: 980, alt: "Video frame for the fourth point: “Work gets paid. Wages first, then profit”", caption: "Pay for work and a share of the profit are separate things." } },
        { p: "Friendships often crack here. One partner stands in the salon all week, the other has only put in money, and at the end of the month they split what's left. Take an example month with 3,000 euros left before Hanna's own pay. Her agreed wage is 2,000 and the split is 60/40." },
        {
          table: {
            head: ["Way of sharing", "Hanna gets", "Nina gets"],
            rows: [
              ["Split it all, no wage", "3,000 × 60% = €1,800", "3,000 × 40% = €1,200"],
              ["Wage first, then split the remaining 1,000", "2,000 + 600 = €2,600", "€400"],
            ],
          },
        },
        { p: "In the first version Hanna works all month for 200 euros less than her agreed wage, and her investment earns nothing. The second version shows what is pay and what is profit. Real wages also come with tax and employer costs under your local rules, so ask an accountant." },
        { p: "At this point Nina says: “I'm only putting in money. I won't work in the salon.” Hanna had pictured her helping out at the desk. Good thing it came up over coffee. Otherwise they would have found out in the first week someone called in sick." },
      ],
    },
    {
      id: "when-one-leaves",
      title: "5. What if one of you wants out?",
      blocks: [
        { img: { src: shot("khi-mot-nguoi-rut"), w: 900, h: 980, alt: "Video frame for the fifth point: “When one leaves. Paid back how fast?”", caption: "Agree on the method and the deadline." } },
        { p: "People leave for all sorts of reasons: a move, a baby, illness, a sudden need for cash. By then the money has turned into chairs and walls. Say Nina put in 4,000 euros. Paying it back at once could empty the wage account. Ten payments of 400 are something the salon can live with." },
        { p: "Your paper should answer four questions:" },
        {
          ul: [
            "How many months' notice do we give?",
            "Is it the amount paid in, or a share of what the salon is worth then? Who values it?",
            "One payment, or spread over how many months?",
            "What happens to a partner's share after a death, a serious illness or a divorce?",
          ],
        },
        { p: "The last one is hard to talk about, and it's where an expert earns the fee. Ask them as well how far each of you is liable if the salon owes money to others. The answer depends on your business form and your country." },
      ],
    },
    {
      id: "how-to-bring-it-up",
      title: "How to bring it up without hurting a friend",
      blocks: [
        { p: "Many people worry that a piece of paper says “I don't trust you”. Tell your friend what it's really for:" },
        { note: "“You matter more to me than any salon. So let's write this down now. If something goes wrong later, it'll only be about the salon and not about us.”", kind: "tip", title: "Words you can borrow" },
        { p: "If the answer is “oh, come on, we trust each other”, don't take the money yet. And if writing it down shows that you want different things, you've saved a friendship and it has cost you nothing." },
        { p: "Once the salon is open, let your partner see the figures regularly. In VaraaAi the owner can open [revenue per tech](lesson:doanh-thu-nhan-vien) and go through the month together, next to your own list of expenses." },
      ],
    },
  ],
  howTo: {
    title: "Write a first draft in one afternoon",
    id: "write-a-draft",
    after: "when-one-leaves",
    lead: "Pick a quiet place, take a sheet of paper each and turn your phones over.",
    steps: [
      { name: "Write alone first", text: "Each of you answers the five points without talking. Include amounts and working days." },
      { name: "Swap papers", text: "Circle every place where your answers differ. That's your agenda." },
      { name: "Test three cases", text: "A month with a 1,000 euro profit, a month with a 1,000 euro loss, and one of you leaving. Does the paper give an answer?" },
      { name: "Write one shared version", text: "A few short sentences per point, with numbers and dates." },
      { name: "Show it to a legal expert", text: "Make the changes, sign it, keep a copy each. Then transfer the money." },
    ],
  },
  faq: [
    { q: "Is it a good idea to open a salon with a friend?", a: "It can be, if the two of you can talk about money openly. Write the five points first. If you're still in a good mood afterwards, that's a good sign." },
    { q: "How do we split the profit fairly?", a: "Pay the person who works first, then share the rest by the agreed percentages, often based on what each put in. You can choose another split as long as it's written down and you both read it the same way." },
    { q: "Is a handwritten agreement enough?", a: "It's better than nothing, but its legal value depends on your country and business form. Use it as a draft and have an expert prepare the real one." },
    { q: "We already run a salon together with nothing on paper. Now what?", a: "Do it now, while things are calm. Write down how you actually work today, settle what's unclear and have it checked." },
  ],
  related: ["vay-tien-mo-tiem", "mo-tiem-can-bao-nhieu-tien", "tach-tien-tiem-tien-nha", "chon-nguoi-quan-ly"],
};

export default article;
