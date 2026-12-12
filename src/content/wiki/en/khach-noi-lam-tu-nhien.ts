import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-noi-lam-tu-nhien/${name}.webp`;
const shot = (name: string) => `/wiki/khach-noi-lam-tu-nhien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-client-consultation-questions",
  lesson: "khach-noi-lam-tu-nhien",
  category: "salon",
  title: "Nail client consultation: three questions for the client who wants “something natural”",
  metaTitle: "Nail client consultation: 3 questions before you start",
  metaDescription:
    "A nail client consultation that takes under a minute: three questions to ask, how to say it back, and what clients may mean by “natural” or “up to you”.",
  keyword: "nail client consultation",
  keywords: ["nail consultation questions", "client says natural nails", "what to ask nail clients", "client doesn't like her nails", "nail tech consultation script"],
  excerpt: "“Something natural, nothing fancy” can mean a pale color, a little sparkle or just a quick job. Three short questions tell your tech which one it is.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-khach-noi-lam-tu-nhien"),
    alt: "Illustration: a client in a blue sweater on the left, the salon owner and a nail tech talking at a table on the right",
  },
  takeaways: [
    "“Natural” means different things: a pale color, a little sparkle, or done fast.",
    "Ask three things: **do you have a photo, what do your hands do all day, is there anything you don't like?**",
    "**Say it back once**: color, length, decoration. Start when the client nods.",
    "One minute of questions can save an hour of fixing.",
    "Write the answers down so you don't start from zero next time.",
  ],
  intro: [
    "A nail client consultation is easiest to skip when the client seems easy to please. She sits down, smiles and says, “Something natural, nothing fancy.” It sounds clear, so the tech starts right away, and an hour later it turns out the two of them had different nails in mind.",
    "This article goes with the video lesson “When a client says “something natural”: what to ask” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, Lina and the client are illustrative characters. The phrase table and the script are extra material for your team to practice with.",
  ],
  sections: [
    {
      id: "what-natural-means",
      title: "What clients mean by “natural”",
      blocks: [
        { p: "Lina hears “natural” and does pale pink, short nails, no art at all. An hour later the client looks at her hands: “Oh. That's a bit plain, isn't it?” Lina's work was fine, and the client hadn't changed her mind. They pictured two different sets." },
        { img: { src: shot("tu-nhien-la-gi"), w: 900, h: 980, alt: "Video frame “Natural means…”: client A a pale color, client B a little sparkle, client C done fast", caption: "One word, three clients, three wishes." } },
        { p: "“Up to you” and “anything is fine” work the same way. People say them because they're shy, don't know the name of what they like, or simply trust you. One friendly follow-up question is enough. Treat this table as ideas, since only the client knows what she means." },
        {
          table: {
            head: ["The client says", "She may want", "Ask"],
            rows: [
              ["“Something natural”", "A pale color, a little sparkle, or a quick job", "“Completely plain, or one small detail that catches the light?”"],
              ["“Up to you”", "Suggestions", "“Here are two looks. Which is closer?”"],
              ["“Not too long”", "A length she hasn't described", "“Level with your fingertip, or slightly past it?”"],
              ["“Same as last time”", "The feeling, perhaps not the details", "“That was milky pink and short, right?”"],
              ["“I'm in a hurry”", "To leave on time", "“When do you need to go? I'll suggest something that fits.”"],
            ],
          },
        },
      ],
    },
    {
      id: "three-questions",
      title: "The three questions",
      blocks: [
        { h3: "1. “Do you have a photo?”" },
        { p: "One picture says more than ten sentences. If she doesn't have one, show two or three of your own sets. Fifty options will only bring back “up to you”. Then ask what she likes in the picture. It may be the shape and not the color at all." },
        { img: { src: shot("cau-hoi-hinh-mau"), w: 900, h: 980, alt: "Video frame with the question “Do you have a photo?” and the line “1 photo > 10 sentences”", caption: "Question one: ask for a picture." } },
        { h3: "2. “What do you do with your hands all day?”" },
        { p: "This decides length and wear. If she washes a lot of dishes, don't go too long. Typing, lifting a baby and cooking all need nails that stay out of the way. Ask it as small talk and people answer happily." },
        { img: { src: shot("cau-hoi-cong-viec-hang-ngay"), w: 900, h: 980, alt: "Video frame with the question “What's your day like?” and the tip “Lots of dishes: keep them short”", caption: "Question two: what the hands do all day." } },
        { h3: "3. “Is there anything you don't like?”" },
        { p: "Many people forget this one. Clients often struggle to describe what they love, yet they know at once what they can't stand: “No pointy tips” or “Please, no glitter.” One answer can rule out half of your sample sets." },
        { note: "Ask one question, wait for the answer, then ask the next. Three in a row feels like filling in a form.", kind: "tip", title: "Keep it a conversation" },
      ],
    },
    {
      id: "say-it-back",
      title: "Say it back and wait for the nod",
      blocks: [
        { p: "Repeat what you understood: “So milky pink, short nails, and one small gem. Is that right?” Start only when the client nods. If she hesitates, you've found the problem at the cheapest possible moment." },
        { img: { src: shot("nhac-lai-truoc-khi-lam"), w: 900, h: 980, alt: "Video frame “Say it back once”: milky pink, short, 1 small gem", caption: "Repeat the color, the length and the decoration." } },
        { p: "The video covers color, length and decoration. Add price and time too, because a gem or a painted line can change both: “Milky pink, short and rounded, one gem on the ring finger, about an hour, at the price on the list. Shall I start?” A [price list with every add-on](lesson:bang-gia) makes this easier, since you can point at the line." },
        { p: "Another way to check is to paint one nail first. Polish looks different on the hand than in the bottle, so let her see it under the lamp before you do the other nine." },
      ],
    },
    {
      id: "one-minute-one-hour",
      title: "One minute against one hour",
      blocks: [
        { p: "The video sums it up: one minute of questions saves an hour of fixing. Put that into a week. A tech with five clients a day spends five minutes asking, so 25 minutes over a five-day week. If that prevents a single one-hour redo, she is 35 minutes ahead, and the next client isn't kept waiting." },
        { p: "To check this in your own salon, note every correction that was about taste and not about technique. After a few weeks you'll see whether the misunderstandings are mostly about color, length or decoration. Ask more carefully there." },
        { p: "And if the set is already finished and the client looks disappointed? Skip the long explanation. Ask, “What would you like me to add?” Sometimes a small detail on one or two nails is enough." },
      ],
    },
    {
      id: "write-it-down",
      title: "Write it down for next time",
      blocks: [
        { p: "Don't let the answers leave with the client. The [customer book in VaraaAi](lesson:khach-hang) has private notes that only the salon sees. One line will do: “Milky pink, short and rounded, one gem, no glitter, washes dishes a lot.” Next time any tech can open with, “Milky pink and short again, or shall we change something?”" },
        { p: "Clients who book online can also see your work before they arrive. A few clear pictures on your [salon page](lesson:ho-so-salon) answer part of the first question, because they can simply point at one." },
      ],
    },
  ],
  howTo: {
    title: "A one-minute consultation script",
    id: "consultation-script",
    after: "say-it-back",
    lead: "Print it and keep it at the desk until the whole team knows it by heart.",
    steps: [
      { name: "Ask for a photo", text: "“Do you have a photo, or shall I show you two or three looks?”" },
      { name: "Ask about her day", text: "“What do you do with your hands all day? Lots of typing, lots of dishes?”" },
      { name: "Ask about dislikes", text: "“Is there anything you don't like, a color or a shape?”" },
      { name: "Say it back", text: "“So milky pink, short nails, and one small gem. Is that right?”" },
      { name: "Wait for the nod", text: "If she nods, start. If she hesitates: “Which part are you unsure about?”" },
    ],
  },
  faq: [
    { q: "What questions should I ask a nail client?", a: "Ask whether she has a photo, what she does with her hands all day, and whether there is anything she doesn't like. Then repeat the color, length and decoration before you start." },
    { q: "What does a client mean by natural nails?", a: "It varies. One client wants a pale color, another a little sparkle, and someone else just wants to be done quickly. Show two looks and ask which is closer." },
    { q: "What if the client has no idea what she wants?", a: "Show two or three very different sets, for example plain, one small gem and a painted line. Whichever she points at, ask what she likes about it." },
    { q: "A client says her finished nails are too plain. What now?", a: "Ask what she'd like to add, and say how long it takes and whether it costs extra. If you skipped the questions at the start, you may choose to add a small detail free of charge. That's your decision as the owner." },
  ],
  related: ["khach-moi-khong-quay-lai", "mong-bong-loi-tai-ai", "khach-hang", "bang-gia"],
};

export default article;
