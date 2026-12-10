import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-dao-tao/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "training-academy-and-language-school-website",
  lesson: "web-dao-tao",
  category: "website",
  title: "Build a website for a beauty academy, vocational school or language school: trial lessons, placement tests, group classes and course packs",
  metaTitle: "Training academy and language school website with booking",
  metaDescription:
    "How to build a training academy or language school website from a template: trial lessons, free placement tests, group classes with places, 1-to-1 and packs.",
  keyword: "training academy website",
  keywords: [
    "language school website",
    "beauty academy website",
    "book a course online",
    "nail course website",
    "book a trial lesson",
    "class booking software",
  ],
  excerpt: "Two templates for teaching businesses: Bella Beauty Academy (nail, lash and skin care courses) in Ho Chi Minh City and Lingo Bridge Language Center in Hanoi. How to write a course price list, offer a trial lesson or free placement test, turn on Group classes to limit places, and sell multi-session packs.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-hoc-vien-lam-dep-bella", 1200, 675),
    alt: "The Bella Beauty Academy home page on a laptop with a large headline about learning a beauty trade and a button to sign up for a course",
  },
  takeaways: [
    "There are templates for **beauty and vocational academies** (Bella Beauty Academy) and **language schools and tutors** (Lingo Bridge).",
    "Put a small first step at the top: a cheap **trial lesson** or a **free placement test**. People book that far more easily than a whole course.",
    "Both templates use normal booking: the student **picks a course, a teacher and then a day and time**. This suits 1-to-1 lessons and flexible schedules.",
    "For classes on a fixed timetable, turn on **Group classes**: each session has a **number of places** and a **waitlist** when it is full.",
    "Sell multi-session packs as a **gift card with several uses**, with a QR code you scan at each lesson.",
  ],
  intro: [
    "Someone who wants to learn nail art or improve their English usually compares a few places before paying. A good training academy website answers their three questions straight away: what will I learn, how long does it take, and what does it cost. Then it gives them one small step they can book on their phone, such as a trial lesson or a placement test.",
    "This guide uses two templates from the VaraaAi [website template](/website) library: Bella Beauty Academy in Ho Chi Minh City and Lingo Bridge Language Center in Hanoi. The prices in the templates are demo examples in VND, so replace them with your own. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-dao-tao",
      title: "Choose a template for your kind of school",
      blocks: [
        {
          table: {
            head: ["Template", "Best for", "Home page style"],
            rows: [
              ["Bella Beauty Academy", "Beauty academies, nail, lash and spa courses, short workshops", "Deep plum, large type, gold sign-up button"],
              ["Lingo Bridge Language Center", "Language schools, tutors, kids' classes, speaking clubs", "Bright, orange buttons, invites a free placement test"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-hoc-vien-lam-dep"), alt: "The Bella Beauty Academy home page on a phone with a headline about learning a beauty trade and a button to sign up for a course", caption: "The Bella Beauty Academy template." } },
        { p: "The Bella home page tells students what they get: small classes, practice on real models, a certificate, and an invitation to start with a trial lesson. The main button leads to course sign-up and a second button shows all services." },
        { img: { ...img("trang-chu-website-trung-tam-ngoai-ngu"), alt: "The Lingo Bridge home page on a phone with a headline about speaking a language with confidence and a button to book a free placement test", caption: "The Lingo Bridge Language Center template." } },
        { p: "Lingo Bridge puts a button for a free placement test right under the headline. For a language school, this is the easiest way to get in touch with people who are looking for a class. Change the headline to suit your own students, for example “IELTS 6.5 in three months” or “Learn nails and start working after 5 lessons”." },
      ],
    },
    {
      id: "bang-gia-khoa-hoc",
      title: "Your course price list: sessions, length and what students learn",
      blocks: [
        { p: "Bella splits its courses into three groups: nail courses, lash courses, and skin care and business." },
        {
          table: {
            head: ["Course", "Fee", "Length"],
            rows: [
              ["Basic nails (5 sessions)", "6,500,000 VND", "360 min"],
              ["Advanced nail art", "3,500,000 VND", "300 min"],
              ["Gel extension course", "5,000,000 VND", "360 min"],
              ["Classic lash extensions", "5,500,000 VND", "360 min"],
              ["Advanced volume lashes", "4,500,000 VND", "300 min"],
              ["Facial care course", "5,000,000 VND", "360 min"],
              ["Open your own salon", "2,000,000 VND", "180 min"],
              ["Trial lesson", "100,000 VND", "120 min"],
            ],
          },
        },
        { img: { ...img("khoa-hoc-nail-noi-mi-va-gia"), alt: "The Bella Beauty Academy nail course list with Basic nails in 5 sessions at 6,500,000 VND, advanced nail art and a gel course", caption: "The nail course group." } },
        {
          ul: [
            "Put the **number of sessions** in the course name, like “Basic nails (5 sessions)”. The service length is the length of one lesson in the calendar.",
            "Use the short description to say **what students can do** after the course.",
            "For advanced courses, say **who should take them**, for example people who already do classic lashes.",
            "A short business course, like “Open your own salon”, shows students where the training leads.",
          ],
        },
        { img: { ...img("buoi-hoc-thu-va-khoa-kinh-doanh"), alt: "Bella course list with the business course at 2,000,000 VND, a trial lesson at 100,000 VND and a cancellation policy box", caption: "A 100,000 VND trial lesson and the cancellation policy." } },
        { p: "Under the price list there is a cancellation policy box. Bella lets students switch to another course for free if they tell the school three days ahead. Write your own rule there, because students often ask about it before paying." },
      ],
    },
    {
      id: "hoc-thu-kiem-tra-trinh-do",
      title: "Trial lessons and placement tests: the student's first step",
      blocks: [
        { p: "Few people pay 6 million dong for a course before they meet the teacher. That is why both templates have a small service to start with:" },
        {
          ul: [
            "Bella has a **trial lesson** at 100,000 VND: two hours of practice to see if the trade suits you.",
            "Lingo Bridge has a group for advice and testing, with a **placement test** (writing and speaking) and a **study plan consultation**, both free and 30 minutes long.",
          ],
        },
        { img: { ...img("kiem-tra-trinh-do-mien-phi"), alt: "Lingo Bridge services for advice and testing with a free placement test and a free study plan consultation, 30 minutes each", caption: "A free placement test and consultation." } },
        { p: "Students book these like a salon appointment: they pick the service, tap **“Continue”**, choose a person or **“Any available staff”**, pick a day and a time and tap **“Confirm booking”**. You get the booking with their phone number and email. After the test you know their level and can invite them to the right class." },
        { note: "Give free sessions a fixed length and a named person, like Thu Ha, the study advisor at Lingo Bridge. Students who know who they will meet miss fewer appointments, and reminder emails 24 hours and 2 hours before help too.", kind: "tip", title: "Treat free sessions seriously" },
      ],
    },
    {
      id: "lop-nhom-va-1-kem-1",
      title: "Small group classes and 1-to-1 lessons",
      blocks: [
        { p: "Lingo Bridge prices its lessons one session at a time:" },
        {
          table: {
            head: ["Lesson", "Price", "Length"],
            rows: [
              ["Small group class (up to 8 students)", "250,000 VND", "90 min"],
              ["1-to-1 lesson", "450,000 VND", "60 min"],
              ["English for kids (age 5 to 10)", "200,000 VND", "60 min"],
              ["Online lesson", "350,000 VND", "60 min"],
              ["Speaking club", "100,000 VND", "60 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-lop-nhom-va-hoc-1-kem-1"), alt: "Lingo Bridge price list with a small group class at 250,000 VND for 90 minutes, a 1-to-1 lesson at 450,000 VND and English for kids", caption: "Small group classes and 1-to-1 lessons." } },
        { p: "Keep 1-to-1 and online lessons bookable with a teacher. The student picks Mai Anh (IELTS 8.5) or James (native speaker) and then a free time in that teacher's calendar. Add teachers under **Staff** with a photo, name, title and teaching hours." },
        { img: { ...img("chon-giang-vien-dat-khoa-hoc"), alt: "Booking step for the basic nail course at 6,500,000 VND with a choice of any available staff or the teacher Le Ha Na", caption: "Choose a teacher, then a day." } },
        { p: "At Bella, each course is linked to the teachers who teach it. The nail course only shows the head nail teacher, and the lash courses show the lash teacher, so students cannot pick the wrong person." },
        { p: "Note that in both templates the small group class is still booked the normal way. “Up to 8 students” is only a description and nothing counts the places. If you want a real limit, turn on Group classes as described below." },
      ],
    },
    {
      id: "bat-lop-nhom",
      title: "Classes on a timetable: turn on Group classes to limit places",
      blocks: [
        { p: "An evening conversation class on Tuesdays and Thursdays for 8 people, or a Saturday nail class for 6, should use **Group classes**:" },
        {
          ol: [
            "Go to **Settings**, open **Booking & policies**, find **Extra features** and turn on **Group classes**.",
            "Open **Group classes** in the admin menu. Tick **Group class** for each service you teach as a class.",
            "Enter the **Places per session**, for example 8.",
            "Under **Weekly schedule**, tap **“Add a class time”** for each session: the day, the time and the teacher. Then tap **“Save”**.",
          ],
        },
        { p: "Students who open the class see **“Choose a session”** with the sessions in the next two weeks, each showing places left, for example **“5 places left”**. They choose the number of **Places**, enter their details and tap **“Book my place”**. A class can also say **“Pay at the class”**." },
        { p: "A full session shows **“Full · Waitlist”**, and students tap **“Join the waitlist”**. When someone cancels, everyone waiting gets an email at once and the first to book gets the place. In Group classes you can see how many people booked each session and who is waiting." },
        { note: "Placement tests, consultations and 1-to-1 lessons stay bookable with a teacher. Group classes are for lessons with a fixed time and many students. Both work side by side on the same website.", kind: "tip", title: "You do not need Group classes for everything" },
        { p: "Class booking works the same way as in a yoga studio. See more examples in the guide to [gym, yoga and fitness class websites](lesson:web-gym-yoga)." },
      ],
    },
    {
      id: "goi-khoa-hoc-cua-hang",
      title: "Multi-session packs, offers and selling study materials",
      blocks: [
        { p: "Language schools often sell packs, such as ten 1-to-1 lessons. On the website, create a **gift card with several uses**: link it to the 1-to-1 lesson, give it a percentage discount, set 10 uses and a validity of 90 days. The student buys it online and gets a card with a QR code, which you scan once at each lesson. Parents can also buy one for their child." },
        {
          ul: [
            "An **offer** with a countdown for a new course intake, for example 10% off for early sign-ups.",
            "A **discount code** for students who bring a friend, or for groups who sign up together.",
            "A **loyalty card** for the speaking club: after a set number of visits, one session is free.",
          ],
        },
        { p: "Both templates have a small shop. Lingo Bridge sells study materials such as books and flashcards, and a beauty academy can sell starter kits. The shop menu only appears when you have products." },
        { img: { ...img("cua-hang-sach-hoc-tieng-anh"), alt: "The shop on the Lingo Bridge website with a study materials category, books and flashcards among the staff picks", caption: "Sell books and study materials on the same website." } },
        { p: "Gift cards, offers, discount codes and the shop are explained in the guide to [website template features](lesson:web-tinh-nang). If you run short workshops or photo sessions, also read the guide to [photo studio, workshop and consulting websites](lesson:web-studio)." },
      ],
    },
  ],
  howTo: {
    title: "Open online sign-up for your school",
    lead: "Takes about 30 to 45 minutes.",
    supplies: ["Your courses, number of sessions and fees", "Teachers' names, photos and subjects", "Your course start dates or weekly class timetable"],
    steps: [
      { name: "Create the website from a template", text: "Pick Bella Beauty Academy for vocational training or Lingo Bridge for languages, then tap Use this template." },
      { name: "Edit the price list", text: "Rename the courses and add the number of sessions, the fee, the length of one lesson and what students learn." },
      { name: "Add a first step", text: "Create a cheap trial lesson or a free placement test, and point the main button to it." },
      { name: "Add your teachers", text: "Under Staff, add a photo, name, title and teaching hours, and link each teacher to their courses." },
      { name: "Turn on Group classes for fixed classes", text: "Go to Settings, Booking & policies, Extra features and turn on Group classes. Enter the places and weekly schedule." },
      { name: "Create a multi-session pack", text: "Create a gift card with several uses for the service, with a discount and a validity period." },
    ],
  },
  faq: [
    { q: "Is a training academy website free?", a: "Yes. The website, booking and group classes are all free. New websites get a 30-day Pro trial." },
    { q: "How do students book a course with several sessions?", a: "In both templates the student books the first lesson in the calendar, and the service length is one lesson. You arrange the rest with them, or use Group classes with a weekly schedule so students book each session themselves." },
    { q: "What happens when a class is full?", a: "With Group classes on, the session shows as full and students can join the waitlist. When someone cancels, the people waiting get an email straight away." },
    { q: "How do I sell a 10-lesson pack?", a: "Create a gift card with 10 uses for the service, with a percentage discount and a validity period. Scan the QR code on the card at each lesson." },
    { q: "Can the placement test be free?", a: "Yes. Lingo Bridge has a free placement test and a free study plan consultation. Students still choose a time and leave their phone number and email." },
    { q: "Can I sell books or kits on the website?", a: "Yes. Add products to your stock and the shop menu appears on the website." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-gym-yoga", "web-studio"],
};

export default article;
