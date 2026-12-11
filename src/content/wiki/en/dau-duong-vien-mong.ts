import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dau-duong-vien-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "cuticle-oil",
  lesson: "dau-duong-vien-mong",
  category: "tips",
  title: "Cuticle oil: 4 true-or-false claims and how to use it every day",
  metaTitle: "Cuticle oil: true or false, and how to use it",
  metaDescription:
    "Do gel nails need cuticle oil, how often should you use it, why dry cuticles get hangnails, and how to apply it each evening so a manicure looks fresh longer.",
  keyword: "cuticle oil",
  keywords: ["how to use cuticle oil", "cuticle oil on gel nails", "how often to use cuticle oil", "hangnails", "dry cuticles in winter", "what does cuticle oil do"],
  excerpt: "The tiny bottle most people skip. Four true-or-false claims about cuticle oil, how to apply it every evening and why soft cuticles keep a manicure looking fresh.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("giot-dau-duong-nho-len-vien-mong"),
    alt: "A golden drop of cuticle oil falling from a glass dropper onto the cuticle of a nail with lilac gel polish, against a soft lavender fabric",
  },
  takeaways: [
    "Cuticle oil cares for the **skin around the nail**, so you need it whether you wear gel, regular polish or bare nails.",
    "Use it **every day** to see a difference; once a week is not enough. Right before bed is the easiest habit.",
    "Dry cuticles crack and peel into **hangnails**, especially in winter.",
    "Soft, neat cuticles keep a manicure looking tidy as the nails grow out.",
  ],
  intro: [
    "Cuticle oil is the smallest bottle on the nail desk and the one people forget most often. Many assume gel nails do not need it, or that an occasional drop is enough. In fact, the skin around the nail is what decides whether a manicure still looks neat after a few weeks or starts to look ragged.",
    "This article follows the lesson “Cuticle oil: the tiny bottle most people skip” from the VaraaAi Academy course “Moja Beauty: choosing styles, safety and hand & foot care”, short videos for customers of the Moja Beauty salon in Helsinki. The lesson is a quick true-or-false quiz; here each claim is explained in more detail, along with how to apply the oil properly.",
  ],
  sections: [
    {
      id: "what-cuticle-oil-is",
      title: "What cuticle oil is",
      blocks: [
        { p: "Cuticle oil is a light oil, usually sold in a small bottle with a dropper or brush, or as a pen. It goes on the skin at the base of the nail and along the sides, where the skin is thinnest and dries out fastest." },
        { p: "That skin deals with water, soap, hand sanitiser, cold wind and dry indoor air every day. The oil keeps it soft and less dry, so it does not crack and peel into little tears." },
        { img: { src: img("nho-dau-duong-len-mong-gel"), alt: "A hand with lilac gel nails resting on a lavender towel while the other hand applies cuticle oil from a dropper to the base of a nail", caption: "One drop per nail, right on the cuticle line." } },
        { note: "Cuticle oils contain different ingredients, sometimes nut oils. If you are allergic to any nuts, read the ingredient list before you buy.", kind: "info", title: "Check the ingredients" },
      ],
    },
    {
      id: "true-or-false",
      title: "4 true-or-false claims about cuticle oil",
      blocks: [
        { h3: "1. “Gel nails don't need cuticle oil.” False" },
        { p: "The oil cares for the skin around your nails, not for the gel. Whether you wear gel, regular polish, extensions or nothing at all, that skin dries out just the same. With gel, dry skin lifting right next to the edge of the gel is very visible, and it tempts you to pick or bite at it. [What happens when you peel off gel polish](lesson:tu-cay-son-gel) explains why that is a bad idea." },
        { h3: "2. “Oil once a week is enough.” False" },
        { p: "The skin around your nails loses moisture every day, every time you wash your hands. Once a week barely keeps up. You see a difference with daily use, and the easiest time is right before bed, when your hands stay out of water for hours." },
        { img: { src: img("thoa-dau-duong-truoc-khi-ngu"), alt: "A woman sitting in bed in the evening massaging cuticle oil into her fingertips, with a small brown oil bottle, a book and a lamp on the bedside table", caption: "Keep the bottle by the bed: seeing it every night makes it easy to remember." } },
        { h3: "3. “Dry cuticles get hangnails easily.” True" },
        { p: "Dry skin loses its flexibility, so it cracks and peels into small strips at the edge of the nail: hangnails. Winter is when this happens most, with cold air outside and dry, heated air indoors. [Keep lashes and nails from drying out in winter](lesson:mi-mong-mua-dong) has a few more cold-weather habits." },
        { img: { src: img("da-vien-mong-kho-co-xuoc-mang-ro"), alt: "Close-up of a fingertip with a bare nail, dry, slightly flaky skin around it and a small hangnail at the side", caption: "Dry, flaky skin around the nail with a hangnail at the side." } },
        { h3: "4. “Soft cuticles keep your manicure looking fresh for longer.” True" },
        { p: "After a few weeks the nail grows out and leaves a small gap at the base. If the skin around it is soft and neat, the manicure still looks tidy. If it is dry, peeling and torn, the same manicure looks much older, even though the gel itself is fine." },
        { img: { src: img("vien-da-mem-gon-khi-mong-gel-moc-ra"), alt: "A hand with a nude gel manicure a few weeks old, a little regrowth at the base but soft, smooth and neat cuticles", caption: "Some regrowth, but soft cuticles keep it looking neat." } },
      ],
    },
    {
      id: "hangnails",
      title: "Hangnails: what to do and what not to do",
      blocks: [
        { p: "Once you have a hangnail, how you deal with it decides whether it heals cleanly or turns into a tear:" },
        {
          ul: [
            "**Don't pull or bite it.** Pulling usually tears further into healthy skin.",
            "**Snip it close to the base** with clean cuticle nippers, then apply oil or hand cream.",
            "**Oil every evening** so new spots do not dry out and peel.",
            "**Wear gloves** for washing up, cleaning and going out in the cold.",
          ],
        },
        { note: "If the skin around a nail becomes red, swollen, warm or painful, has pus or does not improve within a few days, it is no longer just dryness. See a doctor, and postpone your nail appointment until the skin has healed.", kind: "warn", title: "When to see a doctor" },
        { p: "At the salon the cuticles are cleaned up at every manicure; the method differs between techniques, as explained in [Russian vs Classic manicure](lesson:russian-vs-classic). Oil at home is what keeps that result looking good until your next appointment." },
      ],
    },
    {
      id: "until-the-next-refill",
      title: "Keeping your nails nice until the next refill",
      blocks: [
        { p: "Cuticle oil is one of a few small habits that help gel last. The habits that do the opposite are in [5 habits that make gel polish lift](lesson:5-thoi-quen-gel-bong). If you wonder whether your nails need a break between gel manicures, read [do nails need to breathe](lesson:mong-co-can-tho)." },
        { p: "You can ask the technicians at Moja Beauty which oil suits your skin. [Book with Moja Beauty](/b/moja-beauty) on VaraaAi: pick a service, pick a time, done." },
      ],
    },
  ],
  howTo: {
    title: "How to use cuticle oil every day",
    id: "how-to-use-cuticle-oil",
    lead: "It takes less than a minute and works best as a regular evening habit.",
    supplies: ["Cuticle oil (dropper, brush or pen)", "Hand cream (optional)"],
    steps: [
      { name: "Start with clean, dry hands", text: "Wash your hands and dry them well. Oil spreads more evenly on dry skin." },
      { name: "One drop per nail", text: "Put a small drop on the cuticle at the base of each nail. You do not need much; extra oil only makes your hands slippery." },
      { name: "Massage it in", text: "Rub gently in small circles with your thumb around the base and along both sides of the nail until most of the oil has soaked in." },
      { name: "Seal it in if you like", text: "Once the oil has absorbed, add a thin layer of hand cream, especially in winter." },
      { name: "Repeat every evening", text: "Keep the bottle by your bed so you remember. During the day, add a drop after washing your hands if your skin feels dry." },
    ],
    after: "true-or-false",
  },
  faq: [
    {
      q: "Do gel nails need cuticle oil?",
      a: "Yes. Cuticle oil cares for the skin around the nail, not the gel, so that skin needs it whether you wear gel or not.",
    },
    {
      q: "How often should I use cuticle oil?",
      a: "Ideally every day. Once a week makes little difference; the easiest habit is to apply it right before bed.",
    },
    {
      q: "Why do I get more hangnails in winter?",
      a: "Cold outdoor air and dry indoor air draw moisture out of the skin around the nails. Dry skin cracks and peels at the edges, which causes hangnails. Oiling every evening and wearing gloves help keep it in check.",
    },
    {
      q: "Does cuticle oil make gel polish lift?",
      a: "Oil applied to the skin around the nails each day is not what makes finished gel lift. On the day of your appointment, though, skip the oil before you come in, because the technician needs an oil-free nail for the new gel to bond well.",
    },
    {
      q: "Should I cut or pull a hangnail?",
      a: "Never pull or bite it, as that can tear into healthy skin. Snip it close to the base with clean nippers and apply oil. If the area becomes red, swollen, painful or has pus, see a doctor.",
    },
  ],
  related: ["mi-mong-mua-dong", "5-thoi-quen-gel-bong", "mong-co-can-tho", "russian-vs-classic"],
};

export default article;
