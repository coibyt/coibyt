import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mat-khach-vi-dat-lich-tin-nhan/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "taking-salon-bookings-by-text-lost-clients",
  lesson: "mat-khach-vi-dat-lich-tin-nhan",
  category: "salon",
  title: "Taking salon bookings by text: how many clients do you lose?",
  metaTitle: "Salon bookings by text: how many clients do you lose?",
  metaDescription:
    "Salon bookings by text mean late replies, double bookings and forgotten visits. Count one week with our tally sheet, see the cost and fix the three leaks.",
  keyword: "salon bookings by text",
  keywords: ["salon double booking", "nail salon appointment book", "clients forget appointments", "WhatsApp booking salon", "online booking for nail techs", "salon appointment reminders"],
  excerpt: "A client who gets no answer doesn't complain. She books elsewhere. Count one week and you'll see what late replies cost.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-mat-khach-vi-dat-lich-tin-nhan"),
    alt: "Illustration: a stressed salon owner with a phone on the left, the same owner doing a client's nails on the right",
  },
  takeaways: [
    "Clients slip away in three places: **late replies, double bookings and forgotten visits**.",
    "In the video's example that is 5 + 1 + 2 = **8 clients a week**, 32 a month, €1,600.",
    "Nobody complains, so you only find out by counting.",
    "Fix it with **one calendar**, **self-service booking** and a **reminder the day before**.",
    "Keep messages for chatting. Put bookings in a real calendar.",
  ],
  intro: [
    "Taking salon bookings by text is how most small salons begin. A bit of WhatsApp, a bit of Facebook, a few phone calls, and everything goes into a notebook. It works, so nobody suspects it of losing clients. Hanna thought it worked fine too, until she counted one single week.",
    "This article goes with the video lesson “Booking by message: how many clients do you lose?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna is an illustrative character and the figures are examples. Yours may be lower or higher, and there's a tally sheet below to find out.",
  ],
  sections: [
    {
      id: "one-week",
      title: "One week in Hanna's salon",
      blocks: [
        { h3: "Late replies: five clients gone" },
        { p: "It's Tuesday, she's in the middle of a set, and the phone keeps buzzing. Three people ask for a time almost at once. She has dust on her hands and a client in front of her. She can't stop to type." },
        { img: { src: img("en/tin-nhan-don-dap"), alt: "Three messages on a phone: client 1 asks for free time this afternoon, client 2 asks if 4 pm is possible, client 3 writes hello", caption: "Three people ask while both hands are busy.", w: 900, h: 980 } },
        { p: "Two hours later she answers. “I already booked somewhere else,” the client writes back. She isn't angry. She needed an appointment, and another salon replied first. Over the week, that happens five times." },
        { h3: "Double booking: one client walks out" },
        { p: "On Saturday two clients arrive at two o'clock. That's easily done: one booking is in the notebook, the other was a quick “sure, see you then” on the phone that never got written down. One sits, one leaves." },
        { h3: "Forgotten visits: two empty chairs" },
        { p: "Two more simply forget, because nobody reminded them. Those hours could have gone to the people who were asking on Tuesday." },
      ],
    },
    {
      id: "the-sum",
      title: "Eight clients a week, €1,600 a month",
      blocks: [
        { img: { src: img("en/tam-khach-mot-tuan"), alt: "The sum 5 + 1 + 2 equals 8 clients a week, or 32 clients a month, marked as an example", caption: "Three small leaks add up to 32 clients a month.", w: 900, h: 980 } },
        {
          table: {
            head: ["Why they were lost", "Per week", "Per month (4 weeks)", "At €50 each"],
            rows: [
              ["Late replies", "5", "20", "€1,000"],
              ["Double booking", "1", "4", "€200"],
              ["Forgotten visits", "2", "8", "€400"],
              ["Total", "8", "32", "€1,600"],
            ],
          },
        },
        { p: "The table also tells you where to start: late replies are more than half of it. Keep in mind this is income, not profit, since you also save some product. The rent, though, is the same whether the chair is full or empty." },
        { img: { src: img("en/tien-mat-trong-im-lang"), alt: "The sum 32 times 50 euros equals 1,600 euros, gone in silence, an example for one month", caption: "32 clients × €50 = €1,600.", w: 900, h: 980 } },
        { p: "Why does nobody notice? A client with a bad manicure sends a complaint. A client with no reply sends nothing. No page in the notebook says “lost one today”." },
      ],
    },
    {
      id: "three-fixes",
      title: "Three fixes, one for each leak",
      blocks: [
        { img: { src: img("en/ba-cho-sua"), alt: "Three fixes: bookings in one place for no more double booking, clients pick a free time with no waiting, a reminder a day before for fewer forgotten visits", caption: "Each fix closes one leak.", w: 900, h: 980 } },
        { h3: "1. Every booking in one place" },
        { p: "Clients can ask wherever they like, but the booking lives in one calendar. Write it down during the call, never after. When the whole team looks at the same page, nobody promises a slot that's gone." },
        { h3: "2. Clients pick an open time themselves" },
        { p: "This closes the biggest leak. She opens your booking page, sees what's free and taps it. Nobody has to put down the nail file, and it works while you sleep." },
        { h3: "3. A reminder the day before" },
        { p: "It helps her remember. And if she can't come, you still have a day to give the slot away. Clients who cancel at the very last minute need a different tool: see [when to take a deposit](lesson:dat-coc-giu-lich)." },
        { p: "VaraaAi does all three for free. Clients book online day and night, each tech has a column in the [bookings calendar](lesson:lich-hen), and clients with an email address get an email reminder before the visit. Phone bookings go into the same calendar by hand." },
      ],
    },
    {
      id: "ready-messages",
      title: "Messages you can save and send",
      blocks: [
        { p: "You don't have to leave WhatsApp. Clients will still send photos and ask about designs. Only the time slot moves to the calendar. Save these as quick replies:" },
        {
          table: {
            head: ["When", "What to send"],
            rows: [
              ["Your hands are busy", "“I'm with a client right now. You can see my free times and book here, no need to wait for me: [link]”"],
              ["A regular who prefers texting", "“I've put you down for Thursday at 3 with Lina, gel polish. Is that right?”"],
              ["The day before", "“See you tomorrow at 2 pm! If something's come up, let me know today and we'll find another time.”"],
              ["You double booked", "“I've made a mistake and booked two people. Would you like a coffee and a 30-minute wait, or another time today?”"],
            ],
          },
        },
        { note: "Set an automatic reply with your booking link on Facebook and WhatsApp. Someone who writes at ten at night then has something to tap straight away.", kind: "tip", title: "Put the link where they write" },
        { p: "Where to find the link and where to put it is covered in [sharing your booking link](lesson:chia-se-link)." },
        { p: "And the clients who will never book online? Let them call. Open the calendar while you talk, enter the visit, and read it back before you hang up: day, time, service, tech." },
      ],
    },
  ],
  howTo: {
    title: "Count one week in your own salon",
    id: "count-one-week",
    after: "the-sum",
    lead: "Tape a sheet of paper next to the desk and let the whole team use it for seven days.",
    steps: [
      { name: "Draw three columns", text: "Late reply, double booked, forgotten." },
      { name: "Make a mark for every lost visit", text: "“Already booked elsewhere”, or silence after your late answer, goes in the first. A client who walks out goes in the second. A no-show goes in the third." },
      { name: "Add them up and multiply by four", text: "That's a rough month. In the video: 8 × 4 = 32." },
      { name: "Multiply by your average price", text: "Use your own figure and write it large at the bottom of the sheet." },
      { name: "Fix the longest column first", text: "Count another week a month later and compare." },
    ],
  },
  faq: [
    { q: "What's wrong with taking bookings on WhatsApp?", a: "Nothing, as long as you're only chatting. As a calendar it needs your free hands to answer, it spreads bookings over several places, and it doesn't remind anyone. Those are the three leaks." },
    { q: "How do I stop double bookings in my salon?", a: "Keep one calendar, enter each booking the moment you take it and have the whole team use it. With online booking, a taken slot isn't offered to the next client." },
    { q: "When should I remind clients of their appointment?", a: "The video suggests the day before. She still remembers it the next morning, and if she has to cancel, you have a day to fill the chair." },
    { q: "I work alone. Do I need online booking?", a: "Working alone makes late replies more likely, since nobody else can answer. Count one week first. If “already booked somewhere else” keeps turning up, it's worth a try." },
    { q: "Can I win back a client I answered too late?", a: "You can send one friendly line: “Sorry I was slow last time. With this link you get a time straight away.” It may not bring her back, but she'll know she won't have to wait." },
  ],
  related: ["dat-coc-giu-lich", "tiem-vang-tim-tren-google", "lich-hen", "chia-se-link"],
};

export default article;
