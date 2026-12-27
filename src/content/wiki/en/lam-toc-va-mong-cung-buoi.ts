import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lam-toc-va-mong-cung-buoi/${name}.webp`;
const shot = (name: string) => `/wiki/lam-toc-va-mong-cung-buoi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "hair-and-nail-appointment-same-time",
  lesson: "lam-toc-va-mong-cung-buoi",
  category: "salon",
  title: "Hair and nail appointment in one visit: how to book two techs and finish on time",
  metaTitle: "Hair and nail appointment in one visit: how to book it",
  metaDescription:
    "How to plan a hair and nail appointment in one visit: find the time when colour sets, book two techs for one client and let hair come first. With a timetable.",
  keyword: "hair and nail appointment",
  keywords: ["hair colour and nails at the same time", "book two services at once salon", "double booking one client two techs", "salon scheduling tips", "manicure while hair colour sets"],
  excerpt: "She arrives at two and has to leave at four. One after the other, it takes until 4:40. Then Hanna finds forty minutes when the client just sits and waits.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-lam-toc-va-mong-cung-buoi"),
    alt: "Illustration: a client in a hairdressing chair having her hair coloured while a tech does her nails on the left, the owner with a phone on the right",
  },
  takeaways: [
    "Find **the part where the client only waits**. In the example it's 40 minutes while the colour sets.",
    "Make **two bookings for one client**, one for each tech.",
    "**Hair comes first.** When the timer rings, it's time to rinse and the nails wait.",
    "One person runs the visit, watches the clock and tells the other.",
    "Colour time follows the colour maker's instructions. Never stretch or shorten it to suit the nails.",
  ],
  intro: [
    "A hair and nail appointment in one visit is what a busy client asks for: “Hair colour and nails, please. I have to leave at four.” She arrives at two. Leo does her hair, only then do the nails start, and she's done at twenty to five.",
    "This article goes with the video lesson “Hair colour and nails in one visit: how to book it” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the times are examples. The table of service pairs, the notes on setting up the station and the sample message are extra.",
  ],
  sections: [
    {
      id: "one-after-the-other",
      title: "One after the other takes 2 hours 40",
      blocks: [
        { img: { src: shot("lam-lan-luot-4-gio-40"), w: 900, h: 980, alt: "Video frame “One after the other”: hair colour starts at 2:00 and takes 2 hours, gel polish after the hair takes 40 minutes, the client leaves at 4:40 although she needed to go at 4:00, marked as an example", caption: "Nobody is slow here. The two jobs just stand in line." } },
        { p: "Two hours of colour plus 40 minutes of gel polish makes 2 hours 40. Start at two and you finish at 4:40, even if everyone works well." },
        { p: "Hanna looks at the colour visit again and cuts it into three parts: 40 minutes to put the colour on, 40 minutes for it to set, 40 minutes to wash and dry. In the middle part the client scrolls on her phone. Her hands are free." },
        { p: "Do the same with your own services. Write each one down, split it into parts and mark the ones where the client sits still and nobody touches her." },
      ],
    },
    {
      id: "two-bookings",
      title: "Two bookings, one client",
      blocks: [
        { img: { src: shot("dat-hai-tho-mot-khach"), w: 900, h: 980, alt: "Video frame for step two: “Book two techs. 2 bookings, 1 client”", caption: "Each tech sees their own part of the visit." } },
        { p: "If only Leo's calendar says “colour” and Ella gets a quick word in passing, she'll have another client at 2:40. So make two bookings under the same name: Leo from 2:00 to 4:00, Ella from 2:40 to 3:20." },
        { p: "In VaraaAi's [appointment calendar](lesson:lich-hen) each staff member has a column. Hold an empty slot in each column to add the booking, and you can see at a glance whether the two fit. Add a short note such as “nails while colour sets, same client as Leo”." },
        { p: "When a client books two services online, call or message her and arrange the times yourself. She can't know which part is the waiting part." },
      ],
    },
    {
      id: "hair-comes-first",
      title: "Hair comes first, and one person watches the clock",
      blocks: [
        { img: { src: shot("bon-muoi-phut-cho-mau"), w: 900, h: 980, alt: "Video frame: “40 minutes of just waiting”, marked as an example", caption: "This is where the nails fit in." } },
        { p: "When the colour time is up, the client goes to the basin, even if two nails are still bare. Nails can stand a break of a few minutes. Tell the client about this at the start, so it doesn't surprise her." },
        { p: "In the video Ella runs the visit. She watches the clock and tells Leo when it's nearly time. Leo still decides when to rinse, because he can read the colour." },
        { note: "The time is on the colour maker's instructions, and the hairdresser follows it. Don't leave colour on longer to finish the nails, and don't rinse early because the client is in a hurry. The 40 minutes here is an example and won't fit every product.", kind: "warn", title: "Colour time is not flexible" },
        { p: "Nails not ready at rinsing time? Finish them during the blow-dry if the client can keep still, or ask her to stay a few minutes. Don't cut the lamp time. Gel that isn't fully cured can lift and can irritate the skin." },
      ],
    },
    {
      id: "the-new-plan",
      title: "The new plan: in at two, out at four",
      blocks: [
        { img: { src: shot("lich-moi-ve-dung-4-gio"), w: 900, h: 980, alt: "Video frame “The new plan”: 2:00 Leo puts the colour on 40 min, 2:40 colour sets and nails get done 40 min, 3:20 Leo washes and dries 40 min, 4:00 the client leaves on time, marked as an example", caption: "Three parts of 40 minutes make two hours." } },
        {
          table: {
            head: ["Time", "Leo", "Ella", "Client"],
            rows: [
              ["2:00", "Puts the colour on", "Another client", "In the hair chair"],
              ["2:40", "Tidies up, checks the colour", "Gel polish", "Colour sets, nails get done"],
              ["3:20", "Washes and dries", "Another client", "At the basin, then drying"],
              ["4:00", "Chair is free", "Another client", "Leaves"],
            ],
          },
        },
        { p: "The client leaves 40 minutes sooner. Leo still works two hours and Ella 40 minutes, so your wage cost is the same. With five visits like this in a week, clients spend 5 × 40 = 200 minutes less in your chairs." },
        { p: "A tight plan breaks easily. If she's ten minutes late, everything moves. Give Ella a gap of five to ten minutes before her next client. For regular latecomers, see [when a client is late](lesson:khach-tre-hen)." },
      ],
    },
    {
      id: "which-services-fit",
      title: "Which services go together?",
      blocks: [
        { p: "Two services fit when one of them leaves the client's hands free and she can sit still. Treat this as a starting point and ask your team:" },
        {
          table: {
            head: ["Pair", "Works?", "Watch out for"],
            rows: [
              ["Colour setting and gel polish", "Yes", "Setting time must be at least as long as the nails"],
              ["Colour setting and pedicure", "Depends on the room", "She has to reach the basin in time"],
              ["Haircut and manicure", "Difficult", "Head must be straight, hair falls in the polish"],
              ["Lashes and manicure", "Ask your lash tech", "The client lies still, nothing may shake"],
              ["Hair wash and nails", "No", "She's leaning back with wet hands"],
            ],
          },
        },
        { p: "If the wait is shorter than the nails, do the sum again. Say the colour sets for 30 minutes and the gel polish takes 40. You're ten minutes short, so pick a quicker service or do the filing before the colour goes on." },
        { p: "Set up the station too: a small table on wheels, the lamp close to a socket, a towel over the client's lap and no cables across the walkway. Colour, gel and dust in one corner need good ventilation, so follow each product's safety data sheet. More in [arranging the stations](lesson:xep-cho-lam-trong-tiem)." },
      ],
    },
    {
      id: "message-to-copy",
      title: "What to answer when a client wants both",
      blocks: [
        { p: "She asked when she can leave, so give her that time, and mention that two people will be working:" },
        { note: "“Yes, we can do that. Come at 2:00. Leo does your colour, and Ella does your gel polish while it sets. You'll be done around 4:00. If it's time to rinse before the nails are ready, we rinse first and finish the nails after.”", kind: "tip", title: "A message to copy" },
        { p: "If it's her first colour with you, ask in advance whether hair dye has ever given her itching or a rash. That question belongs before the day of the visit." },
      ],
    },
  ],
  howTo: {
    title: "Plan a visit with two services",
    id: "plan-two-services",
    after: "message-to-copy",
    lead: "Do it on paper first, then in the calendar.",
    steps: [
      { name: "Ask when she has to leave", text: "Count back from that time. If it doesn't fit, say so and offer another day." },
      { name: "Split the main service", text: "Write the minutes for each part and mark where the client just waits." },
      { name: "Put the second service in the wait", text: "It has to be as long as the wait or shorter. Otherwise choose another service." },
      { name: "Add two bookings", text: "One per tech, same client name, with a note about who works together." },
      { name: "Name one person for the clock", text: "She sets a timer, warns the other five minutes ahead and talks to the client if the plan changes." },
    ],
  },
  faq: [
    { q: "Can you get your nails done while your hair colour sets?", a: "Yes, if the salon has room and good ventilation and the nails fit in the setting time. When the colour maker's time is up, the hair is rinsed first, even if the nails aren't finished." },
    { q: "How long do hair colour and gel polish take together?", a: "In the example, 2 hours 40 one after the other and 2 hours when combined. Long hair, bleaching or detailed nail art takes longer, so ask your team before you promise a time." },
    { q: "Should two services at once be cheaper?", a: "They don't have to be. Both techs still work their full time, so your cost stays the same. If you want a combo price, add up the cost of each service first." },
    { q: "Who gets paid what when two techs share a client?", a: "The simplest way is that each one is credited for their own service, because each has their own booking. Agree in advance on tips as well." },
  ],
  related: ["lich-hen", "xep-cho-lam-trong-tiem", "khach-tre-hen", "combo-van-co-loi"],
};

export default article;
