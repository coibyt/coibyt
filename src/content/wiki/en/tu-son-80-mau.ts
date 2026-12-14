import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tu-son-80-mau/${name}.webp`;
const shot = (name: string) => `/wiki/tu-son-80-mau/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-organise-gel-polish-in-a-nail-salon",
  lesson: "tu-son-80-mau",
  category: "salon",
  title: "How to organise gel polish in a salon when only 20 of 80 colours get used",
  metaTitle: "How to organise gel polish in a salon: 3 steps",
  metaDescription:
    "How to organise gel polish in a salon: check every bottle, keep the 20 most-used colours at eye level with a spare, and buy one only when one runs out.",
  keyword: "how to organise gel polish",
  keywords: ["how many gel colours does a salon need", "nail salon inventory", "does gel polish expire", "gel polish storage salon", "how to dispose of old nail polish"],
  excerpt: "There are 80 colours in the cabinet, and the one the client wants is out. Hanna finds €720 sitting still on the shelves and sorts the cabinet in three steps.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-tu-son-80-mau"),
    alt: "Illustration: on the left a salon owner puzzled by a messy polish cabinet, on the right a tech holding a clipboard and keys",
  },
  takeaways: [
    "Count which colours **really get used**. In the example it's 20 out of 80.",
    "60 unused bottles at €12 each are **€720 sitting in the cabinet**.",
    "Thick, separated or expired bottles go, and they go to the right place, not down the sink.",
    "Keep the 20 most-used colours at eye level with **two bottles of each**.",
    "One colour runs out, one gets bought. Check the cabinet for five minutes every Monday.",
  ],
  intro: [
    "If you're wondering how to organise gel polish, the first job is counting, long before any shelf labels. Hanna opens her cabinet and sees 80 colours. It does look pretty. Then a client asks for milky pink and Lina has to say: “Sorry, we're out of that one.”",
    "This article goes with the video lesson “80 polish colours, only 20 in use: sort the cabinet in 3 steps” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. The sticker count, the keep-or-bin table and the Monday checklist are added here.",
  ],
  sections: [
    {
      id: "count-first",
      title: "Count first: which colours really get used?",
      blocks: [
        { p: "Hanna counts. Twenty colours are used all the time and sixty just sit there. Three bottles out of four do no work." },
        { img: { src: shot("hai-muoi-mau-hay-dung"), w: 900, h: 980, alt: "Video frame: 20 colours in use, 60 just sit there, marked as an example", caption: "A quarter of the cabinet does nearly all the work." } },
        { p: "Don't guess your own number, because everyone remembers the shades they like. Use small round stickers instead. For one month, put a dot on the lid each time a bottle is used. The bottles with many dots are your core colours. The ones with none are the sleepers. If the month includes a holiday, reds and glitters will score higher than usual, so make a note of that." },
      ],
    },
    {
      id: "money-on-the-shelf",
      title: "€720 on the shelf",
      blocks: [
        { img: { src: shot("sau-trieu-trong-tu"), w: 900, h: 980, alt: "Video frame with the sum 60 bottles times €12 equals 720 euros", caption: "Paid for, and not on anyone's nails." } },
        { p: "The sum is one line: 60 bottles × €12 = €720. The whole cabinet cost €960, so three quarters of that money is standing still. A spare bottle of each core colour would take 20 bottles, or €240." },
        { p: "It builds up quietly, since nobody buys sixty bottles at once. Two new shades a month, because they looked nice online, come to 24 bottles and €288 a year. If nothing old leaves the cabinet, it just gets harder to find anything." },
        { p: "You won't get the old money back. You can change the next order. Supplies are part of the [cost of every set](lesson:loi-nhuan-mot-bo-mong), so buying less that never gets used helps directly." },
      ],
    },
    {
      id: "check-every-bottle",
      title: "Step 1: check every bottle",
      blocks: [
        { img: { src: shot("xem-tung-chai"), w: 900, h: 980, alt: "Video frame “Check every bottle”: thick or separated, expired", caption: "Three reasons to let a bottle go." } },
        { p: "Take everything out, wipe the shelves and pick up the bottles one by one. Look for the expiry date. Many products also carry a symbol of an open jar with a number of months, which tells you how long they last after opening. From now on, write the opening date on the base." },
        {
          table: {
            head: ["What you see", "What to do"],
            rows: [
              ["In date, flows evenly, even colour", "Keep, sort by how often it's used"],
              ["Pigment has settled but mixes again when rolled", "Keep, use first"],
              ["Thick, stringy or separated for good", "Get rid of it"],
              ["Expired, or smells different from when it was new", "Get rid of it"],
              ["No label, nobody knows when it was opened", "Get rid of it, you can't tell if it's safe"],
            ],
          },
        },
        { p: "Work in a well-aired room, and don't sniff the bottle up close. A strange smell is clear as soon as the cap is off. Don't rescue thick gel with acetone or remover either. Thinned gel may not cure fully, and under-cured gel on the skin can lead to a [gel allergy](lesson:di-ung-hoa-chat)." },
        { note: "Old polish and gel can count as hazardous waste. Don't pour it down the sink or drop it in the normal bin before you've asked. Read the product's safety data sheet and check with your local waste service.", kind: "warn", title: "Throw it away the right way" },
      ],
    },
    {
      id: "two-of-each",
      title: "Step 2: eye level, and two of each",
      blocks: [
        { img: { src: shot("hai-chai-moi-mau"), w: 900, h: 980, alt: "Video frame “Most-used colours”: always 2 bottles", caption: "One open, one waiting." } },
        { p: "The 20 core colours go at eye level, grouped by tone: milky pinks, nudes, reds, darks. Each has one open bottle and one sealed one behind it." },
        { p: "The second bottle is also your signal. On the day you open it, that colour goes on the shopping list. If your supplier is slow or one shade is very popular, keep three of that one." },
        { p: "VaraaAi has a [stock list](lesson:kho-hang) where you can set a minimum for each item. When the count drops to that number, the item shows up on the list of things to buy." },
      ],
    },
    {
      id: "one-out-one-in",
      title: "Step 3: one out, one in",
      blocks: [
        { p: "Hanna's rule is that an old colour has to run out before a new one comes in. When the supplier shows a new collection and everyone falls for it, ask: “Which bottle does this one replace?” If nobody can answer, wait." },
        { p: "Something you can say to a sales rep: “Lovely shades. We only buy when something runs out, so please send me the chart and I'll look again next month.”" },
        { h3: "What about the colours you rarely use?" },
        { p: "Good bottles that nobody picks become seasonal designs. Burnt orange in a bottle is hard to imagine. On a sample tip beside cream and a thin gold line, it's easier to say yes to. Take 12 bottles, for instance, and make four designs with three colours each." },
        { p: "Give each design a name and a price in your [price list](lesson:bang-gia). The client chooses from a picture, the tech knows which bottles to take, and the sleepers get used before they expire." },
      ],
    },
    {
      id: "monday-five-minutes",
      title: "Five minutes every Monday",
      blocks: [
        { p: "A tidy cabinet doesn't stay tidy by itself. Every Monday morning Lina checks it for five minutes and notes what is running low. It works because the job has one name on it. The lesson on [delegating as an owner](lesson:chu-tiem-giao-viec) has more on handing over small jobs like this." },
        { ul: [
          "Which core colours are down to one bottle?",
          "Will base, top coat and cleanser last until next week?",
          "Which colour did clients ask for that we didn't have?",
          "Is anything in the wrong place or not closed properly?",
        ] },
        { p: "The third question is the best shopping guide you have. And if a colour is out, offer something: “Milky pink is back on Thursday. I have two that are very close. Shall I paint them on a tip so you can see?”" },
      ],
    },
  ],
  howTo: {
    title: "Sort the cabinet in one quiet afternoon",
    id: "sort-the-cabinet",
    after: "monday-five-minutes",
    supplies: ["Cloths and gloves", "A pen that writes on glass", "Small round stickers", "A separate box for bottles that have to go"],
    steps: [
      { name: "Empty it", text: "Count every bottle and write the number down, so you can compare in three months." },
      { name: "Remove the bad ones", text: "Check date, thickness, separation and smell. Put them in the separate box until you know where they go." },
      { name: "Place the core colours", text: "Eye level, grouped by tone. Note which ones still need a second bottle." },
      { name: "Use the rest", text: "Turn good but rarely used colours into a few seasonal designs." },
      { name: "Post the rule", text: "Write “one out, one in” inside the door, with the name of the person who checks on Mondays." },
    ],
  },
  faq: [
    { q: "How many gel polish colours does a salon need?", a: "There is no standard number. Hanna really uses 20 of her 80. Mark the bottles you use for a month, start from that number and add a few seasonal shades." },
    { q: "Does gel polish expire?", a: "Yes. Check the date and the open-jar symbol on the packaging. If the gel is thick, has separated for good or smells different, don't use it, even if the bottle is nearly full." },
    { q: "Where do I throw away old polish?", a: "Follow your local waste rules, since polish and gel can be hazardous waste. Your waste service and the product's safety data sheet will tell you." },
    { q: "What if a client wants a colour I don't have?", a: "Show her two close matches on a sample tip and write the request down. If several people ask for the same shade, buy it and let a rarely used one run out." },
  ],
  related: ["kho-hang", "loi-nhuan-mot-bo-mong", "chu-tiem-giao-viec", "mua-may-gia-re"],
};

export default article;
