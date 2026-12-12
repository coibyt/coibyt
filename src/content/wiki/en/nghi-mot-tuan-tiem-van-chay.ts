import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nghi-mot-tuan-tiem-van-chay/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-owner-week-off",
  lesson: "nghi-mot-tuan-tiem-van-chay",
  category: "salon",
  title: "How a salon owner can take a week off while the salon keeps running",
  metaTitle: "Salon owner: take a week off and keep the salon running",
  metaDescription:
    "Can a salon owner take a week off? Five things to set up first, a list of who decides what, messages to copy, and a four-week plan for your first holiday.",
  keyword: "salon owner",
  keywords: ["salon owner holiday", "salon that runs without you", "delegate in a nail salon", "salon procedures checklist", "handle unhappy salon client", "leave salon to staff"],
  excerpt: "Hanna takes a whole week off and sales still reach 90% of a normal week. Here are the five things she did first, and how to test your own salon.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/nghi-mot-tuan-tiem-van-chay/minh-hoa-nghi-mot-tuan-tiem-van-chay.webp",
    alt: "Illustration: the salon owner relaxing in a beach chair on the left, her four techs on the right",
  },
  takeaways: [
    "A salon runs without you when five things are in place: trust in the team, clear prices, one calendar, named jobs and money put aside.",
    "Name **one person who decides** while you are away, and write down how far she can go.",
    "For an unhappy client: **say sorry, redo, write it down**.",
    "Sales at 90% of a normal week are good enough.",
    "Whatever gets stuck while you are gone is the thing to fix first.",
  ],
  intro: [
    "For a salon owner, a week off can feel like something other people do. In episode one Hanna had five chairs and everyone wanted her. Now she is away for a whole week. On the first day she checks her phone twenty times, until Lina writes: “Everything's fine here. Go enjoy your holiday!”",
    "This article goes with the video lesson “Take a week off: how to keep your salon running without you”, the last episode of season one of “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples. It also works as a map back to the earlier episodes.",
  ],
  sections: [
    {
      id: "five-things",
      title: "The five things Hanna did first",
      blocks: [
        { p: "None of these happens overnight. Use the last column to score your own salon." },
        {
          table: {
            head: ["What is in place", "Episodes", "Ask yourself"],
            rows: [
              ["1. Clients trust the team", "1, 2, 3", "Would my regulars sit with another tech?"],
              ["2. Prices and deposits are written down", "4, 9, 16", "Can a new tech quote a price without asking me?"],
              ["3. Bookings are in one place", "8", "Is tomorrow's schedule on my private phone?"],
              ["4. Every job has someone in charge", "11, 12", "Who opens, who counts the till, who orders?"],
              ["5. There is money put aside", "5, 18", "Would one weaker week worry me about rent?"],
            ],
          },
        },
        { p: "**Trust** takes the longest. If clients only want you, they stay home when you do. Start introducing your techs months ahead, as in [clients only want the owner](lesson:khach-chi-chon-chu-tiem), and before the holiday suggest one named tech to each regular." },
        { p: "**Prices and deposits** should be readable by anyone at the desk. Put name, time and price on the list, and the [deposit rule](lesson:dat-coc-giu-lich) in two or three lines that clients see before they book." },
        { img: { src: img("lich-hen-o-mot-noi"), alt: "Card reading Bookings in one place, with a pointer to episode 8", w: 900, h: 980 } },
        { p: "**Bookings** in your private messages are the first thing to break when you leave. With VaraaAi clients pick their own time around the clock, and the team looks at the same [calendar](lesson:lich-hen). Set an automatic reply on your phone with the booking link." },
        { img: { src: img("viec-nao-cung-co-nguoi-lo"), alt: "Card reading Every job has an owner, with a pointer to episodes 11 and 12", w: 900, h: 980 } },
        { p: "**Jobs** need a name and a short instruction each. “We all take care of it” tends to mean nobody does. See [how to delegate as a salon owner](lesson:chu-tiem-giao-viec)." },
        { p: "**Savings** let you stay calm when a week brings in less. If yours are thin, read [busy months and slow months](lesson:thang-dong-thang-vang) before you book a flight." },
      ],
    },
    {
      id: "unhappy-client",
      title: "Wednesday: one client isn't happy",
      blocks: [
        { p: "Things go wrong in any week, including the one you are away. Lina says sorry, redoes the nails and writes it down. She does not have to call Hanna, because she already knows this is hers to decide." },
        { img: { src: img("khach-che-linh-lo"), alt: "Card reading Unhappy client? Lina's on it, with the steps say sorry, redo, write it down", w: 900, h: 980, caption: "Three steps cover most small problems." } },
        { p: "A line for your team: “I'm sorry about that. Show me which nails are bothering you and I'll fix them now. If you're in a hurry, I can give you the first time tomorrow morning.” Then note the client's name, the date, what was wrong and what was done." },
        {
          table: {
            head: ["What happens", "The team decides", "Call the owner"],
            rows: [
              ["Lifted nail, wrong shade", "Fix or redo at no charge", "No"],
              ["Client wants a refund", "Up to the limit you set, for example one set", "Above the limit"],
              ["A tech is ill", "Swap shifts, message clients", "If you must close"],
              ["Broken lamp, gel runs out", "Buy within the limit you set", "Above the limit"],
              ["Injury, fire, break-in", "Emergency services first", "**Right away**"],
            ],
          },
        },
        { p: "You choose the limits. Refund rules differ by country, so check yours before you write them down." },
      ],
    },
    {
      id: "ninety-percent",
      title: "Is 90% of normal sales good enough?",
      blocks: [
        { p: "On the weekend Hanna comes back. Sales were nine tenths of a normal week, and she smiles: “That's good enough for me.”" },
        { img: { src: img("doanh-thu-tuan-nghi"), alt: "Sales that week were 90% of a normal week, marked as an example", w: 900, h: 980 } },
        { p: "Put a price on it. If a normal week brings in, say, €4,000, the holiday week brings €3,600 and you are €400 short. Set aside €40 a week for ten weeks and the gap is paid before you leave. Then you can decide whether a week of rest is worth €400 to you." },
        { p: "Most of the gap may be your own empty chair. Check [revenue per tech](lesson:doanh-thu-nhan-vien): if everyone else sold as usual, the salon did fine." },
        { note: "Do not pick your busiest month for the first try. An average week shows you the weak spots without wearing out the team.", kind: "tip" },
      ],
    },
    {
      id: "messages-before-you-go",
      title: "What to say before you leave",
      blocks: [
        {
          ul: [
            "**To the person in charge:** “Everything on this sheet is your decision. For anything else, message me. I look at my phone at six. If someone is hurt or there's a fire, call at once.”",
            "**To the team:** “Lina runs the salon until Sunday. Please ask her first.”",
            "**To regulars:** “Hi Emma, I'm away next week. Lina will do your set, and she has your shape and color written down. If you'd like another time, you can change it here: [your booking link].”",
            "**Automatic reply:** “I'm on holiday until Sunday. Book here: [link]. For anything urgent, please call the salon.”",
          ],
        },
        { p: "Look at your phone once a day, at the hour you agreed. If you answer every message, the team soon goes back to asking you everything." },
        { p: "When you return, sit down with the person who ran the salon for twenty minutes. Ask where it got stuck, what she decided alone, and what she needs next time. Thank her properly. If you agreed on extra pay for the responsibility, settle it that week." },
      ],
    },
  ],
  howTo: {
    title: "Plan your first week off",
    id: "plan-your-week-off",
    after: "messages-before-you-go",
    lead: "Begin about four weeks ahead.",
    steps: [
      { name: "Write down everything you do in a week", text: "Include the small things: lights, trash, messages, orders. That is the list to hand over." },
      { name: "Put a name on each job", text: "Add a short instruction, or film yourself doing it with your phone." },
      { name: "Stay away for one day", text: "No visits and no messages. Ask in the evening what got stuck, and fix it." },
      { name: "Stay away for three days", text: "This time your stand-in closes the till and handles complaints." },
      { name: "Block your calendar and go", text: "Close your own times, move regulars to the techs you introduced, and tell everyone your dates." },
    ],
  },
  faq: [
    { q: "How can a salon owner take a holiday without closing?", a: "Get five things in place: clients who trust the team, written prices, one booking calendar, a name on every job and some savings. Then test with one day away, then three, before you take a whole week." },
    { q: "Who should run the salon while I am away?", a: "Someone the others listen to, who stays calm with an unhappy client. She may not be your best nail artist. Write down what she can decide, up to what sum, and whether she is paid extra for it." },
    { q: "Is it normal for sales to fall when the owner is away?", a: "Some drop is easy to understand, since your own chair is empty. In the example the week reached 90% of normal. Compare each tech's sales to see if anything else changed." },
    { q: "How often should I check in during my holiday?", a: "Once a day at a fixed hour is enough for most salons. Agree that real emergencies, such as an injury or a fire, are a phone call at any time." },
    { q: "What if I work alone?", a: "Then the salon closes while you rest. Block the week early, invite clients to book before or after it, and save one week of fixed costs in advance." },
  ],
  related: ["chu-tiem-giao-viec", "khach-chi-chon-chu-tiem", "mat-khach-vi-dat-lich-tin-nhan", "thang-dong-thang-vang"],
};

export default article;
