import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tra-loi-danh-gia-1-sao/${name}.webp`;
const shot = (name: string) => `/wiki/tra-loi-danh-gia-1-sao/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-respond-to-a-1-star-review-salon",
  lesson: "tra-loi-danh-gia-1-sao",
  category: "marketing",
  title: "How to respond to a 1-star review as a salon: three sentences and six sample replies",
  metaTitle: "How to respond to a 1-star review: salon reply examples",
  metaDescription:
    "How to respond to a 1-star review of your salon: wait an hour, write three sentences and avoid three mistakes. Includes six sample replies you can adapt.",
  keyword: "how to respond to a 1-star review",
  keywords: ["bad review salon response", "negative review reply examples", "reply to Google review nail salon", "unhappy client review", "one star review salon"],
  excerpt: "Your reply to a bad review is read by every new client who compares salons. Wait an hour, write three calm sentences, and take the rest private.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-tra-loi-danh-gia-1-sao"),
    alt: "Illustration: a shocked salon owner on the left and an unhappy client with a phone on the right",
  },
  takeaways: [
    "Don't reply while you're angry. **Wait an hour.**",
    "Write three sentences: **apologize for the right thing, say what you changed, take it private**.",
    "Don't argue, don't share private details, don't ask for fake five-star reviews.",
    "Some clients will change the review and some won't. Both are fine.",
    "When a client is happy, invite her to write a few honest lines.",
  ],
  intro: [
    "If you're looking up how to respond to a 1-star review, you probably found one this morning and have half an angry answer typed already. Put the phone down for a moment and read this first.",
    "This article goes with the video lesson “How to reply to a 1-star review” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, Lina and the client are illustrative characters, and the review was written for the video. The sample replies for other situations are extra.",
  ],
  sections: [
    {
      id: "who-is-reading",
      title: "That client isn't the only one reading",
      blocks: [
        { p: "The review says, “Waited 40 minutes, sloppy work. Never coming back!” Hanna starts typing: “You were the one who was late, and you blame us?” Lina stops her: “That client isn't the only one who will read this.”" },
        { p: "Hanna may well be right about who was late. But the next reader is a new client choosing a salon, and she can't check that. All she can see is how you talk to people when something goes wrong." },
        { p: "So Hanna waits an hour to cool down. Use that hour well. Open the calendar and see when the client was booked and when she sat down. Ask the tech who did the set. Then look for the part of the complaint that is true, because there often is one." },
        { note: "If you need to write the angry version, write it in your notes app and never in the reply box. One wrong tap and it's public.", kind: "tip", title: "Draft somewhere else" },
      ],
    },
    {
      id: "three-sentences",
      title: "Three sentences, one job each",
      blocks: [
        { h3: "Sentence 1: say thanks, and apologize for the right thing" },
        { p: "“Thank you for telling us. We're sorry you had to wait.” Name what actually happened. “Sorry if anything was not to your liking” sounds as if you didn't read the review." },
        { img: { src: shot("cau-mot-xin-loi-dung-chuyen"), w: 900, h: 980, alt: "Video frame “Apologize for the right thing” with the salon's reply: “We're sorry you had to wait.”", caption: "Sentence one names the problem." } },
        { h3: "Sentence 2: say what you changed" },
        { p: "“We now leave 15 minutes between bookings.” This one is mostly for new clients, who want to know whether it will happen to them. Only write what you have really done. If nothing has changed yet, change it first." },
        { img: { src: shot("cau-hai-noi-da-sua-gi"), w: 900, h: 980, alt: "Video frame “Say what you changed” with the salon's reply: “We now leave 15 min between bookings.”", caption: "Sentence two gives one concrete change." } },
        { h3: "Sentence 3: take it private" },
        { p: "“Send us a message, and we'll redo your nails.” Times, money and who said what belong in a private conversation. Everyone else only needs to see that the door is open." },
        { img: { src: shot("cau-ba-moi-noi-chuyen-rieng"), w: 900, h: 980, alt: "Video frame “Take it private” with the salon's reply: “Message us, we'll redo them.”", caption: "Sentence three moves the details out of public view." } },
        { p: "Put together: **“Thank you for telling us, and we're sorry you had to wait. We now leave 15 minutes between bookings. Send us a message, and we'll redo your nails.”**" },
      ],
    },
    {
      id: "three-mistakes",
      title: "Three things not to do",
      blocks: [
        { img: { src: shot("ba-dieu-dung-lam"), w: 900, h: 980, alt: "Video frame “Don't do these 3”: arguing, everyone can read it; sharing private details, breaks trust; fake 5-star reviews, dishonest, may be removed", caption: "Three ways to make a small complaint bigger." } },
        { ul: ["**Arguing.** Even when you're right. A long exchange only makes more people stop and read.", "**Sharing private details.** That she was late, owed money or had a nail problem is not for the public. Other clients will wonder what you'd write about them.", "**Asking for fake five-star reviews.** They're dishonest and may be removed. Ten similar compliments on the same day also look strange to anyone paying attention."] },
      ],
    },
    {
      id: "sample-replies",
      title: "Sample replies for six situations",
      blocks: [
        { p: "Adapt these to what really happened. The same text under every review shows that nobody read them." },
        {
          table: {
            head: ["The review", "Your reply"],
            rows: [
              ["One star, no text", "“Thank you for visiting. We're sorry you weren't happy. Please message us and tell us what went wrong, we'd like to put it right.”"],
              ["Polish chipped in two days", "“We're sorry your polish chipped so soon. We've gone over our nail prep with the team. Message us and we'll fix it.”"],
              ["Price was higher than expected", "“We're sorry the price wasn't clear before we started. We now confirm it first. Message us and we'll go through the receipt together.”"],
              ["A tech was rude", "“We're sorry your visit was unpleasant. We've talked about it as a team. I'd like to hear more, so please send me a message.”"],
              ["Pain, burning or swelling", "“We're very sorry to hear this. If it still hurts, please see a doctor. Call or message us today so we can check which products were used.”"],
              ["You can't find the client", "“We can't find this appointment yet. Could you message us the date and time, so we can look into it?”"],
            ],
          },
        },
        { p: "If you're sure a review is fake or meant for another salon, still answer once, politely, and use the platform's report function. Whether it comes down is decided by the platform's own rules." },
      ],
    },
    {
      id: "fix-the-cause",
      title: "Fix the cause and invite honest reviews",
      blocks: [
        { p: "Fifteen minutes between clients has a cost. A tech with five clients a day has four gaps, so 4 × 15 = 60 minutes. In return, one client who is ten minutes late no longer makes the next four wait. In VaraaAi, the “Cleanup time after” setting of [each service](lesson:dich-vu) keeps that gap free in the calendar." },
        { p: "Some clients change their review after a good reply and some don't. Don't chase them. Ask the people who are happy instead: “If you like them, would you write a few honest lines about us?” A [Google review link](lesson:danh-gia-google) takes them straight to the right page." },
        { p: "A quick sum may calm you down. Say you have 20 five-star reviews and get one with a single star: (20 × 5 + 1) ÷ 21 = 4.81. Ten more five-star reviews later it's (30 × 5 + 1) ÷ 31 = 4.87. The numbers are an example, but you can do the same sum with your own." },
        { p: "Finally, put the complaint in the client's private notes in your [customer book](lesson:khach-hang). If she returns for the redo, the tech knows what to look out for." },
      ],
    },
  ],
  howTo: {
    title: "From seeing one star to pressing send",
    id: "reply-steps",
    after: "three-sentences",
    steps: [
      { name: "Leave it for an hour", text: "No public reply, no private message, no screenshot in the group chat." },
      { name: "Find out what happened", text: "Check the booking, ask the tech, and look for the part that's true." },
      { name: "Write three sentences", text: "Apologize for the right thing, say what you changed, invite a private message." },
      { name: "Have someone read it", text: "Ask, “How would this sound to a new client?” Take out every “but” and “you should have”." },
      { name: "Send it and keep your word", text: "When the client writes, answer the same day and do the redo you offered." },
    ],
  },
  faq: [
    { q: "Should I reply to a 1-star review?", a: "Yes. New clients read reviews and look at how the salon answers. Three sentences are enough: apologize for the right thing, say what you changed, and take it private." },
    { q: "What if the client is wrong?", a: "Don't argue in public. You can be sorry about her experience and mention what you've improved. Explain your side in a private message if she contacts you." },
    { q: "Can I ask a client to remove a bad review?", a: "Solve her problem first and don't put pressure on her. Some people update their review on their own, and some never do." },
    { q: "How long should I wait before replying?", a: "Hanna waits an hour to cool down. If you're still upset, later the same day or the next morning is fine, as long as you don't forget it." },
  ],
  related: ["mong-bong-loi-tai-ai", "khach-moi-khong-quay-lai", "danh-gia-google", "dich-vu"],
};

export default article;
