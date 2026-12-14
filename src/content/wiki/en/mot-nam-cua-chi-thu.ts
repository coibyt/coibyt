import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mot-nam-cua-chi-thu/${name}.webp`;
const shot = (name: string) => `/wiki/mot-nam-cua-chi-thu/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-owner-tips-after-one-year",
  lesson: "mot-nam-cua-chi-thu",
  category: "salon",
  title: "Salon owner tips from Hanna's first year of writing things down",
  metaTitle: "Salon owner tips: four lines from a year of running one",
  metaDescription:
    "Salon owner tips in four lines: count first, be honest and kind, write it down, look after yourself. With exercises and a table of what to fix first.",
  keyword: "salon owner tips",
  keywords: ["running a nail salon for beginners", "salon owner burnout", "what I learned as a salon owner", "new salon owner checklist", "salon owner notebook"],
  excerpt: "A year ago Hanna worked twelve hours a day and didn't know where the money went. The last episode looks back at three fears, four lines and eight things to fix first.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-mot-nam-cua-chi-thu"),
    alt: "Illustration: the whole salon team of four cheering on the left, the owner resting on a beach chair on the right",
  },
  takeaways: [
    "**Problems still come.** What changes is that you know where to start.",
    "**Count first, then decide**, whether it's a price, a discount or a second salon.",
    "**Be honest, and be kind**, with your team, your clients and the person who left one star.",
    "**Write it down.** Prices, rules and who does what don't belong only in your head.",
    "**Look after yourself too.** When the owner is worn out, the whole salon is.",
  ],
  intro: [
    "Most salon owner tips come from people who learned them the hard way. You start out good at nails, open a salon, and find out that running one is a different skill. Hanna did too. Tonight the salon closes early, the team eats together, and she opens the notebook she has kept all year.",
    "This article goes with the video lesson “Hanna's year: the four lines worth keeping”, the last episode of the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. The small exercises, the quick-find table and the first-page template are extra, so you can start your own notebook.",
  ],
  sections: [
    {
      id: "a-year-ago",
      title: "A year ago: long days and no idea where the money went",
      blocks: [
        { img: { src: shot("muoi-hai-tieng-moi-ngay"), w: 900, h: 980, alt: "Video frame: “A year ago, 12 hours a day”", caption: "Twelve hours, day after day." } },
        { p: "Twelve hours a day, five days a week, is 60 hours. And still Hanna couldn't say what the salon earned. Working more wouldn't have helped, because what she lacked was numbers." },
        { p: "Handing work over gave her some air. In [what a salon owner should hand over first](lesson:chu-tiem-giao-viec) she saves an hour and a half a day by giving away booking confirmations, ordering and setting up tables. Over five days that is seven and a half hours, enough to sit down with a calculator and to have dinner at a normal time." },
      ],
    },
    {
      id: "three-fears",
      title: "Three fears, and where she starts now",
      blocks: [
        { img: { src: shot("hoi-do-chi-so"), w: 900, h: 980, alt: "Video frame “Back then, she was afraid”: raising prices, clients might leave; a tech leaving, who does the work; a bad review, awake all night", caption: "The three things that kept her awake." } },
        { p: "Prices still have to go up now and then. Techs still think about leaving, and tomorrow may bring a one-star review. Today she knows what to do first." },
        {
          table: {
            head: ["The fear", "First step", "Then"],
            rows: [
              ["If I raise prices, clients will leave", "Work out how many clients you need for the same sales", "Give a month's notice and the real reason"],
              ["If a tech leaves, who does the work?", "Ask what wears her out, before she hands in her notice", "Promise what you can keep, in writing"],
              ["A bad review", "Wait an hour to cool down", "Reply in three sentences: sorry, what you changed, let's talk in private"],
            ],
          },
        },
        { p: "Each first step is small, free and can be done today. A fear is easier to carry once it has turned into a task." },
      ],
    },
    {
      id: "four-lines",
      title: "The four lines, each with a small exercise",
      blocks: [
        { img: { src: shot("bon-dong-cuoi-so"), w: 900, h: 980, alt: "Video frame: Hanna opens her notebook, “4 lines on the last page”", caption: "The last page of the notebook." } },
        { h3: "1. Count first, then decide" },
        { p: "Before putting up a 50% off sign, Hanna did the sum and saw that a 40 euro set would lose 3 euros. It took three minutes. Your exercise: take one decision you're about to make on a feeling and write three numbers next to it. What does it cost, what does it bring in, and when will you know?" },
        { h3: "2. Be honest, and be kind" },
        { p: "A late client, a slow tech, two people who aren't speaking: all of them get heavier with time. Honest means naming the thing itself. Kind means doing it in private and leaving old stories out. Your exercise: think of the talk you're avoiding and write it as “I've noticed… I need… What do you think?” For example: “I've noticed you came in late three times this week. I need you here at nine. Is something making that hard?”" },
        { h3: "3. Write it down" },
        { p: "If it's only in your head, everybody has to ask you. Your exercise: for three days, write down every question people ask you. When one comes up twice, write the answer too and pin it behind the desk. Prices, durations and bookings should be where clients can see them as well, such as your [price list](lesson:bang-gia) and [calendar](lesson:lich-hen) in VaraaAi." },
        { h3: "4. Look after yourself too" },
        { p: "Rest is part of the job. A tired owner snaps at the team, says yes to things she'll regret and signs papers without reading them. Your exercise: block one free afternoon in the next two weeks and tell the team who to ask that day. If you've been exhausted or sleeping badly for a long time, talk to someone close to you and see a doctor. A notebook can't fix that." },
      ],
    },
    {
      id: "what-to-fix-first",
      title: "Where are you stuck? Eight lessons to start with",
      blocks: [
        { p: "Fifty episodes is a lot. Find the row that sounds like your salon, do the middle column this week, then read the article." },
        {
          table: {
            head: ["What's going on", "Do this first", "Read"],
            rows: [
              ["Clients only want you", "Write down each tech's name and strength", "[Clients only want the owner](lesson:khach-chi-chon-chu-tiem)"],
              ["Busy, but nothing is left", "Take every cost off one set of nails", "[What the owner keeps](lesson:loi-nhuan-mot-bo-mong)"],
              ["Same prices for years", "Work out how many visits keep sales level", "[Raising your prices](lesson:tang-gia-lam-nail)"],
              ["Bookings get lost in messages", "Count the clients you lose in one week", "[Booking by message](lesson:mat-khach-vi-dat-lich-tin-nhan)"],
              ["New clients don't come back", "Offer the next visit while they pay", "[Why new clients don't return](lesson:khach-moi-khong-quay-lai)"],
              ["A good tech wants to leave", "Ask what wears her out the most", "[Keeping a great tech](lesson:tho-gioi-muon-nghi)"],
              ["Slow months hurt", "Add up one month of fixed costs", "[Busy and slow months](lesson:thang-dong-thang-vang)"],
              ["You don't know how it's going", "Write down five numbers on Monday", "[Five numbers every week](lesson:nam-con-so-moi-tuan)"],
            ],
          },
        },
        { p: "Pick one a month. If you change eight things at once, you won't know which one helped, and your team will be exhausted." },
      ],
    },
    {
      id: "your-first-page",
      title: "“Let me do the maths first”, and your own first page",
      blocks: [
        { img: { src: shot("de-chi-tinh-da"), w: 900, h: 980, alt: "Video frame: Lina says “Second salon next year!” and Hanna answers “Let me do the maths first.”", caption: "An answer that took a year to learn." } },
        { p: "Lina raises her glass to a second salon. Hanna laughs: “Let me do the maths first.” A year ago she might have said yes because she was happy, or no because she was scared. Now she has [four questions for a second salon](lesson:mo-tiem-thu-hai) and a plan." },
        { p: "And your notebook? Any notebook will do. Keep the first page short:" },
        { ul: ["Date: …", "What's going well in my salon: …", "What keeps me awake: …", "One number I don't know: …", "The first thing I'll do this week: …", "My next day off: …"] },
        { p: "Open it again in a year. Some things will be better, some the same, and you may have forgotten what used to keep you awake. Thank you for following Hanna for fifty episodes." },
      ],
    },
  ],
  howTo: {
    title: "Look back at your own year in one evening",
    id: "look-back",
    after: "your-first-page",
    lead: "Do it alone first, then with your team. Food helps.",
    steps: [
      { name: "Write down last year's three fears", text: "Which are gone, and which are still here? Note what helped." },
      { name: "Check five numbers", text: "Visits, money in, next bookings, empty hours, cancellations. Start counting whichever one is missing." },
      { name: "Ask your team two questions", text: "What wore you out most this year? What do you want to learn next year? Listen and write it down." },
      { name: "Choose one job for next month", text: "Only one. Who does it, by when, and how will you know it's done?" },
      { name: "Block your time off", text: "Put it in the calendar before it fills up, with the name of the person in charge." },
    ],
  },
  faq: [
    { q: "What should a new salon owner learn first?", a: "How much is left of one set of nails after all costs. Prices, pay and discounts all depend on it. After that, get your bookings into one place." },
    { q: "How do salon owners avoid burnout?", a: "List everything you do in a day and hand over jobs that repeat and can be fixed if they go wrong. Block your days off in advance. If the exhaustion doesn't pass, see a doctor." },
    { q: "Where should I start in The Salon Owner's Notebook?", a: "With episode one if you have time. If something is urgent, use the table in this article and pick the row that sounds like your salon." },
    { q: "Is Hanna a real person?", a: "No. Hanna, Lina, Mia and Ella are illustrative characters and the amounts are examples. Put in your own numbers before you decide anything." },
  ],
  related: ["nam-con-so-moi-tuan", "chu-tiem-giao-viec", "nghi-mot-tuan-tiem-van-chay", "tach-tien-tiem-tien-nha"],
};

export default article;
