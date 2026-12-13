import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-tre-hen/${name}.webp`;
const shot = (name: string) => `/wiki/khach-tre-hen/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-late-policy",
  lesson: "khach-tre-hen",
  category: "salon",
  title: "A nail salon late policy clients accept: two options and one clear rule",
  metaTitle: "Nail salon late policy: what to say to a late client",
  metaDescription:
    "A nail salon late policy that keeps the day on time: offer a simpler set now or the same set later. Sample wording, a late rule and how to set your limits.",
  keyword: "nail salon late policy",
  keywords: ["client 20 minutes late", "late client policy wording", "what to say to a late client", "salon grace period", "salon running late message"],
  excerpt: "The client is 20 minutes late and the next one is on her way. Offer two options, let her choose, and write a short rule so every tech gives the same answer.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-tre-hen"),
    alt: "Illustration of a nail salon: a client rushing in late on the left, a tech with a ponytail giving a thumbs up on the right",
  },
  takeaways: [
    "Work out the **minutes left** before the next client before you promise anything.",
    "Offer **two options**: a simpler set now, or the same set at another time.",
    "Leave out the blame. A client who chooses for herself is easier to please than one who is refused.",
    "Example rule: under 10 minutes the full set, 10 to 25 minutes a simpler set, over that rebook.",
    "Show the rule when clients book. If the salon runs late, say so early and apologise.",
  ],
  intro: [
    "A nail salon late policy is easiest to write on a quiet day and hardest to invent while a client stands in front of you, out of breath. Say yes to everything and the next client waits. Say no and this one goes home upset, and the chair is empty.",
    "This article goes with the video lesson “Client 20 minutes late: carry on or rebook?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. The limits table, messages and phrases are extra, for you to copy.",
  ],
  sections: [
    {
      id: "minutes-left",
      title: "First, count the minutes you have left",
      blocks: [
        { p: "The client is booked for two and walks in at twenty past. “The traffic was awful! Can you still do my nails?” Her set takes 90 minutes. Lina's next client comes at half past three, so there are 70 minutes left. She is 20 minutes short." },
        { img: { src: shot("con-70-phut"), w: 900, h: 980, alt: "Video frame “Lina's time”: the set takes 90 minutes, the time left is 70 minutes, marked as an example", caption: "The set needs 90 minutes. There are 70." } },
        { p: "If Lina does the full set anyway, she finishes at ten to four. The next client, who was on time, waits 20 minutes, and the delay can follow the salon into the evening." },
        { p: "Teach everyone the same sum: **next appointment minus the time now, minus a few minutes to clean up**. Then pick a set that fits. This only works if you know how long your services really take, so time a few of your most popular ones this week." },
      ],
    },
    {
      id: "two-options",
      title: "Offer two options and let the client decide",
      blocks: [
        { p: "Hanna tells Lina not to answer with yes or no. She should offer two things the salon can do well, and let the client pick." },
        { h3: "Option 1: a simpler set, right now" },
        { p: "One-colour gel takes 60 minutes. From 2:20 that means done at 3:20, with ten minutes to wipe the table and change tools." },
        { img: { src: shot("lam-gon-ngay-bay-gio"), w: 900, h: 980, alt: "Video frame for option one, “A simpler set, now”: one-colour gel, 60 minutes, just enough time", caption: "Option 1: simpler, and finished on time." } },
        { p: "Simpler means **less work in the set**: no art, no stones, one colour. It never means shorter prep or shorter curing. Rushed prep tends to come back as lifting, and gel that isn't fully cured can cause an allergy if it touches the skin." },
        { h3: "Option 2: the same set, at another time" },
        { p: "Some clients have been looking forward to that exact set. Offer real times, such as five o'clock today or nine tomorrow morning, both with the full 90 minutes. “Text me when you're free” usually ends in no booking at all." },
        { img: { src: shot("giu-bo-doi-gio"), w: 900, h: 980, alt: "Video frame for option two, “Same set, new time”: today at 5 pm or tomorrow morning at 9 am, both with the full 90 minutes", caption: "Option 2: the full 90 minutes, later." } },
        { p: "To name a time, you need to see your gaps at once. In VaraaAi each tech has a column in the [appointment calendar](lesson:lich-hen), so Lina can check five o'clock and move the booking while the client is still there." },
      ],
    },
    {
      id: "what-to-say",
      title: "What to say to a late client",
      blocks: [
        { p: "Lina asks: “A simpler set now, or five o'clock, so we can take our time?” Nobody is told off. The client picks the simpler set and leaves on time." },
        {
          table: {
            head: ["Situation", "You could say"],
            rows: [
              ["She has just run in", "“Sit down and catch your breath. I'll check the time and we'll work it out.”"],
              ["She still wants the full set", "“I'd have to rush it, and this set doesn't look good rushed. Can I give you five o'clock?”"],
              ["She texts that she's stuck in traffic", "“No problem, drive safely. If you're here by 2:10 we can do the full set. After that we'll do a simpler one.”"],
              ["She is too late for either", "“I can't do a good job in the time left. I have five today or nine tomorrow. Which is better?”"],
              ["A regular who is always late", "“Shall I book you in as the last client? Then a few minutes won't matter.”"],
            ],
          },
        },
        { note: "Mention the time once, then move on to colours. She already knows she's late.", kind: "tip", title: "Once is enough" },
      ],
    },
    {
      id: "the-late-rule",
      title: "The rule: 10 minutes and 25 minutes",
      blocks: [
        { p: "If each tech decides alone, a client will sooner or later ask why 15 minutes was fine last time and isn't today. Hanna sets three levels for the whole salon." },
        { img: { src: shot("luat-di-tre"), w: 900, h: 980, alt: "Video frame “The late rule”: under 10 minutes the full set, 10 to 25 minutes a simpler set, over 25 minutes rebook", caption: "Three levels, and the same answer from everyone." } },
        { p: "Ten and 25 are example numbers. Here is where they come from, using the same 90-minute booking:" },
        {
          table: {
            head: ["Minutes late", "Minutes left", "What fits"],
            rows: [
              ["10", "80", "The full set runs 10 minutes over, so you need a gap between clients"],
              ["20", "70", "A 60-minute set and 10 minutes to clean up"],
              ["25", "65", "A 60-minute set and 5 minutes to clean up"],
              ["30", "60", "The simple set fits, but with no time to clean. Rebook"],
            ],
          },
        },
        { p: "So the upper limit is the full set (90) minus the simple set (60) minus clean-up (5). The lower limit depends on the gap you leave between clients. If you book back to back, use five minutes, or add clean-up time when you [set up your services](lesson:dich-vu)." },
        { p: "Charge the list price of the set you actually did. A late fee or keeping a deposit is a separate decision, and the rules differ by country, so check them first. The article on [deposits that hold a booking](lesson:dat-coc-giu-lich) goes into that." },
      ],
    },
    {
      id: "tell-clients-first",
      title: "Tell clients beforehand, and keep to it yourself",
      blocks: [
        { p: "The rule belongs where people book and in the reminder. It is easier to accept a rule you have already read. Keep it short:" },
        { note: "“We hold your appointment for up to 25 minutes. Under 10 minutes late, you get the full set. From 10 to 25 minutes, we do a simpler one. After that we find you a new time. Stuck in traffic? Just send us a message.”", kind: "tip", title: "Wording you can copy" },
        { p: "In VaraaAi you can paste this into your [cancellation policy](lesson:thanh-toan-chinh-sach). Clients see it right after booking and in their confirmation email." },
        { p: "It works both ways. When the salon is behind, tell the next client before she leaves home: “I'm sorry, we're running 15 minutes late. Could you come at 3:45, or would you rather pick another time?” She gets two options too." },
      ],
    },
  ],
  howTo: {
    title: "Put your late policy in place this week",
    id: "put-it-in-place",
    after: "tell-clients-first",
    steps: [
      { name: "Time your sets", text: "Note how long your most booked set takes, and the simplest one you are still proud of." },
      { name: "Choose two limits", text: "Base the first on the gap between clients, and the second on full set minus simple set minus clean-up." },
      { name: "Practise the question", text: "Write the two-option question down and have each tech say it aloud a few times." },
      { name: "Publish the rule", text: "Use the same text on the booking page, in confirmations and in messages." },
      { name: "Review after a month", text: "Count late arrivals, simpler sets and rebookings. Adjust the limits if they don't fit, and tell the team." },
    ],
  },
  faq: [
    { q: "How long should a nail salon wait for a late client?", a: "There is no standard number. The example in the video is 25 minutes, because after that a simpler set no longer fits. Take your full set, subtract the simple set and the clean-up time, and you have your own limit." },
    { q: "What do I do if a client is 20 minutes late?", a: "Check how many minutes you have until the next client. Then offer a set that fits in that time, or the original set at another time. Let the client choose." },
    { q: "Should I charge a late fee?", a: "The video doesn't use one. If you want a fee, clients must know about it when they book, and you should check the consumer rules where your salon is." },
    { q: "What if nobody is booked after the late client?", a: "Do the full set if your tech can stay. Say “We're lucky, there's a gap after you today”, so she knows it was an exception." },
  ],
  related: ["dat-coc-giu-lich", "mat-khach-vi-dat-lich-tin-nhan", "lich-hen", "thanh-toan-chinh-sach"],
};

export default article;
