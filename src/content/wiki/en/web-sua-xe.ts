import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-sua-xe/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "car-wash-garage-and-repair-shop-website",
  lesson: "web-sua-xe",
  category: "website",
  title: "Build a website for a car wash, detailing studio, car garage or phone repair shop: clear prices and online booking",
  metaTitle: "Car garage, car wash and phone repair website with booking",
  metaDescription:
    "How to build a car garage, car wash, detailing or phone repair website from a template: prices per job, a check-up slot before quoting, and parts in a web shop.",
  keyword: "car garage website",
  keywords: [
    "car wash website",
    "online car wash booking",
    "car detailing website",
    "book a car service online",
    "phone repair shop website",
    "garage management software",
  ],
  excerpt: "Three templates for car care and repairs: Gloss Garage Auto Detailing and Torque Auto Service in Da Nang, and FixPoint Phone & Laptop in Ho Chi Minh City. How to price per job and per car size, offer a check-up before quoting, plan bookings by mechanic and sell parts on the site.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-rua-xe-gloss-garage", 1200, 675),
    alt: "The Gloss Garage Auto Detailing home page on a laptop, dark background with a sports car photo and an orange booking button",
  },
  takeaways: [
    "There are templates for **car wash and detailing** (Gloss Garage), **car service garages** (Torque Auto Service) and **phone and laptop repair** (FixPoint).",
    "List each job with its real price and time. If big cars take longer, make one service per car size with **Duplicate**.",
    "When the price depends on what you find, offer a cheap or free **check-up** first. The client books a time, you look, then you quote.",
    "One mechanic takes one booking at a time. Add your team under **Staff**, assign their jobs, and **Any available staff** keeps the workshop from double booking.",
    "Add products and a **Shop** menu appears: engine oil, wiper blades, screen protectors, chargers, car care kits.",
  ],
  intro: [
    "People who bring in a car or a phone for repair worry about two things: how much it costs and how long it takes. A car garage website, a car wash page or a phone repair site with clear prices, job times and a booking button answers both. Clients arrive on time, you know in advance how many lifts and mechanics you need today, and you get fewer calls asking for prices.",
    "This guide uses three templates from the VaraaAi [website template](/website) library: Gloss Garage Auto Detailing and Torque Auto Service in Da Nang, and FixPoint Phone & Laptop in Ho Chi Minh City. The prices in the templates are demo examples in VND, so replace them with your own. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-sua-xe",
      title: "Choose a template for your shop",
      blocks: [
        {
          table: {
            head: ["Template", "Best for", "Service groups included"],
            rows: [
              ["Gloss Garage Auto Detailing", "Car wash, detailing, window film", "Wash & interior, Paint & protection, Glass & lights"],
              ["Torque Auto Service", "Service garage, tyres, brakes", "Service & oil change, Tyres & wheels"],
              ["FixPoint Phone & Laptop", "Phone, tablet and laptop repair", "Phones & tablets, Laptops"],
            ],
          },
        },
        { p: "Each template comes with three example team members, six shop products and the normal booking flow: the client picks a service, a person and a time. You only change the name, photos, prices and opening hours." },
        { img: { ...img("trang-chu-website-rua-xe-detailing"), alt: "The Gloss Garage home page on a phone with a big headline about a new-car shine and an orange car care booking button", caption: "The Gloss Garage template for car wash and detailing." } },
        { img: { ...img("trang-chu-website-garage-sua-xe"), alt: "The Torque Auto Service home page with a headline about honest repairs and clear prices and a gold booking button", caption: "The Torque Auto Service template for car garages." } },
        { img: { ...img("trang-chu-website-sua-dien-thoai"), alt: "The FixPoint Phone & Laptop home page with a headline about same-day screen repair and a photo of a technician", caption: "The FixPoint template for phone and laptop repair." } },
      ],
    },
    {
      id: "bang-gia-rua-xe",
      title: "Car wash and detailing prices: per job and per car size",
      blocks: [
        { p: "Gloss Garage splits its menu into three groups. Some examples:" },
        {
          table: {
            head: ["Service", "Price", "Time"],
            rows: [
              ["Premium hand wash", "250,000 VND", "60 min"],
              ["Engine bay cleaning", "400,000 VND", "45 min"],
              ["Deep interior cleaning", "1,200,000 VND", "150 min"],
              ["One-step polish", "2,500,000 VND", "240 min"],
              ["Ceramic coating", "8,000,000 VND", "480 min"],
              ["Front-end PPF", "12,000,000 VND", "480 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-rua-xe-phu-ceramic"), alt: "The Gloss Garage price list on a phone with a premium hand wash, deep interior cleaning and engine bay cleaning", caption: "Each service has a photo, a short description, a price and a time." } },
        {
          ul: [
            "The template has one price per service. If an SUV takes longer than a small car, press **Duplicate** and edit the copy, for example “Hand wash, small car” and “Hand wash, SUV”.",
            "Set the time to how long the job really takes. A 480-minute ceramic job blocks that person for the whole day.",
            "You can add cleanup time after each booking so the bay is ready for the next car.",
            "Small extras like tyre shine go under **Add-ons**, so clients add them to a wash.",
            "Big jobs such as ceramic coating or PPF can ask for a deposit.",
          ],
        },
      ],
    },
    {
      id: "garage-bao-duong",
      title: "Car garages: plan by mechanics and lifts",
      blocks: [
        { p: "Torque Auto Service has an oil and filter change at 650,000 VND (45 min), a scheduled service at 1,800,000 VND (120 min), computer diagnostics at 300,000 VND (30 min) and brake pads at 900,000 VND. The tyre group has tyre change or rotation, wheel alignment and a battery check." },
        { img: { ...img("bang-gia-bao-duong-thay-dau"), alt: "The Torque Auto Service price list with an oil and filter change, a scheduled service and computer diagnostics", caption: "Service prices in the Torque template." } },
        { p: "A garage does not rent out lifts by the hour, so all three templates use normal booking by person, not courts and rooms. The simple setup:" },
        {
          ol: [
            "Count each mechanic or lift as one person under **Staff**. Three lifts means three people who take bookings at the same time.",
            "Give each person only the jobs they do. The tyre specialist takes tyres and alignment, the service advisor takes no repair bookings.",
            "Enter each person's working hours. When the times are full, clients cannot book more cars than you can handle.",
          ],
        },
        { p: "Clients can pick several services at once, such as an oil change plus a tyre rotation, then press **Continue**. Under **Choose staff** they pick a mechanic or **Any available staff**, choose a time and press **Confirm booking**. The **Note for the salon (optional)** box is where they write the car model, year, plate and any strange noise." },
        { note: "A car can need more work once it is opened up. Write in the description that the price covers labour, and that extra parts are quoted before you start.", kind: "warn", title: "Quote extras first" },
      ],
    },
    {
      id: "sua-dien-thoai",
      title: "Phone and laptop repair: free check first, then a quote",
      blocks: [
        { p: "Two phones that will not turn on can need a cleaned charging port or a new board. When the price is not certain, do not make clients book the expensive job. FixPoint has a free check-up service at 0 VND, 15 minutes, described as finding the fault and quoting before the repair." },
        { img: { ...img("dat-lich-kiem-tra-mien-phi-chon-ky-thuat-vien"), alt: "The booking step for a free 15 minute check-up with the choose staff list, an any available staff tile and a technician", caption: "The client books a check-up time and picks a technician or anyone free." } },
        { img: { ...img("bang-gia-sua-dien-thoai-laptop"), alt: "The FixPoint price list with screen replacement, battery replacement and charging port repair, each with a booking button", caption: "Screen replacement 1,200,000 VND, battery 600,000 VND, charging port 400,000 VND." } },
        {
          ul: [
            "Fixed-price jobs such as a battery swap can be booked directly.",
            "Screen prices change by model. Show the lowest price and say “depends on model” in the description, or make one service per popular model.",
            "The service time is how long the client waits. If you keep a device overnight, say so in the description.",
          ],
        },
      ],
    },
    {
      id: "ban-phu-tung-giu-khach",
      title: "Sell parts and accessories, and bring clients back",
      blocks: [
        { p: "Once you add products, a **Shop** menu appears on the site. Torque sells 5L synthetic engine oil, wiper blades, coolant and an emergency kit. Gloss Garage sells a quick ceramic spray and microfibre towels. FixPoint sells screen protectors, fast chargers, cables, power banks and earbuds." },
        { img: { ...img("cua-hang-phu-tung-garage"), alt: "The Torque Auto Service shop with 5L engine oil, wiper blades and an emergency kit marked 14 percent off", caption: "The shop has search, filters and items on sale." } },
        {
          ul: [
            "Reminder emails 24 hours and 2 hours before the time help clients remember to bring the car.",
            "**Loyalty cards**: a free wash after a set number of washes suits weekly regulars.",
            "**Gift cards** for one service, such as an interior clean, with an expiry date and a QR code you check at the shop.",
            "Offers with a countdown and discount codes for the rainy season or the holidays.",
            "**Wait list**: on full days clients can wait for a free time.",
          ],
        },
        { p: "Setup for each feature is in the guide to [template website features](lesson:web-tinh-nang). If you also work at the client's home, such as mobile car washing, read the guide to [home service websites](lesson:web-tai-nha). That mode is turned on in **Settings**, **Booking & policies**, **Extra features**." },
      ],
    },
  ],
  howTo: {
    title: "Open online booking for a garage or repair shop",
    lead: "It takes about 30 minutes.",
    supplies: ["Prices per job and per car size", "Your team and their hours", "Real photos of the workshop and finished cars"],
    steps: [
      { name: "Create the site from a template", text: "Pick Gloss Garage, Torque Auto Service or FixPoint and press Use this template." },
      { name: "Edit the price list", text: "Enter real prices and times. Use Duplicate to split services by car size or phone model." },
      { name: "Add a check-up", text: "Create a cheap or free check-up or diagnostics service for jobs you cannot price in advance." },
      { name: "Add your team", text: "Each mechanic or lift is one person under Staff, with their jobs and hours." },
      { name: "Add products", text: "Add parts and accessories so the Shop menu appears." },
      { name: "Test it", text: "Book an oil change plus a tyre rotation from another phone and check the times." },
    ],
  },
  faq: [
    { q: "Is the car garage website free?", a: "Yes. The website, booking and shop are free. New websites get a 30-day trial of the Pro plan." },
    { q: "How do I price a wash by car size?", a: "Make one service per size, for example small car and SUV. Press Duplicate and change the name, price and time." },
    { q: "What do clients book when I cannot price the repair yet?", a: "A check-up or diagnostics service. You look at the car or phone and quote before you repair, like the free check-up in the FixPoint template." },
    { q: "Can the workshop get double booked?", a: "Each person takes one booking at a time. If the number of people taking bookings matches your lifts, you never get more cars than you can handle." },
    { q: "Can a client book several jobs at once?", a: "Yes. They pick several services, for example an oil change and a tyre rotation, then press Continue to choose a person and a time." },
    { q: "Can I sell parts and accessories on the site?", a: "Yes. Add products and the Shop menu appears, with search, filters and items on sale." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-tai-nha"],
};

export default article;
