import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-moi-khong-quay-lai/${name}.webp`;
const shot = (name: string) => `/wiki/khach-moi-khong-quay-lai/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-client-retention-rebooking",
  lesson: "khach-moi-khong-quay-lai",
  category: "marketing",
  title: "Salon client retention: why happy new clients don't come back, and three habits that help",
  metaTitle: "Salon client retention: 3 habits that bring clients back",
  metaDescription:
    "Improve salon client retention with three habits: rebook at checkout, note what each client likes and check in after three days. With phrases and worked sums.",
  keyword: "salon client retention",
  keywords: ["new clients don't come back salon", "how to rebook salon clients", "salon rebooking script", "client follow-up message nails", "salon retention rate example"],
  excerpt: "They loved their nails, paid and never came back. Most of them simply forgot. Three small habits keep your salon on their calendar.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-khach-moi-khong-quay-lai"),
    alt: "Illustration: the salon owner in a maroon top and gold apron with a calculator on the left, a client on the right",
  },
  takeaways: [
    "Count last month's new clients and how many returned. The example: **40 new clients, 10 came back**.",
    "Nobody complained. They were busy and went wherever was easy.",
    "Three habits: **rebook at checkout, write down what they like, check in after three days**.",
    "Keep the check-in free of selling, and don't push anyone to book.",
    "In the example, 8 more returning clients × €50 is **€400**.",
  ],
  intro: [
    "Salon client retention is mostly decided in the two minutes at the checkout and the few days after. A new client loves her nails, pays, leaves, and you never see her again. You wonder what went wrong, and often nothing did.",
    "This article goes with the video lesson “Why happy new clients don't come back” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and her client Laura are illustrative characters and the figures are examples. The phrases, messages and extra sums are there for you to reuse.",
  ],
  sections: [
    {
      id: "count-who-returns",
      title: "Count who came back",
      blocks: [
        { p: "Hanna opens her book. Last month there were 40 new clients and only 10 returned. That is 10 ÷ 40 = 25%, and 30 people gone. Until she counted, the salon had felt busy, because there was a new face every day." },
        { img: { src: shot("khach-moi-quay-lai-truoc"), w: 900, h: 980, alt: "Chart in the video: 40 new clients, 10 came back, 30 gone, marked as an example", caption: "Before: 10 of 40 new clients returned." } },
        { p: "Give people time before you judge. Someone who had her nails done late last month may not need you for another three weeks. Take the new clients of one month, wait until the end of the next month, and then count. Use the same method every time." },
        { p: "If you use VaraaAi, the [customer book](lesson:khach-hang) builds itself from your bookings and shows new clients in the last 30 days, the return rate, and a group of clients who haven't visited for a long time." },
      ],
    },
    {
      id: "they-forgot",
      title: "They didn't complain, they forgot",
      blocks: [
        { p: "Hanna asks a few of them. “The nails were lovely. I just forgot.” They were busy, and when the old set had to go, they went wherever was easy." },
        { p: "Ask your own clients too, because your reasons may differ. Long waits, unclear prices or a hard time booking won't be solved by a friendly message. Make the question easy to answer honestly:" },
        { note: "“Hi, it's Hanna from the nail salon. We haven't seen you for a while and I'd like to get better at this. Was there anything you weren't happy with last time?” Thank them for any answer and don't argue with it.", kind: "tip", title: "A message to past clients" },
        { p: "If several people name the same problem, fix that first. If they just forgot, the three habits below are for you." },
      ],
    },
    {
      id: "three-habits",
      title: "Three habits that bring clients back",
      blocks: [
        { h3: "1. Offer the next visit while they pay" },
        { p: "The client is looking at her nails and smiling. Hanna asks, “In three weeks, shall I keep this time for you?” It contains a date and a time, so the answer is a yes or a small change. “See you again soon” gets a smile and nothing in the calendar." },
        { img: { src: shot("hen-lan-sau-luc-tinh-tien"), w: 900, h: 980, alt: "Video frame “Rebook at checkout” with Hanna's line: “In 3 weeks, same time?”", caption: "Offer a date and a time." } },
        { h3: "2. Write down what each client likes" },
        { p: "Hanna's note on Laura is one line: milky pink, short, likes Fridays. Whoever does Laura's nails next time doesn't start from zero, and knows which day to offer." },
        { img: { src: shot("ghi-lai-so-thich-khach"), w: 900, h: 980, alt: "Video frame “Note what they like”: client Laura, milky pink, short, likes Fridays", caption: "One line per client is enough." } },
        { h3: "3. Check in three days later" },
        { p: "“How are your nails holding up?” By then she has used her hands normally and knows if something lifts or catches. If there's a problem, you hear it first. If there isn't, she has thought of your salon once more." },
        { note: "Only ask how the nails are. No offers, no price list. Message clients who have agreed to hear from you, and check the rules on marketing messages and personal data where you work.", kind: "warn", title: "Don't sell in this message" },
      ],
    },
    {
      id: "what-to-say",
      title: "What to say at the desk",
      blocks: [
        {
          table: {
            head: ["The client says", "You say"],
            rows: [
              ["“Yes, keep that time”", "“Done. If you need to change it, just tell me a day before.”"],
              ["“I don't know my schedule yet”", "“No problem. I'll send you the link, and you can pick a time whenever it suits you.”"],
              ["“I'll call you”", "“Lovely. This set should look good for about three weeks, so keep that in mind.”"],
              ["“I don't live nearby”", "“Then message me when you're next in town and I'll find you a time.”"],
            ],
          },
        },
        { p: "Ask once. A second push turns a nice visit into an uncomfortable one. Give her your [booking link](lesson:chia-se-link) instead, so she can book at ten in the evening when she finally remembers." },
        { p: "A [loyalty card](lesson:the-khach-quen) adds a small reason to return, especially if the first stamp is already on it. It works alongside the three habits and doesn't replace them." },
      ],
    },
    {
      id: "the-next-month",
      title: "The next month: 18 came back, €400 more",
      blocks: [
        { p: "The next month brings 40 new clients again, and 18 of them return. That's 45%, up from 25%, with the same number of new clients. Hanna didn't spend more on advertising." },
        { img: { src: shot("khach-moi-quay-lai-sau"), w: 900, h: 980, alt: "Chart in the video: 40 new clients, 18 came back, 22 gone, marked as an example", caption: "After: 18 of 40 new clients returned." } },
        { p: "Eight more clients at €50 each is €400. The table counts the second visit only, with 40 new clients and a €50 set. The last row is an added example and isn't in the video." },
        {
          table: {
            head: ["Returned", "Rate", "Sales from the second visit"],
            rows: [
              ["10 of 40", "25%", "€500"],
              ["18 of 40", "45%", "€900"],
              ["24 of 40", "60%", "€1,200"],
            ],
          },
        },
        { p: "These are sales, not profit. Tax, products, wages and rent still come out of them. Your own change may be smaller or slower, which is why you count." },
      ],
    },
  ],
  howTo: {
    title: "Build the habits in four weeks",
    id: "four-week-plan",
    after: "the-next-month",
    lead: "Add one thing a week so the whole team can keep up.",
    steps: [
      { name: "Week 1: count", text: "Write down last month's new clients and how many have returned." },
      { name: "Week 2: rebook at the desk", text: "Tape “In three weeks, shall I keep this time for you?” next to the till. Whoever takes the payment asks." },
      { name: "Week 3: take notes", text: "One line after each client: color, length, favorite day." },
      { name: "Week 4: check in", text: "Every morning, look up the new clients from three days ago and send each a short message." },
      { name: "End of next month: count again", text: "Use the same method and compare the two numbers." },
    ],
  },
  faq: [
    { q: "Why don't new salon clients come back?", a: "In this story they liked their nails and simply forgot. Your clients may have other reasons, so ask a few. If several mention the same problem, such as waiting or unclear prices, fix it first." },
    { q: "How do I ask a client to rebook without being pushy?", a: "Offer a specific date and time once, while she pays: “In three weeks, shall I keep this time for you?” If she isn't ready, give her the booking link and leave it there." },
    { q: "What is a good client retention rate for a salon?", a: "There's no single number that fits every salon. A shop near a tourist street works differently from one in a residential area. Compare your own months, counted the same way." },
    { q: "Should I offer a discount on the second visit?", a: "If clients just forget, try a reminder and a booked time first. A discount also goes to people who would have returned anyway. A stamp card is easier to control, since you set the number of stamps and the reward." },
    { q: "What should a follow-up message say?", a: "Keep it to one question, such as “How are your nails holding up?” Send it about three days after the visit, without any offer." },
  ],
  related: ["khach-noi-lam-tu-nhien", "tra-loi-danh-gia-1-sao", "khach-hang", "the-khach-quen"],
};

export default article;
