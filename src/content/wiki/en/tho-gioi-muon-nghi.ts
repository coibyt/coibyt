import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tho-gioi-muon-nghi/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-keep-good-nail-techs-from-leaving",
  lesson: "tho-gioi-muon-nghi",
  category: "salon",
  title: "How to keep good nail techs when one says she's leaving",
  metaTitle: "How to keep good nail techs: three questions to ask",
  metaDescription:
    "How to keep good nail techs: three questions to ask before you offer more money, three promises worth putting in writing and a 20-minute talk you can follow.",
  keyword: "how to keep good nail techs",
  keywords: ["nail tech quitting", "salon staff retention", "employee leaving salon", "why nail techs leave", "staff one-to-one salon", "salon owner advice staff"],
  excerpt: "Most owners answer a resignation with a pay offer. Three questions first will tell you what she really needs.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-tho-gioi-muon-nghi"),
    alt: "Illustration: a sad tech with a ponytail beside the salon owner on the left, the two of them talking at a table on the right",
  },
  takeaways: [
    "When a tech says she's leaving, **ask before you offer money**.",
    "Three questions: what **wears you out**, what do you **want to learn**, what do you want to do **a year from now**?",
    "The pay still has to be **fair**. If others pay a lot more, questions won't keep anyone.",
    "Make **few promises, in writing, with dates**, and keep every one.",
    "Ask early. This week, ask each person just the first question.",
  ],
  intro: [
    "How to keep good nail techs is a question most owners ask one day too late. It's the end of a long day, the last client is gone, and Lina says quietly: “I'm leaving at the end of the month.” Hanna thinks of money right away. “What if I raise your pay?” Lina shakes her head. “It's not about the money.”",
    "This article goes with the video lesson “A great tech wants to leave: how do you keep them?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters. Nothing keeps everyone, but the three questions below replace guessing with knowing.",
  ],
  sections: [
    {
      id: "three-questions",
      title: "The three questions Hanna asks",
      blocks: [
        { p: "She asks Lina to sit down, puts two cups on the table and asks one thing at a time. Then she stays quiet. That's the hard part, because every owner wants to explain herself at the first complaint." },
        { h3: "1. What wears you out the most?" },
        { img: { src: img("en/dieu-gi-lam-em-met"), alt: "The question what wears you out, and Lina's answer: every Saturday, I finish after nine", caption: "The answer is often one very specific thing.", w: 900, h: 980 } },
        { p: "“Every Saturday, I finish after nine at night.” Hanna knew Saturdays were busy. She had never counted who locked up. Good techs get handed extra work because they're quick and don't complain, and by the time they do, they've been tired for months." },
        { h3: "2. What do you want to learn?" },
        { img: { src: img("en/em-muon-hoc-them-gi"), alt: "The question what do you want to learn, and Lina's answer: nail art, I was afraid to say so", caption: "Some wishes stay quiet because nobody asks.", w: 900, h: 980 } },
        { p: "“Nail art. I was afraid to say so.” Maybe she feared it sounded like a demand. A skilled person doing the same five services all year gets bored, and starts looking for a place where she can learn." },
        { h3: "3. What do you want to do a year from now?" },
        { img: { src: img("en/mot-nam-nua-em-muon-gi"), alt: "The question and a year from now, and Lina's answer: I want to teach new techs", caption: "This one shows whether she sees a future with you.", w: 900, h: 980 } },
        { p: "“I want to teach new techs.” That happens to be something the salon needs. Sometimes the answer is “my own salon” instead. Then thank her for being honest and plan a good ending together." },
      ],
    },
    {
      id: "fair-pay",
      title: "Pay still has to be fair",
      blocks: [
        { p: "“It's not about the money” doesn't mean money is irrelevant. If the salon down the road pays a lot more, three kind questions won't hold anyone. Check these before you sit down:" },
        {
          ul: [
            "What do salons near you offer for the same skill? Look at job ads and ask people in the trade.",
            "When did you last raise this person's pay?",
            "What does it come to per hour, with every late Saturday counted?",
          ],
        },
        { p: "The pay model matters as well. A tech on pure commission worries most in slow months, which is when other offers sound best. The article on [salary, commission or chair rental](lesson:luong-an-chia-thue-ghe) compares a busy and a slow month." },
        { h3: "What is it worth to keep her?" },
        { p: "Take the example from that article: 130 clients at €48 without VAT is €6,240 a month. Suppose Lina leaves and the others can't take a quarter of those visits. That's €1,560 of income missing in a single month, before you've spent an hour looking for someone new. Set that beside two Saturdays and one class, using your own numbers." },
      ],
    },
    {
      id: "three-promises",
      title: "Three promises, in writing",
      blocks: [
        { img: { src: img("en/ba-loi-hua-ghi-ra-giay"), alt: "Hanna's 3 promises in writing: 2 Saturdays off every month, 1 nail art class every month, Lina mentors a new tech in 3 months", caption: "Each promise answers something Lina said.", w: 900, h: 980 } },
        {
          table: {
            head: ["Lina said", "Hanna promised", "What the salon has to arrange"],
            rows: [
              ["I finish after nine every Saturday", "Two Saturdays off a month", "Plan a month ahead and block those days"],
              ["I want to learn nail art", "One nail art class a month", "Pick a quiet day, agree who pays for class and materials"],
              ["I want to teach", "In three months, Lina mentors a new tech", "Agree whether mentoring hours are paid"],
            ],
          },
        },
        { p: "Only three, and each one has a number or a date. “I'll try to look after you better” gets a polite nod. “Off on Saturday the 10th and the 24th” can be checked, and that's why it builds trust." },
        { note: "A promise broken now may be the reason she really goes. If you can't decide on the spot, say: “Give me two days to work it out. I'll answer you on Thursday.”", kind: "warn", title: "Promise less, keep all of it" },
        { p: "In VaraaAi, which is free, you set [working hours for each tech](lesson:nhan-vien). Once her free Saturdays are blocked, clients can't book her on those days, so nobody has to call her in after all." },
      ],
    },
    {
      id: "ask-early",
      title: "Ask early, before anyone wants to leave",
      blocks: [
        { p: "In the video, Lina stays. In real life some people have already decided by the time they speak. So the lesson Hanna takes with her is about timing: ask while all is well." },
        { p: "Signs worth a cup of coffee this week: a cheerful tech goes quiet, arrives at the last minute, stops suggesting things, or never asks about next month's schedule. One sign alone may mean nothing. Several together deserve a talk." },
        { note: "“You've been with me a long time and I don't ask enough. What wears you out the most at the moment? I may not be able to fix it today, but I want to know.”", kind: "tip", title: "An opening line" },
        { p: "Ten minutes per person each month is enough in a small salon. Choose a quiet day and a spot where clients can't hear. Write one line afterwards so you can pick up where you left off. A common silent grievance is who gets which client: see [sharing clients fairly](lesson:chia-khach-cho-tho)." },
        { h3: "If she leaves anyway" },
        { p: "Thank her, agree on the last day and check notice, final pay and holiday with your accountant, since the rules differ by country. Pay in full and on time. The rest of the team is watching. Tell her regulars honestly and offer a first visit with a colleague, who can read the [client notes](lesson:khach-hang) beforehand." },
      ],
    },
  ],
  howTo: {
    title: "The 20-minute talk when a tech gives notice",
    id: "twenty-minute-talk",
    after: "fair-pay",
    lead: "Have it within a day or two. The last working day is too late.",
    steps: [
      { name: "Thank her and find a quiet seat", text: "“Thanks for telling me early. Can we sit down for a bit?” Don't start bargaining on the spot." },
      { name: "Ask the three questions", text: "Write down her own words. After each question, wait." },
      { name: "Read it back", text: "“Have I understood you right?” Plenty of misunderstandings end here." },
      { name: "Choose up to three things you can do", text: "Give each a number and a date, and say openly what you can't do." },
      { name: "Write it down and set a date", text: "One copy each. Meet again in a month, even if everything's going well." },
    ],
  },
  faq: [
    { q: "Should I offer a raise when a good tech resigns?", a: "Ask first. If her pay is well below what others offer, correct it. If she's worn out by late Saturdays or bored, a raise on its own only buys you a little time." },
    { q: "What if she won't tell me the real reason?", a: "Don't push. Say you'd like to know so you can fix it for the others. A concrete question such as “which day of the week do you dread?” is easier to answer than “what's wrong?”." },
    { q: "What if I pay for training and she leaves?", a: "That can happen. Meanwhile she can offer more services in your salon. For an expensive course, agree on terms beforehand and check what your country's law allows." },
    { q: "How often should I have one-to-one talks with my techs?", a: "Ten minutes a month per person is a rhythm a small salon can keep. Doing it regularly matters more than doing it perfectly." },
    { q: "Won't the other techs be jealous?", a: "They may be if one person gets something and nobody knows why. Ask everyone the same three questions, rotate free Saturdays and hang the schedule where all can see it." },
  ],
  related: ["luong-an-chia-thue-ghe", "chia-khach-cho-tho", "nhan-vien", "chu-tiem-giao-viec"],
};

export default article;
