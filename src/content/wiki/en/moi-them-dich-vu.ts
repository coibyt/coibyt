import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/moi-them-dich-vu/${name}.webp`;
const shot = (name: string) => `/wiki/moi-them-dich-vu/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-upsell-in-a-nail-salon",
  lesson: "moi-them-dich-vu",
  category: "salon",
  title: "How to upsell in a nail salon without making clients feel pushed",
  metaTitle: "How to upsell in a nail salon without being pushy",
  metaDescription:
    "How to upsell in a nail salon in three steps: ask first, offer one thing, say the price and stop. With phrases for your techs and a simple sum to check.",
  keyword: "upsell in a nail salon",
  keywords: ["nail salon add-on services", "salon upselling phrases", "how to offer extra services to clients", "nail tech add-ons", "increase average ticket nail salon"],
  excerpt: "Three offers at once feel pushy, and no offer means clients never know. Here is how to offer one thing at the right moment, with phrases to copy.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-moi-them-dich-vu"),
    alt: "Illustration of a nail salon: on the left a tech with a ponytail gives a thumbs up, on the right a client sits waiting",
  },
  takeaways: [
    "**Ask one question** about the client's nails before you offer anything.",
    "Offer **one thing only**, and make it fit what she just told you.",
    "Put the price in the same sentence, then **stop talking**.",
    "If she says no, smile and carry on. Don't ask again in that visit.",
    "The video's example: 10 clients, 4 try a €6 oil treatment, €24 more a day.",
  ],
  intro: [
    "If you want to upsell in a nail salon, the hard part is rarely the service. It's the sentence. Some techs rattle off everything on the menu, and others say nothing because they're afraid of sounding like a shop assistant. Either way, the client goes home without something she might have liked.",
    "This article goes with the video lesson “Offer an extra without being pushy” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. The question table, the phrases and the sums are extra, for you to use.",
  ],
  sections: [
    {
      id: "why-three-offers-fail",
      title: "Why three offers at once get one answer",
      blocks: [
        { p: "A client has just sat down, and Lina offers a hand mask, a foot soak and gems. The client smiles politely: “No thanks, just the usual.” There is nothing wrong with any of the three. Lina simply offered them before she knew what the client needed." },
        { p: "Look at it from the chair. Three offers mean three decisions, three prices she hasn't heard and three chances to feel rude. “The usual” answers all of them at once." },
        { img: { src: shot("moi-nhieu-hay-khong-moi"), w: 900, h: 980, alt: "Video frame comparing two habits: too much is pushy, nothing means she never knows", caption: "Both habits cost you the one thing she might have wanted." } },
        { p: "Saying nothing isn't the answer either. Few people read a price list to the end, and a regular can come for a year without knowing you do nail oil treatments." },
      ],
    },
    {
      id: "three-steps",
      title: "Hanna's three steps",
      blocks: [
        { h3: "1. Ask first" },
        { p: "“Have your nails been breaking lately?” It is easy to answer because there is nothing to buy yet. The reply tells you what to offer, or that today you should offer nothing." },
        { img: { src: shot("hoi-truoc-mot-cau"), w: 900, h: 980, alt: "Video frame for step one, “Ask first”: Lina's speech bubble says Have your nails been breaking?", caption: "A question about her nails comes before any service." } },
        { h3: "2. Offer one thing that fits" },
        { p: "Dry nails: the oil treatment. A wedding on Saturday: art on one nail. If you can think of three good ideas, pick the one closest to what she said and save the others for another visit." },
        { h3: "3. Say the price, then stop" },
        { p: "Lina says: “Your nails are a bit dry. An oil treatment is 6 euros. Want to try it?” The client hears a reason, a name, a price and a question. Then Lina keeps working and waits. Filling the silence with “it's really cheap” or “everyone gets it” is where an offer turns into pressure." },
        { img: { src: shot("cau-moi-co-gia"), w: 900, h: 980, alt: "Video frame with Lina's two lines: Your nails are a bit dry, and An oil treatment is €6. Want it?", caption: "One reason, one service, one price." } },
        { note: "Always say the price before you start. A client who discovers an extra €6 at the till will be wary of every offer after that.", kind: "warn", title: "No surprises at the till" },
      ],
    },
    {
      id: "questions-and-offers",
      title: "What to ask, and what to offer",
      blocks: [
        { p: "These are examples. Put in your own services and prices, and pin the list up where your techs take their breaks." },
        {
          table: {
            head: ["You ask or notice", "She says", "You could say"],
            rows: [
              ["“Have your nails been breaking?”", "“Yes, the tips keep splitting.”", "“We have an oil treatment for €6. Want to try it?”"],
              ["“Anything nice coming up?”", "“A wedding on Saturday.”", "“Would you like art on one nail for it? That's …”"],
              ["“Long day?”", "“On my feet since seven.”", "“I have 15 spare minutes. Would you like a foot soak? It's …”"],
              ["Her hands look dry", "“They're always like this in winter.”", "“We do a hand mask, it's … Shall I add it?”"],
              ["She gives short answers", "“All fine.”", "“Great, the usual then.” No offer today."],
            ],
          },
        },
        { p: "Keep the last row. When a client sees that some days you offer nothing, she is more likely to trust you on the days you do." },
        { note: "Red, swollen or sore skin, or a nail that has changed colour for no clear reason, is not a moment to sell a treatment. Stop and read [warning signs on a client's nails](lesson:mong-co-dau-hieu-la). And never promise that an oil will cure anything.", kind: "warn", title: "When not to offer" },
      ],
    },
    {
      id: "when-she-says-no",
      title: "When the client says no",
      blocks: [
        { p: "Lina smiles and doesn't ask again. “No problem” is enough, then back to whatever you were chatting about. Don't ask why, and don't drop the price on the spot: it suggests the first price wasn't honest. If she asks for money off the set itself, see [how to answer a discount request](lesson:khach-xin-bot-gia)." },
        { p: "Make a short note afterwards. In VaraaAi, each client in your [customer book](lesson:khach-hang) has a private note only the salon can see. “Asked about oil, not interested” saves the next tech from repeating it. “Tried oil, liked it” gives her a natural opening next time: “How were your nails after the oil?”" },
      ],
    },
    {
      id: "the-sums",
      title: "What one small extra adds up to",
      blocks: [
        { p: "In the video, four clients out of ten say yes to a €6 treatment. That's €24 more a day." },
        { img: { src: shot("muoi-khach-bon-nguoi-thu"), w: 900, h: 980, alt: "Video frame: 10 clients, 4 say yes, plus €24 a day, marked as an example", caption: "4 × €6 = €24. An example, so don't treat it as a target." } },
        { p: "Your number may well be lower. Here is the same sum for ten clients a day and 26 working days a month:" },
        {
          table: {
            head: ["Clients who say yes, out of 10", "Extra per day", "Extra per month"],
            rows: [
              ["1", "€6", "€156"],
              ["2", "€12", "€312"],
              ["4", "€24", "€624"],
            ],
          },
        },
        { p: "This is sales, so it isn't all yours. In Finland, for example, a €6 price with the general VAT rate of 25.5% included leaves about €4.78 before product and time. Time counts too: if the treatment takes five minutes, four of them take 20 minutes a day. On a full day, that can make the next client wait. The article on [the profit in one set of nails](lesson:loi-nhuan-mot-bo-mong) shows how to work out the rest." },
        { p: "Add the extras to your [service list](lesson:dich-vu) with a price and a duration. In VaraaAi clients see them while booking, and every tech quotes the same price." },
      ],
    },
  ],
  howTo: {
    title: "Practise it with your team in one week",
    id: "practise-in-one-week",
    after: "the-sums",
    lead: "Start with a single service, so it's easy to remember and easy to count.",
    steps: [
      { name: "Pick one extra", text: "Something quick and inexpensive that clients often need. Work out the product cost and the minutes first." },
      { name: "Write two lines", text: "One question and one offer with the price in it. Let each tech reword them so they sound like her." },
      { name: "Practise the no", text: "One tech plays the client and turns the offer down. The other smiles, says “no problem” and changes the subject." },
      { name: "Count for a week", text: "Two numbers: how many were asked, how many said yes. Don't compare techs with each other." },
      { name: "Talk for ten minutes", text: "Keep the line that worked. If nobody wanted the service, change the service or the question." },
    ],
  },
  faq: [
    { q: "When is the best moment to offer an add-on?", a: "While you are looking at her nails, after a minute or two of chat. The question sounds natural then. The moment she sits down is too early, and after the top coat it's too late for a nail treatment." },
    { q: "My techs hate selling. What can I do?", a: "Let them start with the question only, for a few days, with no offer. Then add one line. Make it clear that a no is fine and that nobody gets told off for it." },
    { q: "Should I set sales targets for add-ons?", a: "Be careful. Targets push techs towards the three-offers habit clients dislike. Count first, to learn. If you want to pay a bonus, agree it in writing and check the pay rules in your country." },
    { q: "Can I offer the same thing again next visit?", a: "Not the one she turned down. Keep asking how her nails are. If she tells you something new, you can offer something else that fits it." },
  ],
  related: ["khach-xin-bot-gia", "loi-nhuan-mot-bo-mong", "dich-vu", "the-tich-diem-co-loi"],
};

export default article;
