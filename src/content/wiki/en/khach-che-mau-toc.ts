import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-che-mau-toc/${name}.webp`;
const shot = (name: string) => `/wiki/khach-che-mau-toc/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "client-unhappy-with-hair-colour",
  lesson: "khach-che-mau-toc",
  category: "salon",
  title: "Client unhappy with hair colour: fix it for free, give a discount or refund?",
  metaTitle: "Client unhappy with hair colour: fix, discount or refund?",
  metaDescription:
    "A client unhappy with hair colour needs an apology first, then three questions. When to fix it for free, when to discount, when to refund, and what to say.",
  keyword: "client unhappy with hair colour",
  keywords: ["salon refund policy hair colour", "hair colour correction free", "hair colour came out red", "salon redo policy", "hair colour consultation photo"],
  excerpt: "She asked for ash brown and got red. Mia wants to refund her and be done. Hanna says sorry, asks three questions and only then decides.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-khach-che-mau-toc"),
    alt: "Illustration: an unhappy client with copper-red hair and a hand mirror beside the embarrassed hairdresser on the left, the owner apologising to her on the right",
  },
  takeaways: [
    "**Say sorry first**, then ask three questions: what did we agree on, is the hair healthy, what does she want most?",
    "Your mistake: **fix it for free**. Right colour but she changed her mind: a discount. Can't be fixed: a refund.",
    "**Don't colour weak hair again right away**, even if the client asks you to.",
    "Before mixing, have the client **point at the shade on the chart and take a photo**.",
    "The seven days in the story are the salon's own rule. What a client can claim by law differs by country.",
  ],
  intro: [
    "A client unhappy with hair colour can freeze a whole salon. She looks in the mirror and says: “I asked for ash brown. Why is it red?” Leo turns red too. Mia whispers: “Should we just refund her?” Hanna doesn't rush. She says sorry, then asks three questions.",
    "This article goes with the video lesson “She hates her hair colour: fix, discount or refund?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples. The cost comparison, the sample sentences and the colour note are extra. None of this is legal advice.",
  ],
  sections: [
    {
      id: "why-not-refund-first",
      title: "Why not refund her straight away?",
      blocks: [
        { p: "A refund is quick, but she still goes home with red hair. She'll see it in the mirror tonight, and she'll name your salon when friends ask. Some clients want the right colour more than the money. Others want the money and another salon. You don't know which until you ask." },
        { p: "Saying sorry first doesn't settle who made the mistake. You're sorry that she's upset in your salon. Keep it short and leave the chemistry out of it." },
        { note: "“I'm so sorry, I can see you're upset. Please sit down for a minute. Let's open the photo and look at it together.”", kind: "tip", title: "The first thing to say" },
        { p: "Don't question your hairdresser in front of her. Leo already feels bad. Talk about it later, just the two of you." },
      ],
    },
    {
      id: "three-questions",
      title: "Three questions before you decide",
      blocks: [
        { h3: "What colour did we agree on?" },
        { img: { src: shot("mo-hinh-xem-lai"), w: 900, h: 980, alt: "Video frame for question one: “What did we agree on? Look at the photo”", caption: "With a photo, nobody has to argue from memory." } },
        { p: "Ash brown in her head and ash brown in Leo's can be two colours. Hold the photo next to the hair, in daylight if you can. Warm salon lamps make every shade look warmer." },
        { p: "No photo? Then the salon never made the agreement clear. In that case we think the salon should carry the cost, and take a photo from then on." },
        { h3: "Is the hair still healthy?" },
        { img: { src: shot("toc-con-khoe-khong"), w: 900, h: 980, alt: "Video frame for question two: “Is the hair healthy? Weak hair: wait first”", caption: "Only the hairdresser can answer this one." } },
        { p: "This is the hairdresser's decision, not the owner's or the client's. If the hair is dry and breaking, or the scalp stings or is red, nobody colours it again now. If the scalp is swollen or painful, advise her to see a doctor." },
        { h3: "What does she want most?" },
        { p: "Ask directly and give her two choices: “Would you like us to correct the colour, or would you rather have your money back?” The answer may surprise you. Perhaps she only needs it a bit darker before a wedding on Saturday." },
      ],
    },
    {
      id: "three-ways-to-answer",
      title: "Three ways to answer, written down in advance",
      blocks: [
        { img: { src: shot("ba-cach-tra-loi"), w: 900, h: 980, alt: "Video frame “3 ways to answer”: our mistake, within 7 days, free fix; right colour, new wish, client pays part of it, discount; can't be fixed, say sorry and be clear, refund", caption: "Keep these three lines at the desk for the whole team." } },
        {
          table: {
            head: ["What happened", "What the salon does", "What to say"],
            rows: [
              ["The colour doesn't match the photo", "Free fix if she tells you within 7 days", "“This is our mistake. We'll correct it and you won't pay.”"],
              ["The colour is right, she changed her mind", "A discount on the change", "“This matches the photo. If you'd like something else, I'll do it for less.”"],
              ["It can't be fixed", "Explain why and refund", "“Your hair is too weak for more colour today. I'm giving you your money back.”"],
            ],
          },
        },
        { p: "Seven days is Hanna's own rule and yours can be different. A salon rule never replaces the law, though. What a client can claim when a service goes wrong depends on the country, so check with your consumer authority. In Finland, consumer advice is at kkv.fi. And if someone comes back after eight days, still hear her out." },
        { p: "Put the three lines on your salon page and mention them when you book a colour. For nails, see [who pays when gel peels](lesson:mong-bong-loi-tai-ai)." },
      ],
    },
    {
      id: "what-it-costs",
      title: "What does a fix cost compared with a refund?",
      blocks: [
        { p: "Here is one case with our own example figures: the client paid €90, the correction takes an hour and a half, the hairdresser costs €24 an hour and the colour €12." },
        {
          table: {
            head: ["Choice", "Extra cost for the salon", "What the client gets"],
            rows: [
              ["Free fix", "€36 work + €12 colour = €48", "The colour she asked for"],
              ["Refund", "€90", "Her money, but the hair stays as it is"],
              ["She changed her mind and pays half of the fix", "€48 minus €24 = €24", "A new colour at a lower price"],
            ],
          },
        },
        { p: "The fix is cheaper here. That's no reason to talk her into it. If she no longer trusts the salon, another ninety minutes in the chair won't help. And with weak hair, a cheap fix can turn a small problem into broken hair." },
      ],
    },
    {
      id: "what-hanna-did",
      title: "What Hanna did this time",
      blocks: [
        { p: "The photo says ash brown, so it's the salon's mistake. Leo checks the hair and it's healthy. The client wants the right colour. With three answers the decision is easy: on Thursday morning she comes back and Leo corrects the colour, free of charge." },
        { p: "Before she leaves, Hanna books the new time while the client is watching. She also adds a line to the [client's notes](lesson:khach-hang): the mix they used, how it turned out and what she wanted. Whoever does her hair next can read it." },
        { note: "“Hi, this is Hanna from the salon. We've booked you for Thursday morning so Leo can correct the colour to ash brown. There's nothing to pay. Does the time suit you? I'm sorry again.”", kind: "tip", title: "Confirmation message" },
      ],
    },
    {
      id: "prevent-it",
      title: "Next time: point at the chart, take a photo",
      blocks: [
        { img: { src: shot("chi-bang-mau-chup-lai"), w: 900, h: 980, alt: "Video frame: “Before you mix. Point at the shade, take a photo”", caption: "One photo before the tube is opened." } },
        { p: "Now the client points at a shade on the chart before Leo mixes anything, and they take a photo. If her face is in the picture, ask first. Then add four short notes:" },
        {
          ul: [
            "The shade code, and her own reference photo if she has one.",
            "Earlier colour or bleach, and roughly when.",
            "What the hairdresser told her about how it may turn out on her hair.",
            "Whether hair dye has ever given her itching or a rash.",
          ],
        },
        { p: "The third line gets skipped most. The same tube gives different results on different hair, as explained in [choosing a shade for your base colour](lesson:mau-nhuom-may-theo-toc). If Leo doubts he can match the photo, he says so before he starts. For the wording, see [the inspiration photo](lesson:khach-dua-hinh-mau)." },
      ],
    },
  ],
  howTo: {
    title: "When a client hates the colour, go in this order",
    id: "steps-colour-complaint",
    after: "prevent-it",
    steps: [
      { name: "Say sorry and offer a seat", text: "One calm sentence. No money talk and no explanations yet." },
      { name: "Look at the photo together", text: "Compare it with the hair, in daylight if you can." },
      { name: "Let the hairdresser check the hair", text: "If the hair or scalp is in poor shape, stop. No new colour now." },
      { name: "Ask what she wants most", text: "The right colour or her money back. Let her finish before you answer." },
      { name: "Choose one of the three ways", text: "Free fix, discount or refund. Set a day and time, and write it in her notes." },
    ],
  },
  faq: [
    { q: "Should a salon refund a bad hair colour?", a: "In our example the salon refunds when the colour can't be fixed. If the salon made the mistake and the hair is healthy, it offers a free correction first. Consumer law differs by country, so check what applies to you." },
    { q: "Can you colour hair again right after it went wrong?", a: "Only if the hairdresser has checked it and says the hair and scalp can take it. Weak, breaking hair or a sore scalp means waiting." },
    { q: "What if the client simply changed her mind?", a: "If the colour matches the agreed photo, Hanna offers the change at a reduced price. That conversation is only fair if there is a photo from before the service." },
    { q: "Should the hairdresser pay for the mistake?", a: "Don't take it out of anyone's pay on your own. Wages are governed by law and contracts that differ by country. Look together at where the misunderstanding started, and change how you ask." },
  ],
  related: ["mong-bong-loi-tai-ai", "tra-loi-danh-gia-1-sao", "khach-dua-hinh-mau", "chu-nail-quan-tho-toc"],
};

export default article;
