import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-gym-yoga/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "gym-yoga-and-fitness-class-website",
  lesson: "web-gym-yoga",
  category: "website",
  title: "Build a website for a gym, yoga studio, boxing club, dance class or swim school: session booking, group classes with limited places and class packs",
  metaTitle: "Gym, yoga and fitness class website with online booking",
  metaDescription:
    "How to build a gym, yoga, boxing, dance or swim school website from a template: session booking, group classes with limited places, a waitlist and class packs.",
  keyword: "gym website",
  keywords: [
    "yoga studio website",
    "book fitness classes online",
    "yoga class booking software",
    "personal trainer website",
    "dance studio website",
    "group class booking",
  ],
  excerpt: "Five templates for sport and fitness: Still Flow Yoga, Iron Fist Boxing, Pulse Dance Studio, Blue Lane Swim School and Forge Personal Training. How to split group classes from private sessions, turn on Group classes to limit places, and sell a 10-session pack.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-yoga-still-flow", 1200, 675),
    alt: "The Still Flow Yoga website home page on a laptop with large text, a photo of people doing yoga and a button to book a class",
  },
  takeaways: [
    "There are templates for **yoga and pilates**, **boxing**, **dance classes**, **swim schools** and **personal trainers**. Each has the colours and tone of its own sport.",
    "Split your services into **group classes** and **private sessions**, with a clear price and length for each session.",
    "By default, clients **choose a trainer and then a time**, the same way they book a salon.",
    "For classes on a fixed timetable, turn on **Group classes**: each session has a **number of places**, clients see **how many places are left** and join a **waitlist** when it is full.",
    "Sell a 10-session pack as a **gift card with several uses**, with a QR code you scan each time the client comes to train.",
  ],
  intro: [
    "New members often look at a gym website or a yoga studio's page in the evening, when they are deciding whether to train tomorrow. If they see the class timetable, the price of one session and a booking button straight away, they book. If they have to send a message and wait for an answer, many of them give up.",
    "This guide uses templates from the VaraaAi [website template](/website) library: Still Flow Yoga in Hanoi, Iron Fist Boxing, Pulse Dance Studio and Forge Personal Training in Ho Chi Minh City, and Blue Lane Swim School in Da Nang. The prices in the templates are demo examples in VND, so replace them with your own. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-the-thao",
      title: "Choose a template for your sport",
      blocks: [
        {
          table: {
            head: ["Template", "Best for", "Home page style"],
            rows: [
              ["Still Flow Yoga", "Yoga, pilates, meditation", "Calm, large text, moss green"],
              ["Iron Fist Boxing", "Boxing, kickboxing, martial arts", "Strong, yellow and black, bold type"],
              ["Pulse Dance Studio", "Dance classes, zumba, aerobics", "Dark background, neon pink"],
              ["Blue Lane Swim School", "Swimming lessons, aqua fitness", "Water blue, bright"],
              ["Forge Personal Training", "One-to-one PT, small gyms", "Dark, lime green, training photos"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-yoga"), alt: "The Still Flow Yoga home page on a phone with the large name Still Flow Yoga, a line about slowing down, breathing and moving, and a class booking button", caption: "The Still Flow Yoga template." } },
        { img: { ...img("trang-chu-website-phong-boxing"), alt: "The Iron Fist Boxing home page in yellow and black with a headline about hitting harder and standing stronger, and a class booking button", caption: "The Iron Fist Boxing template." } },
        { p: "Change the headline on the home page into an invitation that speaks to your own members, for example “Morning yoga for people who work in an office” or “Learn to swim in 10 lessons, for adults”. The main button should say something like “Book a class” or “Book a session”." },
      ],
    },
    {
      id: "lop-nhom-kem-rieng",
      title: "Your price list: group classes and private sessions",
      blocks: [
        { p: "Every template splits its services into two groups. Group classes cost less, private sessions cost more. Here is the yoga template as an example:" },
        {
          table: {
            head: ["Service", "Price", "Length"],
            rows: [
              ["Vinyasa flow", "200,000 VND", "60 min"],
              ["Yin & sound bath", "250,000 VND", "75 min"],
              ["Yoga for beginners", "180,000 VND", "60 min"],
              ["Guided meditation", "100,000 VND", "30 min"],
              ["Reformer pilates", "350,000 VND", "50 min"],
              ["Private session", "700,000 VND", "60 min"],
            ],
          },
        },
        { img: { ...img("lich-lop-yoga-pilates"), alt: "The yoga price list on a phone with Vinyasa flow at 200,000 VND, Yin and sound bath at 250,000 VND and yoga for beginners at 180,000 VND", caption: "Two groups: Yoga & meditation, and Pilates." } },
        { p: "The boxing template has a group of group classes (beginner boxing, kickboxing, boxing conditioning and sparring) and a group of private training (one-to-one pad work and a pre-fight assessment)." },
        { img: { ...img("lop-nhom-va-huan-luyen-rieng"), alt: "The Iron Fist Boxing services page with group classes for beginner boxing at 150,000 VND, kickboxing, boxing conditioning and sparring", caption: "Group classes and private training." } },
        {
          ul: [
            "In each class description, say the **level** (beginners, all levels, some experience) and **what to bring** (a mat, gloves, swimwear).",
            "For children's classes, give the **age range**, for example “Kids' swimming (ages 5 to 8)”.",
            "A low-priced **assessment session** is a good way in for new people. The Forge template has a fitness assessment at 150,000 VND.",
          ],
        },
      ],
    },
    {
      id: "dat-buoi-tap",
      title: "Clients book a session with a trainer",
      blocks: [
        { p: "By default, each service is booked the same way as a salon appointment. The client picks a service, taps **“Continue”**, chooses a trainer or **“Any available staff”**, then a day and a time. This works well for private sessions and one-to-one PT." },
        { img: { ...img("chon-huan-luyen-vien-dat-buoi-tap"), alt: "The booking step for a Vinyasa flow class with the staff choice showing any available staff and the trainer Phuong Linh, above a December calendar", caption: "Choose a trainer, then a day." } },
        { p: "Add your trainers under **Staff** with a photo, a name, the classes they teach and their shifts. Members often stay loyal to one trainer, so a good photo and a short introduction help them choose." },
      ],
    },
    {
      id: "bat-lop-nhom",
      title: "Classes on a fixed timetable: turn on Group classes to limit places",
      blocks: [
        { p: "A 7 am yoga class on Monday, Wednesday and Friday for 12 people should not be booked like an appointment. Turn on **Group classes** instead:" },
        {
          ol: [
            "Go to **Settings**, open **Booking & policies**, find **Extra features** and turn on **Group classes**.",
            "Open **Group classes** in the admin menu. Tick **Group class** for each service you teach as a class, for example Vinyasa flow.",
            "Enter the **Places per session**, for example 12.",
            "Under **Weekly schedule**, tap **“Add a class time”** for each session: the day, the time and the teacher. Then tap **“Save”**.",
          ],
        },
        { p: "When a client opens the class, they see **“Choose a session”** with the sessions in the next two weeks, each marked with how many places are left, for example **“5 places left”**. They choose the number of **Places** (coming alone or bringing a friend), enter their details and tap **“Book my place”**. A class can also say **“Pay at the class”**." },
        { p: "A session that is full shows **“Full · Waitlist”**, and the client taps **“Join the waitlist”**. When someone cancels, everyone waiting gets an email straight away, and the first to book gets the place." },
        { img: { ...img("trang-chu-website-lop-nhay"), alt: "The Pulse Dance Studio home page with a dark background, a neon pink headline about turning off the lights and dancing, and a class booking button", caption: "Dance classes suit Group classes on a fixed timetable." } },
        { p: "In **Group classes**, the **Next 7 days** list shows how many people have booked each session and who is on the **Waitlist**. Services where Group classes is not ticked are still booked with a trainer as usual." },
        { note: "You do not need Group classes for everything. It is for classes with a fixed time and many people. Private sessions, one-to-one PT and private swimming lessons stay bookable with a trainer.", kind: "tip", title: "When to turn on Group classes" },
      ],
    },
    {
      id: "goi-nhieu-buoi",
      title: "10-session packs, trial sessions and bringing members back",
      blocks: [
        { p: "The Forge template has a **10-session PT pack** at 4,500,000 VND, which is 500,000 VND less than ten single sessions. To sell a pack on the website, create a **gift card with several uses**: link it to the service, give it a percentage discount, set the number of uses to 10 and make it valid for 90 days. The client buys it online and gets a card with a QR code, and you scan it once each time they come in." },
        { img: { ...img("trang-chu-website-personal-trainer"), alt: "The Forge Personal Training home page with a dark background, a training photo, a headline about real training and real results, and a session booking button", caption: "The Forge Personal Training template." } },
        {
          ul: [
            "A **loyalty card**: after a set number of visits, the member gets a free session.",
            "An **offer** for newcomers, for example 50% off the first session this month, with a countdown timer.",
            "A **discount code** for groups of friends who sign up together.",
          ],
        },
        { img: { ...img("trang-chu-website-hoc-boi"), alt: "The Blue Lane Swim School home page in water blue, with a headline saying anyone can learn to swim and a lesson booking button", caption: "The Blue Lane Swim School template." } },
        { p: "How to set up gift cards, loyalty cards and offers is explained in the guide to [the features of a website template](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Open online class booking for your studio",
    lead: "It takes about 30 minutes.",
    supplies: ["A list of classes and the price of each session", "Your weekly class timetable", "Your trainers' names and photos"],
    steps: [
      { name: "Create a website from a template", text: "Choose the template that fits your sport: yoga, boxing, dance, swimming or PT, then tap Use this template." },
      { name: "Edit the price list", text: "Change the class names, prices and lengths, and write the level and what to bring." },
      { name: "Add your trainers", text: "Go to Staff and add a photo, a name, the classes they teach and their shifts." },
      { name: "Turn on Group classes", text: "Go to Settings, Booking & policies, Extra features and turn on Group classes. Enter the places per session and the weekly schedule." },
      { name: "Create a class pack", text: "Create a gift card with 10 uses for the service, with an end date." },
      { name: "Make a test booking", text: "Book a place from another phone, then check it in Group classes." },
    ],
  },
  faq: [
    { q: "Is a gym website free?", a: "Yes. The website, session booking and group classes are all free. New websites get a 30-day Pro trial." },
    { q: "What happens when a class is full?", a: "The session shows as full and clients can join the waitlist. When someone cancels, the people waiting get an email straight away." },
    { q: "Can one person book a place for a friend too?", a: "Yes. When booking, the client chooses the number of places, as long as the session still has enough left." },
    { q: "How do I sell a 10-session pack?", a: "Create a gift card with 10 uses for the service, with a discount and an end date. Each time the client comes in, you scan the QR code on the card." },
    { q: "Do I need Group classes for private sessions?", a: "No. Private sessions are booked with a trainer as usual. Group classes are for classes with a fixed time and many people." },
    { q: "Can clients cancel their place?", a: "Yes. A VaraaAi account is created when they book, so they can sign in, see their booking and cancel it." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-spa"],
};

export default article;
