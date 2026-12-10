import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 1200, h = 750) => ({ src: `/wiki/web-tinh-nang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "website-template-features-booking-shop-offers",
  lesson: "web-tinh-nang",
  category: "website",
  title: "What a website template can do: online booking, a service menu, a shop, offers and chat with clients",
  metaTitle: "Website template features: booking, shop and offers",
  metaDescription:
    "Every VaraaAi website template has online booking, a priced service menu, a product shop, offer pages with a countdown and chat. See each page and its use.",
  keyword: "website template features",
  keywords: [
    "website with online booking",
    "online shop for a small business",
    "offer page with a countdown timer",
    "service price list on a website",
    "beauty salon website on a phone",
  ],
  excerpt: "Seven pages come with every template: home, services, offers, shop, booking, about and contact. This guide goes through each page, what clients see and where you manage it.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("trang-chu-website-mau-flutter-lash", 1200, 750),
    alt: "The home page of the Flutter Lash Studio website template with a large headline, a lash extension photo and a pink booking button",
  },
  takeaways: [
    "Every website template has **7 pages**: Home, Services, Offers, Shop, Booking, About and Contact.",
    "Clients **book 24/7**: they pick the service, the specialist, the day and a free time. New bookings show up in your dashboard right away.",
    "The **shop** has a cart and orders, and the **offers page** has sale prices and a countdown timer.",
    "The website adjusts itself to look good on phones, and the **Book** button always stays at the bottom of the screen.",
    "You edit every word, photo and price yourself. No web designer needed.",
  ],
  intro: [
    "Before they pick a template, many owners want to know what a website can do for them besides introducing the business. This guide explains each of the website template features VaraaAi includes: what clients see, where they tap, and where their orders and bookings end up so you can handle them.",
    "The screenshots come from the Flutter Lash Studio template, a sample lash studio in Hanoi. Templates for other industries have different colours, photos and services, but the pages and the way you use them are exactly the same.",
  ],
  sections: [
    {
      id: "trang-chu",
      title: "The home page: the first impression and the way into every page",
      blocks: [
        { p: "The home page is where clients arrive first, from Google, Facebook or a link you sent them. At the top there is a large headline, one line of introduction, a photo of your business and two buttons: **book** and **see all services**. Below that are your opening hours and buttons for Instagram, TikTok and Facebook." },
        { p: "As they scroll down, clients see your featured service groups, photos of the space, the team, reviews from past clients, current offers and a map with directions. The bar at the top links to all seven pages, so clients never get lost." },
        { img: { ...img("website-mau-tren-dien-thoai", 540, 1169), alt: "The Flutter Lash Studio website template on a phone with the headline, a lash booking button and a fixed Book button at the bottom of the screen", caption: "On a phone, the Book button always sits at the bottom of the screen." } },
        { note: "Your headline should say clearly what you do and where, for example “Natural lash extensions in Cau Giay”. That line helps clients understand at once and helps Google place your business in the right searches.", kind: "tip", title: "Write the headline for clients and Google" },
      ],
    },
    {
      id: "trang-dich-vu",
      title: "The services page: a clear price list with a book button for each service",
      blocks: [
        { p: "The Services page sorts your services into groups, for example Lash extensions, Lash lifts and Brows. Each service has a photo, a name, a one-line description, the **duration** and the **price**. The **“Book”** button next to it takes the client straight to choosing a time, with that service already selected." },
        { img: { ...img("bang-dich-vu-kem-gia-website-mau"), alt: "The services page of a website template with the Lash extensions group, each service with a photo, description, a duration of 90 to 120 minutes, a price and a Book button", caption: "Each service has a photo, description, duration, price and its own book button." } },
        { p: "Each service can have 2 to 5 photos. Clients tap a service to see the photos large and read a longer description. You change prices, durations and photos, and add or delete services, under **Services** in your dashboard. Changes show on the website as soon as you save." },
      ],
    },
    {
      id: "dat-lich-online",
      title: "Online booking: clients pick their own time, you stop answering messages",
      blocks: [
        { p: "This is the most important feature. On the **Booking** page, clients go through four steps:" },
        {
          ol: [
            "Choose one or more services, and add extra services to the same appointment if they want.",
            "Choose a specialist, or leave it on anyone available.",
            "Choose a day and a free time. Times that are already taken or outside your opening hours do not appear.",
            "Enter a name, phone number and a note, then confirm. Depending on your settings, the client pays at the salon, by bank transfer or with a deposit online.",
          ],
        },
        { img: { ...img("dat-lich-online-tren-website-mau"), alt: "The booking page of a website template with a list of lash services, prices and a black Book button for each service", caption: "The first step of the booking page: choosing a service." } },
        { p: "New bookings appear right away in your dashboard and in your VaraaAi app. Clients get a confirmation message and a reminder before the appointment, so fewer people forget. If they want to change or cancel, they do it themselves from the link in the confirmation, within the time limit you set." },
        { note: "The website only shows free times based on your opening hours and each staff member's working schedule. Enter the correct working hours before you send the link to clients, or someone may book a time when you are closed.", kind: "warn", title: "Enter working hours first" },
        { p: "Setting working hours, breaks between clients and deposits is covered in the guide to [online booking for salons](lesson:dat-lich-online)." },
      ],
    },
    {
      id: "cua-hang",
      title: "The product shop: sell more without a separate online store",
      blocks: [
        { p: "The **Shop** page shows the products you sell: serums, oils, home care kits. It has a search box, sorting, filters by group and an **“On sale”** label. Clients tap the cart icon to add a product, then place the order and choose to pick it up at the salon or have it delivered." },
        { img: { ...img("cua-hang-san-pham-website-mau"), alt: "The shop page of a website template with a product search box, filters and three lash care products with prices and cart buttons", caption: "The shop has search, filters and a cart." } },
        { p: "New orders appear under **Orders** in your dashboard, with the client's name, phone number and how they want to receive the goods. Adding products and handling orders is covered in the guide to [products and orders](lesson:san-pham-don-hang). Gift cards can be sold on the website too." },
      ],
    },
    {
      id: "trang-uu-dai",
      title: "The offers page: limited-time prices and a countdown timer",
      blocks: [
        { p: "Each offer is a card with a photo, the discount percentage, the old price crossed out, the new price and a **countdown timer** to when it ends. Clients tap the offer to read the terms and book at the offer price right away." },
        { img: { ...img("trang-uu-dai-website-mau"), alt: "The offers page of a website template with two cards, a lash lift at 15 percent off and volume lashes at 20 percent off, showing old price, new price and a countdown", caption: "Offers show the old price, the new price and the time left." } },
        { p: "Each offer has its own link, which works well for Facebook ads or for sending to past clients. When an offer ends, it hides itself from the website, so you do not have to remember to switch it off." },
      ],
    },
    {
      id: "gioi-thieu-lien-he",
      title: "About, contact, reviews and chat",
      blocks: [
        {
          ul: [
            "**About**: the story of your business, the team with a photo and specialty for each person, and photos of the space.",
            "**Contact**: address, map, opening hours, a phone number clients can tap to call, and your social media.",
            "**Reviews**: clients who have had a service are invited to leave a review, and reviews show on the home page.",
            "**Chat button**: the round button in the bottom right corner. Clients send questions, and the messages arrive in your dashboard. The Pro plan adds an AI chat that answers questions about prices and free times and books for clients even when you are busy.",
            "**Three languages**: foreign clients can switch to English or Finnish.",
          ],
        },
        { p: "The website is also set up for Google: every page has its own title and description, photos have captions, and your business details are written in a way Google can read. You do not need to install anything extra." },
      ],
    },
    {
      id: "quan-ly-o-dau",
      title: "Where you manage everything",
      blocks: [
        { p: "When you are signed in and open your website, the owner bar appears at the top. From there you can go to:" },
        {
          table: {
            head: ["What you want to do", "Where to go"],
            rows: [
              ["Change text and photos on the website", "The “Edit website” button, then tap anything with a gold outline"],
              ["Change the home page layout or colour set", "Dashboard, Website design"],
              ["Add services or change prices", "Dashboard, Services"],
              ["See and arrange appointments", "Dashboard, Appointments, or the VaraaAi app"],
              ["Add products and handle orders", "Dashboard, Products and Orders"],
              ["Create offers", "Dashboard, Offers"],
            ],
          },
        },
        { p: "If you do not have a website yet, the guide to [free website templates](lesson:web-chon-mau) shows how to create one in 5 minutes. Changing the layout and colours is covered in the guide to [building a salon website](lesson:website-salon)." },
      ],
    },
  ],
  howTo: {
    title: "Check your website before you send the link to clients",
    lead: "Do this once after creating your website. It takes about 10 minutes.",
    steps: [
      { name: "Open the home page on a phone", text: "Check that the business name, headline, header photo and phone number are yours." },
      { name: "Check the Services page", text: "Make sure prices and durations are right, and delete services you do not offer." },
      { name: "Make a test booking", text: "Book an appointment from another phone, then check that it appears in your dashboard." },
      { name: "Look at the Shop and Offers", text: "Hide the template's products and offers that you do not sell." },
      { name: "Send the link to clients", text: "Paste the link on Facebook, Zalo and Google Maps, and print a QR code for the front desk." },
    ],
  },
  faq: [
    { q: "Do clients need to download an app to book?", a: "No. Clients book right on the website in their phone's browser. They only enter a name and phone number." },
    { q: "Can I turn off the Shop or Offers page?", a: "Yes. If you do not sell products, hide all of them and the page will not show in the menu." },
    { q: "Can clients pay a deposit online?", a: "Yes, depending on your payment settings. You choose whether clients pay at the salon, by bank transfer or with a deposit in advance." },
    { q: "Can foreign clients read the website?", a: "Yes. The website is in Vietnamese, English and Finnish, and clients switch with the language button at the top." },
    { q: "Will I know when a new booking comes in?", a: "Yes. New bookings appear right away in your dashboard and the VaraaAi app, with a notification on your phone if you turn it on." },
  ],
  related: ["web-chon-mau", "dat-lich-online", "san-pham-don-hang"],
};

export default article;
