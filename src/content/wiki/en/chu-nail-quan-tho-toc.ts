import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chu-nail-quan-tho-toc/${name}.webp`;
const shot = (name: string) => `/wiki/chu-nail-quan-tho-toc/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-manage-a-hairdresser-without-cutting-hair",
  lesson: "chu-nail-quan-tho-toc",
  category: "salon",
  title: "How to manage a hairdresser when you only know nails",
  metaTitle: "How to manage a hairdresser when you only know nails",
  metaDescription:
    "How to manage a hairdresser when you can't cut hair: be honest, split the decisions, agree on what good looks like, and check three numbers a week together.",
  keyword: "how to manage a hairdresser",
  keywords: ["nail salon owner hiring a hairdresser", "managing staff with skills you don't have", "adding hair services to a nail salon", "weekly one-to-one salon staff", "salon rebooking numbers"],
  excerpt: "Hanna tells Leo to cut faster, then realises she can't teach him to cut hair at all. So what does she manage? Four habits and three numbers.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-chu-nail-quan-tho-toc"),
    alt: "Illustration: a male hairdresser holding scissors and a comb on the left, the salon owner thinking on the right",
  },
  takeaways: [
    "Say it early: you don't know hair, so **the craft is the hairdresser's call**.",
    "Keep your own part: **prices, hours and how clients are welcomed**.",
    "Agree on what good looks like: on time, a clean station, clients who want to come back.",
    "Sit down for **15 minutes a week with three numbers**: clients, rebookings and fixes.",
    "The numbers tell you what to ask. They don't tell you who to blame.",
  ],
  intro: [
    "How to manage a hairdresser is a new question for Hanna. She only knows nails, and Leo is the new salon's first hairdresser. On day one she sees someone waiting and says: “Cut a bit faster, the next client is waiting.” Leo puts the scissors down. “This cut takes an hour. If I rush it, I ruin it.”",
    "This article goes with the video lesson “You know nails. How do you manage a hairdresser?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples, so don't treat them as benchmarks. The decision table, the questions and the sample sentences are extra.",
  ],
  sections: [
    {
      id: "why-faster-does-not-help",
      title: "Why “a bit faster” doesn't help",
      blocks: [
        { p: "When a nail tech falls behind, Hanna can see which step is slow. With hair she can't. All she sees is a person in the waiting area, so her comment gives Leo nothing to work with. It only makes him nervous." },
        { p: "The real problem is in the calendar. If a cut needs an hour and the booking is 45 minutes long, the next client will wait however good the hairdresser is. Fixing that is the owner's job, and it takes no scissors." },
        { p: "Ask your hairdresser to note the start and end of every service for two weeks. Then correct the durations in your [services](lesson:dich-vu). A simple cut and a difficult one deserve separate lines, each with its own time." },
      ],
    },
    {
      id: "be-honest",
      title: "One: be honest about what you don't know",
      blocks: [
        { img: { src: shot("tay-nghe-tho-quyet"), w: 900, h: 980, alt: "Video frame for step one: “Be honest. The craft is Leo's call”", caption: "The person who knows the craft decides about the craft." } },
        { p: "People notice quickly when a boss pretends. Hanna uses two sentences: “I don't know hair. The craft is your call.”" },
        { p: "Spell out what the craft covers: which cut suits the client, which products to use, how long it takes, and when to say no to weak hair. Back your hairdresser on that last one. If a client begs and the owner says yes anyway, you won't hear an honest no next time." },
        { p: "Freedom comes with duties. Tools are cleaned, products are used the way the maker says, and clients with sensitive skin are asked first. Some countries also require a qualification or a permit for hair work, so check that before you hire." },
      ],
    },
    {
      id: "keep-your-part",
      title: "Two: keep your own part",
      blocks: [
        { img: { src: shot("phan-chu-tiem-giu"), w: 900, h: 980, alt: "Video frame for step two: “Hanna's part. Prices, hours, the welcome”", caption: "Any owner can run these three, whatever their trade." } },
        { p: "“Your call” needs a limit. Without one, you may find friends getting private discounts, days off moving around, and every client greeted differently. Write one short table and read it together:" },
        {
          table: {
            head: ["Decision", "Who decides", "What the other one does"],
            rows: [
              ["Cut, colour mix, time needed", "Hairdresser", "Owner sets the calendar to match"],
              ["Saying no to weak hair", "Hairdresser", "Owner backs them up"],
              ["Prices and offers", "Owner", "Hairdresser reports minutes and product used"],
              ["Hours and days off", "Owner, after asking", "Hairdresser asks early about changes"],
              ["Greeting, apology, goodbye", "Owner", "Same for the whole team"],
              ["Buying products", "Hairdresser picks, owner approves", "Agree on a monthly limit"],
            ],
          },
        },
        { p: "Work out hair prices from your own costs. There's an example with a wash and blow-dry in [prices in a new salon](lesson:gia-tiem-moi)." },
      ],
    },
    {
      id: "what-good-looks-like",
      title: "Three: agree on what good looks like",
      blocks: [
        { img: { src: shot("the-nao-la-tot"), w: 900, h: 980, alt: "Video frame for step three: “What does good look like? On time, clean, clients return”", caption: "Three things anyone in the room can see." } },
        { p: "You can't grade a haircut. You can see these three things, and so can your hairdresser:" },
        {
          ul: [
            "**On time.** Clients sit down when they were told they would. If not, someone goes and tells them.",
            "**A clean station.** The floor is swept, the tools are cleaned and there's a fresh towel before the next client sits.",
            "**Clients who want to come back.** They leave with a new booking, or they return some weeks later.",
          ],
        },
        { p: "Talk about this in the first week, before anything has gone wrong. Later it sounds like criticism." },
      ],
    },
    {
      id: "three-numbers",
      title: "Four: 15 minutes a week, three numbers",
      blocks: [
        { img: { src: shot("ba-con-so-thang-dau"), w: 900, h: 980, alt: "Video frame “Leo's first month”: clients 40, booked again 26, needed a fix 2 and Leo fixed it for free, marked as an example", caption: "Leo's first month. The figures are an example." } },
        { p: "Leo saw 40 clients in his first month. Of those, 26 booked again, which is 26 / 40 = 65 percent. Two needed their hair fixed, or 5 percent. Is that good? Nobody can say yet. The first month is only a starting point to compare the second one with." },
        { p: "What Hanna gets out of it is better questions:" },
        {
          table: {
            head: ["Number", "What to ask", "Where to change something"],
            rows: [
              ["40 clients", "When is your chair empty, and when are you running?", "Hours, durations"],
              ["26 booked again", "Did we offer the other 14 a next time?", "What you say at the till"],
              ["2 fixes", "What did the client ask for, and what did we understand?", "The talk before the cut"],
            ],
          },
        },
        { p: "Fourteen people without a new booking are not fourteen unhappy people. Some simply won't need a cut for two months. Ask before you draw conclusions." },
        { p: "In VaraaAi you can see each person's calendar and the [revenue per staff member](lesson:doanh-thu-nhan-vien). Write the fixes down by hand, one line each. For the whole salon, use the [five weekly numbers](lesson:nam-con-so-moi-tuan)." },
        { note: "“What was hardest this week? Let's look at the three numbers. Is there a client you want to tell me about? What can I change for you before next week?”", kind: "tip", title: "Four questions for the 15 minutes" },
      ],
    },
    {
      id: "when-a-client-complains",
      title: "When a client complains and you can't judge the cut",
      blocks: [
        { p: "One day a client will say the cut is wrong, and your hairdresser will say it's what she asked for. You can't settle that on skill, so go back to what was agreed. Listen to the client, look at the reference photo together, and talk to your hairdresser in private." },
        { p: "If the same thing keeps happening, ask an experienced hairdresser from outside to watch for a day, and tell your own hairdresser beforehand. For colour, read [when a client hates her hair colour](lesson:khach-che-mau-toc)." },
        { p: "Remember too that the only person of their trade in a salon can feel alone. The nail techs have each other. Leo has nobody to ask. If he goes quiet, read [when a good tech wants to leave](lesson:tho-gioi-muon-nghi) sooner rather than later." },
      ],
    },
  ],
  howTo: {
    title: "Your first month with someone from another trade",
    id: "first-month-another-trade",
    after: "when-a-client-complains",
    lead: "Four weeks, one main job each.",
    steps: [
      { name: "Week 1: split the decisions", text: "Say what you don't know, fill in the table together and agree on what good looks like." },
      { name: "Week 2: write down real times", text: "Your hairdresser notes the start and end of each service. You correct the calendar." },
      { name: "Week 3: sit down for 15 minutes", text: "Pick a fixed time, put the phones away, look at the three numbers and ask the four questions." },
      { name: "Week 4: choose one change", text: "Only one for the next month. Write it down and look at it again a month later." },
    ],
  },
  faq: [
    { q: "Can I manage a hairdresser if I can't cut hair?", a: "Yes, as long as you stick to your part: prices, hours, the welcome and what the two of you agreed. Leave the craft to them, and ask an experienced hairdresser for a second opinion when you really need one." },
    { q: "How do I judge a hairdresser at the interview?", a: "Look at photos of their work, ask for a trial on someone you know, and ask that person how it felt. A hairdresser you trust can take a look as well. Rules on trial work and pay differ by country, so check first." },
    { q: "What is a good rebooking rate for a hairdresser?", a: "We don't give a benchmark here. The 26 out of 40 is an example. Compare each month with that same person's month before, because clients and services differ from salon to salon." },
    { q: "What if my hairdresser is always running late?", a: "Check the calendar first. If every service takes longer than its slot, change the slot. If the times are right and it still happens, ask in private where it gets stuck and agree on one change." },
  ],
  related: ["nam-con-so-moi-tuan", "chon-nguoi-quan-ly", "tho-gioi-muon-nghi", "lam-toc-va-mong-cung-buoi"],
};

export default article;
