import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-nail/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-website-with-online-booking",
  lesson: "web-nail",
  category: "website",
  title: "Build a nail salon website with online booking: price list, nail photos, choice of technician and add-on services",
  metaTitle: "Nail salon website with online booking, free",
  metaDescription:
    "How to build a nail salon website from the Pearl Nail Studio template: gel and extension prices, real nail photos, clients pick a technician and book online.",
  keyword: "nail salon website",
  keywords: [
    "build a website for a nail salon",
    "nail salon price list online",
    "book a nail appointment online",
    "nail salon website template",
    "nail salon website with technician choice",
    "manage nail salon appointments",
  ],
  excerpt: "Starting from the Pearl Nail Studio template: sort the price list into groups, add real nail photos, set the length of each service so bookings never overlap, and let clients pick a technician and add nail art when they book.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-tiem-nail-pearl-nail-studio", 1200, 675),
    alt: "The home page of the Pearl Nail Studio nail salon website on a laptop, in soft pink with a manicure photo and a booking button",
  },
  takeaways: [
    "The **Pearl Nail Studio** template comes with 12 services in 3 groups: **Manicure**, **Extensions & Nail Art** and **Pedicure & Spa**. You only change the prices and photos.",
    "Enter the **real length** of each service (gel polish 60 minutes, extensions 120 minutes) so the website only offers times that are truly free.",
    "Clients book a **main service plus add-ons** such as nail art in one appointment and see the total price straight away.",
    "Clients **pick their regular technician** or choose **“Any available staff”** to see more times.",
    "Real photos of nails your salon has done help clients decide faster than anything else. Replace the template photos as soon as you can.",
  ],
  intro: [
    "People looking for a new place to get their nails done usually look at photos first and choose a salon after. They want to know what gel polish costs, what extensions cost, who works there and whether there is a free time, all on their phone. A good nail salon website answers every one of those questions and then lets the client book on their own, with no back and forth by message.",
    "This guide uses the [Pearl Nail Studio](/website) template from the VaraaAi website template library, a nail salon in Saigon, to show each step you need to take for your own salon. If you have not created a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "trang-chu-tiem-nail",
      title: "The home page: say what your salon does in one sentence",
      blocks: [
        { p: "At the top of the template home page there is a small line listing the main services (Gel polish · Extensions · Nail art · Pedicure), a large headline, one sentence of introduction and two buttons: **“Book now”** and **“View all services”**. Below them are the opening hours and the social media links." },
        { img: { ...img("trang-chu-website-tiem-nail"), alt: "The Pearl Nail Studio nail salon home page on a phone with a headline about nails you keep admiring, the Book now button and opening hours (Vietnamese version)", caption: "The template home page on a phone." } },
        { p: "Rewrite the introduction so it has the **name of your area** and **what your salon does best**, for example “A nail salon in the city centre, known for extensions and bridal nail art”. Clients can tell at a glance whether you suit them, and Google also understands where you are and what you do." },
        { p: "Further down, the home page has a strip of service groups you can swipe sideways and a short **service price list**. Each row has a small photo, the name, the length and the price. Clients tap **“View all services”** to open the full price list." },
        { img: { ...img("anh-mau-mong-tren-trang-chu"), alt: "The service price list on the nail salon home page with the Manicure group, gel polish at 250,000 VND and Russian manicure at 320,000 VND", caption: "The short price list on the home page." } },
      ],
    },
    {
      id: "bang-gia-nail",
      title: "The nail price list: groups, prices and service length",
      blocks: [
        { p: "The template sorts services into three groups. This is the way nail clients are used to searching, so keep the groups and only change the names and prices:" },
        {
          table: {
            head: ["Group", "Services in the template", "Length"],
            rows: [
              ["Manicure", "Gel polish, Russian manicure, French polish, chrome nails", "60 to 75 minutes"],
              ["Extensions & Nail Art", "Gel extensions, ombre extensions, minimal nail art, 3D bridal nails", "30 to 150 minutes"],
              ["Pedicure & Spa", "Spa pedicure, gel polish on toes, deep foot care, paraffin hand treatment", "20 to 75 minutes"],
            ],
          },
        },
        { img: { ...img("bang-gia-dich-vu-nail"), alt: "The nail salon Services page with Russian manicure at 320,000 VND, French polish at 280,000 VND and chrome nails at 350,000 VND, each with a photo and a Book button", caption: "The Services page: photo, description, length, price and a Book button." } },
        { p: "In your admin page, under **Services**, tap each service to change its name, description, price, **length** and photos. The description should answer what clients often ask: is cuticle work included, is shaping included, how long does it last. The template, for example, says “Shaping, cuticle care and gel polish in the colour of your choice. Lasts 3 weeks.”" },
        { note: "The length of a service decides which times are free on the website. If extensions really take 2 hours and you enter 60 minutes, the website will take the next client while the technician is still working. Use the time your slowest technician needs.", kind: "warn", title: "Enter the real length" },
        { p: "If you want a few minutes to clean the table between two clients, set a **break after the service** in that service. How to do it is in the guide to [managing services](lesson:dich-vu)." },
      ],
    },
    {
      id: "anh-mau-mong",
      title: "Nail photos: replace the template photos with your own work",
      blocks: [
        { p: "Each service has 2 to 5 photos. When a client taps a service, they see large photos they can swipe through. The template photos look good, but they are not your salon's work. A client who comes in and gets something that does not look like the photo can easily be disappointed." },
        { img: { ...img("nhom-dich-vu-noi-mong-ve-mong"), alt: "Service group 02, Extensions and Nail Art, on the website with gel extensions at 550,000 VND taking 120 minutes", caption: "The Extensions & Nail Art group: where real photos matter most." } },
        {
          ul: [
            "Take the photo right after the set is finished, in daylight or under white light, on a plain background.",
            "Take it close up, so the shape and the cuticle line are easy to see.",
            "For each service, put the clearest photo first, since it becomes the cover photo.",
            "Ask clients before you post photos of their hands.",
          ],
        },
        { p: "Replace the photos in the **Extensions & Nail Art** group first. These are the services clients most often choose from a photo, and they also have the highest prices." },
      ],
    },
    {
      id: "dat-lich-nail",
      title: "How clients book a nail appointment on the website",
      blocks: [
        { p: "On the **Booking** page, clients search or browse services by group and tap a service to pick it. They can pick several services at once: a purple bar at the bottom of the screen says **“2 services selected”** with the total price, and then there is a **“Continue”** button." },
        { img: { ...img("chon-dich-vu-dat-lich-nail"), alt: "The nail salon booking page with gel polish ticked and a bar showing 2 services selected for 350,000 VND with a Continue button", caption: "Step 1: pick one or more services." } },
        { p: "In the next step, the main service is shown at the top and the extra service sits under **“Also booking”**. For example, gel polish at 250,000 VND plus minimal nail art at 100,000 VND makes 350,000 VND in total. The lengths of both are added together, so the technician has enough time." },
        { img: { ...img("dich-vu-kem-them-khi-dat-lich"), alt: "The Your services step with gel polish at 250,000 VND for 60 minutes and the added minimal nail art at 100,000 VND for 30 minutes", caption: "A main service and an add-on in the same appointment." } },
        { p: "Next, the client **chooses a technician**: they tap the photo of the person they know, or **“Any available staff”** to see more times. Then they pick a day on the month calendar and a free time, enter their name and phone number, and tap **“Confirm booking”**." },
        { img: { ...img("chon-ngay-gio-dat-lich-nail"), alt: "The Choose staff step with three options, Any available staff, Linh and Mai, and the date step with the December 2026 calendar", caption: "Choose a technician, then a day. The free times appear right below." } },
        { p: "If the day the client wants is full, they tap **“Join the wait list”**. When someone cancels, the salon knows straight away who is waiting. Clients can also enter a discount code and tap **“Apply”** if the salon is running an offer." },
      ],
    },
    {
      id: "tho-va-gio-lam",
      title: "Nail technicians and working hours",
      blocks: [
        { p: "Each technician has a photo, a name and a list of the services they do. A technician who only does gel polish will not show up when a client chooses extensions. Each technician's working hours decide the free times on the website, so enter every day off and every shift before you send the link to clients." },
        { p: "How to add technicians, assign services and set shifts is in the guides to [staff](lesson:nhan-vien) and [opening hours](lesson:gio-mo-cua). Regular clients often book the same technician again, so a clear, smiling photo of each person helps them find the right one at once." },
        { note: "For long services such as 3D bridal nails (150 minutes), you can ask for a **deposit** so clients do not book and then fail to show up. The deposit is set separately in each service.", kind: "tip", title: "A deposit for long services" },
      ],
    },
    {
      id: "ban-them-cho-tiem-nail",
      title: "Sell more: products, gift cards and offers",
      blocks: [
        {
          ul: [
            "**Shop**: cuticle oil, hand cream, nail file sets to take home. Clients order on the website and pick up when they come in for their nails. See the guide to [products and orders](lesson:san-pham-don-hang).",
            "**Gift cards**: clients buy them for friends for Women's Day, birthdays and Lunar New Year. See the guide to [gift cards for salons](lesson:the-qua-tang-salon).",
            "**Offers**: for example 15% off gel polish on toes on weekdays. Offers have a countdown timer and hide themselves when they end.",
            "**Loyalty cards**: for example, after 5 visits the client gets 1 gel polish free. See the guide to [loyalty cards](lesson:the-tich-diem).",
          ],
        },
        { p: "All of these are already in the template. If your salon does not sell products, hide all of them and the Shop page disappears from the menu by itself." },
      ],
    },
  ],
  howTo: {
    title: "Turn the Pearl Nail Studio template into your salon's website",
    lead: "You can do it on a phone. It takes about 30 minutes.",
    supplies: ["Your salon's current price list", "5 to 10 photos of real nails", "A photo of each technician", "Each technician's working hours"],
    steps: [
      { name: "Create a website from the template", text: "In the website library, choose Pearl Nail Studio, tap Use this template and enter your salon name." },
      { name: "Edit the home page", text: "Tap Edit website, rewrite the introduction with the name of your area, and change the phone number and address." },
      { name: "Edit the price list", text: "Under Services, change the price and length of each service and delete services your salon does not offer." },
      { name: "Replace the photos", text: "Replace the photos in the Extensions & Nail Art group first, then the other groups." },
      { name: "Add technicians and hours", text: "Add each technician, assign the services they do, and enter their shifts and days off." },
      { name: "Make a test booking", text: "Book gel polish with nail art from another phone and check that the appointment shows up in your admin page." },
    ],
  },
  faq: [
    { q: "Does a nail salon website cost anything?", a: "The website, online booking, the shop and gift cards are all free. New websites get a 30-day Pro trial." },
    { q: "Can clients choose their technician?", a: "Yes. Clients tap a technician's photo, or choose “Any available staff” to see more times." },
    { q: "How does a client book both a manicure and a pedicure?", a: "They pick several services in one booking. The website adds up the prices and the lengths, so the technician has enough time." },
    { q: "Do I have to use the template photos?", a: "No. The template photos are only there so the website looks good from day one. Replace them with photos of your own work as soon as you can." },
    { q: "What if the price on the website is different from the price in the salon?", a: "Clients will ask about it when they pay. Every time you change a price in the salon, change it under Services too, and the website updates at once." },
    { q: "Is the website available in English for foreign clients?", a: "Yes. Clients tap the language button at the top to read it in English or Finnish." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "dat-lich-online"],
};

export default article;
