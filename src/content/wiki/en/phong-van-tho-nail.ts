import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/phong-van-tho-nail/${name}.webp`;
const shot = (name: string) => `/wiki/phong-van-tho-nail/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-tech-interview-trial-set",
  lesson: "phong-van-tho-nail",
  category: "salon",
  title: "The nail tech interview: ask less, watch one paid trial set",
  metaTitle: "Nail tech interview: questions and a paid trial set",
  metaDescription:
    "A nail tech interview tells you little about someone's work. Add one paid trial set and watch four things. Includes six questions and a simple score sheet.",
  keyword: "nail tech interview",
  keywords: ["nail tech interview questions", "nail tech trial set", "hiring a nail technician", "trade test nail salon", "what to look for in a nail tech"],
  excerpt: "Thirty minutes of questions won't show you how someone does nails. One paid trial set will, if you know which four things to look at.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-phong-van-tho-nail"),
    alt: "Illustration: a salon owner in a maroon top interviews a young applicant with a yellow headband on the left, the applicant does nails at a table on the right",
  },
  takeaways: [
    "Keep the talk short, then ask for **one trial set**, and pay for it.",
    "Watch four things: hygiene, prep, how she talks to the client, and what she does with a mistake.",
    "Don't stand over her. Nerves make anyone's hands stiff.",
    "Speed can be trained. **Honesty and clean habits** are much harder to teach.",
    "Fill in a score sheet right away, so every applicant is judged the same way.",
  ],
  intro: [
    "Every nail tech interview has the same awkward gap. The person across the table is friendly, the application looks good, every answer is fine, and you still can't picture what her nails look like on one of your clients.",
    "This article goes with the video lesson “Nail tech interview: one trial set, 4 things to watch” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, Lina and Ella are illustrative characters and the times are examples. The questions and the score sheet are extra.",
  ],
  sections: [
    {
      id: "questions-to-ask",
      title: "Six interview questions are enough",
      blocks: [
        { p: "Ella answered [Hanna's rewritten job ad](lesson:dang-tin-tuyen-tho-nail). Hanna asks questions for half an hour and still doesn't know how Ella does nails. Then Lina says quietly, “Let her do one trial set.”" },
        { p: "You still need the talk, mainly to check hours, pay and whether you get along. These six cover it:" },
        { ul: [
          "“Which service are you most comfortable with, and which one makes you nervous?”",
          "“Tell me about a client who wasn't happy. What did you do?”",
          "“How long does a gel set usually take you?”",
          "“How do you clean and disinfect your tools, step by step?”",
          "“We work 9 to 5, with Sunday and Monday off. Does that suit you?”",
          "“What would you like to ask me?”",
        ] },
        { p: "Listen closely to the second answer. “That's never happened” may mean little experience, or that she isn't ready to tell you. Leave out questions about family plans, health or religion. They have nothing to do with the job, and in many places you aren't allowed to ask them." },
      ],
    },
    {
      id: "paid-trial-set",
      title: "One trial set, and you pay for it",
      blocks: [
        { p: "Ella does the set on Lina's hand. That way no client carries the risk, and Lina can feel what you can't see: how hard Ella files, and how she holds a finger." },
        { img: { src: shot("lam-thu-co-tra-cong"), w: 900, h: 980, alt: "Video frame with the words “One trial set” and “It's paid work”", caption: "A trial set is work, so Hanna pays for it." } },
        { p: "Hanna pays. Two hours of Ella's time are two real hours. Name the amount before she starts and pay the same day, whether you hire her or not." },
        { note: "“I'd like you to do one gel set on Lina, about two hours. I'll pay you … for it as soon as you're done. Everything should be on the table, and if something's missing, just ask.”", kind: "tip", title: "What to say" },
        { note: "Rules on trial work, contracts, insurance and probation differ by country. Check with the labor authority or an accountant before anyone does a trial in your salon.", kind: "warn", title: "Check your local rules" },
      ],
    },
    {
      id: "four-things-to-watch",
      title: "Four things to watch during the trial",
      blocks: [
        { p: "Hanna gets on with her own work and walks past now and then. She looks for four things only." },
        { h3: "1. Hygiene" },
        { p: "Clean hands, clean tools, a tidy table. Don't remind her. You want to know what she does when nobody says anything. If your salon has no written routine to compare with, start with [cleaning and disinfecting tools](lesson:ve-sinh-dung-cu)." },
        { img: { src: shot("nhin-ve-sinh"), w: 900, h: 980, alt: "Video frame on hygiene: washes her hands; clean tools, tidy table", caption: "You can see the first point within five minutes." } },
        { h3: "2. Prep" },
        { p: "Cuticles and base come first, colour second. Someone eager to impress may rush this part. The problem only shows days later when the gel lifts, so watch her hands, because the finished set won't tell you." },
        { h3: "3. How she talks to the client" },
        { p: "Ella asks Lina, “Do you like them long or short?” A quiet tech is fine, as long as she asks before she cuts." },
        { h3: "4. Mistakes" },
        { p: "Ella smudges one nail and says at once, “Sorry, I smudged this one. Let me fix it.” That's good news for an owner. Everybody smudges a nail sooner or later. If she tells you, you can solve it together. If she hides it, you find out from the client." },
      ],
    },
    {
      id: "score-sheet",
      title: "A simple score sheet",
      blocks: [
        { p: "This is Ella's sheet. The last column isn't in the video. It lists what should make you hesitate." },
        {
          table: {
            head: ["Point", "What Ella did", "Result", "Worrying sign"],
            rows: [
              ["Hygiene", "Clean hands, tidy table", "Good", "Keeps using a tool that fell on the floor"],
              ["Prep", "Done properly before colour", "Good", "Leaves gel on the skin"],
              ["Talking", "Asks the client first", "Good", "Cuts first, asks later"],
              ["Mistakes", "Says so and fixes it", "Good", "Covers it up or blames the products"],
              ["Time", "2 hours", "A little slow", "Fast because steps are missing"],
            ],
          },
        },
        { img: { src: shot("bang-cham-bon-diem"), w: 900, h: 980, alt: "Video frame of Ella's trial: hygiene, prep, talking and mistakes all marked Good; 2 hours, a little slow", caption: "Four times good, and one note about time." } },
        { p: "Give every applicant the same type of set and the same sheet. Fill it in as soon as the person leaves. By evening you'll mostly remember who made you laugh." },
      ],
    },
    {
      id: "slow-or-dishonest",
      title: "Slow can be fixed",
      blocks: [
        { p: "Ella took two hours. If that set normally takes an hour and a half in your salon, she is 30 minutes over. You can time that, train it and follow it week by week. [Lovely work, but slow](lesson:tho-lam-dep-ma-cham) shows how Hanna does it." },
        { img: { src: shot("toc-do-va-that-tha"), w: 900, h: 980, alt: "Video frame: “Speed: can be trained”, “Honesty: hard to teach”", caption: "Hire for what is hard to teach." } },
        { p: "Compare that with a tech who finishes in 70 minutes and hides a smudge. You'd be checking behind her every week. When two applicants are close, Hanna leans towards the clean, honest one." },
        { p: "Give your answer within a day or two. If it's a yes, confirm the start date, pay and hours, and say who will be beside her in the first week. If it's a no, thank her and mention one thing she did well. Once she's hired, [add her to your booking page](lesson:nhan-vien) in VaraaAi and tick only the services you have seen her do." },
      ],
    },
  ],
  howTo: {
    title: "Run the interview in three hours",
    id: "run-the-interview",
    after: "score-sheet",
    steps: [
      { name: "Prepare a table and a hand", text: "Lay out everything for one gel set. Ask someone on your team to be the model, and count it as working time." },
      { name: "Talk for 20 to 30 minutes", text: "Ask the six questions, be open about pay and hours, and let her ask back." },
      { name: "Start the trial set", text: "Say what you pay and roughly how long it takes. Then leave her in peace." },
      { name: "Ask the model", text: "Did the filing hurt? Were you asked what you like? Would you come back?" },
      { name: "Pay, write, set a date", text: "Pay her right away, tell her when you'll call, and fill in the sheet once she has left." },
    ],
  },
  faq: [
    { q: "What questions should I ask in a nail tech interview?", a: "Ask about her strongest and weakest service, an unhappy client, how long a set takes, how she disinfects tools, and whether the hours suit her. Then let her do a set, because answers don't show skill." },
    { q: "Should a trial set be paid?", a: "Yes. It's her time and her work, and it starts things off fairly. Agree the amount beforehand. Rules on trial work differ by country, so check yours." },
    { q: "Who should be the model for a trial set?", a: "Someone on your own team. She can judge the pressure and the handling, and no paying client is used as a test." },
    { q: "Should I hire a nail tech who is good but slow?", a: "If hygiene, prep, communication and honesty are all fine, slowness is a reason to plan training, not to say no. Give her fewer clients and longer slots at the start." },
  ],
  related: ["dang-tin-tuyen-tho-nail", "tuan-dau-cua-tho-moi", "tho-lam-dep-ma-cham", "nhan-vien"],
};

export default article;
