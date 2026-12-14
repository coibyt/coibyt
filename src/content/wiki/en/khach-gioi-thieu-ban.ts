import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-gioi-thieu-ban/${name}.webp`;
const shot = (name: string) => `/wiki/khach-gioi-thieu-ban/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-thank-a-client-for-a-referral",
  lesson: "khach-gioi-thieu-ban",
  category: "marketing",
  title: "How to thank a client for a referral: one question, a same-day message and a small gift",
  metaTitle: "How to thank a client for a referral to your salon",
  metaDescription:
    "How to thank a client for a referral: ask new clients who sent them, send a message the same day and give both a small gift. With wording and gift ideas.",
  keyword: "how to thank a client for a referral",
  keywords: ["salon referral thank you message", "referral gift ideas nail salon", "client referred a friend", "how did you hear about us salon", "word of mouth nail salon"],
  excerpt: "Laura sent a friend and nobody said thank you. Three habits that fix it, with messages to copy, small gifts for both and the sums behind them.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-khach-gioi-thieu-ban"),
    alt: "Illustration of a nail salon: a client showing her nails to a friend on the left, the owner handing a gift envelope to a client on the right",
  },
  takeaways: [
    "Ask **every new client** “Who told you about us?” and write the name down.",
    "Send the **thank-you the same day**.",
    "Give **both people** something small that you can do in the chair.",
    "**Don't promise big money off.** Referrals made only for money don't last.",
    "The gift is for sending a friend, never for an online review.",
  ],
  intro: [
    "Learning how to thank a client for a referral matters more than it sounds, because the moment is so easy to miss. A new client walks in and says, “Laura told me to come here.” Hanna smiles, does a lovely set and forgets about it. Laura never hears a word.",
    "This article goes with the video lesson “A client sent a friend: how to say thank you” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, Lina and Laura are illustrative characters and the figures are examples. The messages, the gift table and the tricky cases are extra.",
  ],
  sections: [
    {
      id: "why-it-matters",
      title: "What Laura notices",
      blocks: [
        { p: "Laura showed off her nails, sent the address and told her friend to ask for Lina. Then silence. She won't complain. But when the next person asks where she gets her nails done, she may not be quite as keen." },
        { p: "A client sent by a friend already trusts the salon. She has heard about the work, the prices and where to park. And nothing was spent on ads. In the lesson on [€60 of advertising](lesson:quang-cao-500-nghin), one new client cost €10 in the example. Keep that number in mind." },
      ],
    },
    {
      id: "ask-who-sent-them",
      title: "One: ask “Who told you about us?”",
      blocks: [
        { p: "Most people won't mention it unless you ask. Lina does it while she's filing, in an ordinary chatty voice." },
        { img: { src: shot("hoi-khach-moi"), w: 900, h: 980, alt: "Video frame “Ask the new client”, Lina asks: Who told you about us?", caption: "The same question for every new client." } },
        { p: "Write the answer down straight away. In VaraaAi, open the [client list](lesson:khach-hang) and add an internal note to the new client, such as “sent by Laura, 14 Dec”. Put a second note on Laura: “sent a friend, gift not given yet”. Only the salon sees these." },
        { p: "If she found you another way, that's useful as well. Keep a sheet with four columns (friends, Google, social media, walked past) and see which one fills up." },
      ],
    },
    {
      id: "same-day-message",
      title: "Two: say thank you the same day",
      blocks: [
        { img: { src: shot("cam-on-trong-ngay"), w: 900, h: 980, alt: "Video frame “Say thanks right away, the same day”", caption: "Send it while it's fresh." } },
        { p: "After three weeks a thank-you reads like admin. On the day itself, it feels personal. Mention the friend and the small gift, and sign it with your name." },
        { note: "“Hi Laura, your friend came in today. Thank you so much for sending her! Next time you're here, there's a hand treatment waiting for you. Hanna”", kind: "tip", title: "To the client who sent her" },
        { note: "“Thank you for coming in today. If anything about your nails isn't right, just tell me. Maybe you and Laura can come together next time? Hanna”", kind: "tip", title: "To the new client" },
        { p: "Be discreet. Don't tell Laura what her friend had done, what she paid or what she talked about. And message only people who have agreed to hear from you. If you don't have that permission, thank Laura in person at her next visit." },
      ],
    },
    {
      id: "a-gift-for-both",
      title: "Three: a small gift for both of them",
      blocks: [
        { p: "If only Laura gets something, it can look as if she brought her friend along for the reward. When both do, they have something nice to talk about." },
        { img: { src: shot("qua-nho-cho-hai-nguoi"), w: 900, h: 980, alt: "Video frame “Small, but nice”: Laura gets a hand treatment worth €8, her friend gets art on 1 nail worth €4, example", caption: "Gifts you can give in the chair." } },
        { p: "Laura's hand treatment is €8 on the price list and the nail art €4, so €12 together. On paper that is a little more than the €10 the ad cost. What you really spend, though, is some cream, some polish and a tech's time. **Pay your tech for those minutes** as you would for any other work." },
        {
          table: {
            head: ["Gift", "Why it works", "Watch out for"],
            rows: [
              ["A short hand treatment", "Feels generous, and there's nothing to buy in", "Ask about allergies and scents"],
              ["Art on one nail", "Quick, and shows what you can do", "Keep the design simple so the day stays on time"],
              ["A small bottle of cuticle oil", "She uses it at home and thinks of you", "A real purchase cost, so plan the quantity"],
              ["Extra stamps on a loyalty card", "The card does the remembering", "Explain it in one sentence"],
            ],
          },
        },
        { h3: "Why not a big discount?" },
        { p: "“Bring a friend and get 50% off” attracts people who want the 50%. When the offer ends, so do the visits. A small gift is something you can keep giving every month." },
        { p: "Keep it separate from reviews, too. Never add “and please leave us five stars”. Platforms such as Google forbid reviews in return for a reward. The lesson on [asking for a review](lesson:xin-khach-danh-gia) shows how to do that part properly." },
      ],
    },
    {
      id: "three-months-later",
      title: "Three months later: four out of ten",
      blocks: [
        { img: { src: shot("muoi-khach-bon-nguoi"), w: 900, h: 980, alt: "Video frame: of 10 new clients, 4 come through a friend, example", caption: "Hanna's example after three months." } },
        { p: "In the example, four of every ten new clients come through a friend. The gifts for those four are worth 4 × €12, or €48 at list price. Your figures will be different, and the only way to find out is to keep asking and count once a month." },
        { p: "If you use the VaraaAi loyalty card, each card already has its own invitation link. When a friend books through it and visits for the first time, the client who sent her gets 2 extra stamps. See [the referral programme](lesson:khach-dan-khach) for how it works. Send the personal message anyway." },
        {
          table: {
            head: ["Tricky case", "A simple answer"],
            rows: [
              ["Two clients say they sent her", "Ask the new client who mentioned you first. If it's unclear, thank both"],
              ["She can't remember the name", "“No worries, tell me if it comes to you.” Note the date"],
              ["The friend booked but didn't come", "Thank Laura in words. Keep the gift for when the friend visits"],
              ["One client has sent five people", "Thank her every time, and ask what she'd enjoy instead"],
            ],
          },
        },
        { p: "A referred client can drift away like any other. Offer the next appointment at the desk, as in [why new clients don't come back](lesson:khach-moi-khong-quay-lai)." },
      ],
    },
  ],
  howTo: {
    title: "From the question to the gift",
    id: "thank-you-steps",
    after: "three-months-later",
    steps: [
      { name: "Choose two gifts", text: "One for the client who sends, one for the friend. Small, quick and affordable every month." },
      { name: "Agree on the question", text: "Everyone asks every new client “Who told you about us?”" },
      { name: "Write it down at once", text: "Add a note for both people with the date and whether the gift has been given." },
      { name: "Send messages before closing", text: "Look through the day's new clients and thank anyone who sent one." },
      { name: "Count once a month", text: "New clients in total, and how many came through a friend. Share the number with the team." },
    ],
  },
  faq: [
    { q: "What is a good referral gift for a nail salon?", a: "Something small you can do in the chair. In the video, the client who sent a friend gets a hand treatment and the friend gets art on one nail." },
    { q: "When should I give the gift?", a: "Send the thank-you the same day. Give the friend her gift at the first visit, and the client who sent her at her next appointment, once the friend has actually been in." },
    { q: "Should I give money off for referrals?", a: "The video advises against promising big discounts, because referrals made only for money don't last. A small treatment costs you less and feels warmer." },
    { q: "Do gifts to clients have to be recorded?", a: "Rules on gifts and discounts differ by country. Note what you gave and when, and ask your accountant how to handle it." },
  ],
  related: ["khach-dan-khach", "xin-khach-danh-gia", "quang-cao-500-nghin", "khach-moi-khong-quay-lai"],
};

export default article;
