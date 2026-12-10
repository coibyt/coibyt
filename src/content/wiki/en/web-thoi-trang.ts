import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-thoi-trang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "fashion-bridal-and-tailor-website",
  lesson: "web-thoi-trang",
  category: "website",
  title: "Build a website for a jewellery shop, bridal boutique or tailor: an online shop, gown fittings and measurement appointments",
  metaTitle: "Fashion, bridal and tailor website with shop and booking",
  metaDescription:
    "How to build a fashion website from a free template: an online shop for jewellery and accessories, bridal gown fitting appointments and tailor measurements.",
  keyword: "fashion website",
  keywords: [
    "jewellery shop website",
    "accessories online shop",
    "bridal boutique website",
    "book a wedding dress fitting online",
    "tailor website",
    "order online and collect in store",
  ],
  excerpt: "Three templates for fashion: Aurum Accessories (jewellery and hair accessories), Maison Blanche Bridal (wedding gowns and suits) and Thread & Needle Tailors (made to measure). How to set up the shop, take orders and open fitting appointments.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-ao-cuoi-maison-blanche", 1200, 675),
    alt: "The Maison Blanche Bridal home page on a laptop with a large headline, a photo of a fitting room with a chandelier and a fitting booking button",
  },
  takeaways: [
    "There are templates for **jewellery and accessory shops**, **bridal boutiques** and **tailors**. All three have an online shop and booking.",
    "The **Shop** menu only appears once you have added products under **Products**.",
    "Customers order and collect in store. They choose **Pay at the salon**, **Bank transfer** or **Talk to the salon**. The site does not take card payments online.",
    "Fill in **Regular price (when on sale)** and customers see the old price struck through with a percentage badge.",
    "Gown fittings and suit measurements are normal appointments: the customer picks a person, a date and a time.",
  ],
  intro: [
    "People buying jewellery, choosing a wedding gown or ordering a suit want a good look before they decide. A good fashion website shows clear photos and prices, then makes the next step easy: add to the bag, or book a fitting. You get the orders and appointments on your phone instead of answering the same price questions one message at a time.",
    "This guide uses three templates from the VaraaAi [website template](/website) library: Aurum Accessories in Da Nang, Maison Blanche Bridal in Hanoi and Thread & Needle Tailors in Hoi An. The prices in the templates are demo examples in VND, so replace them with your own. If you do not have a website yet, start with [choosing a free website template](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "chon-mau-thoi-trang",
      title: "Pick a template for the way you sell",
      blocks: [
        { p: "The templates differ in what the customer does first. An accessory shop mainly sells products, with a few services on the side. A bridal boutique or a tailor is the other way round: the customer has to come in for a fitting, and the products are extras." },
        {
          table: {
            head: ["Template", "Best for", "Included"],
            rows: [
              ["Aurum Accessories", "Jewellery, hair accessories, bags, gifts", "12 products, ear piercing, ring resizing, repairs"],
              ["Maison Blanche Bridal", "Bridal gowns and wedding suits", "Gown fittings, design consultations, suit measurements, 6 bridal accessories"],
              ["Thread & Needle Tailors", "Tailors and alterations", "Suit measurements, shirts, dresses and ao dai, alterations, 6 accessories"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-phu-kien-trang-suc"), alt: "The Aurum Accessories home page on a phone with a headline about small details and big style, a shop button and an ear piercing booking button", caption: "Aurum Accessories: the first button leads into the shop." } },
        { p: "On the Aurum home page the main button goes to the shop and the second one books ear piercing. Change the home page text to whatever your customers ask about most." },
      ],
    },
    {
      id: "cua-hang-online",
      title: "Accessory shops: set up the online shop",
      blocks: [
        { p: "Open **Products** in your dashboard and tap **Add product**. Each product has:" },
        {
          ul: [
            "**Photos**: up to 8, and the first one is the cover. Shoot on a plain background in good light, and add one photo of the piece being worn so the size is clear.",
            "**Product name**, **Brand** and **Description**: material, size and care. For jewellery, say whether it is plated or solid gold and whether it is nickel free.",
            "**Group**: each group is a section of the shop. Aurum uses jewellery, hair accessories, and bags and gifts.",
            "**Price** and **Regular price (when on sale)**. With a regular price, customers see it struck through next to a discount badge.",
            "**Featured**: pins the product to **Customer favourites** at the top of the shop.",
            "**Sold out** (still shown but cannot be ordered) and **Hide from shop** (only you see it).",
          ],
        },
        { img: { ...img("cua-hang-online-phu-kien-trang-suc"), alt: "The Aurum Accessories online shop on a phone with a search box, filters for all products, on sale and jewellery, and a row of featured products", caption: "Search, group filters and featured products." } },
        { p: "Customers filter by group, look at what is on sale or sort by price. In the demo, the layered necklace sells for 750,000 VND instead of 890,000, and the Aurum gift set for 990,000 instead of 1,130,000, so both carry a discount badge on the product card." },
        { img: { ...img("trang-san-pham-day-chuyen-giam-gia"), alt: "A product page for a layered necklace with a price of 750,000 dong, the old price struck through, a saving badge and an add to bag button", caption: "The product page shows the price, the saving, the quantity and the add button." } },
        { note: "Gift sales peak around Valentine's Day, Women's Day and Christmas. Make a gift group in advance and feature a few gift sets about two weeks before.", kind: "tip", title: "Gift season" },
      ],
    },
    {
      id: "khach-dat-hang",
      title: "How customers order and pay",
      blocks: [
        { p: "This is what shop owners ask about most, so here is exactly what the site does:" },
        {
          ol: [
            "The customer taps **Add to bag** or **Buy now** and opens the bag.",
            "The bag says the order is collected at your shop. The customer taps **Continue to checkout**. If they are not signed in, they see **Sign in to order**.",
            "They choose how to pay: **Pay at the salon** (cash or card on collection), **Bank transfer**, or **Talk to the salon** (agree over chat).",
            "They can add a **Note for the salon**, such as when they will come by, and tap **Place order**.",
          ],
        },
        { img: { ...img("gio-hang-nhan-tai-tiem"), alt: "The shopping bag on the Aurum Accessories site with one necklace at 750,000 dong, three checkout steps and a sign in to order button", caption: "The bag has three steps, and customers sign in before ordering." } },
        {
          ul: [
            "The site **does not charge cards online**. You get paid when the customer pays in store or by bank transfer, and you check it yourself.",
            "To accept transfers, go to **Settings** and fill in the **Receive bank transfer payments** card. Customers see your account details right after ordering. Without them, bank transfer cannot be chosen.",
            "Collection in store is the default, and there is no delivery address field. If you deliver, say so in the product description and ask customers to put their address in the note, or agree on it in chat.",
            "Orders appear under **Product orders**. Orders where the customer chose to talk land in **To confirm**; pay in store and bank transfer orders land in **Confirmed**. Mark them **Completed** when collected.",
          ],
        },
        { note: "Some checkout labels say “salon”, as in Pay at the salon. Customers still read it as paying at your shop.", kind: "info" },
        { note: "The demo templates are for looking only and do not take real orders. Ordering on a demo shows a message saying it is a demo. Real orders come in once you use the template for your own shop.", kind: "warn" },
      ],
    },
    {
      id: "tiem-ao-cuoi",
      title: "Bridal boutiques: private gown fittings",
      blocks: [
        { img: { ...img("trang-chu-website-ao-cuoi"), alt: "The Maison Blanche Bridal home page on a phone with a line about wedding gowns and suits in Hanoi, a large headline and a fitting booking button", caption: "The Maison Blanche Bridal template." } },
        { p: "A bride usually comes with her mother, sisters or best friend and wants a quiet slot of her own, so the fitting button sits right at the top. The services are split into the bride and the groom:" },
        {
          table: {
            head: ["Service", "Price", "Time"],
            rows: [
              ["Wedding gown fitting", "0", "90 min"],
              ["Custom gown design consultation", "1,000,000", "60 min"],
              ["Fitting and alterations", "500,000", "60 min"],
              ["Accessory styling", "300,000", "45 min"],
              ["Suit measurement (groom)", "0", "60 min"],
              ["Suit fitting (groom)", "400,000", "45 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-hen-thu-vay-cuoi"), alt: "The Maison Blanche Bridal price list with groups for the bride and the groom, a gown fitting at 0 dong for 90 minutes and a design consultation at 1,000,000 dong", caption: "The free fitting has a price of 0; say it is free in the description." } },
        { p: "The first fitting is often free, so set the price to 0 and write what is included in the description, for example a private room, champagne and up to five gowns. Give it enough time, 90 minutes works, so the next bride is not kept waiting." },
        { p: "The bride picks the service, taps **Continue**, then under **Choose staff** picks the designer, a stylist or **Any available staff**. She chooses a date and time and taps **Confirm booking**." },
        { img: { ...img("chon-stylist-hen-thu-vay"), alt: "The choose staff step when booking a gown fitting, with any available staff, the designer and a stylist, and a December calendar below", caption: "The bride picks the designer or stylist she wants." } },
        { p: "Sell veils, tiaras and shoes in the shop. The demo has a long veil at 3,500,000, a crystal tiara at 2,200,000 and satin wedding shoes at 1,600,000. Brides browse at home and arrive at the fitting knowing what they like." },
      ],
    },
    {
      id: "tiem-may-do",
      title: "Tailors: measurement and fitting appointments",
      blocks: [
        { img: { ...img("trang-chu-website-tiem-may-do"), alt: "The Thread & Needle Tailors home page with a large title, a line about clothes made for one person and a book a measurement button", caption: "The Thread & Needle Tailors template in Hoi An." } },
        { p: "A tailor needs customers to come in on time to be measured and come back to try things on. The template has two groups, made to measure and alterations:" },
        {
          table: {
            head: ["Service", "Price", "Time"],
            rows: [
              ["Suit consultation and measurement", "0", "60 min"],
              ["Suit fitting", "0", "45 min"],
              ["Made-to-measure shirt", "450,000", "30 min"],
              ["Dress or ao dai", "1,200,000", "60 min"],
              ["Trouser hemming", "80,000", "20 min"],
              ["Jacket alteration", "250,000", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-may-do-sua-do"), alt: "The Thread & Needle Tailors price list with a suit measurement and a suit fitting at 0 dong and a made-to-measure shirt at 450,000 dong", caption: "Tailoring and alteration prices, each with a photo and a time." } },
        {
          ul: [
            "Suit prices depend on the fabric, so keep the measurement at 0 and write “price depends on fabric” in the description.",
            "The time is how long the customer spends in the shop, not how long sewing takes. Put the sewing time on the home page or in the description, for example ready in 48 hours.",
            "Add your tailors under **Staff**: the head tailor, a ladies' tailor and the fitting assistant.",
            "Visitors in Hoi An only stay a few days. The site has a language switch at the top, and an English name in each service description helps them book a measurement on day one.",
          ],
        },
        { p: "Small alterations such as hemming take 20 minutes and can be booked together with a measurement. Selling ties and pocket squares in the shop works the same way as for the accessory shop above." },
      ],
    },
    {
      id: "giu-khach-thoi-trang",
      title: "Bring customers back",
      blocks: [
        {
          ul: [
            "Gift cards for a service, such as a design consultation or a made-to-measure shirt. The QR code is checked in store.",
            "Discount codes and offers with a countdown for the wedding season or gift season.",
            "A loyalty card for regular alteration customers.",
            "Reminder emails 24 hours and 2 hours before a fitting, so no one forgets.",
            "Signed-in customers can tap **Write a review** on a product page. Real reviews help new customers trust an online jewellery shop.",
          ],
        },
        { p: "How to set these up is in [website template features](lesson:web-tinh-nang). If you also do wedding photography or styling workshops, see the [photo studio and workshop website](lesson:web-studio) guide." },
      ],
    },
  ],
  howTo: {
    title: "Open an online shop and fitting bookings for a fashion business",
    lead: "About 45 minutes if your product photos are ready.",
    supplies: ["Product photos on a plain background", "Prices for fittings, measurements and alterations", "Your bank account details"],
    steps: [
      { name: "Create the site from a template", text: "Pick Aurum, Maison Blanche or Thread & Needle and tap Use this template." },
      { name: "Add products", text: "Under Products, make groups and add photos, prices and descriptions. Feature a few pieces." },
      { name: "Add bank transfer details", text: "In Settings, fill in Receive bank transfer payments so customers can pay by transfer." },
      { name: "Edit the services", text: "Give gown fittings and suit measurements enough time. Set free sessions to 0 and say so in the description." },
      { name: "Add staff", text: "Add your designer, stylists and tailors with photos and shifts." },
      { name: "Test it", text: "From another phone, place a test order and book a fitting, then check Product orders and your calendar." },
    ],
  },
  faq: [
    { q: "Is the fashion website free?", a: "Yes. The website, the online shop and booking are free. New websites get a 30-day Pro trial." },
    { q: "Can customers pay by card online?", a: "No. They pay in store on collection, by bank transfer to the account you set up, or agree on payment with you over chat." },
    { q: "Can I deliver orders?", a: "Collection in store is the default and there is no address field. If you deliver, customers write their address in the note or arrange it with you in chat." },
    { q: "What happens when something sells out?", a: "Mark it Sold out. It stays visible but cannot be ordered, and customers see a button to contact you." },
    { q: "How do I show a free fitting?", a: "Set the price to 0 and write in the description that it is free and what is included." },
    { q: "I only do tailoring and sell no products. Is that fine?", a: "Yes. Just do not add products. The Shop menu only appears when you have products." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-studio"],
};

export default article;
