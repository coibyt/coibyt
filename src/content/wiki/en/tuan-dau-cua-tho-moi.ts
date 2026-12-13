import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tuan-dau-cua-tho-moi/${name}.webp`;
const shot = (name: string) => `/wiki/tuan-dau-cua-tho-moi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "training-a-new-nail-tech-first-week",
  lesson: "tuan-dau-cua-tho-moi",
  category: "salon",
  title: "Training a new nail tech: a five-day plan for the first week",
  metaTitle: "Training a new nail tech: a five-day first week plan",
  metaDescription:
    "Training a new nail tech starts with one page: five days, one main thing a day. With a first-day checklist, a sample schedule and end-of-week questions.",
  keyword: "training a new nail tech",
  keywords: ["new nail tech first week", "salon onboarding checklist", "nail salon staff training plan", "first day at a nail salon", "why new staff quit"],
  excerpt: "“Sit there and watch the others” is not a first day. A one-page plan with one main thing per day means your new tech knows what to do every morning.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-tuan-dau-cua-tho-moi"),
    alt: "Illustration: a new tech with a yellow headband holds a folder on the left, the salon owner in a maroon top introduces a colleague on the right",
  },
  takeaways: [
    "Write the plan **before** the first morning, with one main thing per day.",
    "Day one is about finding things: towels, tools, lunch break.",
    "Name **one person** to learn from. “Ask anyone” usually means asking nobody.",
    "When she takes her own clients, add **30 minutes** to each one.",
    "End the week with 15 minutes together: what was easy, what was hard, what's next.",
  ],
  intro: [
    "Training a new nail tech tends to get pushed to tomorrow. Today is too busy, and you hired her because every day is too busy. So she sits on a stool with her hands in her lap and tries to look useful.",
    "This article goes with the video lesson “A new nail tech's first week: a 5-day plan” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, Lina and Ella are illustrative characters and the times are examples. The checklist and the day-four schedule are extra.",
  ],
  sections: [
    {
      id: "the-wrong-first-morning",
      title: "How a first morning goes wrong",
      blocks: [
        { p: "It's Tuesday, Ella's first day. The salon is packed, and Hanna only has time to say, “Sit there and watch the others.” By noon Ella still doesn't know where the clean towels are. Nobody was unkind. Showing her around simply wasn't anyone's job." },
        { p: "Then Lina tells Hanna, “When I started, I almost quit because of my first week.” Hanna had never heard that. New people rarely complain. They go home, think about a day when nobody needed them, and start looking at other ads." },
        { p: "Think of what you've already put in: the ad, the messages, [the interview and the trial set](lesson:phong-van-tho-nail). Lose her in week one and you do all of it again. One page written in one evening is cheap by comparison." },
      ],
    },
    {
      id: "five-day-plan",
      title: "The five-day plan",
      blocks: [
        { p: "Hanna writes the page that evening. Her salon is closed on Sunday and Monday, so the week runs from Tuesday to Saturday." },
        { img: { src: shot("lich-nam-ngay"), w: 900, h: 980, alt: "Video frame of the plan: day 1 getting started, day 2 next to Lina, day 3 a simple set, day 4 three clients of her own, day 5 sit down for 15 minutes", caption: "The whole week in five lines." } },
        {
          table: {
            head: ["Day", "Main thing", "Who helps", "By the end she can"],
            rows: [
              ["1, Tuesday", "Getting to know the place", "Hanna, first 20 minutes", "Find things and clean tools herself"],
              ["2, Wednesday", "Sitting next to Lina", "Lina", "Greet clients and ask the right questions"],
              ["3, Thursday", "A simple set", "Lina checks it", "Finish one set and know what to improve"],
              ["4, Friday", "Three clients of her own", "Lina is nearby", "Work through the day without panic"],
              ["5, Saturday", "A 15-minute talk", "Hanna", "Say what next week looks like"],
            ],
          },
        },
        { p: "The last column is our addition. If day three doesn't end with one good set, repeat day three instead of moving on to three clients." },
      ],
    },
    {
      id: "days-one-and-two",
      title: "Days one and two: the place, then the people",
      blocks: [
        { p: "Day one covers where things are, how tools are cleaned and when lunch is. These are the questions a new person hates to ask when everybody has a client in the chair." },
        { img: { src: shot("ngay-mot-lam-quen"), w: 900, h: 980, alt: "Video frame for day one, Getting started: where things are, cleaning tools, lunch break", caption: "No sets on day one, just finding her way around." } },
        { p: "Walk around together for 20 minutes with this list:" },
        { ul: [
          "Clean towels, used towels, gloves, wipes and paper.",
          "Where used tools go, the steps for cleaning and disinfecting them, and who puts them back.",
          "Toilet, coat rack, lunch spot and break times.",
          "Wi-Fi, how to read the calendar, who answers the phone.",
          "The first-aid box, and who to call if a client is hurt or upset.",
          "Everyone's name, and the name of her person for the week.",
        ] },
        { p: "Day two is also watching, but with a purpose: how Lina greets a client and what she asks. Give Ella a small task, such as writing down three questions Lina always asks, and go over them for five minutes at closing. Introduce her to clients by name: “This is Ella, our new tech.”" },
      ],
    },
    {
      id: "days-three-and-four",
      title: "Days three and four: one set, then three clients",
      blocks: [
        { p: "On day three Ella does a simple set, and Lina checks it before the client leaves. The feedback comes while the nails are still in front of them both. Pick an easy-going client and tell her in advance that Lina will take a look." },
        { p: "On day four Ella has three clients of her own, with thirty extra minutes each. That's 90 minutes in total. If the set normally takes 90 minutes in your salon, book 120 for her:" },
        { img: { src: shot("ngay-bon-ba-khach"), w: 900, h: 980, alt: "Video frame for day four: 3 clients of her own, 30 extra minutes each", caption: "Three clients, all with room to breathe." } },
        {
          table: {
            head: ["Time (example)", "What"],
            rows: [
              ["9:00 to 11:00", "Client 1"],
              ["11:00 to 12:00", "Clean up, lunch"],
              ["12:00 to 14:00", "Client 2"],
              ["14:00 to 14:30", "Break, set up the next tray"],
              ["14:30 to 16:30", "Client 3"],
              ["16:30 to 17:00", "Clean up, questions for Lina"],
            ],
          },
        },
        { p: "You give up roughly one booking that day. In return nobody waits and Ella doesn't have to rush. Each tech has her own column in the VaraaAi [appointment calendar](lesson:lich-hen), so you can add Ella's longer bookings by hand without touching anyone else's day." },
        { note: "A training week is still work. Pay during training, trial periods and contracts follow different rules in each country, so agree on them in writing before day one. If you're unsure, ask an accountant or the labor authority.", kind: "info", title: "Pay in the first week" },
      ],
    },
    {
      id: "day-five-talk",
      title: "Day five: fifteen minutes together",
      blocks: [
        { p: "Ask three things: what was easy, what was hard, and what's next week. Then wait. The first answer is usually “It was all fine”, and the real one comes a little later." },
        { img: { src: shot("ngay-nam-ngoi-lai"), w: 900, h: 980, alt: "Video frame for day five, Sit down for 15 minutes: what was easy, what was hard, what's next week?", caption: "Three questions and fifteen minutes." } },
        { p: "If she stays polite, get specific: “With your second client yesterday, when did you feel most nervous?” Tell her one thing you liked, in detail: “You asked about length before you filed. Keep doing that.”" },
        { p: "At the end of the week Ella asks, “Next week, can I take four clients?” Your new tech may need another week at three, and that's fine if you both know the number and when it goes up. When it does, [share clients by the same rules](lesson:chia-khach-cho-tho) as everyone else, so she isn't left waiting." },
      ],
    },
  ],
  howTo: {
    title: "Get ready in one evening",
    id: "get-ready",
    after: "day-five-talk",
    lead: "Do these before she walks in.",
    steps: [
      { name: "Write five lines", text: "One main thing per day. Copy the table above and move the days to fit your opening hours." },
      { name: "Ask someone to be her person", text: "Ask, don't assign. Give that tech one client fewer on days two and three, and be clear about any extra pay." },
      { name: "Block the calendar", text: "Book the simple set for day three and three long slots for day four." },
      { name: "Tell the team", text: "“Ella starts on Tuesday. Lina is helping her this week, and please step in if you're free.”" },
      { name: "Print a copy for her", text: "Hand it over on the first morning, with your number and her helper's number on it." },
    ],
  },
  faq: [
    { q: "What should a new nail tech do in the first week?", a: "Day one, learn the place. Day two, sit next to an experienced tech. Day three, do a simple set that gets checked. Day four, take three clients with 30 extra minutes each. Day five, sit down with the owner for 15 minutes." },
    { q: "Does an experienced tech need a plan like this?", a: "Yes, a shorter one. Keep day one and day five, because every salon has its own habits. The day next to a colleague can become half a day." },
    { q: "Who trains the new tech in a two-person salon?", a: "You do, so take fewer clients yourself on days two and three. If that's impossible this week, start her in a quieter one." },
    { q: "When should clients be able to book her online?", a: "Choose her clients yourself in the first week. Then open her services one by one under [staff](lesson:nhan-vien), starting with simple sets." },
  ],
  related: ["phong-van-tho-nail", "tho-lam-dep-ma-cham", "chia-khach-cho-tho", "nhan-vien"],
};

export default article;
