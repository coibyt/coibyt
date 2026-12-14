import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tiem-moi-mo-ben-canh/${name}.webp`;
const shot = (name: string) => `/wiki/tiem-moi-mo-ben-canh/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-competition-new-salon-nearby",
  lesson: "tiem-moi-mo-ben-canh",
  category: "salon",
  title: "Nail salon competition: a new salon opens across the street at half price",
  metaTitle: "Nail salon competition: a new salon opens at half price",
  metaDescription:
    "Nail salon competition across the street at 50% off? Do this sum before you cut prices, then three things to do instead, with messages and replies to copy.",
  keyword: "nail salon competition",
  keywords: ["new salon opened near me", "competitor salon discount", "how to keep regular clients", "should I match a competitor's price", "clients trying another salon"],
  excerpt: "A new salon opens across the street at half price and your clients go and look. Hanna doesn't match it. She does three other things, and the sums show why.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-tiem-moi-mo-ben-canh"),
    alt: "Illustration: a worried salon owner in front of a new pink salon with balloons on the left, the owner waving hello on the right",
  },
  takeaways: [
    "Don't match the price yet. First take **materials and wages** off half of your price.",
    "Look after your **regulars first**: write to each of them and book the next visit.",
    "Say what you're good at, in things a client can see.",
    "Go and say hello to the new neighbour, and never run them down to clients.",
    "When clients try the other place, leave the door open and skip the questions.",
  ],
  intro: [
    "Nail salon competition often arrives with balloons: a new place across the street and a sign that says 50% off. A tech runs in to say your clients are over there, and you reach for the price list. That first half hour is a bad time to change a price.",
    "This article goes with the video lesson “A new salon next door at half price: what do you do?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Mia are illustrative characters and the figures are examples. The monthly sum, the messages and the table of replies are extra, for you to copy.",
  ],
  sections: [
    {
      id: "do-the-sum",
      title: "Before you match the price, do the sum",
      blocks: [
        { p: "Hanna's first thought is to cut her prices too. Then she sits down with a calculator and sees that at half price even a full day makes no profit." },
        { img: { src: shot("giam-nua-het-loi"), w: 900, h: 980, alt: "Video frame: Hanna does the maths, with the words “At 50% off: no profit left”", caption: "The price halves. The costs don't." } },
        { p: "Here are the example figures from the lesson on [whether a 50% discount is worth it](lesson:giam-gia-50-co-loi): a 40 euro set without VAT, 3 euros of materials and 20 euros of wages." },
        {
          table: {
            head: ["A day with 8 sets", "Normal price", "Half price"],
            rows: [
              ["Sales without VAT", "€320", "€160"],
              ["Materials and wages", "€184", "€184"],
              ["What's left", "€136", "minus €24"],
            ],
          },
        },
        { p: "Rent and electricity still have to come out of that. A new salon can plan an opening offer as a one-off cost. If you copy it, your regulars learn your new price, and going back up is hard." },
        { p: "Now look at two months. Say you have 100 visits a month, with 17 euros left from each: that is 1,700 euros. At half price you lose 3 euros a visit, or 300 a month. Over two months the gap is 4,000 euros. If you keep your prices and eight clients go elsewhere for both months, one visit a month each, you miss 16 visits, or 272 euros. Losing eight clients hurts, but it costs far less than cutting the price for everyone who stayed." },
      ],
    },
    {
      id: "regulars-first",
      title: "One: regulars first",
      blocks: [
        { p: "Your regulars already trust you. Hanna writes to each of them and books the next visit. A client with a time in her calendar has less reason to wander into another salon." },
        { img: { src: shot("giu-khach-quen-hen-san"), w: 900, h: 980, alt: "Video frame for the first step: “Regulars first. Book their next visit”", caption: "A personal message, with a real time in it." } },
        { p: "Make it personal: her name, her last set, her tech. Only write to clients who have agreed to get messages from you, and stop when someone asks you to." },
        { note: "“Hi Sara, it must be about three weeks since the milky pink. Shall I keep Saturday at 10 with Lina for you, same as usual? If that doesn't work, tell me what does.”", kind: "tip", title: "A message you can adapt" },
        { p: "It doesn't mention the neighbour or a discount. In VaraaAi the [client book](lesson:khach-hang) keeps each person's visits and notes, so the colour and the tech's name are easy to find. For people who have been away longer, see [clients who haven't come for three months](lesson:khach-3-thang-khong-toi)." },
      ],
    },
    {
      id: "what-you-are-good-at",
      title: "Two: say what you're good at",
      blocks: [
        { p: "Hanna picks clean, long-lasting, and that the salon remembers what each client likes. Every salon says it is clean. People believe it when they can see something, so turn each word into an action." },
        {
          table: {
            head: ["You say", "The client sees"],
            rows: [
              ["Clean", "Processed tools brought out in front of her, and a wiped table before she sits down"],
              ["Long-lasting", "A written promise to fix problems within a set number of days"],
              ["We remember you", "A tech who knows last time's colour and the length she likes"],
              ["On time", "She sits down at the time she booked, or hears early if you're behind"],
            ],
          },
        },
        { p: "Choose two or three that are true today. If you're stuck, ask a regular: “You pass other salons to get here. What makes you come to us?” Her answer is probably better than your slogan." },
      ],
    },
    {
      id: "say-hello",
      title: "Three: go over and say hello",
      blocks: [
        { p: "A neighbour is not an enemy. Hanna walks over, introduces herself and wishes them a good opening. One day you may be full, or they may not do pedicures, and you can send people to each other." },
        { p: "When a client asks if the other place is any good, try: “I haven't had my nails done there, so I can't say. You know how we work.” If you run others down, she will wonder what you say about her. And keep prices out of your chats with the neighbour. Each salon sets its own, and agreeing on prices with a competitor is illegal in many countries." },
      ],
    },
    {
      id: "the-door-stays-open",
      title: "When clients try it, the door stays open",
      blocks: [
        { p: "In the first month, eight of Hanna's clients try the new salon. She isn't angry. She says: “You're always welcome back.”" },
        { img: { src: shot("tam-khach-di-thu"), w: 900, h: 980, alt: "Video frame: “8 clients try it. The door stays open”, marked as an example", caption: "Eight go and look. Nobody is told off." } },
        { p: "Two months later the discount ends and five of them come back. Three stay over there, which is normal. These are the story's numbers, and yours will differ." },
        { img: { src: shot("nam-khach-quay-lai"), w: 900, h: 980, alt: "Video frame: “The discount ends, 5 come back”, marked as an example", caption: "When the offer ends, five return." } },
        {
          table: {
            head: ["Situation", "You could say"],
            rows: [
              ["She tells you she'll try the other place", "“Of course, go and see. You're always welcome back.”"],
              ["She asks why you don't cut prices too", "“At this price I can pay my team properly and take my time with you. At half, I'd have to rush.”"],
              ["She comes back after two months", "“Lovely to see you! Still short and natural, like last time?”"],
              ["She needs another salon's set removed", "“Let me look at your nails first, then I'll tell you the time and the price.”"],
            ],
          },
        },
        { p: "If you keep losing clients after three months, the neighbour's price may not be the reason. Check your waiting times, missed calls and early lifting. [Five numbers every week](lesson:nam-con-so-moi-tuan) will show you where things are slipping." },
      ],
    },
  ],
  howTo: {
    title: "Your first week after a new salon opens nearby",
    id: "first-week",
    after: "the-door-stays-open",
    lead: "Work down the list and leave the price list alone.",
    steps: [
      { name: "Work out one set", text: "Take your most booked set and subtract materials and wages, at the full price and at half." },
      { name: "Talk to the team", text: "Tell them you're not matching the discount, and why. Agree that nobody runs down the neighbour." },
      { name: "Write to your regulars", text: "Pick the twenty who visit most. One personal message each, with a real time." },
      { name: "Write down three strengths", text: "Add something visible to each one. Put them on your salon page and at the desk." },
      { name: "Say hello next door", text: "Go at a quiet time, keep it short and friendly." },
      { name: "Note the numbers", text: "Count visits and next bookings now, and again after four weeks. Then decide if anything has to change." },
    ],
  },
  faq: [
    { q: "Should I match a competitor's 50% discount?", a: "Do the sum first. In the example, a 40 euro set at half price loses 3 euros before rent. If you want an offer, a small discount in quiet hours does less damage than halving the whole list." },
    { q: "How do I keep regular clients when a new salon opens?", a: "Write to them personally, mention their last set and offer a real time. Ask about the next visit while they are still in the chair, too." },
    { q: "Will clients come back when the offer ends?", a: "Some may. In the story five of eight do, after two months. Nobody can promise that, but a warm welcome makes it easier for them." },
    { q: "What do I say if a client asks about the other salon?", a: "Say you don't know their work and leave it there. Don't criticise, even if the client starts." },
  ],
  related: ["giam-gia-50-co-loi", "khach-3-thang-khong-toi", "khach-moi-khong-quay-lai", "xin-khach-danh-gia"],
};

export default article;
