import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mo-tiem-thu-hai/${name}.webp`;
const shot = (name: string) => `/wiki/mo-tiem-thu-hai/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "opening-a-second-salon",
  lesson: "mo-tiem-thu-hai",
  category: "salon",
  title: "Opening a second salon: four questions to answer before you look at premises",
  metaTitle: "Opening a second salon: are you ready? 4 questions",
  metaDescription:
    "Thinking of opening a second salon? Four honest questions about your team, a manager, reserve money and your clients, with a savings sum and a one-year plan.",
  keyword: "opening a second salon",
  keywords: ["when to open a second salon location", "second salon location checklist", "salon expansion plan", "how much money to open a second salon", "managing two salons"],
  excerpt: "The calendar is full and friends say “open another one”. Hanna asks herself four questions, answers honestly and lands on “not yet”. With a reserve sum and a yearly plan.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-mo-tiem-thu-hai"),
    alt: "Illustration: a salon owner looking up at a salon front on the left, the same owner thinking on the right",
  },
  takeaways: [
    "A full calendar is good news, but it doesn't show whether the salon **runs without you**.",
    "Before you view premises, have a **manager's name**, and make sure that person has said yes.",
    "Work out the reserve for the months when the new salon makes **no profit**. The story uses six months as an example.",
    "Count how many clients come for the salon and how many come for your own hands.",
    "If the answer is “not yet”, write a one-year plan: people first, then money.",
  ],
  intro: [
    "Opening a second salon tends to come up when the calendar is full all month and a friend says “just open another one!” Hanna is happy to hear it, and a little scared. Two salons means two rents, two teams and twice the worry.",
    "This article goes with the video lesson “A second salon: are you ready for it?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. The reserve sum, the two-week trial and the quarterly plan are extra. Leases, tax and employment rules differ by country, so ask an accountant or the authorities where you are.",
  ],
  sections: [
    {
      id: "two-weeks-away",
      title: "Question 1: does this salon run for two weeks without you?",
      blocks: [
        { img: { src: shot("vang-chu-hai-tuan"), w: 900, h: 980, alt: "Video frame for question one: “2 weeks away. Does it run itself?”", caption: "If the first salon needs you daily, the second one will suffer too." } },
        { p: "In the first months you'll spend most of your time at the new place, so the old one has to manage. The surest way to find out is to try. Take one week off first, as in [how to keep your salon running without you](lesson:nghi-mot-tuan-tiem-van-chay), and try two weeks a few months later." },
        { p: "Ask the team to write down each time they had to call you, and why. Every call points to something that has no instructions yet: a deposit question, a colour that ran out, a tech who wants to leave early, a card terminal that stopped working. Write a few lines for each, and the next trial will be quieter." },
      ],
    },
    {
      id: "who-runs-it",
      title: "Question 2: who runs the new salon?",
      blocks: [
        { p: "“We'll hire someone” isn't an answer yet. You need a name, and that person needs to have been asked and to have said yes. A stranger doesn't know how you work, and a new salon brings a surprise every day. If your manager is one of your current techs, plan who takes over her chair as well." },
        { p: "Hanna has nobody yet. Lina can hold the fort for two weeks, but a whole year is another matter. How to choose, and how to hand things over bit by bit, is in [choosing a salon manager](lesson:chon-nguoi-quan-ly)." },
      ],
    },
    {
      id: "reserve-money",
      title: "Question 3: is there money for six months with no profit?",
      blocks: [
        { img: { src: shot("tien-du-phong-sau-thang"), w: 900, h: 980, alt: "Video frame for question three: “Reserve money. Enough for 6 months?”", caption: "Six months is the limit Hanna set for herself." } },
        { p: "A new salon is rarely full from day one, but rent and wages arrive on time. The reserve pays for them while you wait for clients. It is separate from the money for renovation, the lease deposit and furniture. Six months is the story's example and not a rule. Your number depends on your rent, your team and your area." },
        { p: "Here is the sum with an example of 5,000 euros a month in fixed costs:" },
        {
          table: {
            head: ["Item", "Sum", "Amount"],
            rows: [
              ["Needed for six months", "5,000 × 6", "€30,000"],
              ["Saved so far, four months", "5,000 × 4", "€20,000"],
              ["Missing, two months", "30,000 minus 20,000", "€10,000"],
              ["To put aside in a year", "10,000 divided by 12", "About €835 a month"],
            ],
          },
        },
        { p: "The last row tells you whether one year is realistic. If your salon has only 400 euros to spare each month, you need more time or a smaller place. To know what you can really spare, first [separate the salon's money from your own](lesson:tach-tien-tiem-tien-nha). And leave the first salon's cushion for [slow months](lesson:thang-dong-thang-vang) where it is." },
      ],
    },
    {
      id: "who-do-they-come-for",
      title: "Question 4: do clients come for the salon or for you?",
      blocks: [
        { p: "Half of the clients come for Hanna herself. If she moves to the new salon, some may follow, some may stay with Lina and some may go elsewhere." },
        { p: "You can at least size the risk. Say there are 100 visits a month and 50 of them are Hanna's. She works five days and wants to give two to the new salon. Then about 20 visits a month need another tech or another day. If each visit leaves 17 euros after materials and wages, up to 340 euros a month is at risk. Add that to the plan." },
        { p: "To make that half smaller, start now: introduce your techs to your regulars and sit nearby the first time. [Clients only want the owner](lesson:khach-chi-chon-chu-tiem) goes through it step by step. In VaraaAi, revenue per tech shows who brings in what, so you don't have to guess." },
      ],
    },
    {
      id: "not-yet",
      title: "Honest answers: “not yet” is not “no”",
      blocks: [
        { img: { src: shot("tra-loi-that-long"), w: 900, h: 980, alt: "Video frame “Honest answers”: runs itself, Lina can do 2 weeks: yes; a manager, not chosen yet: no; reserve money, only 4 months so far: no; clients, half come for Hanna: half; marked as an example", caption: "One yes, two that aren't there yet, and one half." } },
        { p: "Hanna's answer is “not yet”, and now she knows exactly what is missing: one person and two months of money. When her friend asks again, she has a reply ready:" },
        { note: "“I'd love to. I still need a manager and a bit more in the bank. I've given myself a year, and then I'll look at it again.”", kind: "tip", title: "When everyone tells you to expand" },
        { p: "It also helps when an agent calls about a lovely place you must decide on today. Other premises will come up. A signed lease is hard to get out of, so read [what to check in a lease](lesson:hop-dong-thue-mat-bang) first." },
      ],
    },
    {
      id: "one-year-plan",
      title: "A one-year plan: people first, then money",
      blocks: [
        { img: { src: shot("ke-hoach-mot-nam"), w: 900, h: 980, alt: "Video frame: “A 1-year plan. People first, then money”", caption: "Choose a manager, save two more months." } },
        { p: "Hanna writes down two jobs for the year: choose a manager and save two more months. This table spreads them over four quarters. Change it to fit you." },
        {
          table: {
            head: ["Quarter", "People", "Money and salon"],
            rows: [
              ["1", "Talk to the person you have in mind and ask if she wants it", "Separate private and salon money, open a savings account"],
              ["2", "Hand over one part at a time: schedule, then ordering", "Write instructions for the things people call you about"],
              ["3", "She runs the salon for two weeks while you're away", "Count again who comes for you and who for the salon"],
              ["4", "Agree on the role and the pay, in writing", "Answer the four questions again. Then look at premises"],
            ],
          },
        },
        { p: "When the day comes, keep calendars, staff and prices separate for each place. VaraaAi has [branches](lesson:chi-nhanh) for that: one account, and a booking page for each salon." },
      ],
    },
  ],
  howTo: {
    title: "Tonight: answer the four questions in half an hour",
    id: "answer-tonight",
    after: "one-year-plan",
    lead: "Use pen and paper.",
    steps: [
      { name: "Look at your last time off", text: "How many days were you away, and how often did they call? If you've never been away, the answer is “not yet”." },
      { name: "Write down one name", text: "Who would run it, and have you asked? Leave the line empty if you don't have one." },
      { name: "Divide your savings", text: "Divide your reserve by one month of fixed costs at the new salon. That's how many months you have." },
      { name: "Count your own clients", text: "Go through the last four weeks and count bookings made with you by name." },
      { name: "Set a date", text: "For each “not yet”, write one action and a day when you'll answer again." },
    ],
  },
  faq: [
    { q: "When should I open a second salon?", a: "When the first one runs without you, a manager has said yes and you have money for the months without profit. A full calendar alone isn't enough to decide on." },
    { q: "How much money do I need to open a second salon?", a: "Multiply a month of fixed costs by the number of months you want covered, then add renovation, lease deposit and equipment. Hanna aims for six months, which is an example. Go through yours with an accountant." },
    { q: "My salon is fully booked. What can I do instead?", a: "Look at prices, opening hours and empty times per tech first. One more tech or a small price rise may ease the pressure with much less risk." },
    { q: "What if clients follow me to the new salon?", a: "Some will. Introduce your techs early and show clearly which days you work where, so clients can choose." },
  ],
  related: ["chon-nguoi-quan-ly", "nghi-mot-tuan-tiem-van-chay", "tach-tien-tiem-tien-nha", "hop-dong-thue-mat-bang"],
};

export default article;
