import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tiem-vang-tim-tren-google/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-quiet-can-clients-find-you-on-google",
  lesson: "tiem-vang-tim-tren-google",
  category: "marketing",
  title: "Nail salon is quiet? First check if clients can find you on Google",
  metaTitle: "Nail salon is quiet? Check if clients can find you",
  metaDescription:
    "Your nail salon is quiet? Before you move or cut prices, search for it like a new client. Three checks, a five-minute test and what to fix first.",
  keyword: "nail salon is quiet",
  keywords: ["nail salon not showing up on Google", "how to get more clients nail salon", "nail salon near me", "nail salon slow season", "Google Business Profile nail salon", "nail salon online booking"],
  excerpt: "New clients search on their phone before they ever see your window. A five-minute test tells you whether they find you.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-tiem-vang-tim-tren-google"),
    alt: "Illustration: a salon owner holding her head and looking at her phone on the left, a client with a phone on the right",
  },
  takeaways: [
    "Stand outside, type **“nail salon near me”** and see whether your salon comes up.",
    "Check three things: can clients **find you**, **see your prices**, and **book at ten at night**?",
    "Fix one thing at a time: real photos, a clear price list, an online booking page.",
    "Location and price still matter, but clients can only compare salons they have found.",
    "Try this before you move or cut prices. It costs an evening or two.",
  ],
  intro: [
    "When a nail salon is quiet, the owner's mind goes to two places: the location is wrong, or the prices are too high. Moving costs a fortune and discounts eat your margin. So before either of those, try a small test that takes five minutes and costs nothing.",
    "This article goes with the video lesson “Salon quiet? Look for it on Google” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna is an illustrative character, but you can copy what she does today.",
  ],
  sections: [
    {
      id: "search-like-a-stranger",
      title: "Search “nail salon near me” like a new client",
      blocks: [
        { p: "Hanna stands on the street outside her own salon and types “nail salon near me”. Other salons come up with photos, prices and a book button. Hers is nowhere to be seen. Anyone two streets away who needs a manicure sees that same list." },
        { img: { src: img("en/ket-qua-tim-tiem-nail"), alt: "Search results on a phone: three other salons with photos, prices, opening hours and a Book button, and the words where is mine", caption: "Three other salons come up. Hers doesn't.", w: 900, h: 980 } },
        { p: "New clients don't walk past your salon. They just moved here, or their old salon closed, or there's a wedding on Saturday. They're on the sofa with a phone. Your window display can't help you at that moment." },
        { note: "Your own phone knows your salon, so it may flatter you. Use a private window, walk a few streets away, or ask someone who has never visited to search and send you a screenshot.", kind: "tip", title: "Get an honest result" },
        { p: "Don't search for your salon's name. A stranger doesn't know it. Try what she would type: “gel nails” plus your district, “manicure” plus the nearest station, “nail salon open Sunday”." },
      ],
    },
    {
      id: "three-checks",
      title: "Three checks: found, priced, bookable",
      blocks: [
        { h3: "1. Does the salon show up in your own area?" },
        { p: "If it does, read the details. Is the address right? Are the opening hours from this year? Are the photos really yours? One wrong closing time can send a client to a locked door, and she won't try twice." },
        { img: { src: img("en/kiem-tra-tim-co-ra"), alt: "Checklist titled can they find you: address in the area clients search, up-to-date opening hours, real photos of the salon and the nails", caption: "Address, hours, real photos.", w: 900, h: 980 } },
        { h3: "2. Can clients see the price before they come?" },
        { p: "With no price shown, many feel awkward asking and go somewhere else. If a service varies, write “from”. A client needs one number to feel safe walking in." },
        { h3: "3. Can someone book at ten at night?" },
        { p: "That's when the kids are asleep and people finally think about their nails. With only a phone number, she sends a message and waits. By the time you answer in the morning, she may have booked elsewhere." },
        { img: { src: img("en/dat-lich-luc-10-gio-dem"), alt: "A client's message at 10 pm asking for any free time tomorrow, with the question whether she has to wait until morning", caption: "Ten at night: who answers her?", w: 900, h: 980 } },
      ],
    },
    {
      id: "fix-one-by-one",
      title: "Fix one thing at a time: photos, prices, booking",
      blocks: [
        { p: "Hanna didn't do it all in a day. She fixed one thing, then the next." },
        { img: { src: img("en/ba-thu-lam-lai"), alt: "What Hanna fixed: real photos of the nails and the space, a clear price list, and an online booking page that takes bookings all night", caption: "The three things a client looks for.", w: 900, h: 980 } },
        {
          table: {
            head: ["Job", "The quick way", "Done when"],
            rows: [
              ["Real photos", "Daylight, near a window: the front door, the tables, 5–10 sets your team made", "A stranger recognises the place on arrival"],
              ["Price list", "Your 8–10 most booked services, with price and time", "Nobody has to ask “how much?”"],
              ["Google Business Profile", "Create or claim it, verify it, fill in address, hours and phone", "Your salon's name brings up the right details"],
              ["Online booking", "Open a booking page and put the link on Google, Facebook and Instagram", "You can book a test visit at midnight"],
            ],
          },
        },
        { p: "A salon page on VaraaAi keeps these together, free of charge: photos and a description in your [salon profile](lesson:ho-so-salon), a menu with prices under [services](lesson:dich-vu), and booking around the clock. Then [copy your booking link](lesson:chia-se-link) to the places clients already look." },
        { note: "A new profile won't jump to the top overnight. Results depend on where the client stands and what she types. Nobody can guarantee first place, so be wary of anyone selling it.", kind: "warn", title: "Keep expectations realistic" },
      ],
    },
    {
      id: "before-a-discount",
      title: "Why do this before cutting prices",
      blocks: [
        { p: "If new clients can't see you, a discount only reaches the people who already pay full price. Here's an example with round numbers. A salon does 100 sets a month at €60, so €6,000. With 20% off, a set is €48, and you need 125 sets to take in the same €6,000. That's 25 more sets of work and product. If no new clients turn up, you're simply €1,200 down." },
        { p: "Photos, a price list and a booking page cost a few evenings. Give them some weeks, count the new faces, and then decide about the rent or the prices with something to go on. More on that sum in [does a 50% discount pay off](lesson:giam-gia-50-co-loi)." },
      ],
    },
    {
      id: "ask-new-clients",
      title: "Ask every new client one question",
      blocks: [
        { p: "Without counting, you'll never know what worked. When a new client sits down, ask and make a note:" },
        { note: "“How did you find us?” Write one word: Google, Instagram, friend, or walked past. Add them up after a month.", kind: "tip", title: "The question" },
        {
          ul: [
            "Nobody says Google: go back to the first check.",
            "Lots say “a friend”: your regulars like you, so invite them to leave a review.",
            "People see your page but few book: look at your prices and how booking works.",
            "Most walked past: your window is doing its job, and online is your room to grow.",
          ],
        },
        { p: "Reviews from happy clients help strangers trust you. The guide to [Google reviews](lesson:danh-gia-google) shows how to invite them." },
      ],
    },
  ],
  howTo: {
    title: "The five-minute test",
    id: "five-minute-test",
    after: "three-checks",
    lead: "All you need is your phone.",
    steps: [
      { name: "Leave the salon", text: "Walk a few streets away and open a private browser window." },
      { name: "Type “nail salon near me”", text: "Is your salon there? Where in the list? Take a screenshot to compare next month." },
      { name: "Open your page and the top result", text: "Compare photos, prices, hours and booking. Write down what they have and you don't." },
      { name: "Try to book", text: "Pretend to be a client and book for tomorrow evening. Wherever you get stuck, she does too." },
      { name: "Pick one thing to fix this week", text: "Start with whatever annoyed you most. Leave the rest for next week." },
    ],
  },
  faq: [
    { q: "My nail salon is quiet. What should I do first?", a: "Search for it on your phone like a new client. If it doesn't show up, has no prices or can't be booked in the evening, fix that before you think about discounts or a new address." },
    { q: "Why doesn't my salon show up on Google?", a: "It may have no Google Business Profile, or the profile isn't verified, the address is wrong or key details are empty. Results also change with where the person is and what she types." },
    { q: "Should I show my prices online? My competitors will see them.", a: "They can find out with one phone call anyway. The one who loses is you, because many clients won't ask. Use “from” where the price depends on the design." },
    { q: "Can a salon on a quiet street still get new clients?", a: "Yes, people who search follow the map. Make sure the pin is right, add a photo of the front door, and mention parking or which entrance to use." },
    { q: "Are phone photos good enough?", a: "Yes, if they're real and bright. Wipe the lens, stand near a window and show sets your own team made. They say more than a perfect picture from the internet." },
  ],
  related: ["mat-khach-vi-dat-lich-tin-nhan", "ho-so-salon", "danh-gia-google", "giam-gia-50-co-loi"],
};

export default article;
