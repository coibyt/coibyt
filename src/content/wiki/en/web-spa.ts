import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-spa/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "spa-and-massage-website",
  lesson: "web-spa",
  category: "website",
  title: "Build a website for a spa, massage or head spa: treatment prices, skincare products, offers and online booking",
  metaTitle: "Spa and massage website with free online booking",
  metaDescription:
    "How to build a spa or massage website from the Lumiere Spa and Kumo Head Spa templates: treatment prices, skincare, a product shop, gift cards and booking.",
  keyword: "spa website",
  keywords: [
    "massage website",
    "head spa website",
    "spa price list online",
    "book a spa appointment online",
    "sell skincare on a spa website",
    "spa gift cards",
  ],
  excerpt: "Three templates for spas: Lumiere Spa & Skin (massage, skincare, make-up), Kumo Head Spa (Japanese-style head spa) and Sen Vang Massage (Thai and Vietnamese massage). How to write treatment prices, sell skincare, offer gift cards and fill quiet hours.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-spa-lumiere-ha-noi", 1200, 675),
    alt: "The home page of the Lumiere Spa and Skin Hanoi website on a laptop in soft pink, with a relaxing client photo and a booking button",
  },
  takeaways: [
    "There are three spa templates: **Lumiere Spa & Skin** (massage, skincare, make-up), **Kumo Head Spa** (head spa and scalp care) and **Sen Vang Massage** (Thai and Vietnamese massage).",
    "Spa clients are buying **a feeling of calm**. Photos of the space, a step-by-step description of each treatment and a clear length matter more than advertising words.",
    "Enter the **real length** of each treatment, plus time to reset the room, so rooms and therapists are never double booked.",
    "A **skincare shop** and **gift cards** are already in the templates, and they suit spas very well.",
    "**Offers with a countdown timer** help fill quiet daytime hours.",
  ],
  intro: [
    "People looking for a spa are often tired and want to be looked after. They choose a place with a pleasant space, clear treatments and a time they can book right away, without sending a message and waiting for a reply. A good spa website gives clients that feeling from the first page, then lets them choose their own treatment, therapist and time.",
    "This guide uses the spa templates in the VaraaAi [website template](/website) library, mainly Lumiere Spa & Skin in Hanoi and Kumo Head Spa in Da Nang. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-spa",
      title: "Choose the right spa template",
      blocks: [
        {
          table: {
            head: ["Template", "Best for", "Service groups"],
            rows: [
              ["Lumiere Spa & Skin", "Spas, skincare studios, spas that also do make-up", "Spa & Massage; Facials; Make-up"],
              ["Kumo Head Spa", "Head spas and scalp care", "Head Spa; Scalp Care; Body Relaxation"],
              ["Sen Vang Massage", "Thai massage, Vietnamese massage and acupressure", "Thai Massage; Vietnamese Massage; Foot & Couples Massage"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-spa"), alt: "The Lumiere spa home page on a phone with a headline about one gentle, glowing hour just for you and a Book now button", caption: "The Lumiere Spa & Skin template: soft, with plenty of white space." } },
        { img: { ...img("trang-chu-website-goi-dau-duong-sinh"), alt: "The Kumo Head Spa home page with a large photo of a client lying down having her hair washed under running water, in green tones", caption: "The Kumo Head Spa template for head spas." } },
        { p: "A business that offers both head spa and massage can use Kumo and add a massage group, or use Lumiere and add a head spa group. Choose the template that has your main services, and add the rest later." },
      ],
    },
    {
      id: "bang-gia-lieu-trinh",
      title: "Treatment prices: name, length, price and a step-by-step description",
      blocks: [
        { p: "The Lumiere template has a full body relaxing massage at 450,000 VND for 60 minutes, an aromatherapy oil massage at 500,000 VND, a hot stone massage at 750,000 VND for 75 minutes and a hydrating facial at 550,000 VND for 60 minutes. The Kumo template has its signature head spa at 199,000 VND for 60 minutes and a flowing water head spa at 259,000 VND for 75 minutes. Change these numbers to your own prices under **Services**." },
        { img: { ...img("bang-gia-massage-cham-soc-da"), alt: "The spa price list on the website with a full body relaxing massage at 450,000 VND, aromatherapy massage at 500,000 VND, hot stone massage at 750,000 VND and a Book button", caption: "The Spa & Massage group in the Lumiere template." } },
        { p: "The treatment description is what sets one spa apart from another. Keep it short, in the order the client will experience it:" },
        {
          ol: [
            "Herbal foot soak and a welcome tea.",
            "Back, shoulder and neck massage with lemongrass oil.",
            "Leg and arm massage.",
            "Hot towels and 10 minutes of rest with ginger tea.",
          ],
        },
        { p: "Clients who read it can picture the visit, and they understand why it takes as long as it does." },
        { note: "The room needs cleaning and fresh towels between two clients. Set a **break after the service** of about 10 to 15 minutes, and the website will leave that time free on its own. How to do it is in the guide to [managing services](lesson:dich-vu).", kind: "warn", title: "Do not forget the time to reset the room" },
        { p: "For treatments for two people, such as a couples massage, say clearly in the description that the price is for two clients and needs two therapists at the same time. For long or expensive treatments, turn on a **deposit** so the booking is more certain." },
      ],
    },
    {
      id: "my-pham-spa",
      title: "Sell skincare and home care products",
      blocks: [
        { p: "Clients who have just had a facial often want to buy the products the spa used. The **Shop** page in the Lumiere template already has massage oil, vitamin C serum, lip colour and gift boxes, sorted into groups, with a search, an **On sale** label and a shopping cart." },
        { img: { ...img("cua-hang-my-pham-spa"), alt: "The Lumiere spa shop page with a Therapist's picks section including massage oil at 420,000 VND and Vitamin C serum at 650,000 VND", caption: "The skincare shop: clients order online and pick up in the spa or get it delivered." } },
        { p: "Only list products your spa really sells, with real photos and correct prices. The description should say which skin type the product suits and how to use it. New orders show up in your admin page, and how to handle them is in the guide to [products and orders](lesson:san-pham-don-hang)." },
      ],
    },
    {
      id: "qua-tang-uu-dai",
      title: "Gift cards and offers for quiet hours",
      blocks: [
        { p: "A spa visit is one of the most popular gifts for Women's Day, birthdays and Lunar New Year. A **gift card** is linked to a treatment, with a percentage discount, a number of days it is valid and a number of uses. The card is a picture with a QR code sent by email, and the spa checks the code when the client arrives. How to turn on and sell gift cards is in the guide to [gift cards for salons](lesson:the-qua-tang-salon)." },
        { p: "Spas are often quiet on weekday mornings and busy at weekends. The **Offers** page helps fill quiet hours: each offer has a photo, a percentage off, the old price crossed out, the new price and a countdown timer." },
        { img: { ...img("uu-dai-spa-co-dong-ho-dem-nguoc"), alt: "An offer card for an aromatherapy massage at 20 percent off, 400,000 VND instead of 500,000 VND, with a countdown of the time left", caption: "An offer with the new price, the old price and the time left." } },
        { p: "Each offer has its own link to send on Zalo or Facebook, or to use in an ad. When it ends, the offer hides itself from the website." },
      ],
    },
    {
      id: "chuyen-vien-va-dat-lich",
      title: "Therapists, working hours and how clients book",
      blocks: [
        { p: "Clients book a spa the same way as in other businesses: they pick one or more treatments, choose a therapist or **“Any available staff”**, pick a day and a time, enter their name and phone number, and confirm. The steps are shown with screenshots in the guide to the [nail salon website](lesson:web-nail)." },
        {
          ul: [
            "Assign the right treatments to each therapist. Someone who only does massage will not show up when a client chooses a facial.",
            "Enter each person's shifts and days off, and the website only offers times when someone is working. See the guide to [staff](lesson:nhan-vien).",
            "Notes from the client, such as a sore shoulder or a pregnancy, show in the appointment so the therapist can prepare.",
            "Clients get a confirmation message and a reminder before their appointment.",
          ],
        },
        { note: "For pregnancy massage, deep acupressure or facials with extractions, write in the description when a client should ask their doctor first. Clients trust a spa more when they see it is careful.", kind: "info", title: "Add health notes" },
      ],
    },
  ],
  howTo: {
    title: "Build a spa website from a ready template",
    lead: "It takes about 30 to 45 minutes.",
    supplies: ["A list of treatments with prices and lengths", "Photos of your spa space", "A list of the skincare products you sell"],
    steps: [
      { name: "Choose a template", text: "Choose Lumiere Spa & Skin, Kumo Head Spa or Sen Vang Massage based on your main services, then tap Use this template." },
      { name: "Edit the treatments", text: "Change the name, price and length, and write a step-by-step description for each treatment." },
      { name: "Set time to reset the room", text: "Add a break of 10 to 15 minutes after each treatment." },
      { name: "Replace the photos", text: "Replace the header photo and treatment photos with photos of your real spa rooms." },
      { name: "Add products and gift cards", text: "Put the skincare you sell in the Shop and turn on gift cards." },
      { name: "Create an offer", text: "Create an offer for quiet hours and send the link to past clients." },
    ],
  },
  faq: [
    { q: "Is a spa website free?", a: "Yes. The website, online booking, the shop and gift cards are all free. New websites get a 30-day Pro trial." },
    { q: "Which template should a head spa use?", a: "The Kumo Head Spa template. It already has head spa, scalp care and body relaxation groups." },
    { q: "How do I stop two clients being booked into the same room?", a: "Enter the real length of each treatment, set time to reset the room, and assign treatments to the right therapists according to their shifts." },
    { q: "Can a spa sell a package of several sessions?", a: "Yes. Create a gift card for that treatment with a number of uses, for example 5 uses within 90 days. Each time the client comes, the spa checks the code on the card." },
    { q: "Can foreign clients book?", a: "Yes. The website is available in English and Finnish. Clients tap the language button at the top." },
    { q: "Do I have to turn off an offer when it ends?", a: "No. The offer hides itself from the website when its time runs out." },
  ],
  related: ["web-chon-mau", "web-nail", "the-qua-tang-salon"],
};

export default article;
