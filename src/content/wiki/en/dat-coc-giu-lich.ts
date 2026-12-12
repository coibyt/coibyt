import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dat-coc-giu-lich/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-deposit-for-last-minute-cancellations",
  lesson: "dat-coc-giu-lich",
  category: "salon",
  title: "Nail salon deposit: who should pay one, how much, and how to say it",
  metaTitle: "Nail salon deposit: who pays, how much, what to say",
  metaDescription:
    "A nail salon deposit should hold the spot, not punish. When to ask for one, why about 20% is enough, three rules to state up front and messages you can copy.",
  keyword: "nail salon deposit",
  keywords: ["last-minute cancellations salon", "salon cancellation policy", "nail appointment deposit", "salon no-show policy", "how much deposit for nails", "deposit message to clients"],
  excerpt: "A deposit for everyone upsets the clients who never cancel. Ask in three cases, keep it small and say the rules first.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-dat-coc-giu-lich"),
    alt: "Illustration: a shocked salon owner on the left, the same owner holding a blank sign on the right",
  },
  takeaways: [
    "Ask for a deposit in **three cases**: new client with a long set, someone who often cancels late, and the days before holidays.",
    "About **20%** is enough: €15 on a €75 set.",
    "Say **three things first**: it comes off the bill, it moves with a day's notice, it's lost on a last-minute cancel.",
    "Leave loyal regulars out of it.",
    "Be flexible in a real emergency. The client is worth more than the deposit.",
  ],
  intro: [
    "A nail salon deposit sounds like the obvious cure after a chair has stood empty all Saturday afternoon. Then you picture asking your favourite regular for money up front, and it feels wrong. Both reactions make sense, and there's a way to respect both.",
    "This article goes with the video lesson “Last-minute cancellations: should you take a deposit?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. You'll find who to ask, how much, and wording you can copy.",
  ],
  sections: [
    {
      id: "empty-chair",
      title: "What a last-minute cancellation costs",
      blocks: [
        { p: "Saturday, 2 pm. Hanna is holding a chair for a two-hour visit. At 1:50 the client writes: “Can't make it, maybe another day.” That same morning Hanna had turned two other people away because she was full." },
        { img: { src: img("en/tien-mat-vi-huy-sat-gio"), alt: "The sum 3 times a week, 4 weeks, 50 euros each equals minus 600 euros every month, marked as an example", caption: "Three late cancellations a week: €600 a month.", w: 900, h: 980 } },
        { p: "It happens three times a week at €50 each: 3 × 4 weeks × €50 = €600 a month. Rent and wages run on as if the chair were full." },
        { p: "Hanna has had enough: “From tomorrow, everyone who books pays a deposit!” Lina asks one question: “A regular of ten years, her too?” Hanna thinks again. A blanket rule lands hardest on the people who have never let her down." },
      ],
    },
    {
      id: "three-cases",
      title: "Three cases where a deposit makes sense",
      blocks: [
        { img: { src: img("en/ba-truong-hop-lay-coc"), alt: "Deposit in 3 cases: a new client booking a long set, someone who often cancels late, and the busy days before holidays", caption: "Three cases, and everyone else books as before.", w: 900, h: 980 } },
        {
          table: {
            head: ["Who", "Why", "Who doesn't need one"],
            rows: [
              ["New client, long set", "You don't know each other, and the chair is held for hours", "A new client for a quick polish"],
              ["Often cancels late", "It has happened several times, and you wrote it down", "Someone who cancelled once with a sick child"],
              ["Before the holidays", "Someone is waiting for every slot", "A quiet Tuesday with free times"],
            ],
          },
        },
        { p: "“Often” needs a number, or you'll decide while you're angry. Pick one, for instance three late cancellations, and use it for everybody." },
        { note: "A deposit isn't a punishment. It holds the spot. “I'm keeping two hours free just for you” sounds very different from “we charge everyone now”.", kind: "tip", title: "Choose your tone" },
      ],
    },
    {
      id: "how-much",
      title: "How much deposit to take for a nail set",
      blocks: [
        { img: { src: img("en/coc-hai-muoi-phan-tram"), alt: "Deposit of about 20%: full price of the nail set 75 euros, deposit that holds the spot 15 euros, marked as an example", caption: "€75 set, €15 deposit.", w: 900, h: 980 } },
        { p: "The video suggests about 20 percent. €15 is enough to make someone check her diary, and small enough that a new client still books." },
        {
          table: {
            head: ["Price of the set", "20% deposit", "Left to pay at the salon"],
            rows: [
              ["€50", "€10", "€40"],
              ["€75", "€15", "€60"],
              ["€120", "€24", "€96"],
            ],
          },
        },
        { p: "Be honest with yourself about what it covers. If a €75 set is cancelled and you keep €15, you're still €60 short. The real gain is that people who can't come tell you sooner, while there's time to call someone else." },
      ],
    },
    {
      id: "three-things-first",
      title: "Three things to say before you take the money",
      blocks: [
        { img: { src: img("en/noi-ro-ba-dieu"), alt: "Say 3 things first: the deposit comes off the bill, moved a day ahead it stays valid, on a last-minute cancel it is lost", caption: "Three lines the client reads before paying.", w: 900, h: 980 } },
        {
          ol: [
            "**The deposit comes off the bill.** She pays nothing extra.",
            "**Move the visit a day ahead, and you keep it.** The money follows her to the new date.",
            "**Cancel at the last minute, and it's gone.** Plain words, said early.",
          ],
        },
        { note: "“I'm holding Saturday at 2 for you, two hours. To keep the spot I ask for €15, and it comes straight off your bill. If you need another day, tell me the day before and the deposit moves with you. If you cancel at the last minute, I can't give it back. Is that OK? Then I'll book you in.”", kind: "tip", title: "A message to copy" },
        { note: "Rules on deposits, cancellations and refunds differ by country, and consumer law can limit what you may keep. Before you put “deposit is lost” on your page, ask your accountant or the consumer authority where you work, also about how to record the deposit for tax.", kind: "warn", title: "Check the law first" },
        { p: "In VaraaAi, which is free, you set a deposit per [service](lesson:dich-vu) and write your [cancellation policy](lesson:thanh-toan-chinh-sach) so clients can read it. The deposit belongs to the service, which suits long sets. For someone who often cancels, agree on it personally and leave yourself a line in the [client notes](lesson:khach-hang) that only the salon sees." },
      ],
    },
    {
      id: "be-flexible",
      title: "When to let it go",
      blocks: [
        { p: "A child with a fever, a car that won't start, a funeral. In a real emergency Hanna moves the deposit to the next visit. Keeping €15 and losing someone who comes every month is bad business." },
        { p: "One question helps: does this client normally keep her appointments? If yes, trust her. If it's the third time in two months, stay with the rules you both agreed on." },
        { note: "“Don't worry, look after the little one. I'll move your deposit to next time. Just write when you're ready.”", kind: "info", title: "For a real emergency" },
        { p: "In the example, late cancellations drop from three to one a week within a month. That's 1 × 4 × €50 = €200 lost instead of €600, so €400 less. Your result may differ, which is why you count before and after. Many people simply forget, so a reminder the day before does part of the job. See [booking by message](lesson:mat-khach-vi-dat-lich-tin-nhan)." },
      ],
    },
  ],
  howTo: {
    title: "Introduce deposits without upsetting clients",
    id: "introduce-deposits",
    after: "three-things-first",
    lead: "One evening of preparation is enough.",
    steps: [
      { name: "Count late cancellations for two weeks", text: "Note who, which service and how much warning you got. A handful of names may turn out to cause most of it." },
      { name: "Choose the services and dates", text: "Long sets and the days before holidays. Keep the list short so the whole team says the same thing." },
      { name: "Write your three lines", text: "Comes off the bill, moves with a day's notice, lost at the last minute. Put them on your booking page and at the desk." },
      { name: "Let your team practise", text: "Read the message aloud a few times. If the tech sounds unsure, the client will be too." },
      { name: "Count again after a month", text: "Fewer cancellations? Did anyone give up booking because of it? Adjust from there." },
    ],
  },
  faq: [
    { q: "Should regular clients pay a deposit?", a: "Usually not. Someone who has kept her appointments for ten years will feel mistrusted. The only time to consider it is the rush before a holiday, when it applies to everyone." },
    { q: "How much deposit should a nail salon take?", a: "The video uses about 20%, for example €15 on a €75 set. It reminds the client of the appointment without scaring off new ones." },
    { q: "Can I keep the deposit if a client cancels late?", a: "That depends on the rules in your country and on what you told her before she paid. Put the terms in writing, and check with an accountant or the consumer authority first." },
    { q: "What if a client refuses to pay a deposit?", a: "On a quiet weekday, take the booking and send a reminder. For a packed Saturday, offer her a calmer day with no deposit needed." },
    { q: "Do deposits stop no-shows completely?", a: "No. In the example one late cancellation a week remains. A deposit works best together with a reminder and clear rules." },
  ],
  related: ["mat-khach-vi-dat-lich-tin-nhan", "thanh-toan-chinh-sach", "dich-vu", "khach-hang"],
};

export default article;
