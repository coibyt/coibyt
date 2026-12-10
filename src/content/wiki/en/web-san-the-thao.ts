import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-san-the-thao/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "sports-court-booking-website",
  lesson: "web-san-the-thao",
  category: "website",
  title: "Build a court booking website for badminton, pickleball, padel and indoor golf: players pick a time, pick a court and book several hours in a row",
  metaTitle: "Court booking website for badminton, pickleball and padel",
  metaDescription:
    "How to build a court booking website for badminton, pickleball or padel from a template: add each court, and players pick a duration, time and free court.",
  keyword: "court booking website",
  keywords: [
    "book badminton courts online",
    "pickleball court booking",
    "badminton court management software",
    "padel club website",
    "golf simulator booking",
    "court availability calendar",
  ],
  excerpt: "The Smash Point Courts template for badminton, pickleball and padel, and Fairway Golf & Padel for golf simulators. How to add each court, turn on Book by court/room, and let players book 1 to 4 hours in a row on the exact court they want.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-san-the-thao-smash-point", 1200, 675),
    alt: "The Smash Point Courts website home page on a laptop with a dark background, a photo of an indoor court and a lime green booking button",
  },
  takeaways: [
    "Use the **Smash Point Courts** template for badminton, pickleball and padel, and **Fairway Golf & Padel** for golf simulator bays and golf lessons.",
    "Each court is its own place under **Courts & rooms**, for example Badminton 1 and Badminton 2. A court takes **one booking at a time**.",
    "Players choose a **Duration** (1 to 4 slots in a row), a **Date**, a **Start time** and then a **court**. Every start time shows how many courts are still free.",
    "The price on the website is the **price of one slot**. Players see the total straight away when they pick 2, 3 or 4 hours.",
    "Party rooms, meeting rooms and golf simulator bays are rented by the hour in exactly the same way as courts.",
  ],
  intro: [
    "Badminton and pickleball players usually agree on a game in a group chat first and only then look for a court. If they have to phone and ask whether anything is free on Saturday evening, they will often pick a venue with a court booking website instead. A website with a live calendar of free courts lets them choose the time and the court themselves, and you stop keeping a paper book and dealing with double bookings.",
    "This guide uses two templates from the VaraaAi [website template](/website) library: Smash Point Courts in Ho Chi Minh City and Fairway Golf & Padel in Hanoi. The prices in the templates are demo examples in VND, so replace them with your own. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-san",
      title: "Choose a template for your courts",
      blocks: [
        { p: "**Smash Point Courts** has a dark background, lime green accents, a large headline saying your court is ready and a big booking button. It suits badminton, pickleball, padel, tennis, table tennis and five-a-side football pitches." },
        { img: { ...img("trang-chu-website-san-cau-long-pickleball"), alt: "The Smash Point Courts home page on a phone with Badminton, Pickleball and Padel labels, a headline saying your court is ready and a booking button", caption: "The Smash Point Courts template." } },
        { p: "**Fairway Golf & Padel** is lighter and calmer. It fits golf simulator venues, golf coaching and padel clubs that also offer lessons with a coach." },
        { img: { ...img("trang-chu-website-golf-padel"), alt: "The Fairway Golf and Padel home page with a headline about playing your best whatever the weather and a photo of a golf simulator bay", caption: "The Fairway Golf & Padel template." } },
      ],
    },
    {
      id: "them-san",
      title: "Add each court and turn on Book by court/room",
      blocks: [
        { p: "The Smash Point template has 6 courts and 1 party room. The price list is split into two groups:" },
        {
          table: {
            head: ["Service", "Price per slot", "One slot", "Bookable on"],
            rows: [
              ["Badminton court · 1 hour", "120,000 VND", "60 min", "Badminton 1, 2, 3"],
              ["Pickleball court · 1 hour", "180,000 VND", "60 min", "Pickleball 1, 2"],
              ["Padel court · 90 minutes", "400,000 VND", "90 min", "Padel 1"],
              ["Party room · 2 hours", "500,000 VND", "120 min", "Party room"],
            ],
          },
        },
        { img: { ...img("chon-loai-san-dat-online"), alt: "The Smash Point Courts booking page with a Courts group listing a badminton court at 120,000 VND, a pickleball court at 180,000 VND and a padel court at 400,000 VND", caption: "Players choose the type of court first." } },
        {
          ol: [
            "Go to **Settings**, open **Booking & policies**, find **Extra features** and turn on **Courts & rooms**.",
            "Open **Courts & rooms** in the admin menu. Under **Your courts / rooms**, type the name of each court, for example “Court 1”, choose **Court** or **Room**, and tap **“Add”**.",
            "Under **Services**, turn on **Book by court/room** for each court hire service.",
            "Check **One slot** (60 minutes, say) and tick the courts under **Bookable on:**. Then tap **“Save”**.",
          ],
        },
        { note: "If a court is being repaired or is closed for a while, tap **“Hide”**. Players cannot book it until you tap **“Show”** again.", kind: "tip", title: "Closing one court for a while" },
      ],
    },
    {
      id: "khach-dat-san",
      title: "How players book a court",
      blocks: [
        {
          ol: [
            "**Duration**: 1 h, 2 h, 3 h or 4 h. Each button shows the total, for example 360,000 VND for 2 hours of pickleball.",
            "**Date**: **Today**, **Tomorrow** or a later day.",
            "**Start time**: times every 30 minutes. Each one shows how many courts are free, for example **“2 free”**.",
            "**Choose a court / room**: a particular court, or **“Any free one”**.",
            "They enter their name, email and phone and tap **“Book now”**. The total is marked **“Total · pay on site”**.",
          ],
        },
        { img: { ...img("chon-thoi-luong-gio-va-san"), alt: "The pickleball booking step with a 1 hour duration at 180,000 VND, Saturday 12 December as the date and start times from 5:30 each with 2 courts free", caption: "Pick the duration, the date and then the start time." } },
        { p: "A booking only goes through if the court is free for the **whole** time the player chose. If two people tap the same court at the same time, the second one is asked to pick another time or court, so a court is never double booked." },
        { p: "After booking, the player gets a confirmation email and a VaraaAi account is created at the same time, so they can see or cancel the booking later. Groups of friends often change plans at the last minute, so set a cancellation window and a cancellation policy under **Settings**, **Booking & policies**, for example “cancel at least 6 hours before, after that please call us”. The policy is shown on the Services page of your website." },
        { p: "In each type of court, describe what players always ask about: wooden floor or sports mat, whether rackets and balls can be hired, changing rooms and parking. A real photo of your courts with the lights on in the evening is more convincing than a stock photo." },
        { p: "Inside **Courts & rooms**, the **Schedule by court** view shows each court for the day: which hours are booked, who booked them, and which courts are **Free all day**." },
      ],
    },
    {
      id: "golf-lop-hoc",
      title: "Golf simulators, lessons and keeping players coming back",
      blocks: [
        { p: "The Fairway template has a **golf simulator bay** at 600,000 VND an hour for up to 4 people, **golf lessons with a PGA coach** at 900,000 VND and a **beginner golf course** at 1,200,000 VND. The simulator bay is rented by the hour like a court. Lessons with a coach are booked with the coach, the same way as any normal appointment." },
        { img: { ...img("bang-gia-golf-3d-padel"), alt: "The Fairway Golf price list with a golf simulator bay at 600,000 VND, golf lessons with a PGA coach at 900,000 VND and a beginner golf course at 1,200,000 VND", caption: "Bay hire and coaching on the same website." } },
        {
          ul: [
            "For padel or badminton group sessions on a fixed timetable, turn on **Group classes** to limit the number of places. See the guide to [gym and yoga websites](lesson:web-gym-yoga).",
            "Sell a **10-hour court pack** as a gift card with several uses, for groups who play every week.",
            "Create an **off-peak offer**, for example 30% off weekday lunchtime courts, with a countdown timer.",
          ],
        },
        { p: "How to set up gift cards and offers is explained in the guide to [the features of a website template](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Open online court booking",
    lead: "It takes about 20 minutes.",
    supplies: ["The names and number of your courts", "The hire price per hour", "Your opening hours"],
    steps: [
      { name: "Create a website from a template", text: "Choose Smash Point Courts or Fairway Golf & Padel, then tap Use this template." },
      { name: "Turn on Courts & rooms", text: "Go to Settings, Booking & policies, Extra features and turn on Courts & rooms." },
      { name: "Add each court", text: "In Courts & rooms, add Court 1, Court 2 and so on, plus any rooms you rent out." },
      { name: "Link services to courts", text: "Turn on Book by court/room for each court hire service, check the length of one slot and tick the courts." },
      { name: "Enter your opening hours", text: "Start times only appear inside your opening hours." },
      { name: "Make a test booking", text: "Book a court for 2 hours from another phone, then check it in Schedule by court." },
    ],
  },
  faq: [
    { q: "Is a court booking website free?", a: "Yes. The website and online court booking are both free. New websites get a 30-day Pro trial." },
    { q: "Can two people book the same court at the same time?", a: "No. Each court takes one booking at a time. The second person is asked to pick another time or court." },
    { q: "Can players book 2 hours in a row?", a: "Yes. They can book 1 to 4 slots in a row and see the total straight away." },
    { q: "Do players have to pay in advance?", a: "No. The total is marked as paid on site." },
    { q: "What do I do when a court is being repaired?", a: "Tap Hide next to that court in Courts & rooms. Players cannot book it until you tap Show." },
    { q: "Can I rent out a meeting room or a party room?", a: "Yes. Add it with the type Room and link it to a room hire service, the same way as a court." },
  ],
  related: ["web-chon-mau", "web-gym-yoga", "web-tinh-nang"],
};

export default article;
