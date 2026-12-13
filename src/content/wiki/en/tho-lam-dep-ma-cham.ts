import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tho-lam-dep-ma-cham/${name}.webp`;
const shot = (name: string) => `/wiki/tho-lam-dep-ma-cham/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-do-nails-faster",
  lesson: "tho-lam-dep-ma-cham",
  category: "salon",
  title: "How to do nails faster without rushing the prep: a guide for salon owners",
  metaTitle: "How to do nails faster: 3 fixes for a slow nail tech",
  metaDescription:
    "How to do nails faster without cutting corners: time each step, set up the tray, soak all ten fingers at once, agree on the design. Never cut curing time.",
  keyword: "how to do nails faster",
  keywords: ["slow nail tech", "how long should a gel set take", "nail tech speed tips", "salon tray setup", "nail appointment timing"],
  excerpt: "“Go faster!” only makes a tech nervous. Time each step and you'll see where the minutes go, and most of them have little to do with her hands.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-tho-lam-dep-ma-cham"),
    alt: "Illustration: the new tech with a yellow headband paints nails with great care on the left, a client waits on the right",
  },
  takeaways: [
    "Don't push. **Time each step** of one set first.",
    "Lay out a tray with everything for one set, so the tech never has to get up.",
    "Soak off the gel on **all ten fingers at once**.",
    "Agree on the design before you start. A change halfway costs about 10 minutes.",
    "Never shorten the **prep or the curing time**.",
  ],
  intro: [
    "Owners usually ask how to do nails faster when one tech does lovely work and the next client is already looking at the clock. You can't fault the nails, and you can't run the day like this either.",
    "This article goes with the video lesson “Lovely nails, but slow: 3 ways to save time” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Ella are illustrative characters and the minutes are examples. The timing method and the extra calculations are for you to try.",
  ],
  sections: [
    {
      id: "time-each-step",
      title: "Time each step before you change anything",
      blocks: [
        { p: "Ella's sets take two hours. Hanna is about to say “Go faster!” and stops herself, because it would only make Ella nervous. Nervous hands smudge, and smudges take time to fix. So Hanna takes out her phone and times each step." },
        { img: { src: shot("thoi-gian-tung-buoc"), w: 900, h: 980, alt: "Video frame with times: taking off old gel 35 min, cuticles and base 35 min, colour 30 min, nail art 20 min, marked as an example", caption: "Two hours, split into four steps." } },
        {
          table: {
            head: ["Step", "Minutes", "What Hanna sees", "Can it change?"],
            rows: [
              ["Taking off old gel", "35", "One finger at a time", "Yes"],
              ["Cuticles and base", "35", "The step that matters most", "No"],
              ["Colour", "30", "Every coat is cured", "Not the curing"],
              ["Nail art", "20", "The client changes her mind", "Yes"],
              ["Total", "120", "Gets up 8 times to fetch things", "Yes"],
            ],
          },
        },
        { p: "Ella isn't dawdling. The minutes go on waiting, fetching and redoing. Under pressure she would probably cut the prep first, because clients don't notice it. That's the one step she has to keep." },
        { note: "“I'm timing a set to find out where our setup gets in your way. I'm not grading you.” Say this beforehand, and time one of your own sets as well.", kind: "tip", title: "What to say first" },
      ],
    },
    {
      id: "three-fixes",
      title: "Three fixes that save time",
      blocks: [
        { h3: "Fix one: set up the tray first" },
        { p: "Ella gets up eight times per set. At a minute each, that's eight minutes, plus a client sitting alone. Before the client sits down, the tray should hold:" },
        { ul: [
          "Files, pusher, disinfected nippers, wipes.",
          "Everything for soaking off ten fingers, already cut to size.",
          "Base, top coat and the two or three colours on the table today.",
          "Brushes, stones or decals if the design needs them.",
          "Cuticle oil and gloves.",
        ] },
        { p: "When something is missing, write it on a note next to the tray. After a week your own list will be better than this one." },
        { h3: "Fix two: soak all ten fingers together" },
        { p: "Ella was wrapping a finger, waiting, removing, then starting the next. With all ten wrapped she waits once. She still gives the remover the time the maker states, and if the gel is hard she wraps it again. No prying. The full method is in [how to remove gel polish](lesson:thao-gel)." },
        { h3: "Fix three: agree on the design first" },
        { p: "Changing it halfway costs another ten minutes. Show two or three options and repeat the choice out loud: “So that's milky white, round shape, stones on the two ring fingers. Happy with that?” If she changes her mind later, tell her it will add about ten minutes and let her decide." },
      ],
    },
    {
      id: "never-cut",
      title: "Two things you never cut",
      blocks: [
        { p: "The prep and the curing time stay as they are. Tell your tech this before you mention speed at all." },
        { img: { src: shot("hai-thu-khong-cat-bot"), w: 900, h: 980, alt: "Video frame: the prep and the curing time, with the large words “Never cut”", caption: "Save minutes anywhere except here." } },
        { p: "Rushed prep comes back a few days later as lifting gel and a free repair. You'd be swapping ten saved minutes for a whole appointment." },
        { note: "Under-cured gel can look dry on the surface. Uncured product that touches skin can cause an allergy, for the client and for the tech. Cure for as long as the gel maker and the lamp maker state, use a lamp that suits the gel, keep coats thin, and wipe gel off the skin before curing. More in [allergies to gel and salon chemicals](lesson:di-ung-hoa-chat).", kind: "warn", title: "Curing time is a safety matter" },
        { p: "You can use the waiting time, though. While one hand is in the lamp for its full time, the tech can work on the other." },
      ],
    },
    {
      id: "four-weeks-later",
      title: "Four weeks later: 120 minutes become 90",
      blocks: [
        { img: { src: shot("bieu-do-bon-tuan"), w: 900, h: 980, alt: "Video frame with a chart, 4 weeks later: week 1 is 120 minutes, 2 hours; week 4 is 90 minutes, 1.5 hours; marked as an example", caption: "Four weeks, 30 minutes less." } },
        { p: "In the story a set now takes an hour and a half. The video doesn't say which minutes disappeared, so here is one possible split to use as a target:" },
        {
          table: {
            head: ["Step", "Week 1", "Week 4 (example)", "Why"],
            rows: [
              ["Taking off old gel", "35", "20", "All ten fingers at once"],
              ["Cuticles and base", "35", "35", "Unchanged"],
              ["Colour", "30", "25", "Everything on the tray, same curing time"],
              ["Nail art", "20", "10", "Design agreed first"],
              ["Total", "120", "90", "30 minutes less"],
            ],
          },
        },
        { p: "Change one thing a week: the tray, then the soak-off, then the design, and time it again in week four. Change all three on Monday and you won't know which one helped." },
      ],
    },
    {
      id: "four-clients-to-five",
      title: "Eight hours: from four clients to five",
      blocks: [
        { img: { src: shot("bon-khach-thanh-nam"), w: 900, h: 980, alt: "Video frame: 8 hours, 4 clients, now 5 clients, marked as an example", caption: "The same eight hours of work." } },
        { p: "Eight hours is 480 minutes. At 120 minutes a set that's four clients. At 90 it's five, with 30 minutes left over, or 6 minutes of clean-up per client. Lunch has to sit outside those eight hours. So five is the ceiling, and there's no room for a sixth." },
        { p: "One more client a day is five more in a five-day week. At €60 a set, the price used in [how much the owner keeps of €60](lesson:loi-nhuan-mot-bo-mong), that's 5 × 60 = €300 more in weekly sales. Products, pay and VAT still come out of it." },
        { p: "Then update your booking times. In VaraaAi you set [the length of each service and the clean-up time](lesson:dich-vu) after it. Use the times you measured. If the calendar says 90 and Ella needs 110, the next client is back to watching the clock." },
      ],
    },
  ],
  howTo: {
    title: "How to time one set",
    id: "time-one-set",
    after: "three-fixes",
    lead: "You need a phone, a sheet of paper and someone to write.",
    steps: [
      { name: "Tell the tech and the client", text: "Explain why you're doing it. Pick a normal set on a normal day." },
      { name: "Note four times", text: "Gel off, base done, colour done, nail art done. Minutes are precise enough." },
      { name: "Mark every trip", text: "Each time she gets up, write down what she fetched. That's your tray list." },
      { name: "Average three sets", text: "One set proves little. With 125, 115 and 120 minutes, the average is 120." },
      { name: "Pick one fix", text: "Let the tech choose which step to start with. Time that step again next week." },
    ],
  },
  faq: [
    { q: "How long should a gel set take?", a: "It depends on removal, prep and nail art. In this example Ella goes from 120 to 90 minutes. Your experienced techs' average is a better yardstick than another salon's number." },
    { q: "How can a nail tech get faster without losing quality?", a: "Leave prep and curing alone. Set up a full tray, soak all ten fingers at once and settle the design before opening a bottle." },
    { q: "Can a stronger lamp cut the curing time?", a: "Only if the gel maker approves that lamp and gives a time for it. With the wrong pairing the surface may feel dry while the gel underneath isn't cured." },
    { q: "What do I tell a client who is waiting?", a: "Give an honest number: “Ella will be with you in 15 minutes. Would you like to look at designs meanwhile?” The design is then settled before she sits down." },
  ],
  related: ["phong-van-tho-nail", "tuan-dau-cua-tho-moi", "thao-gel", "dich-vu"],
};

export default article;
