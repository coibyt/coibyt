import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-xin-bot-gia/${name}.webp`;
const shot = (name: string) => `/wiki/khach-xin-bot-gia/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "when-a-client-asks-for-a-discount",
  lesson: "khach-xin-bot-gia",
  category: "salon",
  title: "When a client asks for a discount: three friendly answers for nail salons",
  metaTitle: "Client asks for a discount? 3 friendly salon answers",
  metaDescription:
    "When a client asks for a discount, €5 feels like nothing. See what it adds up to in a month, three kind answers for your techs, and when to lower the price.",
  keyword: "client asks for a discount",
  keywords: ["how to say no to a discount politely", "salon client haggling over price", "what to say when clients ask for a discount", "loyalty gift instead of discount", "salon discount policy"],
  excerpt: "Five euros off for three clients a day is €330 a month. Here are three friendly answers your techs can use, and the one case where lowering the price is right.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-xin-bot-gia"),
    alt: "Illustration of a nail salon: a client holding her bill and pleading playfully on the left, the owner with a calculator on the right",
  },
  takeaways: [
    "Five euros off for three clients a day, 22 days a month, is **€330 a month** (example figures).",
    "Clients who don't ask pay full price, and your regulars may find out.",
    "Three answers: **say it plainly and say thanks**, **change the set**, or **give a gift for coming back**.",
    "Say it, smile and stop. Long explanations sound like an opening to negotiate.",
    "Lower the price only when the salon made a mistake. That is putting it right.",
  ],
  intro: [
    "When a client asks for a discount, she is usually just trying her luck. The nails are done, she looks at the bill and smiles: “Can you take five euros off?” Your tech doesn't want an awkward moment, so out comes “Okay, sure.”",
    "This article goes with the video lesson “Asked for a discount? Three answers that keep it friendly” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. The reply table and the gift calculation are extra.",
  ],
  sections: [
    {
      id: "what-five-euros-costs",
      title: "What five euros off costs you in a month",
      blocks: [
        { p: "Hanna overhears Lina and reaches for the calculator. Three clients a day at €5 each is €15. Over 22 working days that makes €330 a month." },
        { img: { src: shot("mot-thang-mat-bao-nhieu"), w: 900, h: 980, alt: "Video frame: €15 times 22 days equals minus €330 every month, marked as an example", caption: "Small each time, less small by the end of the month." } },
        { p: "Over twelve months it is €3,960. Or look at it in sets: if one costs €60 (an example), €330 is five and a half sets. You would do those just to replace what was given away, and still pay for the rent, the gel and the hours." },
        {
          table: {
            head: ["Discounts a day", "Per day", "Per month (22 days)"],
            rows: [
              ["1 × €5", "€5", "€110"],
              ["2 × €5", "€10", "€220"],
              ["3 × €5", "€15", "€330"],
              ["5 × €5", "€25", "€550"],
            ],
          },
        },
        { p: "To find your own figure, ask the team to write down every discount for one week: how much, and why. This money never shows up as a cost in your books. The takings are just a bit lower than they should be." },
      ],
    },
    {
      id: "clients-who-dont-ask",
      title: "And the clients who don't ask?",
      blocks: [
        { p: "They pay full price. Picture a regular who comes every month and has never haggled. One day she hears the client in the next chair get €5 off. Your easiest client has been paying the most." },
        { p: "One price for everyone solves that, and it makes the answer simple for your techs. It has to be written where clients see it before they sit down. “From €45” invites the question. A clear [price list](lesson:bang-gia) answers it, and the article on [why sets cost different prices](lesson:vi-sao-bo-mong-gia-khac-nhau) helps when someone finds you expensive." },
      ],
    },
    {
      id: "three-answers",
      title: "Three answers, all friendly, none a discount",
      blocks: [
        { h3: "1. Say it plainly and say thanks" },
        { p: "“Our price is the same for everyone. Thank you for understanding.” This one is for the desk, when the work is finished. It is short and it doesn't criticise her for asking." },
        { img: { src: shot("cau-mot-gia-chung"), w: 900, h: 980, alt: "Video frame for the first answer, “Say it plainly, say thanks”, with Lina saying: Our price is the same for everyone", caption: "Answer 1: one price for everyone." } },
        { h3: "2. Change the set, not the price" },
        { p: "Use this **before you start**: “Without the nail art, it's ten euros less. Shall we do that?” She pays less because you do less. For a client who really is watching her budget, this is the kindest of the three." },
        { img: { src: shot("cau-hai-doi-bo"), w: 900, h: 980, alt: "Video frame for the second answer, “Change the set, not the price”, with Lina saying: Without nail art, it's €10 less", caption: "Answer 2: less work, lower price." } },
        { p: "Your techs can only say it if the steps are on the price list: one colour, plus art, plus stones, with the difference next to each. Nobody should have to invent a number in front of a client." },
        { h3: "3. Give a gift instead" },
        { p: "“After five visits, you get a hand treatment on the sixth.” There's still something nice for her, and it is tied to coming back. Everyone can earn it, including the ones who never ask." },
        { img: { src: shot("cau-ba-tang-thay-vi-bot"), w: 900, h: 980, alt: "Video frame for the third answer, “A gift, not a discount”, with Lina saying: 5 visits, then a free hand treatment", caption: "Answer 3: a thank-you for coming back." } },
        { p: "Compare both over six visits. Five euros off every time costs €30. One hand treatment costs you some cream and a few minutes. Say that comes to €8 in your salon; you are €22 better off. The €8 is only an example, so work out your own cost before you promise anything." },
        { p: "VaraaAi has a free [digital loyalty card](lesson:the-khach-quen). You choose the number of stamps and type in the reward yourself, for instance “Free hand treatment”." },
      ],
    },
    {
      id: "say-it-and-smile",
      title: "Say it, smile and stop there",
      blocks: [
        { p: "Don't go on about rent and the price of gel. The longer you explain, the more it sounds as if the price is up for discussion. In the video the client smiles too, pays in full and books her next visit." },
        {
          table: {
            head: ["She says", "You could answer"],
            rows: [
              ["“But I'm a regular!”", "“You are, and I'm glad. Let me start a card for you, there's a gift after five visits.”"],
              ["“The other salon is €5 cheaper.”", "“Every salon does things its own way. This is our price for everyone, and I'm happy you came to us.”"],
              ["“There are two of us, can we get a deal?”", "“It's the same price each, but I can seat you next to each other.”"],
              ["“Your colleague did it last time.”", "“We've changed that, so now everyone pays the same.”"],
            ],
          },
        },
        { note: "Practise for five minutes before opening. One tech plays the client, another answers, then swap. After saying it aloud three times, “Okay, sure” no longer slips out.", kind: "tip", title: "Rehearse it" },
      ],
    },
    {
      id: "when-to-lower-the-price",
      title: "When lowering the price is right",
      blocks: [
        { p: "Hanna lowers the price in one case: the salon made a mistake. The wrong colour, a smudge nobody noticed, a long wait. That is putting it right, so say what it's for: “We kept you waiting today and I'm sorry. I've taken something off for that.”" },
        { p: "Agree who decides. For example, any tech may redo a nail free of charge, but money off goes through the owner. “Let me check with Hanna” is a perfectly good sentence." },
        { p: "A planned promotion is something else. It has a start, an end and the same terms for all, and you have done the math first. Our article on [whether a 50% discount pays](lesson:giam-gia-50-co-loi) shows how." },
      ],
    },
  ],
  howTo: {
    title: "Drop the discount habit in a month",
    id: "drop-the-habit",
    after: "when-to-lower-the-price",
    steps: [
      { name: "Write it down for a week", text: "Note every discount and the reason. Multiply it to a month and show the team." },
      { name: "Fix the price list", text: "Show each step and the difference between steps, so there is always a lighter set to offer." },
      { name: "Choose the gift", text: "Work out what it costs in product and minutes, then decide after how many visits clients get it." },
      { name: "Practise the answers", text: "Let each tech find wording that feels natural, as long as it stays short and promises no money off." },
      { name: "Count again", text: "After a month, compare with the first week and ask which answer is hardest to say." },
    ],
  },
  faq: [
    { q: "How do I politely say no when a client asks for a discount?", a: "Say “Our price is the same for everyone. Thank you for understanding”, smile, and move on to the next booking. One sentence is enough." },
    { q: "Will I lose clients if I never give discounts?", a: "Some may go elsewhere, and nobody can promise otherwise. A lighter set or a loyalty gift gives them a reason to stay. Count for a month and see what happens in your salon." },
    { q: "Should long-standing clients pay less?", a: "Thank them with something everybody can earn, such as a treatment after five visits. Private deals are hard to remember and harder to end." },
    { q: "What if a client asks before the appointment starts?", a: "That's the best moment, because you can still change the set. Offer a version without nail art and tell her the difference in price." },
  ],
  related: ["vi-sao-bo-mong-gia-khac-nhau", "giam-gia-50-co-loi", "the-khach-quen", "bang-gia"],
};

export default article;
