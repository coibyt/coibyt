import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hop-dong-thue-mat-bang/${name}.webp`;
const shot = (name: string) => `/wiki/hop-dong-thue-mat-bang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-lease-agreement-what-to-check",
  lesson: "hop-dong-thue-mat-bang",
  category: "salon",
  title: "Salon lease agreement: five parts to read closely before you sign",
  metaTitle: "Salon lease agreement: 5 parts to check first",
  metaDescription:
    "Read five parts of a salon lease agreement before you sign: length, rent increases, deposit, repairs and leaving early. With questions for your landlord.",
  keyword: "salon lease agreement",
  keywords: ["renting a space for a nail salon", "commercial lease rent increase cap", "lease deposit back", "who pays for repairs in a commercial lease", "leaving a commercial lease early"],
  excerpt: "“Just sign again, same as before,” says the landlord, and Hanna nearly does. She takes the lease home, reads five parts and asks for one line to be added.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-hop-dong-thue-mat-bang"),
    alt: "Illustration: on the left a salon owner and an older landlord with keys look at a contract, on the right the owner reads at her desk",
  },
  takeaways: [
    "Don't sign on the spot. **Ask to take it home for a night.**",
    "Read five parts closely: **length, increases, deposit, repairs, leaving early**.",
    "A rent increase needs a maximum. In the story it's 5% a year.",
    "Whatever you agree out loud also **goes on paper, signed by both of you**.",
    "If the lease is long or something isn't clear, have a legal expert read it first.",
  ],
  intro: [
    "A salon lease agreement is often the most expensive paper an owner signs, and one of the quickest. Hanna's is nearly up. “Just sign again, same as before,” the landlord says with a smile. She has the pen in her hand when she stops and asks to take it home for one night.",
    "This article goes with the video lesson “Salon lease: 5 parts to read before you sign” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples. It's general information, not legal advice. Lease rules differ by country, and the rules for homes may not apply to business premises.",
  ],
  sections: [
    {
      id: "same-as-before",
      title: "Same as before? Take it home and check",
      blocks: [
        { p: "Few people remember what “before” said. The new lease may be identical. It may also have the same rent and one changed line about repairs. Nobody has to mean any harm for that to matter, because the salon will live with it for years." },
        { p: "You can ask for time without offending anyone: “Thank you. I'd like to read it through tonight, and I'll come by tomorrow.” If someone insists that you sign within minutes, treat that as information." },
        { p: "At home, put the old and new leases side by side and mark every difference. Where you don't understand a sentence, write a question. Don't guess." },
      ],
    },
    {
      id: "five-parts",
      title: "The five parts Hanna reads",
      blocks: [
        {
          table: {
            head: ["Part", "Find the answer to", "Ask if it isn't there"],
            rows: [
              ["1. Length", "When does it end, and can you renew?", "“Can I have the first option to renew?”"],
              ["2. Increases", "When, and by how much at most?", "“What is the maximum increase per year?”"],
              ["3. Deposit", "How much, when is it returned, what can be deducted?", "“How soon after I leave do I get it back?”"],
              ["4. Repairs", "Who pays for pipes, wiring, roof, ventilation?", "“If a pipe in the wall leaks, who pays?”"],
              ["5. Leaving early", "How much notice, and what does it cost?", "“How many months' notice do you need?”"],
            ],
          },
        },
        { h3: "Length and renewal" },
        { p: "A nail salon puts money into the space: plumbing, dust extraction, lights, a sign. Suppose that costs €6,000. Over a two-year lease it's €250 a month, over four years €125. That's why the right to renew is worth asking about at the start." },
        { h3: "Leaving early" },
        { p: "Nobody opens a salon planning to close it, but illness and family moves happen. If you must give three months' notice and the rent is €1,500, you need €4,500 for that period. Ask too whether you may find another tenant to take over." },
      ],
    },
    {
      id: "rent-increases",
      title: "Rent increases: when, and how much at most?",
      blocks: [
        { img: { src: shot("tang-gia-khi-nao"), w: 900, h: 980, alt: "Video frame for part two, “Rent increases”: when and how much?", caption: "Without a maximum you can't plan." } },
        { p: "“The rent may be adjusted” gives you nothing to plan with. Here are two different increases on an example rent of €1,500 a month:" },
        {
          table: {
            head: ["Year", "At most 5%", "10%"],
            rows: [
              ["Year 1", "€1,500", "€1,500"],
              ["Year 2", "€1,575", "€1,650"],
              ["Year 3", "About €1,654", "€1,815"],
            ],
          },
        },
        { p: "Over years two and three together, the 10% version costs about €2,835 more. One line in the lease makes that difference. A higher rent also raises the rent share in every set you do, which you can work out with [the sums for one set of nails](lesson:loi-nhuan-mot-bo-mong)." },
      ],
    },
    {
      id: "deposit-and-repairs",
      title: "The deposit and the repairs",
      blocks: [
        { img: { src: shot("tien-coc-tra-lai"), w: 900, h: 980, alt: "Video frame for part three, “The deposit”: when do you get it back?", caption: "Ask for the date as well as the amount." } },
        { p: "Deposits cause arguments on the way out. The lease should state the amount, when it comes back and what may be taken from it. Your part is proof. On the day you get the keys, photograph walls, floor, ceiling, sinks and sockets, and send the pictures to the landlord. Before you drill or paint, ask if you must put it back when you leave." },
        { img: { src: shot("ai-tra-tien-sua"), w: 900, h: 980, alt: "Video frame for part four, “Repairs”: who pays?", caption: "If the pipe bursts on a Saturday, who calls the plumber?" } },
        { p: "Salons use a lot of water and power, so this part matters more than it would for a clothes shop. One split you could suggest: the landlord takes care of the building, such as the roof, pipes in the walls and main wiring, and you take care of what you installed. What counts is what your lease says. Ask one more thing: if a fault closes the salon for several days, what happens to the rent for those days?" },
      ],
    },
    {
      id: "talk-to-the-landlord",
      title: "How to ask for a change and stay on good terms",
      blocks: [
        { p: "The next day Hanna asks nicely: “At most five percent more a year. Can we write that in?” The landlord agrees. It won't always go that smoothly, but she would never have got it without asking." },
        { img: { src: shot("xin-ghi-muc-tang"), w: 900, h: 980, alt: "Video frame with Hanna's messages: at most 5% more a year, can we write that in?", caption: "One clear number and a friendly question." } },
        { ul: [
          "**Ask for the one or two things that matter most**, not ten.",
          "**Give your reason**: “I need to plan the rent so I can pay my staff on time.”",
          "**Offer something**: a longer lease, payment on the same day each month, a well-kept space.",
          "**If it's a no, continue**: “What would work for you?”",
        ] },
        { p: "Then put it on paper and have both of you sign. Your landlord may keep every promise, and in three years you may be dealing with someone else. Until the new version is ready, send a summary:" },
        { note: "“Thank you for today. To make sure I have it right: the rent goes up by at most 5% a year, you take care of the pipes in the walls, and I give three months' notice if I leave. Can we add this to the lease before we sign?”", kind: "tip", title: "Message after the talk" },
        { p: "The message helps you both remember the same thing. It doesn't replace a signed lease." },
      ],
    },
    {
      id: "when-to-get-help",
      title: "When to ask a legal expert",
      blocks: [
        { p: "Get help before signing if the lease is long, runs for many years, asks for a personal guarantee or is in a language you don't read well. The same goes for any sentence you still don't understand after three readings. Compare the fee with what you're committing to: €1,500 a month for three years is €54,000, before any increases." },
        { p: "Bring the lease, your questions and [your monthly costs](lesson:tach-tien-tiem-tien-nha). And build [a reserve for slow months](lesson:thang-dong-thang-vang), because the rent stays the same when clients stay away." },
      ],
    },
  ],
  howTo: {
    title: "From first draft to signature",
    id: "before-you-sign",
    after: "when-to-get-help",
    steps: [
      { name: "Ask for a copy", text: "Include any appendices and floor plans, and agree on a day for your answer." },
      { name: "Find the five parts", text: "Length, increases, deposit, repairs, leaving early. Underline each answer." },
      { name: "Write your questions", text: "One short question for everything missing or unclear." },
      { name: "Talk, then have it checked", text: "Speak to the landlord first. If the lease is long or complicated, let an expert read the new version." },
      { name: "Sign and store", text: "Both sign, each keeps a copy. Put the end date and the last day for giving notice in your calendar." },
    ],
  },
  faq: [
    { q: "How long should a salon lease be?", a: "It depends on how much you put into the space and how sure you are. A short lease is easier to leave and a long one gives security. A moderate length with a written right to renew is one way to get some of both." },
    { q: "What is a normal rent increase for a salon?", a: "There is no single figure. The 5% in the video is an example. Ask nearby businesses, check local rules and try to get a maximum written into the lease." },
    { q: "Who pays if a pipe breaks?", a: "The lease and local law decide. If the lease doesn't say, agree on it and write it in before you sign." },
    { q: "Does a verbal promise from the landlord count?", a: "In some places it can, but it's hard to prove. Put it on paper with a date and both signatures." },
    { q: "Can I leave a commercial lease early?", a: "Check what the lease says about notice and how to give it. If early exit isn't allowed, speak to a legal expert before you stop paying." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "thang-dong-thang-vang", "tach-tien-tiem-tien-nha", "tiem-moi-mo-ben-canh"],
};

export default article;
