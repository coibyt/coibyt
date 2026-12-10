import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-lam-dep/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "lash-brow-and-makeup-studio-website",
  lesson: "web-lam-dep",
  category: "website",
  title: "Build a website for a lash studio, brow and lip PMU studio, skin lab, waxing and laser salon, bridal makeup artist or tattoo studio: refills, consultations and deposits",
  metaTitle: "Lash, brow and makeup studio website with online booking",
  metaDescription:
    "How to build a lash studio, brow and lip PMU, skin care, waxing, bridal makeup or tattoo website from a template: price list, refills, consultations, deposits.",
  keyword: "lash studio website",
  keywords: [
    "permanent makeup website",
    "bridal makeup artist website",
    "book lash extensions online",
    "tattoo studio website",
    "waxing salon website",
    "skin care studio website",
  ],
  excerpt: "Six templates for specialist beauty: Flutter Lash Studio, Lumi Brow & Lip Studio, Glow Lab Beauty, Silk Wax & Laser, Rose Bridal Makeup and Black Lotus Tattoo. How to list refills with their timing, offer a consultation first, take a deposit on long services and write aftercare notes.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-tiem-mi-flutter-lash", 1200, 675),
    alt: "The Flutter Lash Studio website home page on a laptop with a large headline, three lash extension photos and a lash booking button",
  },
  takeaways: [
    "There are templates for **lash studios**, **brow and lip permanent makeup**, **skin care**, **waxing and laser hair removal**, **bridal makeup** and **tattoo studios**.",
    "Put **refills** on the price list as their own service, with the timing in the name, for example a lash refill at 2 to 3 weeks.",
    "For permanent makeup, tattoos and laser, let clients book a short **consultation** first, cheap or free.",
    "Long or expensive services such as brows, wedding day makeup or a full-day tattoo should have a **deposit**, set in each service.",
    "Use the **description** for preparation and aftercare, and **service photos** to show real results.",
  ],
  intro: [
    "People who look at a lash studio website, a brow studio or a bridal makeup artist usually know what they want. They check three things: what the results look like, what it costs and when you have a free slot. A lash studio website that answers all three and has a booking button takes bookings at midnight while you sleep.",
    "This guide uses six templates from the VaraaAi [website template](/website) library: Flutter Lash Studio and Lumi Brow & Lip Studio in Hanoi, Glow Lab Beauty and Rose Bridal Makeup in Ho Chi Minh City, Silk Wax & Laser in Da Nang and Black Lotus Tattoo in Hanoi. The template prices are demo examples in VND, so replace them with your own. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-lam-dep",
      title: "Choose a template for your trade",
      blocks: [
        { p: "All six templates have a home page, a price list, a booking page, an about page and contact details. They differ in colour, type and the words on the home page, which are written the way each trade's clients talk." },
        {
          table: {
            head: ["Template", "Best for", "Home page style"],
            rows: [
              ["Flutter Lash Studio", "Lash extensions, lash lift, brow lamination", "Powder pink, soft italic type"],
              ["Lumi Brow & Lip Studio", "Permanent makeup, microblading, lip blush", "Brown and cream, bold, minimal"],
              ["Glow Lab Beauty", "Skin analysis, facials, skincare shop", "Shop photo, shop and booking buttons"],
              ["Silk Wax & Laser", "Waxing, sugaring, laser hair removal", "Light beige, calm and clean"],
              ["Rose Bridal Makeup", "Bridal, event makeup, lessons", "Large type, gold italics, elegant"],
              ["Black Lotus Tattoo", "Tattoos, piercing", "Black, bronze gold, capitals"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-tiem-mi"), alt: "The Flutter Lash Studio home page on a phone with a headline about waking up with beautiful lashes and a lash booking button", caption: "The Flutter Lash Studio template." } },
        { img: { ...img("trang-chu-website-phun-xam-chan-may"), alt: "The Lumi Brow & Lip Studio home page with a headline about waking up with perfect brows and a button to book a consultation", caption: "Lumi Brow & Lip: the main button books a consultation." } },
        { p: "Look at the main button on each home page. The lash studio books lashes, the brow studio and the tattoo studio book a consultation, and the bridal template books a trial. Your main button should be the first step your clients really take. Rewrite the headline in your own words and add your area if you can, for example “Natural lash extensions in Kallio”." },
      ],
    },
    {
      id: "bang-gia-dam-lai",
      title: "A price list with refills and timing",
      blocks: [
        { p: "Lash and brow businesses live on repeat visits. Do not hide refills in chat messages. Put them on the price list as a service of their own, with the timing in the name. Flutter Lash Studio does it like this:" },
        {
          table: {
            head: ["Service", "Price", "Length"],
            rows: [
              ["Classic lash extensions", "350,000 VND", "90 min"],
              ["Hybrid lash extensions", "450,000 VND", "105 min"],
              ["Volume lash extensions", "550,000 VND", "120 min"],
              ["Lash refill (2 to 3 weeks)", "250,000 VND", "60 min"],
              ["Collagen lash lift and tint", "380,000 VND", "60 min"],
              ["Brow lamination", "350,000 VND", "50 min"],
              ["Safe lash removal", "80,000 VND", "20 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-noi-mi-va-dam-mi"), alt: "The lash price list on a phone with classic extensions at 350,000 VND, hybrid at 450,000 VND, volume at 550,000 VND and a refill", caption: "The refill sits right in the lash group." } },
        { p: "A client who reads “refill (2 to 3 weeks)” knows when to come back without asking. Lumi Brow & Lip does the same in its consultation and corrections group: a yearly colour refresh at 1,200,000 VND, described as a refresh after 12 to 18 months, and the microblading description says the 6-week touch-up is included." },
        { img: { ...img("bang-gia-phun-xam-chan-may-moi"), alt: "The Lumi Brow & Lip price list with microblading at 3,500,000 VND, ombre powder brows at 3,000,000 VND and combination brows", caption: "Each permanent makeup service shows its real length, 150 to 180 minutes." } },
        {
          ul: [
            "Use the **real length** of each service. Brows that take 150 minutes but are listed as 60 will make every later client wait.",
            "If you need time to change the bed, replace needles or disinfect, fill in **“Cleanup time after (minutes)”** in the service.",
            "Small extras such as removing old lashes or a brow tint can be **add-ons** that clients pick while booking.",
            "Clients get reminder emails before the appointment, so fewer of them forget.",
          ],
        },
      ],
    },
    {
      id: "tu-van-truoc",
      title: "Consultation first, treatment second",
      blocks: [
        { p: "Permanent makeup, tattoos and laser make clients nervous. The easiest fix is a short consultation they can book online like any other service. Three templates already have one:" },
        {
          table: {
            head: ["Template", "Consultation", "Price", "Length"],
            rows: [
              ["Lumi Brow & Lip", "Consultation and colour test", "200,000 VND (taken off the treatment)", "30 min"],
              ["Silk Wax & Laser", "Consultation and laser patch test", "Free", "20 min"],
              ["Black Lotus Tattoo", "Tattoo consultation", "Free", "30 min"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-tiem-xam"), alt: "The Black Lotus Tattoo home page in black with a headline about art that stays with you for life and a button to book a consultation", caption: "Black Lotus Tattoo invites clients to a free consultation first." } },
        { p: "A free service shows a price of 0 and clients still pick a time and an artist. You get a clear diary instead of answering price questions in chat one by one, and you book the main session in person afterwards." },
        { img: { ...img("trang-chu-website-wax-triet-long"), alt: "The Silk Wax & Laser home page in beige with a headline about smooth skin made simple and a booking button", caption: "Silk Wax & Laser offers a free laser patch test." } },
        { p: "Tattoo studios can price by size and time instead of by design: a small tattoo under 5 cm at 800,000 VND, a half-day session at 3,000,000 VND and a full-day session at 6,000,000 VND. Clients get a rough idea, and the details are agreed in the consultation." },
      ],
    },
    {
      id: "dat-lich-va-tien-coc",
      title: "Booking an artist and taking a deposit",
      blocks: [
        { p: "Every service in these templates books the familiar way. The client picks a service, taps **“Continue”**, chooses a person or **“Any available staff”**, picks a date and time, enters their details and taps **“Confirm booking”**." },
        { img: { ...img("chon-chuyen-vien-dat-lich-noi-mi"), alt: "The booking step for classic lash extensions at 350,000 VND where the client chooses any available staff or one of two lash artists, then a date", caption: "The client chooses an artist, then a date." } },
        { p: "Lash and brow clients stay loyal to one artist. Under **Staff**, add a photo, a name and a clear title such as lip artist or laser technician. In each service, choose who can do it, so nobody books an artist who does not offer that treatment." },
        { p: "Long, expensive or once-a-day services deserve a deposit: brows at 3,500,000 VND, wedding day makeup at 3,500,000 VND, a full-day tattoo at 6,000,000 VND. Open the service under **Services** and fill in **“Deposit”**, which is optional. When a client pays online, they pay only the deposit at booking and the rest at the studio. If they choose to pay at the studio or by bank transfer, they see the full price." },
        { note: "The templates have no deposits set. Decide the amount for each service yourself, and write your cancellation rules too, see the guide to [cancellation and payment policies](lesson:thanh-toan-chinh-sach).", kind: "warn", title: "Deposits are set by hand" },
        { img: { ...img("trang-chu-website-trang-diem-co-dau"), alt: "The Rose Bridal Makeup home page with a large headline about the most beautiful day of your life and a button to book a trial", caption: "Rose Bridal Makeup: book a trial before the wedding." } },
        { p: "Rose Bridal Makeup has a bridal group (trial 800,000 VND, wedding day 3,500,000 VND, bridesmaids and mother of the bride 700,000 VND per person) and an events and lessons group. The trial comes first, then the bride books her wedding day with the same artist. If you work at the client's home, see the guide to [at-home service websites](lesson:web-tai-nha)." },
      ],
    },
    {
      id: "anh-va-cham-soc-sau",
      title: "Result photos, aftercare and retail",
      blocks: [
        { p: "Lash, brow and lip clients want to see results before they book. Open a service and add a few pictures under **Service photos**. The first is the main photo on your price list and booking page, and clients swipe to see the rest. Use your own real work in the same light, and ask clients before you post a photo that shows their face." },
        { p: "The **Description** appears under the service name when a client picks it. Keep it short and useful:" },
        {
          ul: [
            "Before: no coffee before lip blush, no sunbathing for 2 weeks before laser.",
            "After: keep lashes dry for 24 hours, no water or makeup on treated brows for 7 days.",
            "How long it lasts, like the Flutter lash lift: 6 to 8 weeks.",
            "Who it is for, like the lip neutralisation service for darker lips.",
          ],
        },
        { img: { ...img("trang-chu-website-cham-soc-da"), alt: "The Glow Lab Beauty home page with a photo of a cosmetics shop, a headline about products that suit your skin, a shop button and a skin analysis booking button", caption: "Glow Lab Beauty: book a skin analysis or shop for skincare." } },
        { p: "Glow Lab Beauty has a camera skin analysis at 99,000 VND and 12 products in its shop. When you have products, the shop shows up in your website menu on its own. Lash studios can sell lash cleanser, brow studios aftercare balm and tattoo studios tattoo cream, so clients buy exactly what you told them to use." },
        { p: "To bring clients back on time, use a **loyalty card** (a free refill after a set number of visits), **offers** with a countdown for wedding season and **gift cards** for birthdays. Set-up is in the guide to [website template features](lesson:web-tinh-nang). If you also do nails, see the guide to [nail salon websites](lesson:web-nail)." },
      ],
    },
  ],
  howTo: {
    title: "Open online booking for a lash, brow or makeup studio",
    lead: "Takes about 30 to 45 minutes.",
    supplies: ["Your price list, service lengths and refill timing", "Name, photo and title of each artist", "A few real result photos for each service"],
    steps: [
      { name: "Create the site from a template", text: "Choose the template for your trade, lashes, brows, skin, waxing, bridal or tattoo, and tap Use this template." },
      { name: "Edit the price list", text: "Change names, prices and real lengths. Add a refill with its timing and a consultation." },
      { name: "Write descriptions and add photos", text: "In each service, write preparation and aftercare notes, then add result photos." },
      { name: "Add your artists", text: "Under Staff, add photos, names and titles, and choose who does which service." },
      { name: "Set deposits", text: "For long or expensive services, fill in Deposit in the service and write your cancellation rules." },
      { name: "Test a booking", text: "Book from another phone to see what clients see, then cancel it." },
    ],
  },
  faq: [
    { q: "Is a lash studio website free?", a: "Yes. The website and online booking are free. New websites get a 30-day trial of the Pro plan." },
    { q: "How do I get clients back for refills?", a: "List the refill as its own service with the timing in its name. Clients get reminder emails before appointments, and a loyalty card gives them a reason to return." },
    { q: "Can I ask for a deposit?", a: "Yes. Fill in Deposit in each service. When clients pay online, they pay the deposit at booking and the rest at the studio." },
    { q: "Can clients book a free consultation?", a: "Yes. Create a service priced at 0 that lasts 20 to 30 minutes. Clients pick a time and an artist like any other service." },
    { q: "Where do before and after photos go?", a: "In each service, under Service photos. The first is the main photo and clients swipe through the rest on the booking page." },
    { q: "How should a tattoo studio show prices?", a: "Price by size and hours, such as small, half day and full day, and agree the details in a consultation." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-nail", "web-spa"],
};

export default article;
