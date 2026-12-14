import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mua-may-gia-re/${name}.webp`;
const shot = (name: string) => `/wiki/mua-may-gia-re/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "buying-a-nail-drill-for-your-salon",
  lesson: "mua-may-gia-re",
  category: "salon",
  title: "Buying a nail drill for your salon: four questions before the cheap one",
  metaTitle: "Buying a nail drill: is the cheap one a saving?",
  metaDescription:
    "Buying a nail drill at half the price? Two cheap ones can cost as much as one good one. Four questions to ask first, and how to match a lamp to your gel.",
  keyword: "buying a nail drill",
  keywords: ["cheap nail drill worth it", "nail drill gets hot and vibrates", "best nail drill for salon use", "nail drill warranty", "gel lamp compatibility"],
  excerpt: "The half-price drill runs fine for a week and is hot and shaking by week three. The second one breaks too. Four questions help you choose better next time.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-mua-may-gia-re"),
    alt: "Illustration: on the left a nail salon owner looks into a parcel with a nail drill, on the right she is thinking it over",
  },
  takeaways: [
    "Two cheap drills that break can **cost the same as one good one** with a warranty, before you count lost bookings.",
    "Ask about four things first: **safety, repairs, spare parts, other users**.",
    "If a drill gets hot or shakes, **switch it off and unplug it**. Don't finish the set with it.",
    "The lamp has to **match the gel you use**, or the gel won't cure fully.",
    "Save the receipt, the product page and your messages from day one.",
  ],
  intro: [
    "Buying a nail drill online is tempting when one costs half as much as the rest. Lina's drill breaks in a full week, so Hanna orders the cheap one. The first week goes fine. By week three it's hot and shaking. Hanna writes to the seller: “It gets hot. Can I exchange it?” Nobody answers.",
    "This article goes with the video lesson “Cheap nail drill online: saving or loss? 4 questions to ask first” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters, the prices are examples, and no brand is meant. The message to the seller and the checklist for delivery day are extra.",
  ],
  sections: [
    {
      id: "week-one-week-three",
      title: "A good first week proves very little",
      blocks: [
        { img: { src: shot("tuan-mot-va-tuan-ba"), w: 900, h: 980, alt: "Video frame: week 1 runs fine, week 3 hot and shaking", caption: "Faults tend to show after real use." } },
        { p: "A salon drill works harder than one at home. It may run all day and pass between several hands. A review that says “arrived today, runs beautifully” can't tell you about week three." },
        { p: "Heat and shaking mean stop. A bit that vibrates is hard to control and can hurt the natural nail or the skin. If the drill gets unusually hot, smells burnt, shakes or sounds different, switch it off, unplug it and put a note on it, so that nobody else picks it up." },
        { note: "“My drill isn't behaving, and I don't want to use it on your hand. I can finish by hand file, which takes a little longer, or we can book you in tomorrow.”", kind: "tip", title: "If it happens with a client in the chair" },
      ],
    },
    {
      id: "the-real-price",
      title: "What the cheap drill really cost",
      blocks: [
        { p: "Hanna buys a second one and that breaks too. Together they cost €220, the same as one good drill with a one-year warranty." },
        { img: { src: shot("gia-that-may-re"), w: 900, h: 980, alt: "Video frame “The real price”: cheap, bought twice, no warranty, €220; good, bought once, 1-year warranty, €220", caption: "Same €220. Only one of them comes with help." } },
        { p: "Now divide the price by the weeks of use. This table assumes that the second drill lasted about three weeks, like the first:" },
        {
          table: {
            head: ["", "Cheap, bought twice", "Good, bought once"],
            rows: [
              ["Total", "2 × €110 = €220", "€220"],
              ["Weeks of use", "About 6", "At least 52, if the warranty is honoured"],
              ["Per week", "About €37", "About €4"],
              ["When it breaks", "Buy again", "Contact the warranty service"],
            ],
          },
        },
        { p: "That leaves out the bookings. If each breakdown means moving one €60 set, that's €120 delayed or lost, plus an evening of writing to a seller who doesn't reply." },
        { p: "Cheap doesn't always mean bad, and a high price with no service behind it is a risk too. So Hanna stops comparing prices first. She asks four questions and then compares the drills that passed." },
      ],
    },
    {
      id: "four-questions",
      title: "Four questions before you buy",
      blocks: [
        { h3: "1. Does it have a safety certificate?" },
        { p: "Ask for a photo of the label on the machine and the document that goes with it, showing the maker's name and the same model number. Electrical devices sold in the EU need CE marking. A CE mark alone doesn't prove quality, so keep asking. Other countries have their own marks. Check the plug and voltage as well." },
        { h3: "2. If it breaks, who fixes it, and how fast?" },
        { img: { src: shot("hu-thi-ai-sua"), w: 900, h: 980, alt: "Video frame for question two, “Who fixes it?”: warranty, where?", caption: "A one-year warranty needs an address." } },
        { p: "Where do you send it? Who pays for shipping? How many days does it take, and is there a loan machine? Ask before you pay. Slow, vague answers now are a fair hint of what you'll get later." },
        { h3: "3. Are spare bits and bulbs easy to buy?" },
        { p: "Find out if the drill takes a common shank size or only its own brand's bits. With lamps, ask whether the bulbs can be replaced at all. Then look for the parts in two different shops." },
        { h3: "4. Does another salon use it?" },
        { p: "Talk to someone who has used it for six months or more. The most useful question is: “Would you buy it again?” If you don't know anyone, ask in a techs' group, and ask whether anyone has actually used the warranty." },
        { note: "“Hello, I'm looking at this drill for daily use in a nail salon. Could you send a photo of the label and the safety certificate? How long is the warranty, where do I send it and how long does a repair take? Which bit size does it use? Is there a salon using it that I could ask?”", kind: "tip", title: "Message to the seller" },
      ],
    },
    {
      id: "lamp-and-gel",
      title: "Lamps: they have to match your gel",
      blocks: [
        { img: { src: shot("den-phai-hop-gel"), w: 900, h: 980, alt: "Video frame “The lamp fits the gel”: ask the gel brand", caption: "The gel maker is the one to ask." } },
        { p: "A broken drill is obvious. A lamp that doesn't suit your gel isn't, because the surface can feel hard while the layer below is under-cured. Under-cured gel lifts more easily, and on the skin it can cause [an allergy](lesson:di-ung-hoa-chat) for the client or the tech." },
        { p: "A large wattage on the box doesn't settle it. Write to the gel brand: “We use your base, colour and top coat. Which lamp suits them, and how long does each layer cure?” Print the answer and keep it at the table. If you change gel, ask again." },
        { p: "Old lamps need attention too. Follow the manual on cleaning them and replacing bulbs. And never cut curing time to save minutes, whatever lamp you have." },
      ],
    },
    {
      id: "delivery-day",
      title: "What to do on delivery day",
      blocks: [
        { ul: [
          "Film the unboxing and photograph the label and serial number.",
          "Save the receipt, the product page with the warranty terms and your messages.",
          "Run the drill empty for a few minutes, then on a practice tip, before it goes near a client.",
          "Put the last return date in your calendar with a reminder a week before.",
          "If something is wrong, write at once, with the video and the order number.",
        ] },
        { p: "Return rights differ by country, and buying for a business may not be treated like buying for yourself. Check with your consumer authority if you're unsure. Keep the receipt with your [salon records](lesson:thue-tiem-nail-chuan-bi)." },
        { p: "Hanna bought in a hurry because the drill was needed the next day. A small machine fund helps: €20 a month comes to €240 in a year, enough for the good drill in this example. [Splitting the salon's money](lesson:tach-tien-tiem-tien-nha) shows where to put it. Keep one working spare as well." },
      ],
    },
  ],
  howTo: {
    title: "Choose the next machine in five steps",
    id: "choose-the-next-machine",
    after: "delivery-day",
    steps: [
      { name: "Write down the need", text: "How many techs share it, hours a day, and what kind of sets you do." },
      { name: "Pick three models", text: "Stay within budget, and don't look only at the one on offer." },
      { name: "Send the four questions", text: "Same message to all three sellers. Note who answers clearly." },
      { name: "Cross out the silent ones", text: "No safety document or no repair address means no, even if it's cheap." },
      { name: "Compare the full price", text: "Include shipping, bits and bulbs, then choose." },
    ],
  },
  faq: [
    { q: "Is a cheap nail drill good enough for a salon?", a: "Some are and some aren't, and the price won't tell you. Ask about safety, repairs, spare parts and other users. If a cheap model has good answers to all four, consider it." },
    { q: "Why does my nail drill get hot?", a: "It can be dust, long use without a break or a fault. Stop, unplug it and check the manual. Ask the seller or a repair service before using it on a client again." },
    { q: "Does a CE mark mean the drill is good?", a: "No. Electrical devices sold in the EU need it, but it says nothing about how long the drill lasts or who repairs it. Look at the maker's name, model number and documents too." },
    { q: "Can I use any lamp with any gel?", a: "Only if the gel maker confirms it. Ask which lamp they recommend and the curing time for each layer." },
  ],
  related: ["tu-son-80-mau", "tach-tien-tiem-tien-nha", "loi-nhuan-mot-bo-mong", "di-ung-hoa-chat"],
};

export default article;
