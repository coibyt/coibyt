import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-nha-hang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "restaurant-and-cafe-website-with-table-booking",
  lesson: "web-nha-hang",
  category: "website",
  title: "Build a website for a restaurant, cafe or karaoke bar: online table booking by party size, menus, rooms and party packages",
  metaTitle: "Restaurant and cafe website with online table booking",
  metaDescription:
    "How to build a restaurant, cafe or karaoke website from a ready template: guests book a table by party size and time, large groups send a request, rooms too.",
  keyword: "restaurant website",
  keywords: [
    "online table booking for restaurants",
    "cafe website",
    "karaoke room booking website",
    "free table booking system",
    "restaurant website template",
    "take reservations on your website",
  ],
  excerpt: "The Olive & Ember Bistro template for restaurants and cafes, and the Echo Lounge template for karaoke. How to set up table types, the most guests seated at once, large groups you confirm yourself, a tasting menu, karaoke rooms and birthday packages.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-nha-hang-olive-ember-bistro", 1200, 675),
    alt: "The home page of the Olive and Ember Bistro restaurant website on a laptop in warm brown tones, with food photos and a table booking button",
  },
  takeaways: [
    "The **Olive & Ember Bistro** template is for restaurants, bistros and cafes. The **Echo Lounge Karaoke** template is for karaoke, lounges and bars.",
    "Guests **book a table by party size**: they pick a table type, the number of guests, a date and then a free time. Times come every 30 minutes within your opening hours.",
    "Each table type has a **most guests seated at once** and a **largest party booked online directly**. Bigger groups send a request, and you confirm it.",
    "Keep table bookings at **a price of 0**. For a tasting menu or a party package, add a price, and guests see the total before they book.",
    "Karaoke has a price list of **rooms by the hour** and **birthday party packages**, and guests book a room the same way they would book an appointment.",
  ],
  intro: [
    "People going out for dinner or meeting a group of friends want to know there is a table waiting before they leave home. If they call at the busiest hour and nobody picks up, they simply go somewhere else. A restaurant website with online table booking takes reservations even while you are run off your feet, and tells you in advance how many guests are coming tonight so you can prepare.",
    "This guide uses two templates from the VaraaAi [website template](/website) library: Olive & Ember Bistro in Hanoi and Echo Lounge Karaoke in Ho Chi Minh City. The prices in the demos are in Vietnamese dong (VND), so just replace them with your own. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-nha-hang",
      title: "Choose a template: restaurant, cafe or karaoke",
      blocks: [
        { p: "The **Olive & Ember Bistro** template has a warm home page with a large headline, a **“Book”** button and your opening hours right at the top. Cafes, family restaurants, hot pot or grill places can all use it. Just change the photos, the text and the table types." },
        { img: { ...img("trang-chu-website-nha-hang"), alt: "The Olive and Ember Bistro restaurant home page on a phone with a headline about seasonal food and warm evenings and a button to book a table", caption: "The Olive & Ember Bistro template for restaurants and cafes." } },
        { p: "The **Echo Lounge Karaoke** template has a dark background, neon pink accents and a button to book a room. It suits karaoke bars, lounges, cocktail bars and places with live music." },
        { img: { ...img("trang-chu-website-karaoke"), alt: "The Echo Lounge karaoke home page with a dark background, a large headline telling you that tonight you are the singer and a pink room booking button", caption: "The Echo Lounge Karaoke template." } },
      ],
    },
    {
      id: "loai-ban",
      title: "Table types: each one is a table booking service",
      blocks: [
        { p: "In the restaurant template, the **Table bookings** group has three table types. Each type is a service with **table booking** turned on, and it has three important numbers:" },
        {
          table: {
            head: ["Table type", "Most guests seated at once", "Largest party booked online", "Table held"],
            rows: [
              ["Table for 2 to 4", "40", "4", "120 min"],
              ["Large table (5 to 10)", "20", "10", "150 min"],
              ["Rooftop table", "16", "6", "120 min"],
            ],
          },
        },
        { img: { ...img("chon-loai-ban-dat-ban-online"), alt: "The restaurant booking page with a table booking group showing a table for 2 to 4, a large table for 5 to 10 and a rooftop table, each free, with a Book button", caption: "Guests choose a table type first." } },
        {
          ul: [
            "**Most guests seated at once**: the total number of guests this table type can take at the same time. If the rooftop has 16 seats, enter 16.",
            "**Largest party booked online directly**: a group larger than this cannot book straight away and sends a request instead.",
            "**Table held**: how long before the table is free for the next guests. This is the length of the service.",
          ],
        },
        { p: "You set these numbers in your admin page under **Table bookings**. If you do not see it in the menu, go to **Settings**, the **Booking & policies** section, **Extra features**, and turn on **Table bookings**." },
        { note: "Leave the table booking price at 0 if you do not take payment up front. Guests book much more readily when they see that booking a table is free.", kind: "tip", title: "Free table booking" },
      ],
    },
    {
      id: "khach-dat-ban",
      title: "How guests book a table",
      blocks: [
        { p: "Guests choose a table type and tap **“Continue”**. The next screen has three parts:" },
        {
          ol: [
            "**Guests**: tap 1, 2, 3, 4 and so on, up to the largest party that can book online. The **“Larger group”** button is for groups above that number.",
            "**Date**: Today, Tomorrow or a later day.",
            "**Time**: the times that still have room for this party, every 30 minutes within your opening hours. Times that are already full do not appear.",
          ],
        },
        { img: { ...img("chon-so-nguoi-ngay-gio-dat-ban"), alt: "The booking step for a table for 2 to 4 with 2 guests selected, Saturday 12 December chosen and free times from 10:30 to 18:00", caption: "Choose the number of guests, the date and then the time." } },
        { p: "Finally the guest enters their name, email, phone number and a note, such as **a special occasion, a high chair or allergies**. A VaraaAi account is created at the same time, so they can see and cancel their booking later. They get a confirmation email right away." },
        { p: "A larger group is sent as a **request**, and the guest sees a message saying the restaurant will confirm soon. You open **Table bookings**, find the request marked **Awaiting confirmation**, and tap **“Confirm”** or **“Decline”**. The guest gets an email once the table is confirmed." },
        { note: "Two guests may tap the last free time at the same moment. If it has just filled up, the second guest is asked to pick another time. You never take more guests than the number you set.", kind: "info", title: "No overbooking" },
      ],
    },
    {
      id: "thuc-don-su-kien",
      title: "Tasting menus, events and tracking who turns up",
      blocks: [
        { p: "The template's **Menus & events** group has a **chef's tasting menu** at 1,290,000 VND per person in the demo: seven courses, 180 minutes, up to 12 guests at once. Guests book it the same way as a table and see the total for their party before they confirm." },
        { img: { ...img("thuc-don-nem-thu-va-dat-ban"), alt: "The restaurant services page with free table types and the heading of the second group, Menus and events", caption: "Free tables and priced menus on the same page." } },
        { p: "You can add more events the same way: a live music night, a weekend brunch buffet or a festive set menu. Each event is a table booking service with its own price." },
        { p: "Under **Table bookings** in your admin page, you see the day's reservations and the total number of guests, and you can mark each one **Arrived**, **No-show** or **Cancelled**. To show your menu in advance, add the dishes to the **Shop** page if you offer takeaway, or post photos of the menu in **News** and on your **Fanpage**." },
      ],
    },
    {
      id: "karaoke",
      title: "Karaoke and lounges: rooms by the hour and party packages",
      blocks: [
        { p: "The Echo Lounge template has two groups. **Karaoke rooms**: a standard room for 2 hours at 400,000 VND for up to 6 people, a VIP room for 2 hours at 900,000 VND for up to 15 people, and a birthday party package at 2,500,000 VND for 180 minutes with a VIP room, a cake and decorations. **Lounge & bar**: lounge table booking, cocktail tasting and acoustic night tables." },
        { img: { ...img("bang-gia-phong-karaoke"), alt: "The karaoke room price list with a standard room for 2 hours at 400,000 VND, a VIP room for 2 hours at 900,000 VND and a birthday package at 2,500,000 VND", caption: "Karaoke room prices and the party package." } },
        { p: "Guests pick a room, a date and a time just like booking any other appointment. In each room's description, say how many people it fits and what the price includes. For the birthday package, list what is provided and what guests may bring themselves." },
        { p: "Create **offers** for quiet hours such as weekday afternoons. Each offer has a countdown timer and its own link to send to past guests. See the guide to the [website template features](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Open online table booking for your restaurant",
    lead: "It takes about 20 minutes.",
    supplies: ["The number of seats in each area", "Your opening hours", "Photos of your food and your space"],
    steps: [
      { name: "Create a website from a template", text: "Choose Olive & Ember Bistro (or Echo Lounge for karaoke) and tap Use this template." },
      { name: "Turn on table bookings", text: "Go to Settings, the Booking & policies section, Extra features, and turn on Table bookings if it is not on yet." },
      { name: "Set up table types", text: "Each area is a table type. Enter the most guests seated at once, the largest party booked online and how long the table is held." },
      { name: "Enter your opening hours", text: "Booking times only appear within your opening hours, every 30 minutes." },
      { name: "Replace the photos and text", text: "Change the food and interior photos and write an introduction that names your areas." },
      { name: "Make a test booking", text: "Book a table for 2 from another phone, then check it under Table bookings." },
    ],
  },
  faq: [
    { q: "Is a restaurant website free?", a: "Yes. The website and online table booking are both free. New websites get a 30-day Pro trial." },
    { q: "What happens if a group of 15 wants to book?", a: "If the group is bigger than the largest party you allow online, the guest taps “Larger group” and sends a request. You confirm or decline it under Table bookings." },
    { q: "Can I end up with more guests than tables?", a: "No. Each time slot only accepts up to the most guests seated at once that you set for that table type." },
    { q: "Does it work for a cafe?", a: "Yes. Use the Olive & Ember template and rename the table types and change the photos to suit your cafe." },
    { q: "Do guests have to pay when they book a table?", a: "No, not if you leave the price at 0. For a priced menu or party package, guests see the total before they book." },
    { q: "Can guests cancel their booking?", a: "Yes. Guests get a VaraaAi account when they book, where they can see and cancel their own booking." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham"],
};

export default article;
