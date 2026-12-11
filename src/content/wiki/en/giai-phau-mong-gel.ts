import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/giai-phau-mong-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "gel-manicure-layers",
  lesson: "giai-phau-mong-gel",
  category: "tips",
  title: "Gel manicure layers: the 6 layers of a gel set and what each one does",
  metaTitle: "Gel manicure layers: the 6 layers and what each one does",
  metaDescription:
    "The gel manicure layers are prep, primer, base, builder, colour and top. What each layer does, why every coat is cured and how to make gel last longer.",
  keyword: "gel manicure layers",
  keywords: ["gel nail layers in order", "what does nail primer do", "what is base gel for", "do I need builder gel", "gel top coat", "why two coats of gel colour"],
  excerpt: "A gel manicure that lasts for weeks has six layers, and the first one is not polish at all. Here is what each layer does, from prep to top coat, and why skipping one makes gel lift.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("bo-mong-gel-hong-nude-ben-lo-dau-duong"),
    alt: "A hand resting on a sage-green linen cloth with glossy rosy-nude gel nails in a rounded square shape, next to a small bottle of nail oil with a gold cap",
  },
  takeaways: [
    "A full gel manicure has six layers: **prep, primer, base, builder, colour and top**, each with its own job.",
    "The first layer is **prep**, before any polish: cuticles pushed back, the nail cleaned and lightly buffed. This is where most lifting is won or lost.",
    "**Builder** adds thickness and a gentle curve so the nail is stronger; it is used when nails are thin or weak, or when you want extra strength.",
    "Colour goes on as **two thin coats**, each cured in the lamp, because one thick coat wrinkles and cures unevenly.",
    "The **top coat** seals the colour, adds shine and resists scratches. After that, cuticle oil every day does most of the work.",
  ],
  intro: [
    "From the outside, gel manicure layers look like one glossy colour. Underneath is a stack of thin coats, each cured on its own. When a gel set lifts at the cuticle after a few days, the cause is usually in one of the lower layers rather than in the colour bottle. Once you know what each layer is for, it is easy to see why a careful technician never skips a step, and why a good gel manicure takes a bit of time.",
    "This article follows the lesson “Anatomy of a gel manicure: 6 layers and what each one does” from the course “Moja Beauty: choosing styles, safety and hand & foot care” at VaraaAi Academy, short videos for customers of the Moja Beauty salon in Helsinki. By the end you will know what is happening at each step while you sit at the nail table, and what to ask if your gel tends to lift.",
  ],
  sections: [
    {
      id: "six-layers",
      title: "The six layers of a gel manicure",
      blocks: [
        { p: "Working up from the natural nail, a full gel set has six layers. The first two get the nail ready, the other four are gel, and each gel layer is cured in the lamp before the next one goes on." },
        {
          table: {
            head: ["Layer", "What it does", "Cured in the lamp"],
            rows: [
              ["1. Prep", "Pushes back cuticles, cleans and lightly buffs the nail", "No"],
              ["2. Primer", "Helps the gel grip the natural nail so the edges lift less", "Depends on the brand, most air-dry"],
              ["3. Base", "A thin coat that protects the nail and stops colour staining it", "Yes"],
              ["4. Builder", "Adds thickness and a curve for a stronger nail", "Yes"],
              ["5. Colour", "Two thin coats for even, lasting colour", "Yes, each coat"],
              ["6. Top", "Seals the colour, adds shine, resists scratches", "Yes"],
            ],
          },
        },
        { note: "Not every set needs all six. If your nails are short and healthy and you only want colour, the technician may leave out the builder. Some gel systems have a base that bonds well enough without a primer. The technician decides based on your nails and the brand's instructions.", kind: "info", title: "Six layers is the full version" },
      ],
    },
    {
      id: "layer-1-prep",
      title: "Layer 1, Prep: the step that decides whether gel lasts",
      blocks: [
        { p: "The first layer is not polish. The technician pushes back the cuticle, removes the thin, clear skin that sticks to the nail plate and lightly buffs the surface so it is no longer shiny. Then the nail is wiped free of dust and natural oils." },
        { img: { src: img("day-da-va-lam-sach-mat-mong-truoc-khi-son-gel"), alt: "A nail technician in black gloves gently pushes back a client's cuticle with a metal pusher, with a nail file and buffer on a sage-green towel beside the hand", caption: "Prep: cuticles, cleaning and a light buff before any gel goes on." } },
        { p: "Gel sticks to a clean, dry, slightly rough nail. It does not stick to skin or to oil. A thin strip of cuticle left at the base is enough for the edge to lift in exactly that spot a few days later." },
        { p: "There are two main ways to tidy the cuticle area: soaking and trimming with nippers, or working dry with an e-file and a small bit. They are compared in [Russian vs Classic manicure](lesson:russian-vs-classic)." },
      ],
    },
    {
      id: "layers-2-3-primer-base",
      title: "Layers 2 and 3, Primer and Base: grip and protection",
      blocks: [
        { h3: "Primer: the link between nail and gel" },
        { p: "Primer is a very thin liquid dabbed onto the nail plate only, never on the skin. It helps the gel grip the natural nail, especially at the sides and the free edge, where gel usually lifts first. On oily nails or nails that lift easily, it makes a clear difference." },
        { h3: "Base: the thin foundation" },
        { p: "Base is the first gel layer. It is thin and clear, hugs the nail and gives the layers above something to hold on to. It also keeps pigment out of the natural nail, so strong colours do not leave a yellow stain when the gel comes off." },
        { note: "A careful technician also runs the base along the free edge to cap the tip of the nail. This small step makes it harder for water and soap to creep under the gel.", kind: "tip", title: "Capping the free edge" },
      ],
    },
    {
      id: "layer-4-builder",
      title: "Layer 4, Builder: thickness and curve",
      blocks: [
        { p: "Builder is a thicker gel, placed as a bead and allowed to flow into shape. The technician creates a slightly higher point around the middle of the nail, called the apex. That curve spreads the pressure, so the nail copes better with typing, opening cans and everyday knocks." },
        { img: { src: img("dap-builder-gel-tao-do-cong-cho-mong"), alt: "A nail technician in black gloves places milky-pink builder gel on a client's nail with a brush, with cuticle nippers lying on the white table", caption: "Builder gives the nail thickness and a curve for strength." } },
        { p: "Builder is optional. Technicians usually add it when the natural nails are thin, soft or prone to breaking, or when you want them a little longer. If you are deciding between plain gel polish and a structured gel, read [what builder gel is](lesson:builder-gel-hieu-dung) and [BIAB vs gel polish](lesson:gel-biab-bot-gelx)." },
      ],
    },
    {
      id: "layers-5-6-colour-top",
      title: "Layers 5 and 6, Colour and Top: even, glossy and tough",
      blocks: [
        { h3: "Colour: two thin coats, not one thick one" },
        { p: "Gel colour goes on in two thin coats, with a cure after each. One thick coat looks quicker, but it tends to wrinkle, and the gel closest to the nail may not cure fully while the surface already has. Two thin coats give even colour without streaks and hold up longer." },
        { img: { src: img("ho-den-led-tung-lop-mau-gel"), alt: "A client's hand with rosy-nude nails resting inside a glowing white LED lamp while the technician's hand in a clear glove supports the fingers", caption: "Each colour coat is cured on its own." } },
        { p: "Curing time is set by the gel brand, for the type of lamp it is made for. The right time is enough; extra time does not make the gel last longer. Lamps and the skin on your hands are covered in [gel lamps and your hands](lesson:den-uv-da-tay)." },
        { h3: "Top: sealing it all in" },
        { p: "The top coat is the outermost layer. It seals the colour, gives a glass-like shine and helps the surface resist scratches from daily use. Some top coats leave a slightly sticky layer after curing that the technician wipes off; no-wipe top coats do not." },
        { img: { src: img("phu-top-coat-bong-khoa-mau-gel"), alt: "A nail technician in black gloves brushes a clear top coat over rosy-nude gel nails, the surface reflecting the light", caption: "The top coat seals the colour and adds shine." } },
      ],
    },
    {
      id: "making-gel-last",
      title: "Afterwards: keeping all six layers in place",
      blocks: [
        { p: "Getting the layers right is the technician's part. Yours is a few small habits:" },
        {
          ul: [
            "Use cuticle oil every day, especially after washing your hands.",
            "Wear gloves for washing up and cleaning with chemicals.",
            "Do not use your nails as tools to open lids or peel labels.",
            "If an edge lifts, do not pick at it. [Peeling off gel](lesson:tu-cay-son-gel) explains what that does to the natural nail.",
          ],
        },
        { p: "A gel set with all its layers done properly usually lasts around 2–3 weeks, depending on your nails and what your hands do every day. If yours lifts sooner, [why gel nails lift](lesson:5-thoi-quen-gel-bong) may point to the reason. Once the nails have grown out, have the gel [removed properly](lesson:thao-gel) or refilled." },
        { p: "Want a full six-layer gel set with careful prep? You can [book with Moja Beauty](/b/moja-beauty) on VaraaAi and tell the technician if your nails tend to lift or break." },
      ],
    },
  ],
  faq: [
    {
      q: "How many layers does a gel manicure have?",
      a: "A full gel manicure has six layers: prep, primer, base, builder, colour and top. Depending on your nails, the builder may be left out, and some gel systems do not need a primer.",
    },
    {
      q: "What does nail primer do?",
      a: "Primer is a very thin liquid that helps gel grip the natural nail and reduces lifting at the edges. It helps most on oily nails or nails that lift easily. Some gel systems do not need one; the technician follows the brand's instructions.",
    },
    {
      q: "What is base gel for?",
      a: "Base is the first, thin gel layer. It gives the following layers something to bond to, protects the natural nail and keeps colour from staining it.",
    },
    {
      q: "Do I need builder gel?",
      a: "Not always. Builder is useful when your nails are thin, soft or break easily, or when you want them longer and stronger. For short, healthy nails, regular gel polish is often enough.",
    },
    {
      q: "Why two thin coats of colour instead of one thick coat?",
      a: "A thick coat tends to wrinkle and may not cure fully next to the nail. Two thin coats, each cured in the lamp, give more even colour and last longer.",
    },
    {
      q: "How long does a gel manicure last?",
      a: "A properly layered gel set usually lasts around 2–3 weeks. How long yours lasts depends on your nails, the prep and what your hands do every day.",
    },
  ],
  related: ["son-gel", "builder-gel-hieu-dung", "5-thoi-quen-gel-bong", "russian-vs-classic", "den-uv-da-tay"],
};

export default article;
