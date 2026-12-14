import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xin-khach-danh-gia/${name}.webp`;
const shot = (name: string) => `/wiki/xin-khach-danh-gia/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-ask-a-client-for-a-review",
  lesson: "xin-khach-danh-gia",
  category: "marketing",
  title: "How to ask a client for a review: the moment, the sentence and the QR code",
  metaTitle: "How to ask a client for a review at your nail salon",
  metaDescription:
    "How to ask a client for a review without feeling awkward: pick the right moment, use one short sentence and a QR code. With sample lines and what to avoid.",
  keyword: "how to ask a client for a review",
  keywords: ["asking for Google reviews salon", "review request message example", "QR code for reviews at the desk", "can I give a discount for a review", "more reviews for a nail salon"],
  excerpt: "Everyone praises the nails on the way out, yet the salon has four reviews online. Three things that make asking easier, lines for shy techs, and three shortcuts to avoid.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-xin-khach-danh-gia"),
    alt: "Illustration of a nail salon: a shy tech standing beside the owner on the left, a pleased client holding a phone on the right",
  },
  takeaways: [
    "Ask while the client is **looking at her nails and smiling**.",
    "Use **one short sentence**: “Could you write us a few words?”",
    "Make it easy with **a code at the desk** or a link in a message.",
    "**Don't buy, reward or write reviews yourself.** Google and other platforms forbid reviews given in return for a reward.",
    "Ask **everyone the same way**, three clients a day.",
  ],
  intro: [
    "Knowing how to ask a client for a review is a small skill that a lot of good techs never practise. At Hanna's salon every client says something lovely on the way out, but there are only four reviews online. Lina is shy about it: “It feels awkward to ask.” So nobody asks, and new clients have almost nothing to read.",
    "This article goes with the video lesson “How to ask a client for a review without feeling awkward” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. The sample lines, the message and the sums are extra.",
  ],
  sections: [
    {
      id: "happy-clients-forget",
      title: "Happy clients forget, so remind them",
      blocks: [
        { p: "An annoyed client has a reason to sit down and write. A happy one picks up the children, cooks dinner and forgets. That is how a good salon ends up with four reviews." },
        { p: "Tell your shy tech this: the client has already paid the compliment out loud, and you're asking her to repeat it where others can read it. If she says no, smile and see her next time. Nothing has been lost." },
        { p: "People who have never sat in your chair like to hear from someone who has. The lesson on [finding your own salon on Google](lesson:tiem-vang-tim-tren-google) shows what they see when they look you up." },
      ],
    },
    {
      id: "three-things",
      title: "The right moment, a short sentence, an easy way",
      blocks: [
        { h3: "The right moment" },
        { p: "There is a second when the client spreads her fingers, turns her hand and smiles. Ask then. Once she's digging for her wallet or putting her coat on, the moment has gone. And if she isn't smiling, find out why and put the nails right before anything else." },
        { h3: "A short sentence" },
        { img: { src: shot("noi-ngan"), w: 900, h: 980, alt: "Video frame “Keep it short”, Lina says: Could you write us a few words?", caption: "One sentence is enough." } },
        { p: "Don't mention stars. Ask for her honest words and leave it there. Each tech can choose a version that suits her:" },
        {
          table: {
            head: ["When", "You could say"],
            rows: [
              ["She's admiring the nails", "“Could you write us a few words? Just what you really think.”"],
              ["She has just praised you", "“That's so nice to hear. Would you write that online for us?”"],
              ["At the desk", "“This code takes you to our reviews. Any time you have a minute.”"],
              ["She's in a hurry", "“Off you go! Shall I send you the link, and you can look tonight?”"],
              ["She says no", "“No problem at all. See you in three weeks.”"],
            ],
          },
        },
        { h3: "An easy way" },
        { p: "If she has to search for the salon and work out which of three similar names is yours, she'll give up. Put a code on the desk that opens the review form directly." },
        { img: { src: shot("quet-ma-o-quay"), w: 900, h: 980, alt: "Video frame “Make it easy: a code at the desk”", caption: "A code at the desk, easy to reach with a phone." } },
        { p: "Your Google business profile has an option to ask for reviews, with a link you can copy. Turn that link into a QR code, print it and test it on two phones. If you use VaraaAi, clients also get an email after the visit inviting them to review you on your salon page, and you can add your Google Maps link. See [reviews and Google](lesson:danh-gia-google)." },
        { note: "“Hi, it's Lina from the salon. Thank you for coming in today. If you have a minute, could you write us a few words here: (link). And if anything about your nails isn't right, tell me and I'll fix it.”", kind: "tip", title: "A message to send the same day" },
        { p: "Message only clients who have agreed to hear from you, and send it once. No reply is an answer too." },
      ],
    },
    {
      id: "three-things-to-avoid",
      title: "Three shortcuts to avoid",
      blocks: [
        { img: { src: shot("ba-viec-dung-lam"), w: 900, h: 980, alt: "Video frame “Don't do this”: bought reviews, people can tell; gifts for 5 stars, can be taken down; writing your own, you lose trust", caption: "Quick now, costly later." } },
        {
          ul: [
            "**Buying reviews.** Twenty similar compliments in one day from people who have never visited are easy to spot, and the platform can remove them.",
            "**Gifts for five stars.** Google and other review platforms forbid reviews given in return for a reward. Two euros off for “any review” is a reward as well.",
            "**Writing your own**, or asking family to. If it comes out once, people start doubting the real ones.",
          ],
        },
        { p: "Say thank you in words, and reply to each review. Keep gifts for something else, such as a client who [sends a friend](lesson:khach-gioi-thieu-ban). That gift is for bringing the friend and has nothing to do with reviews." },
        { h3: "Ask everyone the same way" },
        { p: "Some salons first ask if the client was happy, then give the link only to those who say yes. Don't. Hanna's team uses the same sentence and the same code with every client. When a low rating comes, answer it calmly, as in the lesson on [1-star reviews](lesson:tra-loi-danh-gia-1-sao). A page with a complaint and a decent reply is easier to believe than a page of nothing but praise." },
      ],
    },
    {
      id: "three-a-day",
      title: "Three clients a day, and what that adds up to",
      blocks: [
        { p: "Set a target for how often you ask. Whether someone writes is up to her. Hanna's salon asks three clients a day." },
        { img: { src: shot("30-danh-gia-that"), w: 900, h: 980, alt: "Video frame: ask 3 a day, 30 real reviews, example", caption: "Example: from 4 to 30 real reviews in two months." } },
        { p: "In the example the salon has 30 real reviews after two months. Assuming 26 working days a month, the sum looks like this:" },
        {
          table: {
            head: ["Step", "Example figure"],
            rows: [
              ["Times the team asked", "3 clients × 52 days = 156"],
              ["Reviews at the start", "4"],
              ["Reviews after two months", "30, so 26 new ones"],
              ["In other words", "1 review for every 6 times you ask"],
            ],
          },
        },
        { p: "So five people in a row who don't write is normal. Show Lina that and she'll take it less to heart. Your own rate will differ, so note how often you ask and how many reviews arrive each week." },
        { p: "With three techs, that is one client each per day. At the end of the week, read the new reviews aloud to the team. Being mentioned by name makes someone's day." },
      ],
    },
  ],
  howTo: {
    title: "Start asking this week",
    id: "start-this-week",
    after: "three-a-day",
    steps: [
      { name: "Get the link", text: "Copy your salon's review link and open it on somebody else's phone to check it." },
      { name: "Print the code", text: "Stand it on the desk with a line such as “Tell us what you thought”." },
      { name: "Practise one sentence", text: "Each tech picks her own version and says it aloud a few times before opening." },
      { name: "Ask three clients a day", text: "Any three, not only the ones who praise you. Make a mark in the book each time." },
      { name: "Reply to every review", text: "Keep it to a line or two and mention something from that visit." },
    ],
  },
  faq: [
    { q: "When is the best time to ask for a review?", a: "When the client looks at the finished nails and smiles, before she goes to the desk. If she's in a hurry, offer to send a link the same day." },
    { q: "Can I offer a discount for a review?", a: "No. Google and other review platforms forbid reviews in return for a reward, whatever the rating. They can be taken down, and clients who hear about it stop trusting the rest." },
    { q: "Should I only ask clients I know are happy?", a: "No. Ask everyone with the same words and the same link. The page stays honest, and you find out what to improve." },
    { q: "How do I ask for a review by text?", a: "Thank her for the visit, ask for a few words, add the link and invite her to tell you if something is wrong. Send it once, to clients who have agreed to get messages." },
  ],
  related: ["tra-loi-danh-gia-1-sao", "danh-gia-google", "khach-gioi-thieu-ban", "tiem-vang-tim-tren-google"],
};

export default article;
