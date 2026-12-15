import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ngay-khai-truong/${name}.webp`;
const shot = (name: string) => `/wiki/ngay-khai-truong/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-grand-opening-plan",
  lesson: "ngay-khai-truong",
  category: "salon",
  title: "Salon grand opening: how to invite 120 people when you have five chairs",
  metaTitle: "Salon grand opening: a full house, no chaos",
  metaDescription:
    "Plan a salon grand opening without the chaos: count your chairs before you invite, let day one be a visit, spread bookings over two weeks and practise first.",
  keyword: "salon grand opening",
  keywords: ["salon opening day checklist", "salon grand opening ideas", "salon opening invitation text", "opening a nail salon day one", "salon launch party"],
  excerpt: "Hanna invites 120 people, but five chairs can serve 30 clients a day. She changes four things: people just visit, services are booked, everyone has one job, and there's a practice run.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-ngay-khai-truong"),
    alt: "Illustration: the owner cutting a gold ribbon in front of the new salon on the left, a client showing her nails to a friend on the right",
  },
  takeaways: [
    "Multiply **chairs by clients per chair** before you invite anyone. 5 × 6 is 30 a day.",
    "On day one people **just visit**: cake, a look around, meet the team.",
    "Whoever wants a service **books a time on the spot**, spread over two weeks.",
    "Give everyone **one job**: the door, drinks and a tour, the bookings.",
    "Do a practice run the day before with ten friends, and fix what goes wrong.",
  ],
  intro: [
    "A salon grand opening should be full, and Hanna has invited a hundred and twenty people to hers. The evening before, she does a quick sum. Five chairs, six clients per chair, so thirty clients in a whole day. Lina's eyes go wide: “So where do the other ninety stand?”",
    "This article goes with the video lesson “Opening day: a full house without the chaos” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples. The invitation text, the time slots, the practice checklist and the day after are extra.",
  ],
  sections: [
    {
      id: "the-sum-first",
      title: "Do this sum before you send invitations",
      blocks: [
        { img: { src: shot("nam-ghe-ba-muoi-khach"), w: 900, h: 980, alt: "Video frame: “5 chairs × 6 clients = 30 clients”, marked as an example", caption: "120 invited, 30 can be served, so 90 people need another plan." } },
        { p: "There's nothing wrong with inviting 120 people. The trouble starts if they all expect a set of nails that day. Ninety would be waiting, and the first thing they'd remember about the new salon is a queue. The techs would be rushing the very first work anyone sees." },
        { p: "The same sum shows how much two weeks can hold. With a five-day week:" },
        {
          table: {
            head: ["Period", "Sum", "Clients you can serve"],
            rows: [
              ["One day", "5 chairs × 6 clients", "30"],
              ["One week", "30 × 5 days", "150"],
              ["Two weeks", "30 × 10 days", "300"],
            ],
          },
        },
        { p: "So 120 people are far too many for a day and easy to fit into two weeks. Use your own numbers, and leave out any chair that doesn't have a tech yet." },
      ],
    },
    {
      id: "day-one-just-visit",
      title: "Change 1: on day one, people just visit",
      blocks: [
        { p: "Hanna rewrites the invitation. Come and have some cake, look around and meet the team. No services yet. Guests don't have to watch the clock, and the techs have time to talk, which they rarely do on a normal day." },
        { p: "Give people a time slot too, or everyone will turn up at two o'clock. Three slots with forty people each make 120." },
        { note: "“Hi! Our new salon opens on Saturday, and I'd love you to drop by between 2 and 4 pm. There'll be cake, and you can look around and meet the team. We're not doing any services that day, but we'll find you a good time in the two weeks after, with a free hand treatment.”", kind: "tip", title: "An invitation you can text" },
        { p: "Writing to people one by one takes longer than a single post, but you'll know who is coming. Ask them to bring someone, too. [Thanking a client for a referral](lesson:khach-gioi-thieu-ban) explains how to handle that nicely." },
      ],
    },
    {
      id: "book-over-two-weeks",
      title: "Change 2: for a service, book a time",
      blocks: [
        { img: { src: shot("dat-gio-hai-tuan"), w: 900, h: 980, alt: "Video frame for change two: “Book a time. Spread over 2 weeks”", caption: "The easiest time to book is while they're standing there." } },
        { p: "Your guest has cake in one hand and is admiring the mirror. That's the moment to ask which day suits her. Lina stands by the desk with the calendar open, next to a QR code for people who'd rather choose for themselves." },
        { p: "For that, the booking page has to be ready: services, prices, staff and [opening hours](lesson:gio-mo-cua). In VaraaAi the second salon is a [branch](lesson:chi-nhanh) with its own calendar, and the link and QR code are under [share your link](lesson:chia-se-link). Make a test booking yourself and cancel it." },
        { p: "Don't fill all 30 places in the first two weeks. The team is still learning where things are. If each chair leaves one slot empty, you have 25 places a day, which is plenty for the bookings from opening day." },
      ],
    },
    {
      id: "one-job-each",
      title: "Change 3: one job each, on paper",
      blocks: [
        { img: { src: shot("moi-nguoi-mot-viec"), w: 900, h: 980, alt: "Video frame “One job each”: Mia greets people at the door; Ella, drinks and a tour; Lina keeps the bookings", caption: "Ask anyone what her job is, and she knows." } },
        { p: "When everybody does everything, nobody is at the door. Hanna gives each person one job. A ready sentence helps as well:" },
        {
          table: {
            head: ["Who", "Job", "What to say"],
            rows: [
              ["Mia", "Greets people at the door", "“Welcome! Come in, Ella will show you around.”"],
              ["Ella", "Drinks and a tour", "“Nails are here, and the quiet corner is for lashes.”"],
              ["Lina", "Keeps the bookings", "“Which day in the next two weeks suits you?”"],
              ["Hanna", "Talks to guests and nothing else", "“I'm so glad you came.”"],
            ],
          },
        },
        { p: "We added Hanna's row, and it's the hardest one to stick to. Owners tend to end up washing cups. Ask a relative to look after the cake and the dishes. Plan breaks too, and remember that opening day is a paid working day for the team." },
      ],
    },
    {
      id: "practice-run",
      title: "Change 4: a practice run with ten friends",
      blocks: [
        { p: "The day before, ten friends come and play the guests. Tell them you want to hear what's wrong. Friends like to be kind, so ask something specific: when did you not know where to go?" },
        { ul: [
          "Find the address with a phone. Is it easy from the car park or the bus stop to the door?",
          "Ten people arrive at once. Where do coats and bags go?",
          "Are there enough cups, napkins, toilet paper and bins?",
          "Scan the QR code and book. Does it open the new salon?",
          "Do the card terminal, the wifi, the music and the lights work?",
          "Can people with allergies see what's in the cake?",
        ] },
        { p: "If you can, practise a day or two earlier than Hanna did. You can buy cups in the evening, but a missing socket takes longer." },
        { note: "Ask each guest before you film or photograph them, and write down who said yes. A sign on the door doesn't replace the question. For children, ask the parents.", kind: "warn", title: "Ask before you film" },
      ],
    },
    {
      id: "after-opening-day",
      title: "The evening after: 85 visitors, 42 bookings",
      blocks: [
        { img: { src: shot("het-ngay-khai-truong"), w: 900, h: 980, alt: "Video frame “After opening day”: visitors 85, 120 were invited; bookings 42, for the next 2 weeks; marked as an example", caption: "The story's numbers. Yours will be different." } },
        { p: "Of 120 invited, 85 came and 42 of them booked, which is almost half. It's an example and not a target. What you do with the rest of the numbers matters more:" },
        { ul: [
          "42 bookings over 10 working days is about 4 a day. The salon can take 30, so there are many empty slots to fill.",
          "85 minus 42 leaves 43 people who came but didn't book. They know the way and they've met the team.",
          "120 minus 85 leaves 35 who couldn't come. Send them a friendly line.",
        ] },
        { p: "A busy opening day doesn't mean a full salon. Hanna leaves the reserve money alone and checks her [five numbers every Monday](lesson:nam-con-so-moi-tuan) for the new place separately." },
        { note: "“It was lovely to see you yesterday! Your free hand treatment is waiting for you for the next two weeks. Tell me which day suits you, or pick a time here.”", kind: "tip", title: "For people who came but didn't book" },
        { p: "Only write to people who have agreed to get messages, and write once." },
      ],
    },
  ],
  howTo: {
    title: "From two weeks before to the day after",
    id: "opening-timeline",
    after: "after-opening-day",
    lead: "Move the dates to suit your salon.",
    steps: [
      { name: "Two weeks before: do the sum", text: "Chairs with a tech × clients per chair. Write it at the top of the guest list." },
      { name: "Ten days before: invite", text: "Three time slots, and a clear line that there are no services that day." },
      { name: "One week before: open the booking page", text: "Services, prices, staff and hours. Make one test booking." },
      { name: "One day before: practise", text: "Ten friends, one list of problems, and a name next to each." },
      { name: "The day after: say thanks", text: "Start with your team, then write to those who came and those who couldn't." },
    ],
  },
  faq: [
    { q: "What do I need for a salon opening day?", a: "A booking page that works, invitations with time slots, something to eat and drink, one job per person and a practice run. Permits and registrations must be done before that. They depend on where you are, so ask the authorities." },
    { q: "How many people should I invite?", a: "For a visit, look at how many fit inside at once and use time slots. If you do services that day, don't invite more people than your chairs can serve." },
    { q: "Should I do nails on opening day?", a: "Hanna doesn't, so nobody has to wait and the team can talk to people. With a small guest list you can do both, as long as services are booked." },
    { q: "What should I give guests at the opening?", a: "Something small that they use when they come back, like a free hand treatment within two weeks. [Prices in a new salon](lesson:gia-tiem-moi) compares that with a discount." },
    { q: "What if only a few people come?", a: "Talk to them properly, thank each one, and invite the others for another afternoon. Clients who come in the following weeks matter more than one day." },
  ],
  related: ["gia-tiem-moi", "dat-ten-tiem", "khach-moi-khong-quay-lai", "chia-se-link"],
};

export default article;
