import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-chi-tin-chu-tiem/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "transfer-clients-to-another-nail-tech-what-to-say",
  lesson: "khach-chi-tin-chu-tiem",
  category: "salon",
  title: "How to transfer clients to another nail tech when they only trust you",
  metaTitle: "Transfer clients to another nail tech: what to say",
  metaDescription:
    "How to transfer clients to another nail tech when they only trust you: the sentence to avoid, two answers that work, and a message for after the visit.",
  keyword: "transfer clients to another nail tech",
  keywords: ["client only wants the owner", "what to say to nail clients", "introduce a new nail tech to clients", "regular client refuses another tech", "nail salon client retention", "message to salon clients"],
  excerpt: "“I only trust you” is nice to hear and hard to answer. One sentence to avoid, two to use, and what to do after the first visit with someone new.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/khach-chi-tin-chu-tiem/minh-hoa-khach-chi-tin-chu-tiem.webp",
    alt: "Drawing of a regular client in a blue sweater on the left and a salon owner in a maroon top introducing her nail tech on the right",
  },
  takeaways: [
    "A client who says “I only trust you” is worried that someone else won't do it as well.",
    "**Avoid “I'm really busy these days.”** It sounds as if you no longer want to do her nails.",
    "**Introduce one tech by name**, say what she does best, and stay close enough to check.",
    "**Offer a choice** between your day and the tech's day, so the client gives nothing up.",
    "Check in after the first visit. The second booking with the new tech is the one that counts.",
  ],
  intro: [
    "Sooner or later every busy owner has to transfer clients to another nail tech, and the regulars are the hardest. Say no and you may lose the client. Say yes and your day is full again while your techs sit and wait.",
    "This article goes with the video lesson “When a regular only trusts you: what to say” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters. Change the wording below until it sounds like you.",
  ],
  sections: [
    {
      id: "what-the-client-worries-about",
      title: "What “I only trust you” really means",
      blocks: [
        { p: "Your regular doesn't need you to be free. She needs to feel safe. She is paying for something she will look at for weeks, and she knows how your work turns out. She has no idea how Lina's will." },
        { p: "Behind the sentence there is usually one of these questions:" },
        {
          ul: [
            "Will it look as good?",
            "Does she know my nails are thin, or that I hate long shapes?",
            "If I don't like it, who do I tell?",
            "Am I being passed on because I'm not an important client?",
          ],
        },
        { p: "Answer the right question and you won't need to persuade anyone. If every client asks for you, and not only a few regulars, start with [why clients only want the owner](lesson:khach-chi-chon-chu-tiem), which covers profiles, prices and calendars." },
      ],
    },
    {
      id: "the-sentence-to-avoid",
      title: "The sentence to avoid: “I'm really busy these days”",
      blocks: [
        { p: "Hanna tries this one first. She means that her calendar is full. The client hears that Hanna doesn't want to do her nails anymore. It is also a dead end: there is nothing for the client to say yes to." },
        { img: { src: img("chu-noi-ban-khach-nghe-khac"), alt: "Two speech bubbles: Hanna says “I'm really busy these days”, the client hears “She doesn't want to do my nails anymore”", caption: "The same sentence, as said and as heard.", w: 900, h: 980 } },
        {
          table: {
            head: ["What slips out", "What the client may hear", "Try this"],
            rows: [
              ["“I'm really busy these days.”", "You don't want me", "“I have Tuesday, or Lina can do the weekend. Which suits you?”"],
              ["“All my techs are the same.”", "You haven't noticed what I like", "“Lina paints the finest lines here, and that's your style.”"],
              ["“Just go with her this time.”", "Anyone will do", "“I've told Lina your nails are thin, so she'll file gently.”"],
              ["“If it's bad, I'll do the next one.”", "It might be bad", "“I'll come over and look before she finishes.”"],
            ],
          },
        },
      ],
    },
    {
      id: "introduce-and-stay-close",
      title: "Answer 1: introduce a tech and stay close",
      blocks: [
        { p: "Hanna's words in the video: “This time, let Lina do your nails. Gel art is what she does best. I'll be right here, checking.” Who, why her, and what happens if something goes wrong, all in three short sentences." },
        { img: { src: img("cau-gioi-thieu-linh"), alt: "Three messages from Hanna: “This time, let Lina do your nails”, “Gel art is what she does best”, “I'll be right here, checking”", caption: "A name, a strength and a promise to stay close.", w: 900, h: 980 } },
        { p: "Then keep the promise. Stop by twice: when they choose shape and color, and just before the top coat. Half a minute each time is enough. If the set looks great, say so to Lina while the client is listening." },
        { note: "Give the tech three facts before the client arrives: any nail problems, favorite shape and colors, and whether she likes to chat. If you keep them in VaraaAi's [customer book](lesson:khach-hang), a tech with access can read them before the appointment.", kind: "tip", title: "A one-minute handover" },
      ],
    },
    {
      id: "offer-a-choice",
      title: "Answer 2: let the client choose the day",
      blocks: [
        { p: "“I can do Tuesday. On the weekend, it's Lina. Which day works for you?” The client loses nothing, because she can still choose you. Someone who is only free on Saturdays will choose Lina, and she will sit down feeling that it was her own decision." },
        { img: { src: img("chon-thu-ba-hoac-cuoi-tuan"), alt: "Two open options: Tuesday with Hanna, weekend with Lina, and the question “Which day works for you?”", caption: "Two real options, both with free times.", w: 900, h: 980 } },
        { p: "Both options must be real. Look at your [appointment calendar](lesson:lich-hen) before you answer, or send the booking link and let the client see everyone's free times herself." },
      ],
    },
    {
      id: "after-the-first-visit",
      title: "After the first visit: turn a trial into a habit",
      blocks: [
        { p: "In the story, many regulars are happy with Lina a month later. Hanna's chair is less packed and the others have clients." },
        { img: { src: img("lich-mot-thang-sau"), alt: "The salon schedule one month later with columns for Hanna, Lina, Tech 2, Tech 3 and Tech 4, now with clients in the other chairs", caption: "The salon's calendar after a month, as told in the video.", w: 900, h: 980 } },
        { p: "Here is an example of what to count. If you introduce one client a day, five days a week, 20 clients will have tried another tech after four weeks. If 12 of them rebook with that tech, you have 12 fewer sets to do yourself next month. Write down both numbers: how many tried, how many came back." },
        { note: "“Hi! How are you liking the set Lina did yesterday? If anything bothers you, tell me and we'll book you in with her to fix it.”", kind: "tip", title: "A message to send after a day or two" },
        { p: "If the client is unhappy, thank her for telling you and invite her back. How to do that without blaming the tech is the subject of [gel peeling after three days](lesson:mong-bong-loi-tai-ai). The video ends on a useful thought: clients are loyal to the feeling of being looked after, and your whole team can give them that." },
      ],
    },
  ],
  howTo: {
    title: "Hand over one regular in five steps",
    id: "hand-over-a-regular",
    after: "offer-a-choice",
    lead: "Start with an easygoing client who wants exactly what your tech does best.",
    steps: [
      { name: "Match the client and the tech", text: "A client who loves floral designs goes to the tech who paints them. Leave brides and your most demanding regulars for later." },
      { name: "Show photos first", text: "Send three photos of sets that tech made herself, in the style the client usually picks." },
      { name: "Make the introduction", text: "Say the name, the strength and that you will be close by. Or offer your day and the tech's day." },
      { name: "Stop by twice", text: "Once when shape and color are chosen, once before the top coat." },
      { name: "Follow up and rebook with the tech", text: "Message after a day or two. If she is happy, send the booking link and mention the tech by name." },
    ],
  },
  faq: [
    { q: "What should I say when a client says “I only trust you”?", a: "Introduce one person by name and stay close: “This time, let Lina do your nails. Gel art is what she does best. I'll be right here, checking.” Or let the client choose between your day and Lina's." },
    { q: "Why shouldn't I say I'm too busy?", a: "Because many clients hear that you no longer want them, and you haven't offered a next step. Tell them which day you have and which day your tech has." },
    { q: "What if the client still refuses?", a: "Respect it and book her on your own day. Try again when she needs a time in a hurry or wants a style your tech is known for. If you price by tech, she can keep choosing you at your price." },
    { q: "Should I give a discount for trying a new tech?", a: "You don't have to. A discount can suggest the work will be worse. Photos, your introduction and a quick check usually speak to the real worry better." },
    { q: "What if the tech leaves and takes the clients with her?", a: "It can happen. Keep bookings and client notes in the salon's own system, let clients get to know more than one person, and treat your techs well. Contract terms about clients depend on local law, so ask a professional." },
  ],
  related: ["khach-chi-chon-chu-tiem", "mong-bong-loi-tai-ai", "chia-khach-cho-tho", "khach-hang"],
};

export default article;
