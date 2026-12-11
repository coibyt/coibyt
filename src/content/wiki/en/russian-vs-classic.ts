import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/russian-vs-classic/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "russian-vs-classic-manicure",
  lesson: "russian-vs-classic",
  category: "tips",
  title: "Russian vs Classic manicure: what is the difference and which one suits you",
  metaTitle: "Russian vs Classic manicure: what is the difference?",
  metaDescription:
    "Russian vs Classic manicure: how the cuticle work differs, the cuticle line you get, how long each takes, why both are hygienic and which one suits you.",
  keyword: "russian vs classic manicure",
  keywords: ["what is a Russian manicure", "dry manicure", "e-file manicure", "classic manicure with soaking", "does a Russian manicure hurt", "cuticle nippers or e-file"],
  excerpt: "A Classic manicure soaks the hands and trims cuticles with nippers; a Russian manicure is done dry with an e-file and a tiny bit. Method, cuticle line, time and hygiene compared.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("lam-da-kieu-russian-bang-may-mai-dau-nho"),
    alt: "A nail technician in black gloves holds a white e-file handpiece with a small flame-shaped bit, working on the cuticle area of a client's dry, bare nail",
  },
  takeaways: [
    "A **Classic** manicure soaks your hands to soften the skin, then pushes back and trims excess cuticle with nippers. The result is a neat, natural line, and it is quicker.",
    "A **Russian** manicure is done dry, with an e-file and a tiny bit that removes dead skin right at the nail edge. It is detailed work, so it takes longer.",
    "With a Russian manicure the polish can go **right up to the cuticle**, so regrowth looks tidy for longer.",
    "On hygiene, **both are clean** when the tools are properly sterilised after every client.",
    "First manicure or you like it gentle? Choose Classic. Regular gel and want a really clean cuticle line? Choose Russian.",
  ],
  intro: [
    "Russian vs Classic manicure comes down to how the skin around your nails is tidied before polish goes on. Both end with neat nails, but they get there differently: one uses warm water and nippers, the other works dry with an e-file. That difference shows in the cuticle line, in how long you spend at the salon and in how your nails look a few weeks later.",
    "This article follows the lesson “Russian vs Classic manicure: what's the difference?” from the course “Moja Beauty: choosing styles, safety and hand & foot care” at VaraaAi Academy, short videos for customers of the Moja Beauty salon in Helsinki. Neither method is right for everyone; by the end you will know which one fits your nails and your routine.",
  ],
  sections: [
    {
      id: "quick-comparison",
      title: "Russian vs Classic manicure at a glance",
      blocks: [
        {
          table: {
            head: ["", "Classic", "Russian"],
            rows: [
              ["Method", "Soak, push back, trim with nippers", "No soak, e-file with a tiny bit"],
              ["Cuticle line", "Neat, natural", "Very close, very clean"],
              ["Time", "Quicker", "Longer, more detailed"],
              ["Hygiene", "Clean with sterilised tools", "Clean with sterilised tools"],
              ["Best for", "First-timers, gentle care", "Regular gel, a really clean line"],
            ],
          },
        },
        { p: "The cuticle work is only one step of the appointment. After it, either method can be followed by shaping, regular polish or gel." },
      ],
    },
    {
      id: "classic-manicure",
      title: "Classic manicure: soaking and nippers",
      blocks: [
        { p: "The Classic manicure is the one most people know. Your fingertips soak in warm water for a few minutes so the skin softens. The technician then pushes the cuticle back with an orange stick or a pusher and trims away dead skin and hangnails with nippers." },
        { img: { src: img("lam-da-kieu-classic-ngam-nuoc-va-kim-cat-da"), alt: "A client's fingertips above a bowl of warm water with rose petals while a nail technician in black gloves holds an orange stick and cuticle nippers by the nail", caption: "Classic: soak to soften, push back, then trim the excess." } },
        { p: "The result is a neat, natural cuticle line. Because there is no detailed work around each nail with an e-file, a Classic manicure is usually quicker. Plenty of people also simply enjoy the warm soak." },
        { note: "Nails absorb water and swell slightly. If gel goes on after a soak, the technician lets the nails dry fully first so the gel bonds well. [How to apply gel polish](lesson:son-gel) explains why.", kind: "info", title: "Soaking and gel" },
      ],
    },
    {
      id: "russian-manicure",
      title: "Russian manicure: dry, with an e-file",
      blocks: [
        { p: "A Russian manicure is done completely dry, with no soak. The technician uses an e-file, an electric handpiece with very small bits, often flame or ball shaped, to lift and clean away the dead skin that sits right at the nail edge. Many technicians then use small nippers to remove the skin that has been lifted." },
        { p: "Because the skin is cleaned right up to the nail edge, the polish can be applied very close to the cuticle. It takes skill and patience, so a Russian manicure usually takes longer than a Classic one." },
        { note: "While the e-file is running you may feel a slight vibration or a little warmth at the fingertip. If anything stings or feels uncomfortable, say so straight away so the technician can adjust the speed or pressure.", kind: "tip", title: "What it feels like" },
      ],
    },
    {
      id: "cuticle-line",
      title: "The cuticle line, on the day and a few weeks later",
      blocks: [
        { p: "A Classic manicure leaves a neat, natural cuticle line. The colour stops a hair's breadth from the skin, which looks soft and suits short nails, pale shades and sheer polish." },
        { img: { src: img("mong-tu-nhien-vien-da-gon-sau-manicure-classic"), alt: "A hand resting on a white towel with short rounded nails in a sheer milky pink and neat, natural cuticles", caption: "Classic: a neat, natural cuticle line." } },
        { p: "With a Russian manicure the colour goes right up to the cuticle. As the nail grows, the gap at the base shows more slowly, so the set looks tidy for longer. That is why many people who wear gel regularly, especially in dark colours, prefer it." },
        { img: { src: img("mong-gel-do-son-sat-vien-da-sau-russian-manicure"), alt: "Close-up of glossy cherry-red gel nails with the colour applied right up to a clean cuticle line, the hand resting on a white towel", caption: "Russian: colour right up to the cuticle, so regrowth stays tidy." } },
      ],
    },
    {
      id: "which-is-cleaner",
      title: "Which one is cleaner?",
      blocks: [
        { p: "The short answer: both are, when the tools are properly sterilised after every client. Whether nippers or an e-file are used, what matters is how the salon handles its tools between clients." },
        {
          ul: [
            "Nippers, pushers and metal bits are cleaned, disinfected and sterilised after every client.",
            "Paper files, buffers and single-use bits or sanding caps are new for each client.",
            "You are welcome to ask a salon how they clean their tools; a salon that does it properly will be happy to explain.",
          ],
        },
        { p: "The full routine is described in [how to disinfect and sterilise nail tools](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "which-suits-you",
      title: "Which one suits you",
      blocks: [
        {
          ul: [
            "**Choose Classic** if it is your first manicure, you like a gentle treatment or you want a quicker appointment.",
            "**Choose Russian** if you wear gel regularly, like dark colours and want a really clean cuticle line that stays tidy between appointments.",
          ],
        },
        { p: "Whichever you choose, tell the technician first if the skin around your nails is broken, swollen or sore. To see what happens after the cuticle work, [gel manicure layers](lesson:giai-phau-mong-gel) goes through every layer." },
        { p: "Not sure which to choose? Moja Beauty will advise you at the salon after looking at your nails and skin. You can [book with Moja Beauty](/b/moja-beauty) on VaraaAi: pick a service, pick a time, done." },
      ],
    },
  ],
  faq: [
    {
      q: "What is a Russian manicure?",
      a: "A Russian manicure is a dry manicure with no soaking. The technician uses an e-file with a tiny bit to remove dead skin right at the nail edge, so the polish can go very close to the cuticle.",
    },
    {
      q: "What is the difference between a Russian and a Classic manicure?",
      a: "A Classic manicure soaks the hands and trims excess cuticle with nippers, giving a neat, natural line, and it is quicker. A Russian manicure is done dry with an e-file, gives a very close, clean line and takes longer.",
    },
    {
      q: "Which is more hygienic, nippers or an e-file?",
      a: "Both are clean when the tools are properly sterilised after every client. What matters is how the salon handles its tools between clients.",
    },
    {
      q: "Does a Russian manicure hurt?",
      a: "You may feel a slight vibration or a little warmth at the fingertip while the e-file is running. If anything stings or feels uncomfortable, tell the technician straight away so they can adjust.",
    },
    {
      q: "Which manicure should I choose for my first time?",
      a: "For a first manicure, or if you like it gentle, a Classic manicure is a comfortable choice. Once you wear gel regularly and want a really clean cuticle line, you can try a Russian one.",
    },
    {
      q: "Why does a Russian manicure look tidy for longer?",
      a: "Because the colour goes right up to the cuticle. As the nail grows, the gap at the base shows more slowly, so the set looks neat for longer between appointments.",
    },
  ],
  related: ["giai-phau-mong-gel", "cham-soc-mong-co-ban", "son-gel", "ve-sinh-dung-cu", "den-uv-da-tay"],
};

export default article;
