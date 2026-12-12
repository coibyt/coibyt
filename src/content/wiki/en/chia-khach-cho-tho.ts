import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chia-khach-cho-tho/${name}.webp`;
const shot = (name: string) => `/wiki/chia-khach-cho-tho/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-turn-system",
  lesson: "chia-khach-cho-tho",
  category: "salon",
  title: "A fair nail salon turn system: three rules for sharing clients between techs",
  metaTitle: "Nail salon turn system: 3 fair rules for sharing clients",
  metaDescription:
    "Set up a nail salon turn system your techs accept: requested techs keep their clients, walk-ins rotate, hard sets count as two turns. Free sample sheet.",
  keyword: "nail salon turn system",
  keywords: ["how to share walk-ins between nail techs", "nail tech turn sheet", "new nail tech has no clients", "fair client rotation salon", "salon rules for staff"],
  excerpt: "One tech is worn out while another waits all day. Three rules on the wall and a simple turn sheet share the work, and nobody has to guess who is next.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-chia-khach-cho-tho"),
    alt: "Illustration of a nail salon: two techs on the left, the owner in a maroon top and gold apron holding up two fingers on the right",
  },
  takeaways: [
    "Count clients per tech for **one week** before you change anything.",
    "A client who asks for someone by name gets that person. Walk-ins go in turns.",
    "A hard set (extensions, hand art) counts as **two turns**, a regular gel polish as **one**.",
    "A new tech starts with simple sets, and an experienced tech checks them before the client leaves.",
    "Put the rules on the wall, then count again after a month.",
  ],
  intro: [
    "A nail salon turn system decides who takes the next client, so you don't have to decide it on the spot twenty times a day. Without one, the best tech gets nearly everybody, the newest tech wipes her table for the third time, and both of them are unhappy with you.",
    "This article goes with the video lesson “Sharing clients between techs: 3 fair rules” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, Lina and Mia are illustrative characters and the figures are examples. The turn sheet and the phrases below are extra, for you to copy.",
  ],
  sections: [
    {
      id: "count-one-week",
      title: "Count one week first",
      blocks: [
        { p: "Hanna's new tech, Mia, has just finished training. Clients come in and Lina does nearly all of them. Mia says, “I have no clients.” Lina says, “I get all the hard ones.” They sound like opposite complaints, but they have the same cause: nobody has agreed how clients are shared." },
        { p: "Hanna counts a week. Lina did 30 clients and Mia did 6. Out of 36, that is about 83% for Lina and 17% for Mia. In a six-day week it means five clients a day against one." },
        { img: { src: shot("dem-khach-mot-tuan"), w: 900, h: 980, alt: "Video frame titled “Count 1 week”: Lina 30 clients, Mia 6 clients, marked as an example", caption: "The week before the rules: 30 and 6." } },
        { p: "To do this yourself, draw one column per tech and add a mark for each finished client. Write H next to hard sets and R next to clients who requested someone. After a week you can see who is short of clients, and who is full of difficult work." },
        { note: "If your techs earn commission, sharing clients also means sharing income. Pay rules and minimums differ by country. Talk to an accountant or the labor authority before you change anything that affects wages.", kind: "info", title: "When pay is involved" },
      ],
    },
    {
      id: "three-rules",
      title: "The three rules on the wall",
      blocks: [
        { h3: "Rule 1: requested techs keep their clients" },
        { p: "If a client asks for Lina by name, Lina does the set. The client picked her for a reason, and Lina earned that trust. Moving her regulars to Mia to even out the numbers would annoy two people at once." },
        { img: { src: shot("khach-hen-dich-danh"), w: 900, h: 980, alt: "Video frame for the first rule: “Asked for by name”, with the line “They get who they asked for”", caption: "Rule 1: they get who they asked for." } },
        { h3: "Rule 2: walk-ins take turns" },
        { p: "Anyone who comes in without a request goes to whoever is next. It no longer matters who says hello first, or whose name you call out of habit." },
        { h3: "Rule 3: hard sets count as two turns" },
        { p: "A full set of extensions with hand-painted art is not the same work as a gel polish. If you only count heads, your most skilled tech always loses. Counting two turns answers Lina's complaint directly." },
        { img: { src: shot("tinh-luot-theo-do-kho"), w: 900, h: 980, alt: "Video frame “Count by difficulty”: a hard set with extensions and hand art is 2 turns, a regular gel polish set is 1 turn", caption: "Rule 3: difficulty decides the number of turns." } },
      ],
    },
    {
      id: "sample-turn-sheet",
      title: "A sample turn sheet for one day",
      blocks: [
        { p: "The simplest way to run it: the tech with **fewer turns** takes the next walk-in. If it's a tie, follow the order of names on the sheet. Here is an example day with walk-ins only and Lina listed first." },
        {
          table: {
            head: ["Walk-in", "Service", "Taken by", "Lina's turns", "Mia's turns"],
            rows: [
              ["1", "Gel polish", "Lina", "1", "0"],
              ["2", "Gel polish", "Mia", "1", "1"],
              ["3", "Extensions, hand art", "Lina", "3", "1"],
              ["4", "Gel polish", "Mia", "3", "2"],
              ["5", "Gel polish", "Mia", "3", "3"],
              ["6", "Gel polish", "Lina", "4", "3"],
            ],
          },
        },
        { p: "Both techs did three clients. Lina finished on four turns because one of hers was a hard set. You can carry the count over to tomorrow, or wipe the board each morning and change who starts. Pick one and tell everyone." },
        { p: "Should requested clients count as turns? The video leaves this open. If they count, techs with many regulars get fewer walk-ins and the new tech grows faster. If they don't, a tech is rewarded for building a following, but the new one waits longer. Write your choice on the wall with the other rules." },
      ],
    },
    {
      id: "new-tech-simple-sets",
      title: "Start the new tech on simple sets",
      blocks: [
        { p: "Taking turns doesn't mean handing Mia a long sculpted set in her first week. She starts with simple ones, and Lina checks the result before the client leaves. If Mia's turn lands on something too hard, Lina takes it and Mia gets the next client." },
        { p: "Four things to check in two minutes:" },
        { ul: ["Clean edges, no product on the skin.", "Same shape and length on all ten nails.", "No bumps, pits or tacky spots.", "Anything the client is unsure about but too polite to say."] },
        { note: "“Mia will do your set today, and Lina will take a quick look at the end.” Say it at the start, so the second pair of eyes is no surprise.", kind: "tip", title: "What to tell the client" },
      ],
    },
    {
      id: "one-month-later",
      title: "One month later: 24 and 14",
      blocks: [
        { p: "In the story, Lina is down to 24 clients a week and Mia is up to 14. That is about 63% and 37% of 38 clients. It isn't equal and it doesn't have to be. Lina still has her regulars and the hard sets, but six fewer clients a week, while Mia gets eight more to practice on." },
        { img: { src: shot("mot-thang-sau-chia-khach"), w: 900, h: 980, alt: "Video frame “1 month later, per week”: Lina 24 clients, Mia 14 clients, marked as an example", caption: "After a month with the rules: 24 and 14." } },
        { p: "Your numbers will be different. Count them the same way both times, or the comparison means nothing. In VaraaAi each tech has a column in the [appointment calendar](lesson:lich-hen), so you can see who is free, and [revenue by staff member](lesson:doanh-thu-nhan-vien) shows what each person brought in. The software doesn't hand out turns for you. When you [add a new tech](lesson:nhan-vien), tick only the services she can do, so nobody books a hard set with her online by mistake." },
      ],
    },
  ],
  howTo: {
    title: "Introduce the turn system in a month",
    id: "introduce-the-rules",
    after: "one-month-later",
    steps: [
      { name: "Count for a week", text: "Note clients per tech, hard sets and requests. Change nothing yet." },
      { name: "Hold a ten-minute meeting", text: "Show the numbers and say: “This is nobody's fault, we just never had rules. Let's try these three for a month, starting Monday.”" },
      { name: "Put the rules up", text: "Write the three rules, the list of hard sets, and whether requested clients count as turns." },
      { name: "Mark turns as they happen", text: "A small whiteboard at the desk is enough. Whoever takes the client marks the turn right away." },
      { name: "Count again and adjust", text: "After a month, repeat the count and ask the team what still feels wrong. Announce any change to everyone at once." },
    ],
  },
  faq: [
    { q: "How do turns work in a nail salon?", a: "Walk-in clients go to the techs in order. In the version here, a regular set uses one turn and a hard set uses two, and the tech with fewer turns takes the next walk-in. Clients who ask for a tech by name are outside the rotation." },
    { q: "What if a walk-in asks for your best tech?", a: "If the client names a person, that person does the set. If she only asks who is good, introduce the tech who is next and say what she does well. The client still has the last word." },
    { q: "How do I get clients for a new nail tech?", a: "Put her in the walk-in rotation with simple sets and have an experienced tech check the work. Introduce her by name and mention what she does well, so clients can ask for her next time." },
    { q: "What counts as a hard set?", a: "In the video it's extensions and hand-painted art, while gel polish is regular. Make your own list with your team, for example based on how long each service takes, and post it next to the rules." },
  ],
  related: ["khach-chi-chon-chu-tiem", "tho-gioi-muon-nghi", "nhan-vien", "doanh-thu-nhan-vien"],
};

export default article;
