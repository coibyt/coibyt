import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hai-tho-gian-nhau/${name}.webp`;
const shot = (name: string) => `/wiki/hai-tho-gian-nhau/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-staff-conflict",
  lesson: "hai-tho-gian-nhau",
  category: "salon",
  title: "Salon staff conflict: what to do when two techs argue in front of clients",
  metaTitle: "Salon staff conflict: 3 steps when two techs argue",
  metaDescription:
    "Salon staff conflict in front of clients? Separate the two, listen to each for five minutes, then agree on one new rule. With phrases and borrowing rules.",
  keyword: "salon staff conflict",
  keywords: ["nail techs arguing", "conflict between salon employees", "salon rules for borrowing tools", "how to handle staff arguing in front of clients", "salon house rules"],
  excerpt: "“Who took my nail drill?” and the whole salon goes quiet. Don't judge on the spot. Three small steps and a borrowing rule keep it from happening again.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-hai-tho-gian-nhau"),
    alt: "Illustration: two techs annoyed with each other on the left, the same two laughing over a drink on the right",
  },
  takeaways: [
    "In front of clients, **don't ask who's right**. Separate the two first.",
    "Give the clients one short apology and no explanation.",
    "Listen to each tech alone, **five minutes each**, with no interruptions.",
    "Sit down as three, agree on one new rule and leave the past alone.",
    "Names on the tools, ask before you borrow, give it back right away.",
  ],
  intro: [
    "Salon staff conflict rarely waits for a quiet hour. It comes out when every chair is taken, because that's when people are tired, two of them need the same tool, and the owner has her hands full.",
    "This article goes with the video lesson “Two techs argue in front of clients: 3 steps for the owner” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, Lina and Mia are illustrative characters and the prices are examples. The phrases and the house rules are extra, for you to adapt.",
  ],
  sections: [
    {
      id: "in-front-of-clients",
      title: "In front of clients: don't ask who's right",
      blocks: [
        { p: "The salon is full when Lina calls out, “Who took my nail drill?” Mia snaps back, “I only used it for a minute!” Three clients are sitting right there, and the whole salon goes quiet." },
        { p: "It's tempting to settle it on the spot, or to pretend you didn't hear. If you settle it, someone loses face in front of clients. If you ignore it, everyone sits in that mood until closing. Hanna does neither. She doesn't ask who's right, at least not here and not now." },
        {
          table: {
            head: ["What slips out", "Better", "Why"],
            rows: [
              ["“Stop it, both of you!”", "“Lina, can you help me in the back?”", "Nobody is told off in public"],
              ["“Mia, why did you take it?”", "“I heard you both. I'll talk to each of you in a bit.”", "You haven't heard the whole story"],
              ["“Sorry, they're always like this.”", "“Sorry about the noise. Can I get you some water?”", "Clients don't need the details"],
            ],
          },
        },
      ],
    },
    {
      id: "three-steps",
      title: "Three steps when two techs argue",
      blocks: [
        { h3: "Step one: separate them" },
        { p: "Hanna gives Lina a small reason to come to the back. If Lina is in the middle of a set, wait until she can pause, or take over for a few minutes yourself. Then say sorry to the clients, in one sentence." },
        { h3: "Step two: listen to each one, five minutes each" },
        { p: "Ten minutes in total. Three questions are enough: “What happened?”, “Has it happened before?” and “What would you like us to do from tomorrow?” Avoid “But she says…”, because then you're arguing on behalf of someone who isn't in the room." },
        { img: { src: shot("nghe-tung-nguoi"), w: 900, h: 980, alt: "Video frame for step two: listen to each one, 5 minutes each", caption: "Five minutes for Lina, five for Mia." } },
        { p: "It turns out it wasn't about the drill. Mia had borrowed it and not returned it, three times now. Lina didn't mind lending it. She minded having to search for it every time, and she hadn't said so because she didn't want to seem difficult." },
        { img: { src: shot("muon-khong-tra"), w: 900, h: 980, alt: "Video frame: it wasn't about the drill; not returned, 3 times", caption: "The real story began with the first time." } },
        { p: "Mia may not have known any of this. Asking whether it has happened before brings both of them to the thing that needs fixing." },
        { h3: "Step three: sit down together and agree on one rule" },
        { p: "Pick a quiet moment the same day or the next morning. Talk about what happens from now on: “I've heard you both, and I'm not going to pick a winner. From tomorrow this is how we borrow things. Is anything here unworkable for you?” Let each of them change a word or two. People keep a rule they helped to write." },
      ],
    },
    {
      id: "borrowing-rules",
      title: "Borrowing rules for the salon",
      blocks: [
        { p: "Hanna's rule has three lines, so everyone can remember it:" },
        { img: { src: shot("luat-muon-do"), w: 900, h: 980, alt: "Video frame of the borrowing rules: names on the tools, everyone keeps their own; ask before you borrow, one question is enough; give it back right away, wipe it clean first", caption: "Three lines next to the tool cabinet." } },
        {
          table: {
            head: ["Rule", "In practice", "You could add"],
            rows: [
              ["Names on the tools", "Everyone keeps their own", "Lost labels are replaced the same day"],
              ["Ask before you borrow", "One question is enough", "If she's with a client, wait or use the shared one"],
              ["Give it back right away", "Wipe it clean first", "Into her hand or back in its place"],
            ],
          },
        },
        { note: "Wiping a tool is good manners between colleagues. Between clients it isn't enough: drill bits and tools that touch skin must be cleaned and disinfected, or replaced, whoever owns the drill. See [cleaning and disinfecting tools](lesson:ve-sinh-dung-cu).", kind: "warn", title: "Shared tools and hygiene" },
        { p: "Sometimes five minutes of listening reveals that the argument is really about clients: who gets the easy ones and who gets the hard ones. Then you need [fair rules for sharing clients](lesson:chia-khach-cho-tho) instead." },
      ],
    },
    {
      id: "shared-drill",
      title: "Is a €40 shared drill worth it?",
      blocks: [
        { p: "Hanna buys one drill to share, €40 in this example. A shared tool needs a fixed place and one person who charges and cleans it at night." },
        { img: { src: shot("may-dung-chung"), w: 900, h: 980, alt: "Video frame: one drill to share, €40, marked as an example", caption: "A small purchase that removes a daily bottleneck." } },
        { p: "Compare it with an empty chair. A tech who does five sets a day at €60 brings in 5 × 60 = €300 in sales. One day without her costs more than seven such drills, and then come [the job ad](lesson:dang-tin-tuyen-tho-nail), the interviews and the training. Put in your own prices." },
        { p: "Don't buy things to avoid the conversation, though. If Mia keeps borrowing without returning, next time it will be a file or a pair of nippers." },
      ],
    },
    {
      id: "the-next-day",
      title: "The next day and the weeks after",
      blocks: [
        { p: "The next day Mia brings Lina a cup of tea, and they're friends again. Hanna didn't order an apology, and she doesn't bring it up." },
        { p: "It won't always end with tea. After a week, ask each of them privately: “How has it been with the tools?” If someone breaks the rule, talk to that person alone, the same day, about that one thing." },
        { ul: [
          "First time: a private reminder, and a question about what makes the rule hard to keep.",
          "Second time: sit down, say clearly what you need, and set a date to look at it again.",
          "Still going on: follow the contract and the employment rules where you are, and write things down.",
        ] },
        { note: "These steps are for everyday friction. Insults, ongoing bullying, harassment or anything physical has to stop at once, be written down and be looked into properly. An employer's duties differ by country, so ask the labor authority.", kind: "warn", title: "When it's more than an argument" },
        { p: "Experienced techs often put up with things in silence and then hand in their notice. Hearing about the drill today is lucky. If someone has become very quiet, read [what to do when a great tech wants to leave](lesson:tho-gioi-muon-nghi)." },
      ],
    },
  ],
  howTo: {
    title: "From the argument to the new rule",
    id: "argument-to-rule",
    after: "three-steps",
    lead: "Less than an hour in total, spread over a day.",
    steps: [
      { name: "Right away: separate", text: "Call one of them to the back for a specific task, in your normal voice." },
      { name: "A minute later: apologize", text: "“Sorry about the noise.” Offer water and go back to work." },
      { name: "When hands are free: listen", text: "Five minutes each, out of the clients' hearing. Write down one line per person." },
      { name: "Closing time or next morning: agree", text: "Three people, fifteen minutes, one rule for this one problem." },
      { name: "Next day: tell the team", text: "Put the rule up for everyone. Don't mention who argued with whom." },
    ],
  },
  faq: [
    { q: "What should I do first when employees argue in front of clients?", a: "Separate them with a neutral request, then give the clients one short apology. Save the question of who's right for a private room." },
    { q: "Should I make them apologize to each other?", a: "No. A forced apology tends to make things worse. Agree on how you'll work from tomorrow, and let them make up in their own time." },
    { q: "What if one of them is clearly in the wrong?", a: "Tell her privately and stick to what happened: “You borrowed it three times and it wasn't returned.” When the three of you sit down, talk about the rule from now on." },
    { q: "What do I tell a client who asks what that was about?", a: "“Just a mix-up with tools, it's sorted.” Then turn back to her nails. No names and no blame." },
  ],
  related: ["chia-khach-cho-tho", "tho-gioi-muon-nghi", "tuan-dau-cua-tho-moi", "nhan-vien"],
};

export default article;
