import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mi-lan-dau-2-tieng/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-long-do-lash-extensions-take",
  lesson: "noi-mi-lan-dau-2-tieng",
  category: "tips",
  title: "How long do lash extensions take? Why a first set needs 1.5–2 hours",
  metaTitle: "How long do lash extensions take? A first set in 1.5–2 h",
  metaDescription:
    "How long do lash extensions take? A first full set usually takes 1.5–2 hours: consultation, prep, one extension per natural lash, finishing and aftercare.",
  keyword: "how long do lash extensions take",
  keywords: ["first lash extension appointment", "how long does a full set of lashes take", "lash extension process", "lash extension appointment what to expect", "lash fill vs full set time", "what to do during lash extensions"],
  excerpt: "A first set of lash extensions usually takes one and a half to two hours, and most of that goes into isolating and attaching lashes one by one. Here is each step and why it is worth the wait.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("khach-nam-thu-gian-trong-buoi-noi-mi-lan-dau"),
    alt: "Overhead view of a blonde woman lying relaxed on a lash bed with her eyes closed, under a soft blanket, with under-eye pads, while black-gloved hands hold tweezers near her lashes",
  },
  takeaways: [
    "A first set of lash extensions usually takes **about 1.5 to 2 hours**, because it is built from scratch on lashes that have no extensions yet.",
    "There are five steps: consultation, prep, isolating and attaching, finishing, and aftercare tips.",
    "Isolating and attaching takes most of the time: **one extension on one natural lash**, hundreds of times across both eyes.",
    "Working lash by lash keeps them from sticking together, so each natural lash can grow and shed on its own schedule.",
    "Book enough time, use the bathroom first, arrive without eye makeup, then sleep or listen to music.",
  ],
  intro: [
    "How long do lash extensions take? It is one of the first things people ask when booking, and the answer often surprises them: about one and a half to two hours for a first set. That is not slowness. Most of the time goes into one fiddly task: isolating a single natural lash, attaching exactly one extension to it, and repeating that hundreds of times.",
    "This article follows the lesson “Why does a first lash set take 1.5–2 hours?” from the course “Moja Beauty: choosing styles, safety and hand & foot care” at VaraaAi Academy, short videos for customers of the Moja Beauty salon in Helsinki. By the end you will know where those two hours go and how to make them comfortable.",
  ],
  sections: [
    {
      id: "why-the-first-set-takes-longer",
      title: "Why a first set takes longer than a fill",
      blocks: [
        { p: "At your first appointment there are no extensions on your lashes yet. The artist builds the whole set from zero: a consultation, prep, then an extension on nearly every healthy natural lash on both eyes. Later fills only replace extensions that have shed or grown out, so they are usually quicker." },
        { p: "The table shows how the lesson splits a session of roughly two hours. Your own timing depends on how many natural lashes you have, the style you choose and how still you manage to lie." },
        {
          table: {
            head: ["Step", "What happens", "About"],
            rows: [
              ["1. Consultation", "Eye shape, length, curl, fullness", "10 min"],
              ["2. Prep", "Clean lashes, cover lower lashes", "10 min"],
              ["3. One by one", "One extension on one natural lash", "80 min"],
              ["4. Finishing", "Brush and check every lash", "12 min"],
              ["5. Aftercare", "Washing and brushing every day", "8 min"],
            ],
          },
        },
        { note: "Fuller styles, or lots of fine natural lashes, tend to need extra time. If you have somewhere to be afterwards, mention it when you book so the salon can plan a relaxed slot.", kind: "info", title: "The minutes are estimates" },
      ],
    },
    {
      id: "why-one-by-one",
      title: "Why each lash is done separately",
      blocks: [
        { p: "Your two eyes have hundreds of natural lashes, and each one grows, lengthens and sheds on its own timetable. If two natural lashes end up glued to one extension, the faster-growing one gets pulled along by the other. That feels scratchy and, over time, can harm the natural lashes." },
        { p: "So the artist uses one pair of tweezers to isolate a single natural lash and the other to place an extension on exactly that lash, then moves to the next. It is slow, but every natural lash stays free to grow out comfortably and fall out without dragging its neighbour. The growth cycle is explained in [the lash growth cycle](lesson:chu-ky-rung-mi), and whether extensions harm your own lashes in [do lash extensions damage natural lashes](lesson:noi-mi-co-hai-mi-that)." },
        { img: { src: img("tach-tung-soi-mi-that-gan-mot-soi-mi-noi"), alt: "Macro view of a closed eye over a white pad: one pair of tweezers isolates a single natural lash while a second brings a curved black extension to it", caption: "One pair of tweezers isolates, the other places: one extension per lash." } },
      ],
    },
    {
      id: "two-hours-on-the-bed",
      title: "Two hours on the lash bed: how to stay comfortable",
      blocks: [
        { p: "You lie on your back with your eyes closed the whole time. Plenty of people doze off; others listen to music or a podcast on headphones. A quiet chat is fine, but laughing or frowning moves the lids, so most clients just let go and relax." },
        {
          ul: [
            "Use the bathroom before you start so you don't need to get up halfway.",
            "Wear something comfortable and tie your hair back from your face.",
            "Come without eye makeup or mascara; more on what to skip in [what not to do before lash extensions](lesson:truoc-khi-noi-mi).",
            "If you wear contact lenses, take them out before lying down.",
          ],
        },
        { note: "Keep your eyes closed even when you are curious. If they sting, tell your artist straight away. [Stinging eyes after lash extensions](lesson:cay-mat-hay-di-ung) explains the difference between glue fumes and an allergy.", kind: "tip", title: "If it stings, say so" },
      ],
    },
    {
      id: "booking-your-first-set",
      title: "Booking your first set",
      blocks: [
        { p: "Choose a slot with time to spare rather than squeezing it between two meetings. Before a first set, ask the salon about a patch test with a few lashes and a 24–48 hour wait before the full set. If you are unsure about the style, reading [types of lash extensions](lesson:4-kieu-noi-mi) and [lash extension curls](lesson:do-cong-theo-mat) beforehand makes the consultation quicker." },
        { p: "For keeping the set looking good afterwards, see [lash extension aftercare](lesson:cham-soc-sau-lam-mi). When you are ready, [book with Moja Beauty](/b/moja-beauty) on VaraaAi: pick a service, pick a time, done." },
      ],
    },
  ],
  howTo: {
    title: "The five steps of a first lash appointment",
    id: "five-steps",
    lead: "This is what happens between sitting down and heading home with your new spoolie.",
    after: "why-the-first-set-takes-longer",
    steps: [
      { name: "Consultation", text: "The artist looks at your eye shape while you sit with your eyes open, asks whether you want a natural or a bolder look, and chooses the length, curl and fullness with you.", image: { src: img("tu-van-chon-kieu-mi-truoc-khi-noi"), alt: "An artist's hand points at a printed chart of lash extension styles on a wooden table while the client holds a steaming cup of tea, with a warm lamp in the background" } },
      { name: "Prep", text: "Your natural lashes are cleaned so the glue bonds well, and the lower lashes are covered with a pad so the glue cannot reach them.", image: { src: img("lam-sach-mi-that-va-che-mi-duoi"), alt: "A client's closed eye with a white crescent pad over the lower lashes while a gloved hand cleans the upper natural lashes with a small foam applicator" } },
      { name: "Isolating and attaching", text: "The longest step. The artist isolates one natural lash, attaches one extension to it, and repeats until both eyes are done." },
      { name: "Finishing", text: "The lashes are brushed and every single one is checked, and any that have stuck together are separated, so the set is even with no clumps.", image: { src: img("chai-mi-kiem-tra-tung-soi-sau-khi-noi"), alt: "A blue-gloved hand brushes a full set of dark lash extensions on a closed eye with a pink spoolie, a small handheld fan beside the client" } },
      { name: "Aftercare tips", text: "You get tips on washing and brushing your lashes every day at home, so the set stays beautiful for longer." },
    ],
  },
  faq: [
    {
      q: "How long do lash extensions take the first time?",
      a: "Usually about one and a half to two hours. The exact time depends on how many natural lashes you have, the style you choose and how still you lie.",
    },
    {
      q: "Why do lash extensions take so long?",
      a: "Because each natural lash is isolated and gets exactly one extension, hundreds of times across both eyes. Working lash by lash stops them sticking together and lets them grow out comfortably.",
    },
    {
      q: "Is a lash fill quicker than a full set?",
      a: "Usually, yes. A fill only replaces extensions that have shed or grown out rather than building the whole set from scratch.",
    },
    {
      q: "Can I sleep during my lash appointment?",
      a: "Yes, plenty of people fall asleep. You can also listen to music on headphones. Just keep your eyes closed and avoid laughing or frowning a lot.",
    },
    {
      q: "Do lash extensions hurt?",
      a: "Normally not, as the glue does not touch your skin. If your eyes sting or feel uncomfortable, keep them closed and tell your artist straight away.",
    },
  ],
  related: ["truoc-khi-noi-mi", "cay-mat-hay-di-ung", "cham-soc-sau-lam-mi", "4-kieu-noi-mi"],
};

export default article;
