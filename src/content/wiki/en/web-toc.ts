import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-toc/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "hair-salon-and-barbershop-website",
  lesson: "web-toc",
  category: "website",
  title: "Build a website for a hair salon or barbershop: cut and colour prices, combos, choice of stylist and online booking",
  metaTitle: "Hair salon and barbershop website with online booking",
  metaDescription:
    "How to build a hair salon or barbershop website from a ready template: cut, colour and perm prices, haircut and beard combos, your team and online booking.",
  keyword: "hair salon website",
  keywords: [
    "barbershop website",
    "hair salon price list online",
    "book a haircut online",
    "hair salon website template",
    "hair salon website with stylist choice",
    "haircut and beard trim combo",
  ],
  excerpt: "Two templates for hair businesses: Velvet Hair Atelier for hair salons and Iron & Oak Barbers for barbershops. How to set up the price list, enter colour times, build combos and introduce your stylists so clients book the right person.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-salon-toc-velvet-hair-atelier", 1200, 675),
    alt: "The home page of the Velvet Hair Atelier hair salon website on a laptop, with a dark background, gold text and a stylist at work",
  },
  takeaways: [
    "There are two hair templates: **Velvet Hair Atelier** (hair salon, colour, straightening, make-up) and **Iron & Oak Barbers** (men's cuts, beards, shaves).",
    "Hair services vary a lot in length, from a 20-minute fringe trim to a 180-minute balayage. **Enter the real length** so bookings never overlap.",
    "Make **combos** such as a haircut plus beard trim, or father and son, so clients book the whole package at once.",
    "Hair clients usually stay with **one stylist**. The About page and stylist photos help them book the right person.",
    "Colour and straightening prices depend on hair length: show a **from price** and explain it in the description so nobody is surprised.",
  ],
  intro: [
    "People looking for a hair salon online usually ask three things: can this place do the style I want, what does it cost, and is a good stylist free when I can come. A good hair salon website shows your skill through photos, lists clear prices and lets clients choose their own stylist and time. As the owner, you get far fewer messages asking about prices and free times.",
    "This guide uses two templates from the VaraaAi [website template](/website) library: Velvet Hair Atelier in Da Nang for hair salons, and Iron & Oak Barbers in Hanoi for barbershops. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-toc",
      title: "Choose a template: hair salon or barbershop",
      blocks: [
        { p: "The two templates differ in feel and in their service lists. Choose the one closest to your clients and you will have less to change." },
        {
          table: {
            head: ["", "Velvet Hair Atelier", "Iron & Oak Barbers"],
            rows: [
              ["Best for", "Hair salons, salons that also do brows, lashes and make-up", "Men's hair salons, barbershops"],
              ["Colours", "Dark background, gold text, elegant", "Dark background, red-orange, bold"],
              ["Service groups", "Cut & Style; Straightening, Colour & Make-up; Brows & Lashes", "Haircuts; Beard & Shave; Combos"],
              ["Main button", "Book now", "Book a chair"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-salon-toc"), alt: "The Velvet Hair Atelier hair salon home page on a phone with a headline about beautiful hair as a statement and a gold Book now button", caption: "The Velvet Hair Atelier template for hair salons." } },
        { img: { ...img("trang-chu-website-barbershop"), alt: "The Iron and Oak Barbers barbershop home page with a headline about clean, sharp cuts and a red-orange Book a chair button", caption: "The Iron & Oak Barbers template for men's hair." } },
        { p: "You can change the colours and fonts later under **Website design**, so do not pick a template for its colours alone. Pick it for its service groups." },
      ],
    },
    {
      id: "bang-gia-toc",
      title: "Cut, colour and perm prices: get the price and the length right",
      blocks: [
        { p: "In the Velvet template, a women's cut and style is 250,000 VND for 60 minutes, a fringe and quick trim is 80,000 VND for 20 minutes, fashion colour is 750,000 VND for 120 minutes, and balayage and highlights are 1,600,000 VND for 180 minutes. Change these numbers to your own prices under **Services** in your admin page." },
        { img: { ...img("bang-gia-cat-nhuom-toc"), alt: "The hair salon price list on the website with a women's cut and style at 250,000 VND, men's cut at 150,000 VND and fringe cut at 80,000 VND, with lengths and a Book button", caption: "The Cut & Style group in the Velvet template." } },
        {
          ul: [
            "**Length**: enter the full time from when the client sits down to when they stand up, including washing, waiting for colour to develop and blow-drying. The website uses this number to keep the chair free for the stylist.",
            "**Prices that depend on the hair**: enter the lowest price and write in the description “Price for shoulder-length hair, longer hair is quoted in the salon”.",
            "**Short description**: say clearly whether washing, blow-drying or a conditioning treatment is included.",
            "**Before and after photos**: for colour and straightening, before and after photos are more convincing than any words.",
          ],
        },
        { note: "Long services like balayage or volume straightening take up a chair for half a day. You can turn on a **deposit** just for these services, so a client who books and does not show up does not cost the stylist a whole afternoon.", kind: "tip", title: "A deposit for long services" },
      ],
    },
    {
      id: "combo-barber",
      title: "Combos for barbershops: haircut, beard, father and son",
      blocks: [
        { p: "Men like to book the whole package in one go. The Iron & Oak template has its own **Combos** group: haircut plus beard at 260,000 VND for 75 minutes, the full gentleman's package at 350,000 VND for 90 minutes, and father and son at 240,000 VND for 60 minutes." },
        { img: { ...img("combo-cat-toc-cao-rau"), alt: "Service group 03, Combos, on the barbershop website with Haircut plus Beard at 260,000 VND for 75 minutes and a Book button", caption: "The Combos group lets clients book the whole package at once." } },
        { p: "A combo is an ordinary service whose length is the sum of its parts. Price the combo a little below the separate prices added together, so clients see the saving. Besides combos, clients can still pick several single services in one booking, as shown in the guide to the [nail salon website](lesson:web-nail)." },
        { p: "Barbershops often get walk-in clients. A website does not replace walk-ins, but clients who book ahead do not have to wait, and you know in advance which times will be busy so you can plan your barbers." },
      ],
    },
    {
      id: "gioi-thieu-tho",
      title: "Introduce your stylists so clients book the right person",
      blocks: [
        { p: "In hair, clients follow a stylist more than a salon. The template's **About** page has the salon's story, photos of the space and the team. Each stylist has a photo, a name and a speciality, for example “balayage specialist” or “fade specialist”." },
        { img: { ...img("doi-ngu-tho-toc-tren-website"), alt: "The About page of the Velvet hair salon with a photo of the styling chairs and the story of a hair studio that is not a production line", caption: "The About page: the story, the space and the team." } },
        { p: "When booking, clients choose the photo of their regular stylist or pick **“Any available staff”**. Assign the right services to each stylist: someone who only does men's cuts will not show up when a client chooses balayage. How to add stylists, assign services and enter shifts is in the guide to [staff](lesson:nhan-vien)." },
        { p: "If your senior stylist charges more than a newer one, create two separate services, for example “Cut and style, senior stylist” and “Cut and style”, and assign each to the right people." },
      ],
    },
    {
      id: "giu-khach-toc",
      title: "Bring clients back",
      blocks: [
        { p: "Men come back for a haircut every 3 to 5 weeks, and colour clients every 2 to 3 months. Your website and admin page already have tools that keep your salon on their mind:" },
        {
          ul: [
            "**Loyalty cards**: for example, after 6 cuts the next one is free. See the guide to [loyalty cards](lesson:the-tich-diem).",
            "**Reviews**: clients who have had a cut are invited to leave a review, which shows on the home page. See the guide to [Google reviews](lesson:danh-gia-google).",
            "**Shop**: styling wax, shampoo, beard oil. Clients order ahead and pick it up when they come for a cut.",
            "**Offers**: discounts for quiet hours, for example Tuesday mornings.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Build a hair salon website from a ready template",
    lead: "It takes about 30 minutes on a phone.",
    supplies: ["Your current price list", "Before and after photos from clients who agreed", "A photo and the speciality of each stylist"],
    steps: [
      { name: "Choose a template", text: "Hair salons choose Velvet Hair Atelier, barbershops choose Iron & Oak Barbers, then tap Use this template." },
      { name: "Edit the price list", text: "Change the price and length of each service, delete services you do not offer, and use from prices for colour and straightening." },
      { name: "Create combos", text: "Add your most popular combos, with a length equal to the sum of their parts." },
      { name: "Add stylists", text: "Add a photo, name and speciality for each stylist, and assign their services and shifts." },
      { name: "Replace the photos", text: "Replace the colour and straightening photos with before and after photos from your salon." },
      { name: "Make a test booking", text: "Book an appointment with a specific stylist from another phone and check that it shows up in your admin page." },
    ],
  },
  faq: [
    { q: "Is a hair salon website free?", a: "Yes. The website, online booking and appointment management are all free. New websites get a 30-day Pro trial." },
    { q: "How do I list colour prices that depend on hair length?", a: "Enter the lowest price and say in the description that longer hair is quoted in the salon." },
    { q: "Can clients choose their stylist?", a: "Yes. Clients choose their regular stylist or pick “Any available staff”." },
    { q: "Can a barbershop use the hair salon template?", a: "Yes, but the Iron & Oak Barbers template already has beard, shave and combo groups, so you have less to change." },
    { q: "What if my salon does hair as well as lashes and brows?", a: "The Velvet template already has a Brows & Lashes group. Keep it and change the prices to yours." },
    { q: "Does the website show opening hours?", a: "Yes. Opening hours show on the home page and the Contact page, with a clear note saying whether you are open or closed right now." },
  ],
  related: ["web-chon-mau", "web-nail", "nhan-vien"],
};

export default article;
