import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-thu-cung/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "pet-grooming-vet-and-pet-hotel-website",
  lesson: "web-thu-cung",
  category: "website",
  title: "Build a website for a pet spa, vet clinic, pet hotel or dog school: grooming appointments and overnight stays",
  metaTitle: "Pet grooming, vet and pet hotel website with online booking",
  metaDescription:
    "How to build a pet grooming, vet clinic or pet hotel website from a template: prices by weight, online grooming booking and overnight stays with limited places.",
  keyword: "pet grooming website",
  keywords: [
    "pet hotel website",
    "online grooming booking",
    "vet clinic website",
    "overnight dog and cat boarding",
    "dog training website",
    "pet shop management software",
  ],
  excerpt: "Five templates for the pet business: Happy Paws Pet Spa, Kind Paws Vet, Cozy Tails Pet Hotel, Good Boy Dog School and Paw Market. How to set prices by weight, and turn on Pet hotel to take overnight stays with a set number of places.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("website-spa-thu-cung-happy-paws", 1200, 675),
    alt: "The Happy Paws Pet Spa website home page on a laptop in cream and orange, with photos of dogs and cats and a spa booking button",
  },
  takeaways: [
    "There are templates for **grooming spas**, **vet clinics**, **pet hotels**, **dog training** and **pet shops**.",
    "Split bath and grooming prices by **weight** and **breed**, because a big dog takes much longer than a small one.",
    "For overnight stays, turn on **Pet hotel**: clients choose the number of **Pets**, a **Drop-off** date and a **Pick-up** date. The price is per pet per night.",
    "Each night has a maximum number of pets. When a night is full, clients cannot pick it, so you never take more pets than you have room for.",
    "Owners fill in an **About your pet** box with the name, breed, age, food and medicine, so you can read it before the pet arrives.",
  ],
  intro: [
    "Dog and cat owners treat their pets as family. Before they leave a pet with anyone, they look closely at the photos, the prices and how the animals are cared for. A pet grooming website with clear prices by weight, real photos and online booking puts them at ease, and it tells you in advance how many pets are coming today and how big they are.",
    "This guide uses templates from the VaraaAi [website template](/website) library: Happy Paws Pet Spa and Kind Paws Vet in Ho Chi Minh City, and Cozy Tails Pet Hotel, Good Boy Dog School and Paw Market in Hanoi. The prices in the templates are demo examples in VND, so replace them with your own. If you do not have a website yet, read the guide to [choosing a free website template](lesson:web-chon-mau) first.",
  ],
  sections: [
    {
      id: "chon-mau-thu-cung",
      title: "Choose a template for your service",
      blocks: [
        {
          table: {
            head: ["Template", "Best for", "Service groups included"],
            rows: [
              ["Happy Paws Pet Spa", "Pet spas, baths, grooming", "Bath & brush, Grooming, Extras"],
              ["Kind Paws Vet", "Vet clinics", "Check-ups & vaccinations, Care & treatment"],
              ["Cozy Tails Pet Hotel", "Pet hotels, doggy day care", "Stays, Care & bath"],
              ["Good Boy Dog School", "Dog training schools", "Group classes, Private training"],
              ["Paw Market", "Pet shops with a grooming corner", "Spa & grooming, plus a shop"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-spa-thu-cung"), alt: "The Happy Paws Pet Spa home page on a phone with a headline about fresh, fluffy and happy pets and a spa booking button", caption: "The Happy Paws Pet Spa template." } },
        { img: { ...img("trang-chu-website-phong-kham-thu-y"), alt: "The Kind Paws Vet home page with a photo of a vet hugging a golden-haired dog", caption: "The Kind Paws template for vet clinics." } },
        { p: "Change the home page headline so it speaks to the owners near you, and keep the main button short and clear, for example “Book a grooming” or “Book a check-up”." },
      ],
    },
    {
      id: "bang-gia-thu-cung",
      title: "Your spa price list: split by weight and breed",
      blocks: [
        { p: "Washing a 5 kg dog and a 25 kg dog are two very different jobs. The Happy Paws template keeps them apart:" },
        {
          table: {
            head: ["Service", "Price", "Length"],
            rows: [
              ["Small dog bath (under 10 kg)", "250,000 VND", "60 min"],
              ["Large dog bath (over 10 kg)", "400,000 VND", "90 min"],
              ["Cat bath & brush", "300,000 VND", "60 min"],
              ["Full groom, small dog", "450,000 VND", "120 min"],
              ["Breed-specific cut", "600,000 VND", "150 min"],
              ["Nail trim", "60,000 VND", "15 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-tam-cat-tia-long"), alt: "A pet spa price list with a small dog bath under 10 kg at 250,000 VND, a large dog bath at 400,000 VND and a detangle and deshed brush at 300,000 VND", caption: "Bath prices split by weight." } },
        {
          ul: [
            "Set the **length** for the biggest pet in each group, so your day does not get squeezed.",
            "Put small services such as nail trims and teeth cleaning in a group of extras. Clients add them when they book a bath.",
            "The template has a puppy spa intro at 150,000 VND for 30 minutes: young dogs get used to the sound of the dryer before their first real bath.",
            "Add your groomers under **Staff**, so clients can pick the person their pet already knows.",
          ],
        },
        { p: "A vet clinic splits its list into check-ups and vaccinations (a general check-up at 200,000 VND, a puppy and kitten package, yearly vaccinations) and care and treatment (dental scaling, skin and ear checks, senior pet check-ups). Setting prices and letting clients choose a vet works the same way as in the guide to a [clinic website](lesson:web-phong-kham)." },
      ],
    },
    {
      id: "khach-san-thu-cung",
      title: "Overnight stays: turn on Pet hotel",
      blocks: [
        { p: "An overnight stay is not like a timed appointment. The client chooses a range of dates, and each night you only have a certain number of kennels or rooms. Here is how to set it up:" },
        {
          ol: [
            "Go to **Settings**, open **Booking & policies**, find **Extra features** and turn on **Pet hotel**.",
            "Open **Pet hotel** in the admin menu. Tick **Stay** for the service you use for overnight boarding.",
            "Enter the **Pets per night**, for example 8. The price of the service is the price for one pet for one night, shown as **/ pet / night**. Tap **“Save”**.",
          ],
        },
        { p: "The client opens the service, chooses the number of **Pets**, then a **Drop-off** date and a **Pick-up** date. Each day shows how many places are left, for example **“8 left”**, and a day with no room shows **Full**. The total is worked out for them as pets times nights, marked **Total · pay on site**. Drop-off and pick-up are around 12:00 by default, or at a time the owner agrees with you." },
        { img: { ...img("chon-ngay-gui-don-thu-cung"), alt: "The overnight pet stay step with a choice of 1, 2 or 3 pets and a drop-off calendar showing 8 places left on each day", caption: "Choose the number of pets, then the dates." } },
        { p: "The client fills in **About your pet (name, breed, age, food, medicine…)** and taps **“Book the stay”**. In **Pet hotel**, the **On this day** view shows which pets are **Arriving**, which are **Staying** and which are **Going home** today." },
        { img: { ...img("trang-chu-website-khach-san-thu-cung"), alt: "The Cozy Tails Pet Hotel home page with a headline saying your pet gets a holiday too while you travel, and a room booking button", caption: "The Cozy Tails Pet Hotel template." } },
        { note: "Around peak holidays, owners book stays very early. Remind them on your home page or social media to book ahead, and think about raising the number of pets per night if you have extra people to look after them.", kind: "tip", title: "Busy season" },
      ],
    },
    {
      id: "huan-luyen-cho",
      title: "Dog training and bringing clients back",
      blocks: [
        { p: "The **Good Boy** template has group classes (puppy school, everyday obedience, agility) and private training (a private session at 600,000 VND, a behaviour consultation at 900,000 VND). If your group classes run on a fixed timetable, turn on **Group classes** to limit the places, as explained in the guide to a [gym and yoga website](lesson:web-gym-yoga)." },
        { img: { ...img("trang-chu-website-huan-luyen-cho"), alt: "The Good Boy Dog School home page with a headline about happy dogs and happy owners and an orange class booking button", caption: "The Good Boy template for dog training schools." } },
        {
          ul: [
            "A **loyalty card**: after 10 baths, the next one is free.",
            "A **shop**: sell food, shampoo and toys right on the website. The shop only appears once you have added products.",
            "A **gift card** for a pack of 5 baths for your regular clients.",
            "Reminder emails before each appointment mean fewer clients forget to come.",
          ],
        },
        { p: "How to set up loyalty cards, the shop and gift cards is explained in the guide to [the features of a website template](lesson:web-tinh-nang)." },
      ],
    },
  ],
  howTo: {
    title: "Open online booking for your pet business",
    lead: "It takes about 30 minutes.",
    supplies: ["A price list split by weight", "The number of pets you can board each night", "Real photos of pets you have cared for"],
    steps: [
      { name: "Create a website from a template", text: "Choose the template that fits your business: spa, vet, pet hotel or dog training, then tap Use this template." },
      { name: "Edit the price list", text: "Split prices by weight and breed, and set the right length for each service." },
      { name: "Add your staff", text: "Go to Staff and add your groomers or vets with a photo and their shifts." },
      { name: "Turn on Pet hotel", text: "If you take overnight stays: go to Settings, Booking & policies, Extra features. Tick Stay and enter the pets per night." },
      { name: "Change the photos", text: "Use real photos of pets after their bath or groom." },
      { name: "Make a test booking", text: "From another phone, book one bath and one 2-night stay." },
    ],
  },
  faq: [
    { q: "Is a pet grooming website free?", a: "Yes. The website, booking and overnight stays are all free. New websites get a 30-day Pro trial." },
    { q: "How are overnight stays priced?", a: "The price of the service is for one pet for one night. The total is pets times nights, worked out for the client, and paid on site." },
    { q: "Can I end up with more pets than kennels?", a: "No. When a night reaches the number of pets you set, it shows as full and clients cannot choose it." },
    { q: "Can a client board two pets at once?", a: "Yes. The client chooses the number of pets, as long as every night of the stay still has enough places." },
    { q: "How do I know what a pet eats or is allergic to?", a: "The owner writes it in the About your pet box when booking: name, breed, age, food and medicine. You read it before the pet arrives." },
    { q: "Which template suits a vet clinic?", a: "The Kind Paws Vet template, with groups for check-ups, vaccinations and treatment. Clients choose a vet when they book." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-phong-kham"],
};

export default article;
