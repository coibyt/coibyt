import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-dan-con-nho/${name}.webp`;
const shot = (name: string) => `/wiki/khach-dan-con-nho/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "children-in-the-nail-salon",
  lesson: "khach-dan-con-nho",
  category: "salon",
  title: "Children in the nail salon: keep them safe while mum gets her nails done",
  metaTitle: "Children in the nail salon: safety and what to say",
  metaDescription:
    "Children in the nail salon on a busy Saturday: set up a corner, work one hand at a time, tell the parent clearly and offer a quiet time when they book.",
  keyword: "children in the nail salon",
  keywords: ["client brings a toddler to appointment", "kids corner in a salon", "salon policy on children", "nail salon safety for kids", "bringing a child to a nail appointment"],
  excerpt: "Saturday is full, and a three-year-old is reaching for the polish. Three things you can do right away, and one line on your booking page for next time.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-dan-con-nho"),
    alt: "Illustration of a nail salon: a mother with a lively small boy on the left, the owner holding up two fingers on the right",
  },
  takeaways: [
    "Think about **safety** first and noise second. A salon has sharp tools, chemicals, hot lamps and cables.",
    "Three things to do right away: **a corner away from the tables, one hand at a time, a clear word with the parent**.",
    "A tech holding scissors can't watch a child. **The parent stays responsible.**",
    "Add a line to your booking page: bringing a child? Tell us first and we'll find a quiet time.",
    "Keep chemicals and sharp tools out of reach every day, whether or not a child is booked.",
  ],
  intro: [
    "Children in the nail salon usually come because there was nobody to leave them with, and the parent walks in ready to apologise. In this story it's Saturday and every chair is taken. A three-year-old runs around and reaches for a polish bottle. The next client frowns, and the mother is about to leave.",
    "This article goes with the video lesson “A client brings her child on a busy day: how to keep it safe” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, the mother and her son are illustrative characters. The room check and the phrases are extra.",
  ],
  sections: [
    {
      id: "safety-first",
      title: "Safety comes first",
      blocks: [
        { p: "There's plenty to worry about: the annoyed client, the embarrassed mother, the tech who can't concentrate. Hanna worries about one thing most, and that's safety. A nail salon is set up for adults who sit still. A three-year-old is about as tall as the table, which puts the nippers at eye level." },
        { img: { src: shot("khong-phai-cho-chay-choi"), w: 900, h: 980, alt: "Video frame “Not a place to run”: scissors and nail drill are sharp; remover and glue are chemicals; lamps and cables are hot and easy to trip over", caption: "Three groups of things to look out for." } },
        { p: "Crouch down and look at your salon from that height. Whatever you can reach, a child will reach first:" },
        {
          table: {
            head: ["In the salon", "Why it matters", "Where to keep it"],
            rows: [
              ["Scissors, nippers, drill and bits", "Sharp enough to cut in a second", "In a drawer or a lidded box, never at the edge of the table"],
              ["Gel remover, glue, disinfectant", "Must not be swallowed or get on skin or in eyes", "On a high shelf or in a locked cupboard, lid on straight after use"],
              ["Lamps and cables", "Hot, easy to trip over, and a tug brings the lamp down", "Cables along the wall and tied up under the table"],
              ["Stones and small decorations", "Small children put things in their mouths", "In closed boxes, and sweep after every set"],
              ["The street door", "A child can be outside in moments", "A bell on the door, and the corner at the back"],
            ],
          },
        },
        { note: "If a child swallows a chemical or gets it in the eyes, call the emergency number or your local poison helpline at once and have the bottle in your hand. Write both numbers down and put them by the desk today.", kind: "warn", title: "Emergency numbers at the desk" },
      ],
    },
    {
      id: "three-things-right-away",
      title: "Three things to do right away, even on a full day",
      blocks: [
        { h3: "1. A corner for the child, away from the work tables" },
        { p: "A small chair, paper and crayons will do. Pick a spot the mother can see from her chair, away from chemicals and filing dust, and out of the path your techs walk. Any toys should be large, easy to wipe and without loose parts." },
        { img: { src: shot("goc-rieng-cho-be"), w: 900, h: 980, alt: "Video frame for step one, “A corner for the child”: away from the work tables, with a small chair, paper and crayons", caption: "Step 1: a small corner, away from the tables." } },
        { h3: "2. One hand at a time" },
        { p: "Techs often alternate, with one hand in the lamp and the other being painted. With a child in the room, finish one hand before you start the other. The mother then has a free hand for her son, for his water bottle, for the crayon on the floor." },
        { img: { src: shot("lam-tung-tay-mot"), w: 900, h: 980, alt: "Video frame for step two, “One hand at a time”: mum has one hand free", caption: "Step 2: mum always has a hand free." } },
        { p: "It may take a little longer. When you know a child is coming, add some time, say 15 minutes, and adjust once you've tried it. If there's no slack in the day, offer a simpler set. Never shorten the curing time to catch up." },
        { h3: "3. Tell the mother clearly" },
        { p: "Hanna says: “There are sharp tools on the table. Could he sit in this corner?” It gives a reason and a place, and doesn't criticise the boy. The tech is holding scissors and can't watch him, so looking after him is still the mother's job. Say this before you begin. After a bottle has gone over, it sounds like a telling-off." },
      ],
    },
    {
      id: "what-to-say",
      title: "What to say to the parent, the child and other clients",
      blocks: [
        {
          table: {
            head: ["Situation", "You could say"],
            rows: [
              ["Mum: “Maybe we'll come another time…”", "“You're fine. He can draw over here, and we'll do one hand at a time.”"],
              ["The child comes back to the table", "“I'll just stop for a moment. Could you take him back to the corner? There are scissors here.”"],
              ["The next client is annoyed", "“I'm sorry about the noise. Would you like the quieter table at the back?”"],
              ["To the child", "“Will you draw me a flower? We'll put it up on the wall.”"],
              ["He's tired and has had enough", "“Let's finish this hand, and I'll book you in on Tuesday morning for the other. It's quieter then.”"],
            ],
          },
        },
        { p: "Tell your techs they may stop working whenever a child comes close. And nobody on the team should offer to keep an eye on him, not even in a quiet moment. As soon as the next client walks in nobody is watching, while the mother believes somebody is." },
      ],
    },
    {
      id: "booking-page",
      title: "Put it on the booking page and offer a quiet time",
      blocks: [
        { p: "Those three things get you through Saturday. To make the next visit easier, Hanna adds to the booking page: bringing a child? Tell us first, and we'll find a quiet time." },
        { img: { src: shot("ghi-tren-trang-dat-lich"), w: 900, h: 980, alt: "Video frame “The booking page”: bringing a child, let us know first; Tuesday morning is quiet with plenty of room", caption: "She knows beforehand, and so do you." } },
        { note: "“Bringing a child? Please let us know first, so we can find you a quiet time and get a seat ready. We work with sharp tools and chemicals, so we ask you to look after your child during the visit.”", kind: "tip", title: "Wording you can copy" },
        { p: "In VaraaAi you can put this in the introduction on your [salon page](lesson:ho-so-salon) or in a service description. To find your quiet hours, look back over a few weeks in the [appointment calendar](lesson:lich-hen). Parents get a calmer visit and you fill a slot that is often empty. There's more on that in [busy months and slow months](lesson:thang-dong-thang-vang)." },
        { p: "In the story the mother books Tuesday morning. The salon is quiet and the boy is colouring. Your salon may simply be too small for a corner. Then say so on the booking page, kindly, and suggest she comes on her own. That's easier to hear at home than at the door." },
      ],
    },
  ],
  howTo: {
    title: "Get the salon ready for parents in one afternoon",
    id: "get-ready",
    after: "booking-page",
    steps: [
      { name: "Look from a child's height", text: "Crouch at the door, the tables and the desk. Move anything sharp, hot or chemical that you can reach." },
      { name: "Set up a corner", text: "A small chair, paper and crayons, where the parent can see it from her seat." },
      { name: "Agree with your techs", text: "One hand at a time, stop when a child comes close, and no babysitting." },
      { name: "Write the line for your booking page", text: "Tell us first, we'll find a quiet time, and the parent looks after the child." },
      { name: "Put up the emergency numbers", text: "The emergency number and the poison helpline where you live, next to the phone." },
    ],
  },
  faq: [
    { q: "Should a nail salon allow children?", a: "It depends on your space. If you have a corner away from the tables and the parent can watch the child, a quiet hour can work well. If you don't, say so on your booking page." },
    { q: "Who is responsible for a child in the salon?", a: "The parent looks after the child. The salon's part is to keep sharp tools and chemicals out of reach. Liability rules differ from place to place, so ask your insurer what your cover includes." },
    { q: "What do I need for a kids' corner?", a: "A small chair, paper and crayons. Keep it away from the work tables and within the parent's sight, leave out anything small enough to swallow, and wipe it down after use." },
    { q: "What if other clients complain?", a: "Apologise, offer a quieter table if there is one, and ask the parent to take the child back to the corner. Next time, book the family into a quiet hour." },
  ],
  related: ["lich-hen", "ho-so-salon", "thang-dong-thang-vang", "di-ung-hoa-chat"],
};

export default article;
