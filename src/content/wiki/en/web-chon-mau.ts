import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-chon-mau/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "free-website-templates-guide",
  lesson: "web-chon-mau",
  category: "website",
  title: "Pick a free website template and have your own site in 5 minutes: a step-by-step guide on your phone",
  metaTitle: "Free website templates: your own site in 5 minutes",
  metaDescription:
    "How to pick from VaraaAi's free website templates: filter by industry, try the live demo, tap Use this template, add your name and email, and go live.",
  keyword: "free website templates",
  keywords: [
    "nail salon website template",
    "spa website template with booking",
    "make a free website on your phone",
    "website template for a small shop",
    "build a website without coding",
    "choose a website design for a small business",
  ],
  excerpt: "Open the library, filter by industry, try the live demo, tap “Use this template” and enter your business name and email. Your website goes live right away, with a 30-day Pro trial.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-mau-lam-dep-aurelia-tren-may-tinh", 1200, 675),
    alt: "The home page of the Aurelia Beauty website template on a laptop, with an elegant salon photo, the salon name and a booking button",
  },
  takeaways: [
    "The library on the [Website](/website) page has about 50 templates, sorted by industry and by market: **Vietnam** or **Europe**.",
    "Every template is a working website: tap **“View website”** to try booking, browse services, the shop and offers just like a real client.",
    "Tap **“Use this template”**, enter your salon name, email and a password, and your website is created at once, with the template's name replaced by yours.",
    "The website is **free forever**. New websites get a 30-day Pro trial, no bank card needed.",
    "After that you change the text, photos, services and prices right on your phone, with no code.",
  ],
  intro: [
    "Many small business owners need a website where clients can see the services and book, but they put it off because a designer costs money and every price change means asking someone for help. VaraaAi's free website templates solve that: you pick a template that already has text, photos, services and products filled in, then change only what belongs to your own business.",
    "This guide walks through each step, from opening the template library to the moment your website is live, with screenshots taken on a phone. The whole process takes about 5 minutes.",
  ],
  sections: [
    {
      id: "website-mau-la-gi",
      title: "What a website template is, and how it differs from building from scratch",
      blocks: [
        { p: "A website template on VaraaAi is a complete sample business: a home page, a service list with prices and durations, photos of the space, the team, reviews, a product shop, an offers page and a booking button. When you use a template, all of that is copied into your account, and the template's name is changed to the business name you type in." },
        { p: "If you build from scratch, you have to plan the layout, find photos, write every line of the introduction and enter each service one by one. With a template you start from a website that already looks good and already works, then change it bit by bit. Most owners only need to change the name, a few photos, the service prices and the phone number before they can send the link to clients." },
        {
          table: {
            head: ["", "Building from scratch", "Using a website template"],
            rows: [
              ["Time until the site is live", "A few days to a few weeks", "About 5 minutes"],
              ["Photos and text", "You find and write them yourself", "Already there, swapped for your own over time"],
              ["Online booking", "You have to add another tool", "Built into the template"],
              ["Shop, offers, reviews", "Often cost extra", "Built in, free"],
              ["Changes later on", "Ask a web designer", "Edit it yourself on your phone"],
            ],
          },
        },
        { note: "A website template is not a draft to look at. Every template is a working website, so what you see when you tap “View website” is exactly what your clients will see.", kind: "info", title: "Trying it out is using it" },
      ],
    },
    {
      id: "mo-thu-vien",
      title: "Open the website template library and choose a market",
      blocks: [
        { p: "Go to the [Website](/website) page on varaaai.com and scroll down to **“Website templates”**. At the top there are two buttons: **“Vietnam”** and **“Europe”**. The Vietnam templates have prices in Vietnamese dong and text in Vietnamese. The Europe templates have prices in euros and text in English or Finnish." },
        { img: { ...img("thu-vien-mau-website"), alt: "The website template library on a phone with the two market buttons, the All button and three industry groups (Vietnamese version)", caption: "The template library: pick the market at the top, then filter by industry group." } },
        { p: "The page picks the market for you based on where you are, but you can switch at any time. If your business is in Europe, choose the Europe templates so the prices and text are right from the start and you have less to change." },
      ],
    },
    {
      id: "loc-theo-nganh",
      title: "Filter templates by industry: beauty, food, services, real estate",
      blocks: [
        { p: "Below the two market buttons are the filter buttons. **“All”** shows every template, grouped by industry. The other three buttons open a detailed list of industries:" },
        {
          ul: [
            "**Beauty & Health**: nails, hair, lashes, spa, aesthetic clinics, healthcare, gyms, pet care.",
            "**Food & Leisure**: restaurants, cafes, karaoke, sports courts, workshops, photography, fashion and bridal wear.",
            "**Services & Education**: study abroad and consulting, language schools, car and phone repair, home services, real estate and apartment agencies.",
          ],
        },
        { img: { ...img("loc-mau-theo-nganh"), alt: "The Services and Education menu open, listing industries such as consulting, education, automotive, home services and real estate agencies with the number of templates", caption: "Each industry shows its number of templates on the right. Industries without a template say “Coming soon”." } },
        { p: "An industry that has no template of its own yet is marked **“Coming soon”**. While you wait, pick a template that is close and change the text, photos and services. For example, a head spa can use a spa template, and an air conditioning repair business can use a home services template." },
      ],
    },
    {
      id: "xem-thu-mau",
      title: "Try the live demo before you choose",
      blocks: [
        { p: "Each template card has a picture of the home page in a browser frame and three buttons. **“View website”** opens the sample website in a new tab. You can try everything as a real client would: browse the services, pick a booking time, add a product to the cart, open the offers page. Orders and bookings in a template are test data, so nobody is disturbed." },
        { p: "**“See details”** opens the template's description page: screenshots of the pages, which businesses the template suits, which pages it has, and reviews from people who have looked at it. This page also has a large **“View live demo”** button and a **“Use this template”** button." },
        { img: { ...img("trang-mo-ta-mau-website"), alt: "The description page of the Flutter Lash Studio template with the website shown on a phone and a laptop, a strip of demo screenshots and the live demo button", caption: "A template's detail page: screenshots of the pages, a button to open the live demo and a button to use the template." } },
        { note: "Open the template on your own phone. Most clients look at websites and book on their phones, so a template that looks good and is easy to tap on a phone is the one that suits your business.", kind: "tip", title: "Look at it on a phone" },
      ],
    },
    {
      id: "dung-mau",
      title: "Tap “Use this template” to create your website",
      blocks: [
        { p: "Once you have found a template you like, tap **“Use this template”**. A small panel slides up from the bottom of the screen with these fields:" },
        {
          ul: [
            "**Salon name**: the name that replaces the template's name everywhere on the website, for example Lily Nail & Spa.",
            "**Email** and **Password (at least 8 characters)**: these create your account for managing the site. If you already have a business on VaraaAi and are signed in, the panel does not ask for a name, email or password: the template is applied to the business you already have.",
            "**Gift code (if you have one)**: a code from a VaraaAi ad that gives you the Pro plan free for longer. If you have no code, leave it empty.",
          ],
        },
        { img: { ...img("bang-dung-mau-website"), alt: "The panel for using the Aurelia Beauty Lounge template with fields for the salon name, email, password, gift code and the create button", caption: "Only four fields. Leave the gift code empty if you have none." } },
        { p: "Tap **“Create my website”**. A few seconds later you are taken straight to your new website. All of the template's services, photos, products and offers have been copied over, with your business name on them. At the top there is a bar for the owner with an **“Edit website”** button that only you can see." },
      ],
    },
    {
      id: "gia-va-goi",
      title: "How free the website templates are, and what Pro adds",
      blocks: [
        { p: "The website is free forever, with no time limit and no bank card needed. The Free plan already has everything a business needs to take clients:" },
        {
          table: {
            head: ["Free plan", "Pro adds"],
            rows: [
              ["A 7-page website, unlimited online booking", "AI chat that answers clients 24/7"],
              ["A product shop and gift cards", "Email marketing to chosen client groups"],
              ["Services, photos, offers, reviews, fanpage", "Affiliate links with commission"],
              ["Appointments, clients, staff and income", "Your own domain, for example yoursalon.com"],
              ["A “Free website by VaraaAi” line at the bottom", "No VaraaAi line"],
            ],
          },
        },
        { p: "New websites get a 30-day Pro trial. After 30 days the website keeps running on the Free plan, and your bookings and everything you changed stay as they are. Monthly and yearly Pro prices are in the **“Pricing”** part of the [Website](/website) page." },
      ],
    },
    {
      id: "sau-khi-tao",
      title: "What to do right after your website is live",
      blocks: [
        { p: "Your website is live, but it still has the template's photos and prices. Do these five things in order. Each one takes a few minutes:" },
        {
          ol: [
            "Change the **logo, phone number, address and opening hours** so clients call and find the right place.",
            "Change the **price and duration of each service**, and delete services you do not offer.",
            "Replace the **header photo** with a real photo of your business. Bright, sharp, landscape photos look best.",
            "Rewrite the **headline and introduction** on the home page in your own words.",
            "**Make a test booking** from another phone to be sure everything works, then send the link to your clients.",
          ],
        },
        { p: "Tap **“Edit website”** in the owner bar and every text and photo you can change gets a gold outline. Tap it to edit. Changing the layout, the colour set and the home page sections is explained in detail in the guide to [building a salon website](lesson:website-salon). The features that come with every template are covered in the guide to [website template features](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Steps to create a website from a ready-made template",
    lead: "You can do this on a phone or a computer. It takes about 5 minutes.",
    supplies: ["Your business name", "An email address you check often", "A gift code, if you have one"],
    steps: [
      { name: "Open the template library", text: "Go to varaaai.com/website and scroll down to “Website templates”." },
      { name: "Choose a market", text: "Tap “Vietnam” if your business is in Vietnam, or “Europe” if it is in Europe." },
      { name: "Filter by industry", text: "Open an industry group and choose your industry, or leave it on “All” to see everything." },
      { name: "Try the live demo", text: "Tap “View website” to try it as a real client, or “See details” to look at screenshots of the pages." },
      { name: "Tap “Use this template”", text: "Enter your salon name, email, a password and a gift code if you have one." },
      { name: "Tap “Create my website”", text: "Your website opens right away. Tap “Edit website” to change the text, photos and prices." },
    ],
  },
  faq: [
    { q: "Are the website templates really free?", a: "Yes. The website, online booking, the shop, gift cards and running your business are free with no time limit. The paid Pro plan only adds AI chat, email marketing, affiliate links, your own domain and removes the VaraaAi line." },
    { q: "I am not good with computers. Can I do this myself?", a: "Yes. The template already has text, photos and services. You just tap anything with a gold outline to change it, right on your phone. If you need help, message VaraaAi." },
    { q: "Can I switch to another template after creating my site?", a: "You can change the photos, text, colour set and home page layout at any time. If you want to start over from a completely different template, message VaraaAi and we will show you how to do it without losing your bookings and clients." },
    { q: "What address does the website have?", a: "On the Free plan it runs at varaaai.com/site/your-salon. On Pro you can use your own domain, such as yoursalon.com." },
    { q: "What if my industry has no template yet?", a: "Pick the closest template and change the text, photos and services. An industry marked “Coming soon” is one VaraaAi is making its own template for." },
    { q: "Can a business in Vietnam use a Europe template?", a: "Yes, but the template's prices are in euros and the text is in English or Finnish, so you will have more to change. A Vietnam template is faster." },
  ],
  related: ["web-tinh-nang", "website-salon", "web-moi-gioi"],
};

export default article;
