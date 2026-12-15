import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xep-cho-lam-trong-tiem/${name}.webp`;
const shot = (name: string) => `/wiki/xep-cho-lam-trong-tiem/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-layout-fewer-steps",
  lesson: "xep-cho-lam-trong-tiem",
  category: "salon",
  title: "Nail salon layout with hair and lashes: fewer steps for techs, less waiting for clients",
  metaTitle: "Nail salon layout: fewer steps, less waiting",
  metaDescription:
    "Plan a nail salon layout with hair and lash areas: supplies within reach, a quiet lash bed, dust extraction at the table, and a tape test before you drill.",
  keyword: "nail salon layout",
  keywords: ["nail salon floor plan", "small nail salon layout ideas", "lash bed placement", "nail dust extractor table", "beauty salon workstation layout"],
  excerpt: "Lina gets up thirty times a day to fetch things. That's an hour gone. Hanna draws the new salon on paper, tapes the floor and lets the team try it before anyone drills.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-xep-cho-lam-trong-tiem"),
    alt: "Illustration: a salon owner drawing a floor plan at a table on the left, the owner doing a client's nails on the right",
  },
  takeaways: [
    "Count how often a tech gets up. 30 times × 2 minutes is **an hour a day**.",
    "Things used on every client belong **within reach**. The rest can live further away.",
    "The lash bed needs quiet: **away from hair dryers and the door**, with no light in the client's eyes.",
    "Catch nail dust and gel smell at the table, following the makers' instructions.",
    "Tape the floor and **try it for a day** before you drill.",
  ],
  intro: [
    "A nail salon layout decides how many steps your techs take each day. In Hanna's old salon, Lina got up to fetch things thirty times a day, two minutes each time. That adds up to an hour, as long as one set of nails. The new salon has three areas, for nails, hair and lashes, so this time Hanna draws it first.",
    "This article goes with the video lesson “Salon layout: fewer steps, less waiting” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. The table of what goes where and the checklist for the test day are extra.",
  ],
  sections: [
    {
      id: "an-hour-a-day",
      title: "An hour a day, just fetching things",
      blocks: [
        { img: { src: shot("ba-muoi-lan-hai-phut"), w: 900, h: 980, alt: "Video frame: “30 × 2 minutes = 1 hour lost”, marked as an example", caption: "Two minutes is nothing. Thirty times two minutes is an hour." } },
        { p: "Nobody notices two minutes. A towel, a colour, a quick look at the front desk. Meanwhile the client sits alone with one hand finished, and the tech has to find her place again. Here is the sum for a five-day week:" },
        {
          table: {
            head: ["Times up", "Per day", "Per 5-day week"],
            rows: [
              ["30 × 2 minutes", "60 minutes", "5 hours"],
              ["20 × 2 minutes", "40 minutes", "3 hours 20 minutes"],
              ["10 × 2 minutes", "20 minutes", "1 hour 40 minutes"],
            ],
          },
        },
        { p: "Going from 30 to 10 gives Lina 40 minutes back each day. That may not fit another client, but it fits a proper lunch, and the next client isn't kept waiting. And this is only one tech." },
      ],
    },
    {
      id: "within-reach",
      title: "Rule 1: what you use a lot stays within reach",
      blocks: [
        { p: "To find out what belongs close by, count. Put a sheet of paper at each table and write down what you got up for. After two days, three or four items will stand out. They're often cheap, so a second set for each table solves it." },
        {
          table: {
            head: ["Area", "At the station", "A few steps away", "In the stockroom"],
            rows: [
              ["Nails", "Files, wipes, cleanser, base and top coat, towels", "Shared colour cabinet", "Refills, rarely used designs"],
              ["Hair", "Combs, clips, dryer, capes", "Shampoo and towels at the basin", "Unopened colour"],
              ["Lashes", "Tweezers, eye pads, glue, mirror", "Pillows, clean blankets", "Spare lash trays"],
            ],
          },
        },
        { p: "Colours are harder, since no table holds them all. Give each table a tray with the shades clients pick most and keep the rest in one cabinet, sorted as in [the 80-colour polish cabinet](lesson:tu-son-80-mau). Keep chemicals in their labelled packaging, stored the way the maker says and out of children's reach." },
      ],
    },
    {
      id: "quiet-lash-area",
      title: "Rule 2: lashes need quiet",
      blocks: [
        { img: { src: shot("khu-noi-mi-can-yen"), w: 900, h: 980, alt: "Video frame for rule two: “Lashes need quiet. Away from dryers and door”", caption: "With your eyes closed, every sound is louder." } },
        { p: "A lash client lies still with her eyes closed for a long time. A dryer, a slamming door or someone walking past makes her jump, and the tech is holding tweezers next to her eye. Draughts also blow the lashes around. Hanna puts the bed in the furthest corner." },
        { p: "Then Lina lies down on it and says: “Hanna, that ceiling light is blinding!” You don't see that standing up. Turning the bed, switching off one lamp or giving the tech her own adjustable light often solves it. If lashes are new to you, read [what to check before lash extensions](lesson:truoc-khi-noi-mi) too." },
      ],
    },
    {
      id: "dust-and-smells",
      title: "Rule 3: catch dust and smells at the table",
      blocks: [
        { img: { src: shot("may-hut-tai-ban"), w: 900, h: 980, alt: "Video frame for rule three: “Dust and smells. An extractor at the table”", caption: "Stop it at the table, before it reaches the next chair." } },
        { p: "Nail clients are used to the smell. Someone who came for a haircut isn't. Your techs get the most of it, because they sit there all day. An extractor right where you file catches dust before it spreads." },
        { p: "A dust extractor and proper room ventilation are two different things, and a dust filter may do little about vapours. Read the safety data sheet for each gel, powder and glue. It says what ventilation the product needs. Workplace rules depend on the country, so check them with your occupational safety authority. Change filters as the machine's maker tells you to." },
        { note: "Tell the electrician that each nail table will run an extractor, a lamp and a drill at the same time. Plan enough sockets from the start, so nobody has to hang everything on one extension lead.", kind: "warn", title: "Before the wiring goes in" },
      ],
    },
    {
      id: "waiting-area",
      title: "Rule 4: waiting clients see the desk and leave the path clear",
      blocks: [
        { p: "A client who walks in and sees nobody will stop at the door, then wander up to a tech who is working. From the waiting chair she should see the desk, and the person at the desk should see her. One nod is enough to make her sit down and relax." },
        { p: "Paths should stay clear even when chairs are pulled out and bags are on the floor. Walk from the door to the basin with a pile of towels. Try it with a pram, and think about a wheelchair. Never block an emergency exit, and check the local rules on path width." },
        { p: "You also need fewer waiting chairs if clients don't all arrive at once. VaraaAi shows the [calendar per tech](lesson:lich-hen), so you can see when all three areas start at the same hour and move one by fifteen minutes." },
      ],
    },
    {
      id: "try-it-for-a-day",
      title: "Tape the floor, try it for a day, then drill",
      blocks: [
        { img: { src: shot("di-thu-mot-ngay"), w: 900, h: 980, alt: "Video frame: “Try it for a day. Drill after that”", caption: "Tape is easier to move than a hole in the wall." } },
        { p: "Everything fits on paper. So Hanna tapes the tables, the bed and the basin on the floor at full size, and the team acts out a normal day. Wherever someone gets stuck, they tape an X." },
        { ul: [
          "Walk from the door to the desk, the waiting chair and each area. Do you have to squeeze past anyone?",
          "Sit at the nail table and reach for everything one client needs. Did you stand up?",
          "Lie on the lash bed while someone runs a dryer. How loud is it, and is there a light in your eyes?",
          "Let two techs push back their chairs at once. Do they bump?",
          "Open every drawer and cupboard door. Is the path still clear?",
        ] },
        { p: "Moving tape takes a minute. Moving a socket after the walls are painted means calling the builder back, and that is how a bill grows in [salon renovation over budget](lesson:sua-tiem-doi-gia). Finish the layout, take photos, and only then hand the plan to the electrician and the plumber." },
      ],
    },
  ],
  howTo: {
    title: "Try it in the salon you have now",
    id: "try-it-this-week",
    after: "try-it-for-a-day",
    lead: "You don't need a new salon for this. One week is enough.",
    supplies: ["Squared paper and a pencil", "A tape measure", "Masking tape", "A tally sheet for each table"],
    steps: [
      { name: "Count for two days", text: "Each tech marks every time she gets up and writes down what for." },
      { name: "Turn it into minutes", text: "Time a few trips, then multiply by the number of marks." },
      { name: "Draw it again", text: "Measure the room, draw it to scale and bring the top three items closer." },
      { name: "Tape and test", text: "Work one day with the new places and note what gets in the way." },
      { name: "Count again", text: "Two more days. Keep the change if the number has dropped." },
    ],
  },
  faq: [
    { q: "How do I lay out a small nail salon?", a: "Keep the path from the door to the desk clear, put tables near power, and use the walls for storage instead of the floor. Tape the outline before you buy furniture, because tables are bigger than they look in a shop." },
    { q: "Where should a lash bed go?", a: "In the quietest corner, away from the door, hair dryers and nail filing. Lie on it yourself to check the ceiling light." },
    { q: "Is a table extractor enough, or do I need ventilation too?", a: "Don't count on one to replace the other. Follow the safety data sheets and local workplace rules, and ask a ventilation professional about your own room." },
    { q: "Where should the wash basin be?", a: "Close to existing pipes and drains usually costs less. Ask a plumber before you settle on a plan, since moving water later is the hardest change of all." },
  ],
  related: ["sua-tiem-doi-gia", "tu-son-80-mau", "chon-mat-bang-mo-tiem", "them-dich-vu-moi"],
};

export default article;
