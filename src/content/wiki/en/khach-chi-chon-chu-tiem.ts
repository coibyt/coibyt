import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-chi-chon-chu-tiem/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "get-clients-for-nail-techs-when-all-want-the-owner",
  lesson: "khach-chi-chon-chu-tiem",
  category: "salon",
  title: "How to get clients for nail techs when everyone asks for the owner",
  metaTitle: "Get clients for nail techs when all want the owner",
  metaDescription:
    "How to get clients for nail techs when everyone wants the owner: introduce each tech by name and skill, price by who does the work, and open online booking.",
  keyword: "get clients for nail techs",
  keywords: ["clients only want the owner", "build clientele for new nail techs", "nail salon price by technician", "owner fully booked techs idle", "introduce a new nail tech", "book a nail tech online"],
  excerpt: "Five chairs, and clients want one of them. Three changes that let clients get to know the rest of your team: profiles with photos, prices by tech and a calendar for each person.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/khach-chi-chon-chu-tiem/minh-hoa-khach-chi-chon-chu-tiem.webp",
    alt: "Drawing of a salon owner in a maroon top and gold apron thinking on the left, four nail techs sitting idle on stools on the right",
  },
  takeaways: [
    "Clients pick the person they know. If nobody has introduced your techs, they will keep asking for you.",
    "**Introduce each tech by name and skill**, with photos of their own work on the salon page.",
    "**Price by who does the work**: the owner costs more, the other techs cost less.",
    "**Open online booking** so clients see the free times of every tech, and you answer fewer messages.",
    "Count clients per tech every week. That number tells you whether the change is working.",
  ],
  intro: [
    "It is hard to get clients for nail techs when every message asks for you. You opened a salon because people loved your work, and now that same work keeps them all waiting for one chair.",
    "This article goes with the video lesson “Clients only want the owner? 3 changes to make” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and her techs are illustrative characters and the figures are examples, so put your own numbers in their place.",
  ],
  sections: [
    {
      id: "five-chairs-running-like-one",
      title: "Why a five-chair salon can run like a one-chair salon",
      blocks: [
        { p: "Hanna has done nails for ten years. She opened her own place and hired four techs. On day one the messages kept coming: “You're doing mine, right?”, “I can wait for you”, “I don't know the others”. Her day is full from nine in the morning to nine at night. The four techs sit and wait." },
        { img: { src: img("lich-hom-nay-chu-kin-tho-trong"), alt: "Today's schedule with columns for Hanna, Tech 1, Tech 2, Tech 3 and Tech 4: Hanna's column is full and the others are empty", caption: "One full column, four empty ones. Open your own calendar and compare.", w: 900, h: 980 } },
        { p: "The clients have done nothing wrong. They pick the person they know, and nobody ever introduced the other four. A client who has never heard a tech's name or seen a set she made is being asked to take a chance, so she waits for you instead." },
        { note: "Ask your next five regulars: “Can you name anyone else who works here?” If most of them can't, you know where to start.", kind: "tip", title: "A quick test" },
      ],
    },
    {
      id: "what-empty-chairs-cost",
      title: "What the empty chairs cost: a worked example",
      blocks: [
        { p: "In the video, one fast tech can take 8 clients a day, and five chairs could take 30. If only the owner's chair is busy, the salon uses 8 of 30 places, or about 27 percent." },
        { img: { src: img("tinh-thu-8-va-30-khach"), alt: "Bar chart titled Let's do the math: 1 fast tech takes 8 clients, 5 chairs have a potential of 30 clients per day, marked as an example", caption: "Clients per day, example figures from the video.", w: 900, h: 980 } },
        { p: "Now add prices. The video uses €65 for the owner and €45 for a tech. The table shows one day's sales before pay, rent, VAT and supplies." },
        {
          table: {
            head: ["How the day looks", "Calculation", "Sales"],
            rows: [
              ["Only the owner is booked, everyone priced at €45", "8 × €45", "€360"],
              ["Owner takes 6 clients at €65, techs still empty", "6 × €65", "€390"],
              ["Owner 6, four techs with 3 clients each", "6 × €65 + 12 × €45", "€930"],
              ["Owner 6, four techs with 6 clients each", "6 × €65 + 24 × €45", "€1,470"],
            ],
          },
        },
        { p: "Look at the second row. The owner does two fewer sets and the day still brings in slightly more. Those two clients are the first ones to introduce to a tech. For what is left after costs, see [the profit on one set of nails](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
    {
      id: "introduce-your-techs",
      title: "Change 1: introduce your techs by name and skill",
      blocks: [
        { p: "“Our friendly, experienced team” doesn't help anyone choose. Hanna introduces Lina for gel and nail art, Mia for nail extensions and Leo for pedicures and spa. Each has their own photos on the salon page." },
        { img: { src: img("gioi-thieu-ba-tho"), alt: "Introduce your techs: Lina for gel and nail art, Mia for nail extensions, Leo for pedicure and spa, each with their own photos", caption: "A name, one strength and their own photos.", w: 900, h: 980 } },
        {
          ul: [
            "**A first name and a clear photo** of the person's face.",
            "**One strength**, the thing this tech does most confidently.",
            "**Six to ten photos of their own sets.** Never borrow pictures from the internet or from your own portfolio.",
            "**One human sentence:** “Lina loves small flowers and soft colors, and she takes her time.”",
          ],
        },
        { p: "In VaraaAi every tech gets a profile and a calendar; the lesson on [adding staff](lesson:nhan-vien) shows how. Then use the names out loud. When a client admires a design, say “Lina painted that one.”" },
      ],
    },
    {
      id: "price-by-tech",
      title: "Change 2: price by who does the work",
      blocks: [
        { p: "If you and your newest tech cost the same, nobody has a reason to try the newest tech. With a price by tech, the client chooses: pay more for the owner, or pay less and still leave with nails that look great." },
        { img: { src: img("gia-theo-nguoi-lam"), alt: "Price by tech: Hanna the owner €65, senior tech gel manicure €55, tech gel manicure €45, marked as example prices", caption: "Three example prices for the same gel manicure.", w: 900, h: 980 } },
        { p: "Explain it in terms of time: the owner takes fewer clients, so her hours cost more. Never say a tech is cheaper because she is worse. Talk to the team first, and tell them what it takes to move up a price level. VaraaAi lets you set a price per staff member on the same service, as covered in [your service menu](lesson:dich-vu)." },
      ],
    },
    {
      id: "show-every-calendar",
      title: "Change 3: let clients see every tech's free times",
      blocks: [
        { p: "“When is Hanna free?” can only be answered with Hanna's times. On a booking page the same client sees that Hanna is full until Thursday and Lina is free at two today. Someone who needs nails this afternoon will often pick Lina without being talked into it." },
        { note: "“You can see all our free times here: [link]. I'm full until Thursday, but Lina has a spot today at 2. She's our nail art person, so have a look at her photos.”", kind: "tip", title: "A reply to save on your phone" },
        { p: "Put your [booking link](lesson:chia-se-link) in your automatic replies and social profiles. In the story, after three months every chair has clients and Hanna takes her first Sunday off. Your salon may be faster or slower, so track it: clients per tech per week, and how many people asked for you by name." },
      ],
    },
  ],
  howTo: {
    title: "A four-week plan to fill the other chairs",
    id: "four-week-plan",
    after: "show-every-calendar",
    lead: "One job per week, small enough to fit around a full schedule.",
    steps: [
      { name: "Week 1: count and photograph", text: "Write down how many clients each person had. Ask every tech to photograph the sets they are proud of, near a window and on a clean background." },
      { name: "Week 2: build the profiles", text: "Choose one strength, six to ten photos and one sentence for each tech, and put them on the salon page." },
      { name: "Week 3: set prices by tech", text: "Decide on the levels, agree them with the team and tell regulars the start date in advance." },
      { name: "Week 4: open booking and introduce in person", text: "Send the booking link to everyone who asks for a time. Introduce at least one client to one tech every day." },
      { name: "End of the month: count again", text: "Compare with week 1. If someone is still empty, look at their photos, their chosen strength and the hours they work." },
    ],
  },
  faq: [
    { q: "Why do clients only want the salon owner?", a: "Usually because the owner is the only person they know. They have not seen the other techs' names, photos or strengths, so waiting for the owner feels like the safe choice." },
    { q: "How much more should the owner charge than the techs?", a: "The video uses €65 for the owner, €55 for a senior tech and €45 for a tech, as examples only. Pick a gap that makes people think twice, then check after a month whether your own calendar has eased." },
    { q: "Will my techs be upset about different prices?", a: "They may be if they find out from the price list. Tell them first, explain that the levels follow experience and demand, and say clearly what moves someone to the next level." },
    { q: "What do I tell a regular who refuses anyone else?", a: "Don't say you are busy. Introduce one named tech and stay close, or offer a choice between your day and the tech's day. The next lesson in the course has the exact sentences." },
    { q: "Does this make sense with only one tech?", a: "Yes, and it is easier, because you have one person to introduce. Give that tech a profile, photos and a calendar, and offer them to clients who need a time sooner than you can manage." },
  ],
  related: ["khach-chi-tin-chu-tiem", "chia-khach-cho-tho", "nhan-vien", "dich-vu"],
};

export default article;
