import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-phong-kham/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "clinic-and-dental-website-with-online-booking",
  lesson: "web-phong-kham",
  category: "website",
  title: "Build a website for a medical, dental, skin or physio clinic: clear prices, choosing a doctor and online appointments",
  metaTitle: "Clinic and dental website with online appointment booking",
  metaDescription:
    "How to build a clinic, dental, dermatology or physio website from a ready template: prices by specialty, doctor profiles and online booking for patients.",
  keyword: "clinic website",
  keywords: [
    "dental website",
    "book a doctor's appointment online",
    "clinic website template",
    "clinic appointment booking software",
    "dermatology clinic website",
    "physiotherapy website",
  ],
  excerpt: "Four templates for healthcare: Bright Smile Dental (dentist), Nordlys Clinic (general practice), Clarity Skin Clinic (dermatology) and Motion Physio (physiotherapy). How to organise specialties, show visit prices, introduce your doctors and take appointments online.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-nha-khoa-bright-smile-dental", 1200, 675),
    alt: "The home page of the Bright Smile Dental website on a laptop in turquoise, with a photo of the clinic and a button to book an appointment",
  },
  takeaways: [
    "There are four templates: **Bright Smile Dental** (dentist), **Nordlys Clinic** (general practice), **Clarity Skin Clinic** (dermatology) and **Motion Physio** (physiotherapy).",
    "Group services by **specialty** or **type of treatment**, and give each visit a price and a length so appointments never overlap.",
    "Patients **choose a doctor** or “Any available staff”, then a date and time. Each doctor only shows their own free times.",
    "For long treatments such as implants or veneers, start with a **low-cost consultation** and book the treatment itself afterwards.",
    "The website introduces the clinic and takes appointments. It does **not** keep patient records, so never ask about symptoms or medical history in the booking notes.",
  ],
  intro: [
    "Patients usually find a clinic on Google and want three answers straight away: where it is, what a visit costs and whether there is a time free today. A clinic website with clear prices and online booking answers all three, and it saves your reception desk from calls that only ask about free times.",
    "This guide uses the healthcare templates in the VaraaAi [website template](/website) library: Bright Smile Dental in Hanoi, Nordlys Clinic in Da Nang, and Clarity Skin Clinic and Motion Physio in Ho Chi Minh City. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-phong-kham",
      title: "Choose the right template for your clinic",
      blocks: [
        {
          table: {
            head: ["Template", "Best for", "Service groups"],
            rows: [
              ["Bright Smile Dental", "Dentists and orthodontists", "Check-ups & Cleaning; Cosmetic Dentistry; Treatment & Implants"],
              ["Nordlys Clinic", "General practice and family clinics", "General Check-ups; Specialists"],
              ["Clarity Skin Clinic", "Dermatology and medical aesthetics", "Consultations; Laser & Rejuvenation; Medical Skincare"],
              ["Motion Physio", "Physiotherapy and rehabilitation", "Physiotherapy; Rehabilitation"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-nha-khoa"), alt: "The Bright Smile Dental home page on a phone with a headline about healthy teeth and a confident smile, and a Book an appointment button", caption: "The Bright Smile Dental template for dentists." } },
        { p: "All four templates use light colours and a tidy layout, so the clinic feels clean and trustworthy from the first screen. The main button says **“Book an appointment”** or **“Book a session”** rather than a vague “Book”, so patients know exactly what happens when they tap it." },
        { img: { ...img("trang-chu-website-phong-kham"), alt: "The Nordlys Clinic home page with General Practice and Specialists labels, a headline about a doctor when you need one and a booking button", caption: "The Nordlys Clinic template for general practice." } },
      ],
    },
    {
      id: "bang-gia",
      title: "Prices: group them by specialty and show the price and length",
      blocks: [
        { p: "Many patients feel awkward asking what a visit costs. When the price is right there on the website, they book with more confidence. The dental template comes with these example prices, which you change to your own:" },
        {
          table: {
            head: ["Service", "Price", "Length"],
            rows: [
              ["General dental check-up", "200,000 VND", "30 min"],
              ["Scale and polish", "350,000 VND", "45 min"],
              ["Children's dental check-up", "150,000 VND", "30 min"],
              ["In-clinic teeth whitening", "2,500,000 VND", "75 min"],
              ["Implant consultation", "100,000 VND", "45 min"],
              ["Braces follow-up", "300,000 VND", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-dich-vu-nha-khoa"), alt: "The dental price list on a phone with a general check-up at 200,000 VND, scale and polish at 350,000 VND and a children's check-up at 150,000 VND", caption: "Each service has a photo, a description, a price and a length." } },
        {
          ul: [
            "The **length** is how long the dental chair or treatment room is taken. Get it right and appointments will not overlap.",
            "When the price depends on the patient (implants, braces, veneers), offer a low-cost **consultation** instead. The doctor gives a detailed quote after the examination.",
            "Say in the description what the price includes, for example “X-ray included” or “medication not included”.",
          ],
        },
        { p: "A general practice groups its services by **specialty**: ear, nose and throat, women's health, children's health, eye checks. Each specialty is one service, linked to the doctors who actually provide it." },
        { img: { ...img("chuyen-khoa-phong-kham-tren-website"), alt: "The Nordlys Clinic services page with a general medical check-up at 200,000 VND, a health check package at 1,200,000 VND and a Specialists group", caption: "General check-ups and specialist visits." } },
      ],
    },
    {
      id: "bac-si",
      title: "Introduce your doctors and let patients choose one",
      blocks: [
        { p: "Patients like to come back to the doctor who saw them last time. In your admin page, under **Staff**, add each doctor with a photo, a title (for example “Dr Tran Mai”), the services they provide and their working hours. A short line about each doctor's experience also helps a new patient decide." },
        { img: { ...img("chon-bac-si-dat-lich-kham"), alt: "Booking a general dental check-up with the Choose staff step showing Any available staff, Dr Tran Mai, Dr Minh Khoi and a December calendar", caption: "The patient chooses a doctor, then a date." } },
        {
          ol: [
            "The patient picks a service and taps **“Continue”**.",
            "Under **“Choose staff”**, they pick a doctor or **“Any available staff”**.",
            "They choose a date on the calendar. Only the times when that doctor is free are shown.",
            "They enter their name, phone number and email, then tap **“Confirm booking”**. The patient gets a confirmation email and a reminder before the appointment.",
          ],
        },
        { note: "Keep the booking notes for practical things, such as “needs wheelchair access” or “bringing a small child”. Do not ask patients to describe their symptoms or medical history on the website. Ask about those in person at the appointment.", kind: "warn", title: "Do not ask for medical information on the website" },
      ],
    },
    {
      id: "da-lieu-vat-ly-tri-lieu",
      title: "Dermatology and physiotherapy: courses of several sessions",
      blocks: [
        { p: "The **Clarity Skin Clinic** template has three groups: **Consultations** (a skin consultation with a doctor at 300,000 VND, acne treatment, pigmentation treatment), **Laser & Rejuvenation** (laser toning, microneedling) and **Medical Skincare** (hydrating treatments, aftercare). Put the **doctor's skin consultation** first, so new patients know where to start." },
        { p: "The **Motion Physio** template separates the **first visit** (60 minutes, 500,000 VND) from **follow-up visits** (45 minutes, 400,000 VND). The first visit is longer because it includes an assessment. Add services such as sports injuries, rehabilitation after surgery and balance training for older adults." },
        { img: { ...img("trang-chu-website-vat-ly-tri-lieu"), alt: "The Motion Physio home page on a dark blue background with a headline about getting back to what you love and a Book a session button", caption: "The Motion Physio template for physiotherapy." } },
        { p: "A course of several sessions can be sold as a multi-use **gift card**, for example a pack of 5 physio sessions at 10% off. The patient buys it on the website and gets a card with a QR code, which the clinic scans once at each visit. How to set it up is in the guide to [website template features](lesson:web-tinh-nang)." },
        { p: "Turn on the **waiting list** so that when someone cancels, patients who are waiting hear about the free time straight away. In a busy clinic this fills a lot of empty slots that would otherwise go unused." },
      ],
    },
  ],
  howTo: {
    title: "Start taking clinic appointments online",
    lead: "It takes about 30 minutes.",
    supplies: ["A list of services and visit prices", "Names, photos and working hours of your doctors", "Your opening hours"],
    steps: [
      { name: "Create the website from a template", text: "Choose the template that matches your field: dentist, general practice, dermatology or physiotherapy, then tap Use this template." },
      { name: "Edit the prices", text: "Change the name, price and length of each service. For treatments with a variable price, offer a consultation instead." },
      { name: "Add your doctors", text: "Go to Staff and add each doctor with a photo, title, the services they provide and their shifts." },
      { name: "Enter your opening hours", text: "Online appointments only appear within your opening hours and each doctor's shifts." },
      { name: "Replace the photos and text", text: "Use photos of your own clinic and team, and write an introduction that mentions your city." },
      { name: "Make a test booking", text: "Book an appointment from another phone and check that it shows in your admin page and that the confirmation email arrives." },
    ],
  },
  faq: [
    { q: "Is a clinic website free?", a: "Yes. The website and online appointment booking are both free. New websites get a 30-day Pro trial." },
    { q: "Can I keep patient records on the website?", a: "No. The website is for introducing your clinic and taking appointments. Patient records belong in your clinic's own patient record system." },
    { q: "Can patients choose their doctor?", a: "Yes. Patients pick a doctor or “Any available staff”, and only that doctor's free times are shown." },
    { q: "How do I list prices for implants or braces when every case is different?", a: "List a low-cost consultation. The doctor gives a detailed quote after the examination." },
    { q: "What if a patient cancels?", a: "Patients can cancel from their confirmation email. If the waiting list is on, people who are waiting are told that a time has come free." },
    { q: "Are patients reminded before their appointment?", a: "Yes. Patients get a confirmation email when they book and a reminder email before the appointment." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-nha-hang"],
};

export default article;
