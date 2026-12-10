import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-tri-lieu/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "therapy-acupuncture-and-nutrition-website",
  lesson: "web-tri-lieu",
  category: "website",
  title: "Build a website for acupuncture, therapy, nutrition coaching, at-home lab tests or mother and baby care: online booking that respects privacy",
  metaTitle: "Acupuncture, therapy and nutrition website with booking",
  metaDescription:
    "How to build an acupuncture, therapy or nutrition website from a template: clear prices, online booking, home lab visits and keeping health data private.",
  keyword: "acupuncture website",
  keywords: [
    "therapist website with online booking",
    "online acupuncture booking",
    "nutritionist website",
    "at-home blood test booking",
    "mother and baby care website",
    "counselling practice website",
  ],
  excerpt: "Five templates for health and wellbeing practices: Harmony Acupuncture & Chiropractic, Calm Mind Counselling, Green Plate Nutrition, VitaCheck Home Lab and Little Bloom Mom & Baby. How to price first sessions, take home visits, and why health questions never go in the booking note.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-cham-cuu-harmony", 1200, 675),
    alt: "The Harmony Acupuncture & Chiropractic website home page on a laptop in moss green, with a wooden herbal medicine cabinet and a booking button",
  },
  takeaways: [
    "There are templates for **acupuncture and traditional medicine**, **counselling**, **nutrition coaching**, **at-home lab tests** and **mother and baby care**.",
    "Make the first visit its own service with its own price and a longer time, for example a 60-minute first consultation.",
    "For work at the client's home, turn on **At home** for the service. Clients then enter **Your address**, a date and an **Arrival time**.",
    "The website takes appointments only. Never ask for symptoms, medical history or test results in the booking note.",
    "Patient records, session notes and lab results belong in your practice's own system, not on the website.",
  ],
  intro: [
    "People looking for an acupuncturist, a counsellor or a nutritionist have often been thinking about it for a while. They want to see the price first, know who they will meet, and book a time without phoning a stranger to explain something personal. An acupuncture website, or one for therapy or nutrition, with clear prices, real photos of the practitioners and online booking makes that first step much easier.",
    "This guide uses templates from the VaraaAi [website template](/website) library: Harmony Acupuncture & Chiropractic and Calm Mind Counselling in Hanoi, Green Plate Nutrition and VitaCheck Home Lab in Ho Chi Minh City, and Little Bloom Mom & Baby in Hai Phong. The prices in the templates are demo examples in VND, so replace them with your own. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-tri-lieu",
      title: "Choose a template for the way you work",
      blocks: [
        { p: "All five templates have a home page, a services page, a team section and a booking button fixed to the bottom of the phone screen. They differ in the service groups included and where you meet clients:" },
        {
          table: {
            head: ["Template", "Best for", "Service groups included", "Where you meet"],
            rows: [
              ["Harmony Acupuncture & Chiropractic", "Acupuncture, traditional medicine, chiropractic", "Acupuncture & traditional medicine, Chiropractic", "At your practice"],
              ["Calm Mind Counselling", "Counsellors, psychologists, coaches", "Individual sessions, Couples & online", "At your practice or by video"],
              ["Green Plate Nutrition", "Nutritionists, dietitians", "Consultations, Meal plans & follow-up", "At your practice or online"],
              ["VitaCheck Home Lab", "Sample collection, home nursing", "Lab tests at home, Health checks at home", "At the client's home"],
              ["Little Bloom Mom & Baby", "Pregnancy, postnatal and baby care", "For mums, For babies, plus a shop", "At your salon"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-cham-cuu"), alt: "Harmony Acupuncture & Chiropractic home page on a phone with a herbal medicine cabinet photo and a headline about moving gently again", caption: "The Harmony template for acupuncture and traditional medicine." } },
        { p: "You can change the text, colours, photos and services of any template, so Harmony also works for a physiotherapist and Calm Mind for a life coach. Pick the mood you want: Harmony is warm and natural, Calm Mind soft and lilac, Green Plate fresh and bright, VitaCheck clean like a lab." },
      ],
    },
    {
      id: "bang-gia-cham-cuu-tam-ly",
      title: "Acupuncture and counselling prices: keep the first visit separate",
      blocks: [
        { p: "The first visit always takes longer: you ask questions, check the pulse and posture and explain the treatment plan. If it shares a price and time with a normal session, your whole day runs late. Harmony splits it like this:" },
        {
          table: {
            head: ["Service", "Price", "Time"],
            rows: [
              ["First consultation and pulse reading", "400,000 VND", "60 min"],
              ["Acupuncture", "300,000 VND", "45 min"],
              ["Cupping", "200,000 VND", "30 min"],
              ["Acupressure and massage", "350,000 VND", "60 min"],
              ["First chiropractic consultation", "700,000 VND", "60 min"],
              ["Spinal adjustment", "500,000 VND", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-cham-cuu-nan-chinh-xuong-khop"), alt: "Acupuncture price list on a phone with a first consultation at 400,000 dong, acupuncture at 300,000 dong and cupping at 200,000 dong", caption: "Each service has its own price, time and booking button." } },
        { img: { ...img("trang-chu-website-tham-van-tam-ly"), alt: "Calm Mind Counselling home page in soft lilac with a headline about a calm place to talk and a button to book a free session", caption: "The Calm Mind template for counsellors." } },
        { p: "Calm Mind starts with a free 30-minute first conversation, so clients can meet you before they pay. Then come in-person counselling at 700,000 VND, stress and burnout coaching and online video counselling at 600,000 VND each (all 45 minutes), and couples therapy at 1,000,000 VND for 60 minutes." },
        { img: { ...img("bang-gia-tham-van-tam-ly-online"), alt: "Counselling price list with a free first conversation, in-person counselling at 700,000 dong and stress coaching at 600,000 dong", caption: "A free first meeting lowers the bar for new clients." } },
        {
          ul: [
            "Set each service time to include clearing up and a short break between clients.",
            "Each practitioner has a photo and their own shifts. Clients pick the person they know, or **Any available staff**.",
            "Online sessions are booked just like in-person ones. Send the video call link from your own email or messaging app before the session.",
            "Keep service descriptions short: what happens, how long it takes, what to wear or bring.",
          ],
        },
        { p: "For doctors, dentists and clinics with several specialities, see the [clinic website](lesson:web-phong-kham) guide." },
      ],
    },
    {
      id: "tu-van-dinh-duong",
      title: "Nutrition coaching: consultations, meal plans and follow-ups",
      blocks: [
        { p: "Nutritionists usually work in stages: a first meeting, a meal plan, then a follow-up every few weeks. Green Plate has a consultation at 600,000 VND (60 min), an online consultation at 450,000 VND (45 min), sports nutrition at 650,000 VND (60 min), a 4-week personal meal plan at 1,200,000 VND and a follow-up at 300,000 VND (both 30 min)." },
        { img: { ...img("trang-chu-website-tu-van-dinh-duong"), alt: "Green Plate Nutrition home page with a headline about eating well and living well and a green button to book a consultation", caption: "The Green Plate template for nutritionists." } },
        { p: "The meal plan is set to 30 minutes because that is the meeting where you hand it over and explain it. Writing it happens outside the appointment. To keep clients coming back:" },
        {
          ul: [
            "A **loyalty card**: after a set number of follow-ups, the next one is free.",
            "**Gift cards** for one service, with a % discount, validity in days and a number of uses. Each card has a QR code you check at the practice.",
            "Reminder emails go out 24 hours and 2 hours before the appointment.",
          ],
        },
        { p: "Loyalty cards, gift cards, countdown offers and discount codes are explained in [website template features](lesson:web-tinh-nang)." },
      ],
    },
    {
      id: "xet-nghiem-tai-nha",
      title: "Lab tests and nursing at home: clients enter an address",
      blocks: [
        { p: "VitaCheck is different from the others: every service happens at the client's home. It offers a basic blood test (450,000 VND), a vitamin and iron panel (650,000 VND), a thyroid test (350,000 VND), a full health check (1,890,000 VND), blood pressure and ECG at home (400,000 VND) and home nursing (300,000 VND)." },
        { img: { ...img("trang-chu-website-xet-nghiem-tai-nha"), alt: "VitaCheck Home Lab home page with a headline about lab tests without queues and a button to book a sample collection", caption: "VitaCheck: a nurse comes to the client to take samples." } },
        { p: "When a client opens a home service, the booking step asks for **Your address**, then a **Date** and an **Arrival time**. There is no staff choice; free times follow your team's schedule as usual. At the end there is a **Note (optional)** box and the total reads **Total · pay when the job is done**. The client taps **Book a home visit**." },
        { img: { ...img("nhap-dia-chi-xet-nghiem-tai-nha"), alt: "Booking a basic blood test at home for 450,000 dong with an address field, a date picker and arrival times", caption: "The client enters an address, a date and an arrival time." } },
        {
          ol: [
            "Go to **Settings**, open **Booking & policies**, find **Extra features** and turn on **At-home services**.",
            "Open **At-home services** in the dashboard menu and switch on **At home** for each service done at the client's place.",
            "**Home visits (next 14 days)** lists upcoming visits with the address and a **Directions** button.",
          ],
        },
        { note: "The service time covers the visit, not the drive. If your team travels far between homes, make the time a little longer or name the areas you cover in the description.", kind: "tip", title: "Travel time" },
        { p: "Cleaning, repairs and beauty at home use the same feature, see the [home service website](lesson:web-tai-nha) guide." },
      ],
    },
    {
      id: "me-va-be",
      title: "Mother and baby: in-salon services plus a shop",
      blocks: [
        { p: "Little Bloom Mom & Baby in Hai Phong works at its own premises, not at home. For mums it has pregnancy massage (450,000 VND, 60 min) and postnatal care (650,000 VND, 90 min). For babies it has a newborn bath (200,000 VND, 45 min), a baby massage class (250,000 VND, 60 min) and advice on choosing baby gear (100,000 VND, 30 min)." },
        { img: { ...img("trang-chu-website-me-va-be"), alt: "Little Bloom Mom & Baby home page with a mother holding a baby, a shop button and a button to book care for mum and baby", caption: "Little Bloom takes bookings and sells baby products." } },
        {
          ul: [
            "The template has 12 products, so the home page shows a shop button and a shop section. The shop only appears when you have products.",
            "If you visit families at home for newborn baths or postnatal care, turn on **At home** for just those services.",
            "Say in the description from which month pregnancy massage is offered and what to bring for the baby.",
          ],
        },
      ],
    },
    {
      id: "rieng-tu-suc-khoe",
      title: "Privacy: the website books appointments, it does not keep health records",
      blocks: [
        { p: "This is the most important part. A VaraaAi website is where clients choose a service and a time and leave their name, email and phone number. It is not a patient record, a session file or a place to deliver lab results." },
        { note: "Do not write things like \"describe your symptoms in the note\" in a service description, and never ask for medical history, medication, diagnoses or test results through the booking note. Ask those questions in the session and keep the answers in your practice's own system, where only the right people can see them.", kind: "warn", title: "No health questions in the booking note" },
        {
          ul: [
            "Use the note for practical things only: floor, door code, language, parking.",
            "If a client writes health details in the note anyway, do not copy them anywhere. Ask again in the session and record it in your own files.",
            "Send lab results the way your lab already does, not through the booking page.",
            "For counselling, give services neutral names like Individual session, because the service name appears in confirmation and reminder emails.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Open online booking for your practice",
    lead: "It takes about 30 minutes.",
    supplies: ["Prices and session lengths", "Real photos of your practitioners", "A list of services done at clients' homes, if any"],
    steps: [
      { name: "Create a website from a template", text: "Pick the closest template: acupuncture, counselling, nutrition, home lab or mother and baby, and tap Use this template." },
      { name: "Edit the price list", text: "Make the first visit its own service with the right price and time." },
      { name: "Add your team", text: "Add practitioners or nurses with photos and shifts." },
      { name: "Turn on home visits if needed", text: "Settings, Booking & policies, Extra features, At-home services. Then switch on At home for each service." },
      { name: "Check descriptions", text: "Remove any line that asks clients to write symptoms or medical history when booking." },
      { name: "Test it", text: "Book one session at the practice and one home visit from another phone." },
    ],
  },
  faq: [
    { q: "Is an acupuncture or counselling website free?", a: "Yes. The website and online booking are free. New websites get a 30-day Pro trial." },
    { q: "Can clients book online video sessions?", a: "Yes. Create a separate service such as Online counselling (video). Clients book it like any other, and you send the video link before the session." },
    { q: "Can I offer a free first meeting?", a: "Yes. Calm Mind has a 30-minute first conversation priced at 0." },
    { q: "How does the nurse know where to go for a home lab test?", a: "The client enters an address when booking. You see the visits with the address and a Directions button under At-home services." },
    { q: "Should clients write their medical history when booking?", a: "No. The website takes appointments only. Ask about health in the session and keep it in your practice's own system." },
    { q: "Does Little Bloom do home visits?", a: "The Little Bloom template works at its own premises. If you visit families at home, turn on At home for those services only." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham", "web-tai-nha"],
};

export default article;
