import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/quang-cao-500-nghin/${name}.webp`;
const shot = (name: string) => `/wiki/quang-cao-500-nghin/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-advertising-cost-per-client",
  lesson: "quang-cao-500-nghin",
  category: "marketing",
  title: "Nail salon advertising on €60: three mistakes and the real cost of a new client",
  metaTitle: "Nail salon advertising: what does a new client cost?",
  metaDescription:
    "Nail salon advertising can bring 200 likes and no bookings. See three fixes for a small ad, a short text to adapt and how to work out the cost per new client.",
  keyword: "nail salon advertising",
  keywords: ["nail salon Facebook ads", "cost per new client salon", "salon ad gets likes but no bookings", "how to advertise a nail salon locally", "nail salon ad example"],
  excerpt: "The first €60 brought 200 likes and nobody in the chair. Narrow the area, offer one thing, give people somewhere to tap, then divide the spend by the clients who came.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-quang-cao-500-nghin"),
    alt: "Illustration of a nail salon owner: shocked on the left, checking her ad on a phone on the right",
  },
  takeaways: [
    "Count **clients who came in**, not likes.",
    "Advertise **close to the salon**. The video's example is five kilometres.",
    "One ad, **one service, one price**.",
    "One tap should show **your open times**.",
    "Divide the spend by the clients who came. Example: €60 over 6 clients is **€10 each**.",
  ],
  intro: [
    "Nail salon advertising can look like a success while it earns you nothing. Hanna spends €60 on her first ad, and three days later she has 200 likes. Then she checks the calendar. There isn't one booking, and likes don't pay the rent.",
    "This article goes with the video lesson “€60 on ads: how many clients does a salon get?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna is an illustrative character and every figure is an example for practising the sums, never a forecast of your results. The ad text and the checklist are extra.",
  ],
  sections: [
    {
      id: "likes-without-bookings",
      title: "200 likes, no bookings",
      blocks: [
        { img: { src: shot("200-luot-thich-0-lich-hen"), w: 900, h: 980, alt: "Video frame: 200 likes, 0 bookings, marked as an example", caption: "The big number isn't the one that matters." } },
        { p: "People tap like because the picture is pretty. They may live two hours away, or be techs looking for ideas. The ad never asked them to come in." },
        { p: "Before you spend anything, choose the number you will judge it by: **new clients who walked in because of this ad**. To count them, ask every new client how she found you and write it down. A sheet of paper at the desk will do." },
      ],
    },
    {
      id: "three-mistakes",
      title: "Three mistakes and how to fix them",
      blocks: [
        { h3: "The area was too wide" },
        { p: "Someone an hour away won't travel for a manicure, however much she likes the photo. Hanna's fix is five kilometres around the salon." },
        { img: { src: shot("quanh-tiem-5km"), w: 900, h: 980, alt: "Video frame “Too wide”, changed to 5 km around the salon", caption: "Pull the circle in around the salon." } },
        { p: "Five is an example. In a city centre two may be plenty, while in the countryside people happily drive fifteen. Look at where ten of your regulars live and draw the circle around most of them." },
        { h3: "Too many things at once" },
        { p: "Gel, acrylics, pedicures, lashes and a Tuesday discount in one picture is more than anyone reads while scrolling. Choose one service and one price: something you do well, have free hours for, and earn on. If you are thinking of a big discount, read [does 50% off pay](lesson:giam-gia-50-co-loi) first." },
        { h3: "Nowhere to tap" },
        { p: "If the only way in is a message, she waits for an answer while your hands are busy, and books somewhere else. Send the ad to a page with open times. VaraaAi gives you a free [booking link](lesson:chia-se-link) you can use as the ad's destination, and it takes bookings at eleven at night too." },
        {
          table: {
            head: ["", "First ad", "Second ad"],
            rows: [
              ["Area", "Far too wide", "5 km around the salon"],
              ["Message", "Many services", "One service, one price"],
              ["After the tap", "Nothing to book", "Open times, book at once"],
              ["Example result", "200 likes, 0 bookings", "20 enquiries, 8 bookings, 6 clients"],
            ],
          },
        },
      ],
    },
    {
      id: "cost-per-client",
      title: "Work out what one new client costs",
      blocks: [
        { p: "Hanna spends another €60 over five days. Twenty people ask, eight book and six show up." },
        { img: { src: shot("chay-lai-500-nghin"), w: 900, h: 980, alt: "Video frame “Again, with €60”: ad budget €60 over 5 days, 20 asked, 8 booked, 6 came in and paid, example", caption: "From 20 enquiries to 6 clients in the chair." } },
        {
          ul: [
            "**20 asked, 8 booked.** Twelve dropped out. Was the reply slow, the price unclear, or the right time taken?",
            "**8 booked, 6 came.** Two didn't turn up. Send a reminder the day before, and see [deposits that hold a booking](lesson:dat-coc-giu-lich) if this happens a lot.",
          ],
        },
        { img: { src: shot("83-nghin-mot-khach"), w: 900, h: 980, alt: "Video frame: €60 divided by 6 clients is €10 per client, example", caption: "€60 divided by 6." } },
        { p: "€60 divided by 6 is €10 per new client. Count the failed first ad as well and it is €120 divided by 6, or €20. Write that one down too." },
        { p: "Is €10 a lot? Compare it with what you keep. In the lesson on [what the owner keeps from one set](lesson:loi-nhuan-mot-bo-mong), the example is €5 from a €60 set." },
        {
          table: {
            head: ["Visits by one client", "Owner keeps in total", "After €10 for the ad"],
            rows: [
              ["1", "€5", "€5 down"],
              ["2", "€10", "Even"],
              ["3", "€15", "€5 up"],
            ],
          },
        },
        { note: "That €5 example already includes a small share for software and ads, so this table is on the strict side. Put your own figures in. The method stays the same.", kind: "info", title: "Use your own numbers" },
      ],
    },
    {
      id: "will-they-come-back",
      title: "What matters is whether those six come back",
      blocks: [
        { p: "In the table, a client who comes once costs you money. By the third visit she has paid for the ad, and nobody charged you for visits two and three. So look after the six before buying more." },
        { p: "Offer the next appointment while she pays, note what she likes, and send a message three days later. Those habits come from the lesson on [new clients who don't come back](lesson:khach-moi-khong-quay-lai). In VaraaAi you can write “found us through the December ad” in the internal note in your [client list](lesson:khach-hang) and check in two months who is still coming." },
        { p: "If new clients rarely return, stopping the ads for a while is a sensible choice. [Asking for reviews](lesson:xin-khach-danh-gia) and [thanking clients who send a friend](lesson:khach-gioi-thieu-ban) cost far less." },
      ],
    },
    {
      id: "ad-text",
      title: "A short ad you can adapt",
      blocks: [
        { p: "Use one real photo of your own work without text all over it, and add:" },
        { note: "“One-colour gel, (your price). About 60 minutes, on (your street). We have a few afternoon times left this week. Tap to see them and book.”", kind: "tip", title: "Wording you can copy" },
        { p: "The price in the ad must be the price at the desk, so mention extras such as removal or nail art. Skip “the best in town” unless you can prove it." },
      ],
    },
  ],
  howTo: {
    title: "Before you press publish",
    id: "before-you-publish",
    after: "ad-text",
    steps: [
      { name: "Set a budget you can lose", text: "Treat the first ad as a lesson. Enter a total budget and an end date so it can't run on." },
      { name: "Draw the circle", text: "Base it on where your regulars live. The video uses 5 km." },
      { name: "Pick one service and one price", text: "Choose something you do well and have open times for this week." },
      { name: "Test the tap", text: "Open the link on your own phone and go through it as a client would, up to the last step." },
      { name: "Write down four numbers", text: "Money spent, people who asked, booked and came. At the end, divide the money by the people who came." },
    ],
  },
  faq: [
    { q: "How much should a nail salon spend on a first ad?", a: "There is no standard sum. The video uses €60. Choose an amount you could lose without trouble, run it for a few days and look at the results before you decide on more." },
    { q: "Why does my salon ad get likes but no bookings?", a: "Check the three mistakes from the video first: the area is too wide, the ad shows too much, or there is no way to book from it." },
    { q: "What is a good cost per new client?", a: "It depends on what you keep from a visit and how often clients return. In the example a client costs €10 and leaves the owner €5 per visit, so the ad is paid for after two visits." },
    { q: "Will €60 bring my salon six clients?", a: "Not necessarily. Six is the example in the video. Your area, price, photo, season and open times all affect the result, which is why you keep your own figures." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "khach-moi-khong-quay-lai", "chia-se-link", "khach-gioi-thieu-ban"],
};

export default article;
