import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-tai-nha/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "home-cleaning-and-repair-service-website",
  lesson: "web-tai-nha",
  category: "website",
  title: "Build a website for home cleaning and home repairs: clients enter their address and book a time for you to come",
  metaTitle: "Home cleaning and repair service website with online booking",
  metaDescription:
    "How to build a home cleaning or repair service website from a template: clients enter their address and pick an arrival time, and you get directions to each job.",
  keyword: "home cleaning service website",
  keywords: [
    "home repair booking website",
    "online booking for air conditioner cleaning",
    "handyman website",
    "cleaning business software",
    "book a technician at home",
    "sofa cleaning website",
  ],
  excerpt: "Two templates for services done at the client's home: Sparkle Home Cleaning (cleaning, sofa washing) and CoolFix Home (air conditioners, plumbing and electrics). Clients enter their address when booking, and you see every home visit with a Directions button.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-don-dep-nha-sparkle-home", 1200, 675),
    alt: "The Sparkle Home Cleaning website home page on a laptop with a headline about coming home to a fresh house, a cleaner vacuuming and a booking button",
  },
  takeaways: [
    "There are templates for **cleaning, deep cleans and sofa washing** (Sparkle Home Cleaning) and **air conditioners, plumbing and electrics** (CoolFix Home).",
    "Tick **At home** for each service done at the client's place. When booking, the client types **Your address** first, then picks a date and time.",
    "Clients pick an **Arrival time**, not a worker. The system gives the job to whoever is free at that time.",
    "Your **Home visits (next 14 days)** list shows each client's name, phone, address and a **Directions** button that opens Google Maps.",
    "Travel time is not calculated for you. Add it in **Cleanup time after (minutes)** and state your service area on the website.",
  ],
  intro: [
    "People booking a cleaner or an air conditioner technician ask three things: how much, when can you come, and do you cover my area. A home cleaning service website answers all three on the client's phone: clear prices, real free times, and an address box in the booking. You spend less time on calls, chasing addresses and writing jobs into a notebook.",
    "This guide uses two Ho Chi Minh City templates from the VaraaAi [website template](/website) library: Sparkle Home Cleaning and CoolFix Home Technicians. The prices in the templates are demo examples in VND, so replace them with your own. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-tai-nha",
      title: "Choose a template for your kind of work",
      blocks: [
        {
          table: {
            head: ["Template", "Best for", "Service groups included"],
            rows: [
              ["Sparkle Home Cleaning", "Hourly cleaning, deep cleans, sofa and carpet washing", "Regular cleaning, Deep cleaning, Sofa & carpets"],
              ["CoolFix Home", "Air conditioner, plumbing and appliance technicians", "Air conditioners, Plumbing & electrics"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-don-dep-nha"), alt: "The Sparkle Home Cleaning home page on a phone with a big headline about a clean, fresh home and a green booking button", caption: "The Sparkle Home Cleaning template." } },
        { img: { ...img("trang-chu-website-sua-may-lanh"), alt: "The CoolFix Home Technicians home page with a technician in a blue uniform cleaning a wall-mounted air conditioner", caption: "The CoolFix Home template for technicians." } },
        { p: "Both templates come with a home page, price list, offers, shop and booking, plus three team members and six products (cleaning liquids and microfibre cloths for Sparkle, air conditioner filters, LED bulbs and water filters for CoolFix). Swap in what you really sell, or remove all products and the shop disappears from the menu." },
      ],
    },
    {
      id: "bang-gia-tai-nha",
      title: "Prices: by the hour or by the job",
      blocks: [
        { p: "Cleaning sells well by the hour, because the client knows the cost straight away. Sparkle has a 2-hour clean (300,000 VND, 120 min), a 3-hour clean (420,000 VND), laundry and folding (150,000 VND), a deep clean (1,200,000 VND, 300 min), a move-out clean (1,600,000 VND) and sofa washing (600,000 VND)." },
        { img: { ...img("bang-gia-don-nha-theo-gio"), alt: "Regular cleaning price list on a phone: 2-hour clean 300,000 VND, 3-hour clean 420,000 VND, laundry and folding 150,000 VND", caption: "Cleaning sold by the hour, each with a Book button." } },
        { p: "Technicians sell by the job. CoolFix lists air conditioner cleaning at 200,000 VND for 60 minutes, gas refill and check at 350,000 VND, home repair visits at 250,000 VND and water heater installation at 400,000 VND." },
        { img: { ...img("bang-gia-ve-sinh-sua-may-lanh"), alt: "CoolFix air conditioner prices: cleaning 200,000 VND, gas refill and check 350,000 VND, repair at home 250,000 VND", caption: "Air conditioner work priced per job." } },
        {
          ul: [
            "For repairs, the web price is the call-out and labour. Say in the description that parts are extra.",
            "Set a **duration** that covers the hardest case, or your team runs late for the next job.",
            "If homes vary a lot in size, make separate services: small flat, house, large house.",
          ],
        },
      ],
    },
    {
      id: "khach-nhap-dia-chi",
      title: "How clients book and give their address",
      blocks: [
        { p: "The client taps **Book** next to a service. The at-home booking page differs from a normal one in two ways: the address comes first, and there is no choice of worker." },
        {
          ol: [
            "**Your address**: street, number, postcode, city. The hint below says to add the floor or door code if needed. It must be 5 to 300 characters.",
            "**Date**: **Today**, **Tomorrow** or any day in the next 21 days. A full day shows a message asking the client to pick another one.",
            "**Arrival time**: one button per free time. If two workers are free at 9:00, there is still just one 9:00 button.",
          ],
        },
        { img: { ...img("nhap-dia-chi-dat-lich-tai-nha"), alt: "Booking a 2-hour clean with the address box filled in, and the date and arrival time sections below it", caption: "The address comes before the date and time." } },
        { img: { ...img("chon-gio-tho-den-tong-tien"), alt: "Choosing the arrival time, with Tomorrow selected and a grid of times starting at 07:00 in 15-minute steps", caption: "The client picks when the technician arrives." } },
        { p: "After a time is picked, a **Note (optional)** box appears. This is where the client writes “bedroom unit is leaking”, “we have a dog” or “park in the basement”. Clients who are not signed in fill in **Your details**: name, email, phone and a password, and their VaraaAi account is made at the same time so they can see and cancel the booking." },
        { img: { ...img("ghi-chu-thong-tin-khach-dat-tai-nha"), alt: "The note box describing a leaking bedroom air conditioner, with name, email, phone and password fields below", caption: "A good note means the right tools come along." } },
        { p: "At the bottom is **Total · pay when the job is done** and the **Book a home visit** button. Home visits take no online deposit." },
        { note: "Demo templates take no real bookings. You can click through to the time step to see what clients see, but you need your own website to receive bookings.", kind: "info", title: "Trying a demo" },
      ],
    },
    {
      id: "chu-cai-dat-tai-nha",
      title: "Owner setup: turn on At home and see visits with addresses",
      blocks: [
        {
          ol: [
            "Create services as usual under **Services**.",
            "Open **At-home services** in the dashboard menu. If it is not there, go to **Settings**, open **Booking & policies**, find **Extra features** and turn on **At-home services**.",
            "Tick **At home** for each service done at the client's place. It saves as soon as you tick it.",
          ],
        },
        { p: "A business can mix both: a nail salon can tick At home only for “Nails at home”, and every other service books as before with a choice of worker." },
        { p: "Once bookings come in, the page shows **Home visits (next 14 days)**: time, client name and phone, service, assigned worker and address, with a **Directions** button to Google Maps. The address is also written at the top of the booking note, so it shows in your normal calendar." },
        { note: "The system does not check where the client lives and does not add travel time. Name the areas you cover on the home page and in service descriptions, and call the client if an address is too far.", kind: "warn", title: "Service area" },
      ],
    },
    {
      id: "thoi-gian-di-chuyen",
      title: "Travel time, shifts and repeat clients",
      blocks: [
        { p: "Free times follow each team member's shifts. To leave time for travel, open the service and enter minutes in **Cleanup time after (minutes)**, for example 30. Clients still see 60 minutes, but the worker stays blocked 30 minutes longer." },
        {
          ul: [
            "Offer a **loyalty card** for regular cleans, for example the tenth one free.",
            "Run a summer **offer** on air conditioner cleaning with a countdown, or a **discount code** for past clients.",
            "Sell **gift cards** for a deep clean as a housewarming present.",
          ],
        },
        { p: "See [website template features](lesson:web-tinh-nang) for how to set these up. If clients bring the work to you, read the [garage and car wash website](lesson:web-sua-xe) guide." },
      ],
    },
  ],
  howTo: {
    title: "Open online booking for home visits",
    lead: "Takes about 30 minutes.",
    supplies: ["Your price list", "The areas you cover", "Each worker's shifts"],
    steps: [
      { name: "Create the website", text: "Pick Sparkle Home Cleaning or CoolFix Home and tap Use this template." },
      { name: "Edit prices", text: "Change names, prices and durations to match your work, and say when parts are extra." },
      { name: "Turn on At home", text: "Open At-home services and tick At home for each service done at the client's place." },
      { name: "Add travel time", text: "In each service, put travel minutes in Cleanup time after." },
      { name: "Add your team", text: "Add workers with photos and real shifts." },
      { name: "Test it", text: "Open a service on your phone and check the address box is there." },
    ],
  },
  faq: [
    { q: "Is a home service website free?", a: "Yes. The website and at-home booking are free. New websites get a 30-day Pro trial." },
    { q: "Where does the client enter the address?", a: "In the Your address box at the top of the booking page. Without it, the booking button stays off." },
    { q: "Can clients choose the worker?", a: "No. They choose an arrival time and the system assigns someone free. You see who is going in the home visits list and the calendar." },
    { q: "Can I limit my service area?", a: "Not automatically. State the areas you cover on the website and call the client if the address is too far." },
    { q: "How do clients pay?", a: "When the job is done. The booking page says so, and no online deposit is taken." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-sua-xe", "web-tri-lieu"],
};

export default article;
