import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chon-nguoi-quan-ly/${name}.webp`;
const shot = (name: string) => `/wiki/chon-nguoi-quan-ly/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-choose-a-salon-manager",
  lesson: "chon-nguoi-quan-ly",
  category: "salon",
  title: "How to choose a salon manager when everyone points to your best tech",
  metaTitle: "How to choose a salon manager: 4 things to look for",
  metaDescription:
    "How to choose a salon manager from your own team: four things to look for, questions to ask, a three-month handover and what to agree in writing about pay.",
  keyword: "how to choose a salon manager",
  keywords: ["promote a nail tech to manager", "salon manager duties", "salon manager pay", "salon manager interview questions", "hand over salon management"],
  excerpt: "Lina does the best nails, so everyone expects her to be the manager. Hanna looks at four other things, asks whether Lina wants it and hands over one part a month.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-chon-nguoi-quan-ly"),
    alt: "Illustration: a tech with a ponytail holding a clipboard and keys on the left, the salon owner and the tech talking at a table on the right",
  },
  takeaways: [
    "Doing great nails and looking after a whole salon are **two different jobs**.",
    "Look for four things: speaks up early, is trusted by the others, can handle hard talks, and **actually wants it**.",
    "Ask before you hand anything over. It's easy to forget.",
    "Go in parts: month one the schedule, month two ordering, month three the books.",
    "More work means **more pay**, in writing, from the start.",
  ],
  intro: [
    "Ask a team how to choose a salon manager and they'll point to whoever does the best nails. At Hanna's salon that's Lina. But lovely nail art doesn't tell you what Lina will do when two techs fall out, or when the till is 20 euros short at closing time.",
    "This article goes with the video lesson “Choosing a salon manager: is your best tech the right one?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. The questions, the handover table and the pay sum are extra. Rules on pay, hours and contracts differ by country, so check yours before anyone signs.",
  ],
  sections: [
    {
      id: "two-different-jobs",
      title: "Great nails and a running salon are two jobs",
      blocks: [
        { p: "A good tech looks after one client and one table. A manager looks after five tables at once, and most of it is work nobody praises: who takes Sunday, how many bottles of white gel are left, which client has been waiting too long." },
        { p: "Some excellent techs become managers and miss their brushes. Then the salon has lost a good tech and gained an unhappy manager. So don't use the role as a prize for skill. Reward skill with higher prices, training, or the chance to mentor someone new." },
      ],
    },
    {
      id: "four-things",
      title: "The four things Hanna looks at",
      blocks: [
        { h3: "1. Does she tell you early, or hide it?" },
        { img: { src: shot("bao-som-hay-giau"), w: 900, h: 980, alt: "Video frame: “When things go wrong: speaks up, or hides it?”", caption: "The first thing to look at." } },
        { p: "A double booking, a spilled bottle, a client who left without a smile. You need the person who tells you the same day, even when it was her own mistake. Think of the last three things that went wrong. Who told you first? It might be her, and it might not be your best tech." },
        { p: "Look at yourself here too. If you lose your temper every time there's bad news, people stop bringing it." },
        { h3: "2. Do the others listen to her and trust her?" },
        { p: "Ask each person alone. “Would Lina be a good manager?” will only get you a polite yes. Try “When I'm out and something happens, who do you ask?” and notice which name keeps coming up." },
        { h3: "3. Can she handle hard talks?" },
        { p: "A tech who keeps coming late, a client who is angry. She needs to be kind and clear, and not walk away from it. Let her try once while you're nearby, for example by apologising to a client who had to wait." },
        { h3: "4. Does she even want it?" },
        { p: "People find it hard to say no to the boss. Ask in private, give her a few days, and say that a no changes nothing between you." },
      ],
    },
    {
      id: "the-conversation",
      title: "Sit down, ask, and listen to the end",
      blocks: [
        { img: { src: shot("linh-so-so-sach"), w: 900, h: 980, alt: "Video frame: a message from Lina, “I want to, but the books scare me.”", caption: "An honest answer you can plan around." } },
        { p: "Lina says she wants to, but she's scared of the books. Hanna doesn't tell her it's easy. She puts the books last and does them together with her." },
        {
          table: {
            head: ["Ask", "Listen for"],
            rows: [
              ["“Which part would you enjoy, and which would you rather avoid?”", "What you'll need to teach, or give to someone else"],
              ["“Tell me about a difficult talk you've had with someone.”", "Whether she was direct, and whether she noticed how the other person felt"],
              ["“How many days a week do you still want to do nails?”", "Many techs want to keep their clients, so split the week early"],
              ["“What could make you give up after three months?”", "Hours, family, money: things you can solve now"],
            ],
          },
        },
        { p: "If the answer is no, thank her and leave it there. You can split the work between two people, or look outside." },
      ],
    },
    {
      id: "hand-over-in-parts",
      title: "Hand it over in parts, one a month",
      blocks: [
        { img: { src: shot("giao-tung-phan-ba-thang"), w: 900, h: 980, alt: "Video frame “One part at a time”: month 1 the team's schedule, month 2 stock and ordering, month 3 the books, with Hanna", caption: "One new part each month, and the scary one last." } },
        { p: "Hanna spreads it over three months. The right-hand column is an extra suggestion, so you both know when a part is done." },
        {
          table: {
            head: ["Month", "Part", "Done when"],
            rows: [
              ["1", "The team's schedule", "Next week's rota is out by Thursday, and shift swaps go through her"],
              ["2", "Stock and ordering", "There's a list of minimum amounts and nothing runs out midweek"],
              ["3", "The books, together with you", "The day's takings match, and any difference is noted and reported"],
            ],
          },
        },
        { p: "Meet for 15 minutes every week. And say what she can decide alone. Redoing a client's nails for free could be her call, while changing prices or hiring stays with you. [What to hand over first](lesson:chu-tiem-giao-viec) draws the same line: the owner keeps prices, hiring and money." },
        { p: "Open access in the same order. Under [staff](lesson:nhan-vien) in VaraaAi each person has her own login, and you choose what she can see. The whole team's calendar is enough for month one, and revenue can wait until you get to the books." },
        { p: "Then tell the team, with everyone in the room: from this week, ask Lina about shifts. When someone still comes to you, send them to Lina. If you keep answering, she is a manager in name only." },
      ],
    },
    {
      id: "more-work-more-pay",
      title: "More work, more pay, and a page in writing",
      blocks: [
        { img: { src: shot("them-viec-them-luong"), w: 900, h: 980, alt: "Video frame: “More work, more pay”", caption: "Talk about money before the work starts." } },
        { p: "Here's why it matters. Say Lina spends five hours a week on managing, or 20 hours in four weeks. At 90 minutes a set, that is about 13 sets she doesn't do. If she earned, for example, 15 euros of commission per set, she would lose about 195 euros a month by taking on more responsibility. Her extra pay should cover that and something on top." },
        { p: "A fixed monthly amount or an hourly rate can both work, as long as it follows the employment rules where you are. In Finland, for instance, there is no statutory minimum wage, and minimum pay comes from collective agreements. Put this on one page:" },
        {
          ul: [
            "What she takes care of, and what she still asks you about.",
            "Hours a week for managing and hours for clients.",
            "How much extra she is paid, when, and from which date.",
            "The day you'll review it, and what happens if she wants to go back to doing nails.",
          ],
        },
        { note: "“Let's try it for three months. If it isn't for you, you go back to nails full time and there are no hard feelings. We'll write it down, the extra pay too.”", kind: "tip", title: "How to bring it up" },
        { p: "Once she has run the salon for a few weeks without you, the question of [a second salon](lesson:mo-tiem-thu-hai) looks different." },
      ],
    },
  ],
  howTo: {
    title: "Find your manager in two weeks",
    id: "two-week-plan",
    after: "more-work-more-pay",
    steps: [
      { name: "List the work first", text: "Write down what you want to hand over, and only then think about names." },
      { name: "Recall three bad days", text: "Who told you, who dealt with it, and who kept quiet?" },
      { name: "Ask each tech alone", text: "Who do you go to when I'm not here? Write down the names." },
      { name: "Ask her if she wants it", text: "Give her a few days. Listen to what she likes and what worries her." },
      { name: "Write one page", text: "Tasks, hours, decisions, extra pay and a review date. Check the employment rules, then both sign." },
      { name: "Tell the team and start small", text: "Begin with the schedule. Add the next part a month later." },
    ],
  },
  faq: [
    { q: "Should my best nail tech be the manager?", a: "Maybe, if she also speaks up early, is trusted by the others, can handle hard talks and wants the job. Skill with a brush isn't enough to decide on." },
    { q: "What does a salon manager do?", a: "In the video: the team's schedule, stock and ordering, and the books together with the owner. Prices, hiring and bigger money decisions usually stay with you." },
    { q: "How much extra should a salon manager earn?", a: "There's no standard figure. Start by covering the sets she no longer has time for, add something for the responsibility, and check the pay rules in your country." },
    { q: "What if nobody on the team wants to manage?", a: "Split it. One person does the schedule, another the stock, each with her own extra pay. Or hire someone with experience and give her time to learn how you work." },
  ],
  related: ["chu-tiem-giao-viec", "mo-tiem-thu-hai", "tho-gioi-muon-nghi", "nhan-vien"],
};

export default article;
