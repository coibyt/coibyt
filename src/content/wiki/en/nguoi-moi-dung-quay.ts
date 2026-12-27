import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nguoi-moi-dung-quay/${name}.webp`;
const shot = (name: string) => `/wiki/nguoi-moi-dung-quay/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-receptionist-phone-script",
  lesson: "nguoi-moi-dung-quay",
  category: "salon",
  title: "A new salon receptionist: five lines to know by heart and a ten-minute practice",
  metaTitle: "Salon receptionist phone script: five lines to know",
  metaDescription:
    "A new salon receptionist needs five lines: answering, prices, a full day, a wait and “I don't know”. Copy the card and practise with a tricky client.",
  keyword: "salon receptionist",
  keywords: ["salon phone script", "front desk training salon", "how to tell clients salon prices", "salon receptionist training", "difficult client role play"],
  excerpt: "On her first day Emma freezes when a client asks a price. Hanna writes five lines on a card, Lina plays a difficult client, and by the afternoon Emma is calm.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-nguoi-moi-dung-quay"),
    alt: "Illustration: a receptionist with a light-brown bob on the phone behind a white desk on the left, a client on the right",
  },
  takeaways: [
    "Write **five lines** on a small card and keep it next to the phone.",
    "Give the price straight away, then **send the price list**.",
    "When the day is full, offer **two exact times**.",
    "Not knowing is fine. Say when you'll call back, and **call back by then**.",
    "Practise for ten minutes with someone playing a difficult client.",
  ],
  intro: [
    "A new salon receptionist can know every service on the list and still go blank at the first call. Emma does. It's her very first day at Hanna's Place, the phone rings, and a client asks how much a pedicure is. “Um… I don't know.”",
    "This article goes with the video lesson “New at the front desk: five lines to know” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters and prices are illustrative. The replies for difficult clients, the call-back sheet and the five-day plan are extra, and you're welcome to copy them.",
  ],
  sections: [
    {
      id: "why-people-freeze",
      title: "Why a good person freezes on the phone",
      blocks: [
        { p: "A new tech has somebody at the next table. The person at the desk is alone with the phone and has no idea what the next question will be. Emma isn't bad at her job. She just has no first sentence." },
        { p: "Handing her a three-page price list to learn doesn't help much. Hanna writes five lines on a small card and puts it right next to the phone. Even a nervous person can read a line out loud." },
      ],
    },
    {
      id: "the-card",
      title: "The five lines, ready to copy",
      blocks: [
        {
          table: {
            head: ["When", "Say", "Why it works"],
            rows: [
              ["1. Picking up", "“Hanna's Place, this is Emma.”", "They know they've reached the right place, and who they're talking to"],
              ["2. They ask the price", "“A pedicure is €60. I'll send you our price list.”", "A number now, the details later"],
              ["3. Today is full", "“Tomorrow at ten, or at two. Which one suits you?”", "Choosing between two is easier than starting from nothing"],
              ["4. A client has to wait", "“About ten more minutes. Would you like some tea?”", "A wait feels shorter when you know how long it is"],
              ["5. You don't know", "“Let me find out. I'll call you before five.”", "A clear job and a clear time"],
            ],
          },
        },
        { p: "Swap in your own name, prices and times, and print it large. If a line sounds stiff when Emma says it, let her change the words and keep the meaning." },
      ],
    },
    {
      id: "price-and-full-day",
      title: "Prices and a full day: the two lines that bring bookings",
      blocks: [
        { img: { src: shot("khach-hoi-gia"), w: 900, h: 980, alt: "Video frame “They ask the price”: Emma's message “It's €60. I'll send you our price list.”", caption: "The number first, the list after." } },
        { p: "“It depends” is not an answer. If a service has one price, say it. If it has several, give the starting price and what changes it: “Extensions start at 70 euros. Extra length costs more, and we tell you before we begin.” The 70 is an example, so use your own." },
        { p: "Then ask one question: “Would you like to come today or tomorrow?” Many people who ask the price are ready to book. A ready-made [price list](lesson:bang-gia) makes the sending quick." },
        { img: { src: shot("hom-nay-het-cho"), w: 900, h: 980, alt: "Video frame “Today is full”: Emma's message “Tomorrow at 10 or 2, which suits you?”", caption: "One time in the morning, one in the afternoon." } },
        { p: "To offer two times, Emma has to see the open ones. In VaraaAi she opens the [appointment calendar](lesson:lich-hen), sees a column for each person, and adds the booking while the client is still on the line. If neither time works, she sends the booking link." },
        { p: "Before hanging up, she reads it back: name, phone number, service, day and time, and the tech if the client asked for one. That's enough to hold a booking. Don't ask for a birthday or a home address the visit doesn't need." },
      ],
    },
    {
      id: "waiting",
      title: "When somebody is waiting, give a real number",
      blocks: [
        { img: { src: shot("khach-phai-cho"), w: 900, h: 980, alt: "Video frame “A client has to wait”: Emma's message “About 10 more minutes. Some tea?”", caption: "A number and a cup of tea." } },
        { p: "“Just a moment” could mean anything. Emma asks the tech first and then tells the client. If you're not sure, say 15 and finish in 10. The other way round feels much worse." },
        { p: "When the time is up and the tech still isn't ready, go back and say so. If the client is in a hurry, let her choose: wait, see another tech, or take another time." },
      ],
    },
    {
      id: "when-you-dont-know",
      title: "The fifth line matters most",
      blocks: [
        { img: { src: shot("khi-khong-biet"), w: 900, h: 980, alt: "Video frame “When you don't know”: Emma's message “I'll find out and call before five.”", caption: "A time makes it a promise you can keep." } },
        { p: "New people guess because they don't want to look silly. A wrong price or a promised time that doesn't exist costs far more than one honest “let me find out”. Hanna tells Emma that it's fine not to know, as long as she calls back." },
        { p: "Nobody remembers every call-back in a busy hour, so write them down. An empty last box means you still owe someone a call:" },
        {
          table: {
            head: ["Name and number", "Question", "Ask whom", "Call before", "Called"],
            rows: [
              ["Sarah, 04…", "Hair for a bride and three friends", "Leo", "5 pm", "✓ 4:40"],
              ["Julia, 04…", "Move two bookings, hers and her daughter's", "Lina", "Noon", ""],
            ],
          },
        },
        { p: "No answer yet at five? Call anyway: “It's Emma. I haven't been able to ask Leo yet. I'll call you tomorrow at ten.”" },
        { p: "Some calls go straight to the owner or manager: itching, swelling or pain after a visit, a refund, a request for a lower price. With health questions, never suggest a medicine and never say “it'll pass”. See [itchy eyes after lash extensions](lesson:noi-mi-bi-ngua-mat)." },
      ],
    },
    {
      id: "ten-minute-practice",
      title: "Ten minutes with a difficult client",
      blocks: [
        { p: "Lina plays the client and Emma holds a real phone. They go through all five lines, then Lina names one thing that went well and one to change. By the afternoon Emma is calm. Here are lines for whoever plays the client:" },
        {
          table: {
            head: ["The client says", "The front desk can say"],
            rows: [
              ["“That's expensive. The other place is cheaper.”", "“Our price is 60 euros. I'll send you what's included.”"],
              ["“I need five o'clock today.”", "“Five is taken. I have seven tonight or ten tomorrow.”"],
              ["“I've been sitting here for ages.”", "“I'm sorry. I'll ask right now and come back with the minutes.”"],
              ["“How can you not know that?”", "“I'm new here. I'll find out and call you before five.”"],
            ],
          },
        },
        { note: "Don't take the phone out of her hand in the middle of a call. Wait until the client has hung up, then talk about it.", kind: "tip", title: "For the owner" },
        { p: "At the end of the week, ask Emma what people ask the most. A question that comes up three times goes on the back of the card. New techs need a supported start too: see [a new nail tech's first week](lesson:tuan-dau-cua-tho-moi)." },
      ],
    },
  ],
  howTo: {
    title: "A five-day practice plan for the front desk",
    id: "five-day-plan",
    after: "ten-minute-practice",
    lead: "Ten minutes a day, before you open.",
    steps: [
      { name: "Day 1: the five lines", text: "Read them out loud and play one round. Someone stays nearby for real calls." },
      { name: "Day 2: prices", text: "Quiz her on the five most popular services. Looking at the list is allowed." },
      { name: "Day 3: the calendar", text: "Add, move and cancel a test booking. Practise offering two times." },
      { name: "Day 4: difficult clients", text: "Play the four situations in the table, then swap roles." },
      { name: "Day 5: on her own", text: "The helper sits further away. At closing, every box in the “Called” column should be ticked." },
    ],
  },
  faq: [
    { q: "What does a salon receptionist need to know on day one?", a: "How to answer, the prices of the main services, how to offer an open time, how to tell someone about a wait, and what to say when she doesn't know." },
    { q: "Should you give prices over the phone?", a: "Yes. Say the number, send the price list and ask which day suits. If the price varies, give the starting price and explain what changes it." },
    { q: "What do you say when the salon is fully booked?", a: "Offer the two nearest times, such as tomorrow at ten or at two. If neither fits, send the booking link so the client can look for herself." },
    { q: "What if the receptionist gave the wrong price?", a: "Call the client back quickly, say sorry and give the right price before she comes in. Then look at the price list. If it's hard to read, that's the thing to fix." },
  ],
  related: ["tuan-dau-cua-tho-moi", "lich-hen", "mat-khach-vi-dat-lich-tin-nhan", "quy-trinh-mot-trang"],
};

export default article;
