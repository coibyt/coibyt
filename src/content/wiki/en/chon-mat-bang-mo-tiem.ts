import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chon-mat-bang-mo-tiem/${name}.webp`;
const shot = (name: string) => `/wiki/chon-mat-bang-mo-tiem/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "choosing-a-salon-location",
  lesson: "chon-mat-bang-mo-tiem",
  category: "salon",
  title: "Choosing a salon location: take a stool outside and count who walks by",
  metaTitle: "Choosing a salon location: count who walks by",
  metaDescription:
    "Choosing a salon location between a busy corner and a small street: how to count people on foot, a sheet to copy, the rent sum and landlord questions.",
  keyword: "choosing a salon location",
  keywords: ["best location for a nail salon", "salon foot traffic", "how to count foot traffic", "salon rent how much", "questions to ask a landlord"],
  excerpt: "The big corner costs €3,000 and is full of cars. The small street by a supermarket costs €1,800. Hanna sits outside for an hour at each, and the count surprises the team.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-chon-mat-bang-mo-tiem"),
    alt: "Illustration: a salon owner sitting on a small blue stool with a notebook on the left, a client on the right",
  },
  takeaways: [
    "Lots of cars doesn't mean lots of clients. **Count people on foot.**",
    "Count three times a day, **morning, midday and early evening**, and repeat it on several different days.",
    "Look at who they are. Do they resemble **the clients you have now**?",
    "€1,200 a month in extra rent is €14,400 a year. Turn it into the number of sets you'd have to do.",
    "Ask the landlord about parking, the sign, water and ventilation before you talk about a deposit.",
  ],
  intro: [
    "When you're choosing a salon location, the busy road always catches your eye first. Hanna has two places to pick from: a big street corner for 3,000 euros a month and a small street by a supermarket for 1,800. Mia picks right away: “The big corner! There are so many cars!” Hanna doesn't answer. That afternoon she takes a small stool, sits down outside and starts counting.",
    "This article goes with the video lesson “Choosing a salon location: count who walks by” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters and figures are examples. A count helps you compare two places. It can't tell you how many people will walk in and book.",
  ],
  sections: [
    {
      id: "two-places",
      title: "Two places, two kinds of busy",
      blocks: [
        { img: { src: shot("hai-cho-trong"), w: 900, h: 980, alt: "Table of 2 free places: big street corner with lots of cars €3,000, small street by a supermarket €1,800; marked as an example", caption: "€1,200 a month between them." } },
        { p: "A driver at the corner is watching the lights and the car in front. By the time your sign registers, they're gone. Someone walking home with groceries moves slowly, comes past every day and may stop to read your price list." },
        { p: "That doesn't make the big road a bad choice for everyone. Some salons live on clients who book ahead and drive in, and for them parking matters more than pavements. So start with your own clients and ask twenty of them this week how they got here." },
      ],
    },
    {
      id: "how-to-count",
      title: "How to count so the numbers mean something",
      blocks: [
        { img: { src: shot("dem-ba-lan-mot-ngay"), w: 900, h: 980, alt: "Video frame: “Three times a day: morning, midday, evening”", caption: "The same street can look quite different at nine and at five." } },
        { p: "Stand or sit right by the door of the place, one hour at a time. Count only people who walk past that door. Add a star when someone looks like a client of yours. Here is a sheet to copy. The early evening figures come from the video, and the others are made up to show how it looks when it's filled in:" },
        {
          table: {
            head: ["Hour", "Big corner", "Small street", "Notes"],
            rows: [
              ["Morning, 9 to 10", "10", "30", "Shoppers, parents after the school run"],
              ["Midday, 12 to 1", "15", "25", "Office workers at lunch"],
              ["Early evening, 5 to 6", "20", "65", "People buying dinner on the way home"],
              ["Three hours together", "45", "120", "These are passers-by, not clients"],
            ],
          },
        },
        { img: { src: shot("dem-nguoi-mot-gio"), w: 900, h: 980, alt: "Bar chart of people on foot in 1 hour: big corner 20, small street 65; marked as an example", caption: "The same hour in the early evening, at both places." } },
        { p: "One day tells you little, and a single downpour changes it. Count on a weekday, on a Saturday and on a day with bad weather. If there's a school nearby, remember that July looks nothing like October. Compare the two places only at the same hour and on the same kind of day." },
      ],
    },
    {
      id: "who-are-they",
      title: "Who are they?",
      blocks: [
        { p: "Sixty-five teenagers on their way to football are a different crowd from sixty-five people coming home from the office. While you sit there, watch a few more things:" },
        {
          ul: [
            "Are they strolling, or running for a bus?",
            "Have they had their nails done? It's a fun thing to spot, and useful.",
            "Which shops do they go into? A busy pharmacy, bakery or café next door is good news.",
            "How many nail, hair and lash salons are there already, and do they look full?",
          ],
        },
        { p: "Another salon nearby is no reason to give up, but know how you differ from it. [A new salon next door](lesson:tiem-moi-mo-ben-canh) looks at that from the other side. Then buy a coffee and ask the person behind the counter: “Which day is the quietest here?” They've watched that street all year." },
      ],
    },
    {
      id: "compare-the-rent",
      title: "Compare the rent: how many sets is €1,200?",
      blocks: [
        { p: "The small street is 1,200 euros a month cheaper, so 12 × 1,200 = 14,400 euros a year. To see whether the corner is worth it, turn the difference into work." },
        { p: "Say each set of nails leaves 17 euros after materials and wages, as in [profit on one set](lesson:loi-nhuan-mot-bo-mong). 1,200 divided by 17 is about 71 sets. If you're open 22 days a month, that's a little over 3 extra clients every day just to cover the higher rent. Would the corner bring them? With 20 people an hour on foot, Hanna doubts it." },
        { p: "She picks the small street. Lower rent also makes [the cost of opening](lesson:mo-tiem-can-bao-nhieu-tien) easier to carry, because every slow month is a little less short." },
        { note: "Cheap rent that rises steeply isn't cheap for long. Ask for the highest possible yearly increase and read [the lease](lesson:hop-dong-thue-mat-bang) before you compare.", kind: "warn", title: "Look past year one" },
      ],
    },
    {
      id: "ask-the-landlord",
      title: "Three things to ask the landlord",
      blocks: [
        { img: { src: shot("hoi-them-ba-dieu"), w: 900, h: 980, alt: "Table of 3 more questions: parking, how many spaces; the sign, where can it go; water and air, enough for hair chairs", caption: "These are easier to raise before any deposit is paid." } },
        {
          ul: [
            "**Parking.** How many spaces, for how long, and is it free? Where do the techs park?",
            "**The sign.** Where can it go, how big, and can it be lit? Does anyone else have to approve it?",
            "**Water and air.** Is the plumbing enough for wash basins and pedicure chairs? Where do gel fumes and nail dust go?",
          ],
        },
        { p: "Hanna's new salon will do hair and lashes as well as nails, so water and ventilation weigh a lot. New pipes or ducts cost money, need a qualified person and may need the landlord's consent. Ask too whether a beauty salon is allowed in that space at all. Have the answers that matter written into the lease." },
        { p: "If you like the place, measure it and [draw the layout](lesson:xep-cho-lam-trong-tiem). Some rooms look big until the chairs are in. And once you open, put the address and parking directions on [your VaraaAi salon page](lesson:ho-so-salon), so new clients don't drive in circles." },
      ],
    },
  ],
  howTo: {
    title: "One week to compare two places",
    id: "one-week",
    after: "ask-the-landlord",
    lead: "Pack a folding stool, a notebook, a pen and some water.",
    steps: [
      { name: "Ask your current clients", text: "Twenty clients: “How did you get here today?” Write down on foot, by car or by bus." },
      { name: "Count on a weekday", text: "One hour in the morning, at midday and in the early evening. Ask a friend to count the other place at the same time." },
      { name: "Count on a Saturday", text: "Do exactly the same again. Star the people who look like your clients." },
      { name: "Talk to the neighbours", text: "Ask about quiet days and why the last tenant left." },
      { name: "Meet the landlord", text: "Ask the three questions, plus the deposit and rent increases. Take the papers home to read." },
    ],
  },
  faq: [
    { q: "Is a busy road or a side street better for a salon?", a: "It depends on how your clients travel. Walk-ins like a street where people shop on foot. Clients who book and drive need parking. Ask them, then count." },
    { q: "How many days should I count foot traffic?", a: "Hanna counts three times a day. Do it on several days, including a Saturday, because a single hour can be unusually busy or quiet." },
    { q: "How many passers-by become clients?", a: "Nobody can tell you in advance. Use the count to compare places with each other. Your prices, your sign, your work and your reputation do the rest." },
    { q: "How much rent can a salon afford?", a: "Divide the rent by what one set of nails leaves you. That's how many sets pay the rent. If the number worries you, the place is too expensive for now." },
  ],
  related: ["hop-dong-thue-mat-bang", "mo-tiem-can-bao-nhieu-tien", "sang-lai-tiem-cu", "tiem-moi-mo-ben-canh"],
};

export default article;
