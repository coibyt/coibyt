import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/sua-tiem-doi-gia/${name}.webp`;
const shot = (name: string) => `/wiki/sua-tiem-doi-gia/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-renovation-cost-four-rules",
  lesson: "sua-tiem-doi-gia",
  category: "salon",
  title: "Salon renovation cost: four rules that stop “around €8,000” from growing",
  metaTitle: "Salon renovation cost: 4 rules to stay on budget",
  metaDescription:
    "Salon renovation cost growing every week? Four rules from a salon owner: a price per job, a yes before extras, pay step by step, and money for surprises.",
  keyword: "salon renovation cost",
  keywords: ["salon renovation budget", "salon fit-out checklist", "nail salon build-out cost", "builder quote for a salon", "salon renovation over budget"],
  excerpt: "The builder says around €8,000. Two weeks later it's €11,000 and not done. Hanna stops for a day, sets four rules and puts the jobs in a better order.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-sua-tiem-doi-gia"),
    alt: "Illustration: a salon owner with a sheet of paper talking to a builder in a yellow hard hat on the left, the owner at a desk full of bills on the right",
  },
  takeaways: [
    "“Around” isn't a quote. Ask for a **price for each job**, in writing.",
    "For anything extra, hear the price first and **say yes before work starts**.",
    "Pay **when a step is done**, and keep the last part until you have checked everything.",
    "Keep money back for surprises. Hanna keeps 10 percent.",
    "Power and water first, paint and mirrors next, pretty shelves once clients come in.",
  ],
  intro: [
    "Salon renovation cost rarely jumps because of one big thing. It creeps up through a socket here, a mirror there and one more shelf. Hanna's builder said “around eight thousand”. Two weeks later it was eleven thousand euros, and the salon still wasn't done.",
    "This article goes with the video lesson “Salon renovation over budget? Four rules that help” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna is an illustrative character and the amounts are examples. The sample quote, the message to the builder and the payment plan are extra.",
  ],
  sections: [
    {
      id: "where-it-grew",
      title: "From €8,000 to €11,000: where did the money go?",
      blocks: [
        { img: { src: shot("tien-sua-tang-len"), w: 900, h: 980, alt: "Video frame: “8,000 → €11,000 and not done”, marked as an example", caption: "Two weeks, €3,000 more." } },
        { p: "Hanna never ordered anything big. Once a day she said “could you also do this?”, and the builder did it. Nobody mentioned a price at that moment, so the total came as a shock. Here is how an extra €3,000 can build up. We made up these lines as an example:" },
        {
          table: {
            head: ["Extra", "Sum", "Amount"],
            rows: [
              ["Four sockets", "4 × €150", "€600"],
              ["Three mirrors with lights", "3 × €300", "€900"],
              ["Decorative wooden shelves", "One set", "€1,500"],
              ["Total", "600 + 900 + 1,500", "€3,000"],
            ],
          },
        },
        { p: "Each line sounds fair by itself. Together they add more than a third to the first price. Had Hanna seen €3,000 written down on day one, she would probably have left the shelves for later." },
      ],
    },
    {
      id: "price-per-job",
      title: "Rule 1: a price for each job",
      blocks: [
        { img: { src: shot("bao-gia-tung-mon"), w: 900, h: 980, alt: "Video frame for rule one: “A price for each job. No “around” prices”", caption: "You can only cut a line if you can see it." } },
        { p: "A round number doesn't tell you what is inside. It also makes two builders impossible to compare, because one includes taking the rubbish away and the other doesn't. Ask for lines like these:" },
        {
          table: {
            head: ["Job", "What the quote should say", "Example"],
            rows: [
              ["Electrics", "How many sockets, where, lights, power for extractors", "€1,800"],
              ["Water", "Wash basin, hand basin, drain", "€1,400"],
              ["Paint", "Number of coats, type, wall repairs", "€1,200"],
              ["Mirrors and lamps", "Size, who buys, who fits", "€1,600"],
              ["Front desk and tables", "Built new or assembled", "€1,200"],
              ["Cleaning and removal", "How many loads, where to", "€800"],
              ["Total", "With or without VAT", "€8,000"],
            ],
          },
        },
        { p: "Check whether the total includes VAT, and ask what is left out of the price. That second answer is usually where the surprises are." },
      ],
    },
    {
      id: "yes-first-then-pay",
      title: "Rules 2 and 3: a yes before extras, and pay step by step",
      blocks: [
        { p: "Some extras can't be avoided. Open a wall, find a rotten pipe, and it has to be replaced. Hanna still allows extra work. She just wants to hear the price and the delay first, and she answers in writing." },
        { note: "“Hi! From now on, for anything outside the quote, please text me three things: what it is, what it costs, and how many days it adds. When I reply yes, go ahead. Until then, please leave it.”", kind: "tip", title: "A message to your builder" },
        { p: "Tell your family and your team as well. A friendly “wouldn't a shelf look nice here?” can end up on the bill, so only one person gets to say yes." },
        { p: "Payment works the same way. If everything is paid on day one, you have no say over the pace. With the quote above, the steps could be:" },
        {
          table: {
            head: ["Step", "“Done” means", "Pay"],
            rows: [
              ["Electrics and water", "Lights on, water running, no leaks", "€3,200"],
              ["Paint", "Dry, even, no stains", "€1,200"],
              ["Mirrors, lamps, desk, tables", "Fixed firmly and tested", "€2,800"],
              ["Cleaning and small repairs", "You've walked through together", "€800"],
            ],
          },
        },
        { p: "The four steps still add up to €8,000. A builder may ask for money up front for materials. That can be fine if you write down how much, for what, and which step it comes off. Keep the receipts." },
      ],
    },
    {
      id: "money-for-surprises",
      title: "Rule 4: keep 10 percent back",
      blocks: [
        { img: { src: shot("de-rieng-muoi-phan-tram"), w: 900, h: 980, alt: "Video frame for rule four: “Money for surprises, 10% kept back”, marked as an example", caption: "Ten percent is what Hanna chose." } },
        { p: "Ten percent of €8,000 is €800, so Hanna would want €8,800 ready before work starts. An old building may need more. Ask someone who has seen the place." },
        { p: "That €800 would never have covered €3,000 of extras, and it isn't meant to. It is for things nobody could see, like the pipe. Mirrors and shelves are wishes, and wishes go through rule two. If you mix them, no reserve is ever big enough. The whole budget for a new place is in [what it costs to open a salon](lesson:mo-tiem-can-bao-nhieu-tien)." },
      ],
    },
    {
      id: "what-comes-first",
      title: "What comes first, and what can wait a month?",
      blocks: [
        { img: { src: shot("viec-nao-lam-truoc"), w: 900, h: 980, alt: "Video frame “What comes first?”: power and water, can't open without them, first; paint and mirrors, done this week, next; pretty shelves, once clients come in, next month", caption: "Ask of each job: could we open without it?" } },
        { p: "Hanna sorts the jobs with one question: could we take clients without this? Without power and water, no. An unpainted wall is the first thing a client sees. A missing shelf bothers nobody." },
        { p: "The order also saves you from doing things twice. Cables go in before paint. And finish your [salon layout](lesson:xep-cho-lam-trong-tiem) on paper before the electrician comes, or the sockets will end up far from the tables." },
        { p: "Leave electrical, water and structural work to qualified people. Some changes need the landlord's consent or a permit, and the rules depend on where you are, so ask before anyone drills. Your [lease](lesson:hop-dong-thue-mat-bang) should say who pays for what, and whether you have to put things back when you leave." },
      ],
    },
    {
      id: "stopped-at-11500",
      title: "It stopped at €11,500, and on time",
      blocks: [
        { p: "The final bill was €11,500. That is still €3,500 more than “around eight thousand”, because the rules came late. What they did was slow things down: €3,000 was added before them and €500 after." },
        { p: "Finishing on time is worth money too. With an example rent of €1,500 a month, each day costs about €50. Ten days late means €500 of rent and no clients. So in every message about extra work, the number of days matters as much as the price." },
        { p: "Wait with bookings until power and water are done and you have a handover date. Then set the [opening hours](lesson:gio-mo-cua) in VaraaAi, and clients can only pick days when you're really open." },
      ],
    },
  ],
  howTo: {
    title: "Five steps before the work starts",
    id: "before-work-starts",
    after: "stopped-at-11500",
    lead: "Already in the middle of it? Ask for a one-day stop, as Hanna did.",
    steps: [
      { name: "List the jobs", text: "Use three columns: needed to open, done by opening week, next month." },
      { name: "Get quotes line by line", text: "Send the same list to two or three builders so you can compare each line." },
      { name: "Agree how extras work", text: "What, how much, how many days. One person says yes, in writing." },
      { name: "Split the payment", text: "Write down what “done” means for each step and keep the last part back." },
      { name: "Put the surprise money aside", text: "Move it to another account so it doesn't turn into a mirror." },
    ],
  },
  faq: [
    { q: "How much does it cost to renovate a salon?", a: "It depends on the building, the number of chairs and how much power and water you have to add. The €11,500 in the story is an example. Two or three itemised quotes for your own premises will tell you far more." },
    { q: "Should I pay a builder up front?", a: "Paying for materials in advance is common. Write down the amount, what it buys and which step it belongs to, and keep the receipts. Don't pay the whole job before it's finished." },
    { q: "We're already over budget. What now?", a: "Stop for a day. List what is done, what is under way and what hasn't started. Get a price for each remaining job, then drop whatever you don't need to open." },
    { q: "How much should I keep for surprises?", a: "Hanna keeps 10 percent, which is her own choice. For an old building or new pipes, ask someone who has been on site and consider more." },
    { q: "Can I renovate rented premises?", a: "Read the lease and ask the landlord in writing first. Walls, pipes, wiring and signs may need consent or a permit." },
  ],
  related: ["xep-cho-lam-trong-tiem", "mo-tiem-can-bao-nhieu-tien", "hop-dong-thue-mat-bang", "sang-lai-tiem-cu"],
};

export default article;
