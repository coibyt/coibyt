import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-studio/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "photo-studio-workshop-and-consulting-website",
  lesson: "web-studio",
  category: "website",
  title: "A website for your photo studio, pottery or candle workshop, or study abroad consultancy: shoot packages with deposits, classes with limited places, a first consultation",
  metaTitle: "Photo studio website, workshops and consulting",
  metaDescription:
    "Build a photo studio, pottery or candle workshop, or study abroad consulting site from a template: shoot packages with deposits and classes with limited places.",
  keyword: "photo studio website",
  keywords: [
    "pottery workshop website",
    "book a photo shoot online",
    "study abroad consultant website",
    "candle making class booking",
    "studio rental booking",
    "online consultation booking",
  ],
  excerpt: "Three templates for studios, craft workshops and consultants: Lumen Photo Studio, Clay & Wick Workshop and Nordic Pathway Study & Visa. How to set up shoot packages, take deposits, run workshops with limited places and book first consultations.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-studio-anh-lumen", 1200, 675),
    alt: "The Lumen Photo Studio home page on a computer, with a dark background, a large headline, a photographer at work and a button to book a shoot",
  },
  takeaways: [
    "There are templates for **photo studios**, **craft workshops** (pottery, candles, flowers, painting, baking) and **consultants** (study abroad, visas, residence permits).",
    "A photo studio sells **shoot packages** with a clear price, length and number of edited photos. Larger packages should carry a **Deposit**.",
    "Workshops on a fixed timetable work best with **Group classes**: each session has a set number of places and a **waitlist** when it is full.",
    "A consultancy should offer a low-priced or free **first consultation**. It is the door to the expensive packages.",
    "Prints, albums, candles, mugs and guidebooks go on the **Shop** page, which only appears once you add products.",
  ],
  intro: [
    "People looking at a photo studio website, a pottery class or a study abroad consultant are usually comparing a few places at once. They want three answers fast: what it costs, what is included and which days are free. The site that answers all three with a booking button gets the client. The one that says \"message us for prices\" usually gets skipped.",
    "This guide uses three templates from the VaraaAi [template library](/website): Lumen Photo Studio and Nordic Pathway Study & Visa in Hanoi, and Clay & Wick Workshop in Hoi An. Demo prices are in Vietnamese dong (VND), so swap in your own. If you do not have a website yet, read [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "choose-template",
      title: "Pick the template that fits your business",
      blocks: [
        {
          table: {
            head: ["Template", "Good for", "Look"],
            rows: [
              ["Lumen Photo Studio", "Portrait, family, ID photos, product shoots", "Black background, large type, gold"],
              ["Clay & Wick Workshop", "Pottery, candles, flowers, painting, baking", "Terracotta tones, hands on a wheel"],
              ["Nordic Pathway Study & Visa", "Study abroad, visas, permits, business consulting", "Navy blue, clean, serious"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-studio-anh"), alt: "The Lumen Photo Studio home page on a phone with a large headline about photos worth framing and a button to book a shoot", caption: "The Lumen Photo Studio template." } },
        { img: { ...img("trang-chu-website-workshop-gom-nen"), alt: "The Clay & Wick Workshop home page on a phone with a large photo of two hands shaping clay on a potter's wheel", caption: "The Clay & Wick Workshop template." } },
        { img: { ...img("trang-chu-website-tu-van-du-hoc"), alt: "The Nordic Pathway home page on a phone with a navy background, a headline about the road to studying in Europe and a consultation button", caption: "The Nordic Pathway Study & Visa template." } },
        { p: "Rewrite the headline as a promise to your own clients, for example \"Relaxed family photos, files in five days\" or \"Two hours at the wheel, two mugs to take home\". The main button should say exactly what happens next, such as book a shoot or book a consultation." },
      ],
    },
    {
      id: "photo-studio",
      title: "Photo studio: packages, deposits and room rental",
      blocks: [
        { p: "Lumen splits its services into Portraits, Business & ID photos, and Products & studio rental. Each package lists the price, the length and what the client gets: a one-hour portrait shoot is 1,500,000 VND with two outfits and 10 edited photos, a family shoot is 2,500,000 VND for up to six people, ID photos are 100,000 VND and a half-day company shoot is 8,000,000 VND." },
        { img: { ...img("bang-gia-goi-chup-anh"), alt: "The Lumen Photo Studio price list on a phone with a portrait shoot, a family shoot and a couple shoot, each with a price and length", caption: "Each package states how many edited photos are included." } },
        { p: "The client picks a package, taps **“Continue”**, chooses a photographer or **“Any available staff”**, then a day and a time. Set the package length to include changing and make-up so bookings do not overlap." },
        { h3: "Take a deposit on bigger shoots" },
        { p: "A family or company shoot blocks a large part of your day, and a late cancellation costs you the whole slot. When you add or edit a service, enter an amount under **Deposit**. Clients who pay online pay the deposit first and the rest at the studio. Your bank details live under **Settings**, **Payments & invoices**. Skip the deposit on cheap services like ID photos." },
        { h3: "Rent out studio rooms by the hour" },
        { p: "The template books \"Studio rental, 1 hour\" like any other service. If you have several rooms and want clients to pick a free one, go to **Settings**, **Booking & policies**, **Extra features** and turn on **Courts & rooms**, then add each room. Each room takes one booking at a time. The setup is the same as for sports courts, see [sports court booking website](lesson:web-san-the-thao)." },
        { h3: "Sell prints and albums" },
        { p: "Once you add products, the **Shop** page appears in the menu. Lumen sells framed prints, linen albums, canvases, mini print sets and a wooden keepsake box. Send the shop link together with the finished photos, when clients are most likely to order prints." },
        { img: { ...img("cua-hang-anh-in-album-studio"), alt: "The Lumen Photo Studio shop page with a search box, a prints and albums filter, a framed portrait print and a linen photo album", caption: "Prints and albums in the Shop." } },
      ],
    },
    {
      id: "workshops",
      title: "Pottery, candle and flower workshops with limited places",
      blocks: [
        { p: "Clay & Wick uses two booking styles on one site. The wheel experience (450,000 VND), the couples' pottery date (800,000 VND) and cake decorating are booked by time slot with a teacher, because one wheel fits one person or one couple. The candle making workshop (400,000 VND) and beginners' watercolour (350,000 VND) run as group classes with 8 places per session." },
        { img: { ...img("bang-gia-workshop-lam-gom-nen"), alt: "The Clay & Wick Workshop price list on a phone with the wheel experience, a couples' pottery date and pottery painting, each with a price", caption: "The pottery group in the Clay & Wick template." } },
        {
          ol: [
            "Go to **Settings**, open **Booking & policies**, find **Extra features** and turn on **Group classes**.",
            "Open **Group classes** in the admin menu and tick **Group class** for the workshop, for example candle making.",
            "Enter the **Places per session**. Count your tables or tool kits, not the size of the room.",
            "Under **Weekly schedule**, tap **“Add a class time”** for each session with the day, time and teacher, then tap **“Save”**.",
          ],
        },
        { p: "Clients then see **“Choose a session”** with each upcoming session, its teacher and how many places are left. They pick the number of **Places**, enter their details and tap **“Book my place”**. A full session shows **“Full · Waitlist”**, and **“Join the waitlist”** means they get an email as soon as someone cancels." },
        { img: { ...img("chon-buoi-workshop-lam-nen-con-cho"), alt: "The session picker of the candle making workshop at 400,000 dong with a Saturday 14:00 and a Wednesday 18:00 session, each with 8 places left", caption: "Clients see at once which sessions still have room." } },
        { note: "A private birthday or team party, like the 3,500,000 VND group party for up to 12 people, should stay a normal time-slot booking. The group takes the whole session and does not share it with strangers.", kind: "tip", title: "Private group parties" },
        { p: "In each description, say what people take home, when they can collect it (glazed and fired pottery usually takes about a week), whether experience is needed and whether you ship to travellers." },
      ],
    },
    {
      id: "consultants",
      title: "Study abroad, visa and business consultants",
      blocks: [
        { p: "Nordic Pathway runs from a 300,000 VND first consultation up to a 25,000,000 VND university application package, with residence permit paperwork, visa interview practice and arrival support in between. With that price range, the order of the list matters." },
        { img: { ...img("bang-gia-tu-van-du-hoc-visa"), alt: "The Nordic Pathway price list on a phone with the first consultation, the university application package and scholarship coaching, each with a price", caption: "The first consultation sits at the top." } },
        {
          ul: [
            "Put the **first consultation** at the top and keep it cheap or free. Nobody books a large package from a stranger.",
            "For big packages, the booked time is the first meeting, not the whole job. List the steps in the description.",
            "Add each consultant under **Staff** with their specialty, such as study visas or family visits.",
            "Accountants, lawyers and business consultants can use the same template with groups like company formation or tax.",
          ],
        },
        { note: "The website does not create video meeting links. If you meet on Zoom or Google Meet, say \"in person or online\" in the service description and send the link after the client books.", kind: "info", title: "Online consultations" },
      ],
    },
    {
      id: "bring-clients-back",
      title: "Gift cards, offers and reminders",
      blocks: [
        {
          ul: [
            "**Gift cards** for a shoot or a workshop make popular birthday and anniversary gifts. Each is tied to a service, has an expiry date and a QR code you scan on the day.",
            "**Offers** with a countdown, for example family photos before the holidays or a seasonal candle class.",
            "**Discount codes** for partner schools, companies or tour groups.",
            "**Reminder emails** 24 hours and 2 hours before the booking cut no-shows on long shoots.",
          ],
        },
        { p: "How to switch each one on is in [website template features](lesson:web-tinh-nang). If you teach multi-week courses, see [training academy website](lesson:web-dao-tao)." },
      ],
    },
  ],
  howTo: {
    title: "Open online booking for a studio, workshop or consultancy",
    lead: "It takes about 30 to 45 minutes.",
    supplies: ["Your packages, prices and lengths", "Your weekly workshop timetable and places", "Staff names and photos", "Your best photos"],
    steps: [
      { name: "Create a website from a template", text: "Choose Lumen for a photo studio, Clay & Wick for workshops or Nordic Pathway for consulting, then tap Use this template." },
      { name: "Edit the price list", text: "Change package names, prices and lengths, and say what the client gets." },
      { name: "Add deposits", text: "Enter a Deposit on larger packages and check your bank details in Payments & invoices." },
      { name: "Turn on Group classes", text: "Go to Settings, Booking & policies, Extra features and turn on Group classes. Enter places and the weekly schedule." },
      { name: "Add products", text: "Add prints, candles, mugs or books so the Shop appears. Hide template products you do not sell." },
      { name: "Test a booking", text: "Book from another phone and check the confirmation email." },
    ],
  },
  faq: [
    { q: "Is a photo studio website free?", a: "Yes. The website, booking, group classes and the shop are free. New websites get a 30-day Pro trial." },
    { q: "How do deposits work?", a: "Enter an amount under Deposit when you add or edit a service. Clients who pay online pay the deposit first and the rest on the day." },
    { q: "What happens when a workshop is full?", a: "The session shows as full and clients can join the waitlist. When someone cancels, everyone waiting gets an email." },
    { q: "Can the first consultation be free?", a: "Yes. Set the price to 0 or keep it low. Clients still choose a consultant, a day and a time." },
    { q: "Does the website create Zoom or Google Meet links?", a: "No. Mention online meetings in the description and send the link after the client books." },
    { q: "I do not sell products. Will the Shop still show?", a: "No. The Shop page only appears when you have products. Hide the template products and it leaves the menu." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-dao-tao", "web-thoi-trang"],
};

export default article;
