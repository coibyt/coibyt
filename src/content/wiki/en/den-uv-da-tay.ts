import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/den-uv-da-tay/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "do-led-nail-lamps-emit-uv",
  lesson: "den-uv-da-tay",
  category: "tips",
  title: "Do LED nail lamps emit UV? Gel lamps and your hands: four claims, true or false",
  metaTitle: "Do LED nail lamps emit UV? Gel lamps and your hands",
  metaDescription:
    "LED nail lamps give off UVA too. How long to cure gel, how broad-spectrum sunscreen or fingerless gloves cover your hands and how to keep skin soft.",
  keyword: "do LED nail lamps emit UV",
  keywords: ["gel lamp UV", "sunscreen before gel manicure", "fingerless UV gloves for gel nails", "how long to cure gel polish", "does curing longer make gel last", "dry hands from gel manicures"],
  excerpt: "Four true-or-false claims about gel lamps and your hands: whether LED lamps have UV, whether sunscreen is pointless, whether longer curing helps and whether moisturising matters.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("hai-ban-tay-son-gel-do-trong-den-led"),
    alt: "Two hands with pinkish-red gel nails resting inside a glowing white LED gel lamp on a nail table",
  },
  takeaways: [
    "LED nail lamps **still give off UVA**; they just cure faster than older UV lamps.",
    "If you want to cover your hands, **broad-spectrum sunscreen** on the backs of your hands or **fingerless gloves** are an easy way to do it.",
    "Curing for **the time the gel brand gives** is enough; extra time does not make gel last longer.",
    "Hand cream and cuticle oil every day keep skin softer when you get your nails done often.",
    "If you notice an unusual spot on your skin, ask a **dermatologist**. Nail technicians cannot diagnose skin.",
  ],
  intro: [
    "Do LED nail lamps emit UV? It is one of the most common questions from people who get gel nails regularly, usually followed by a couple more: is sunscreen worth it, and would a little extra time in the lamp make the gel last longer? There are plenty of half-truths around, so this article takes the claims one at a time, true or false.",
    "This article follows the lesson “Gel lamps and your hands: true or false?” from the course “Moja Beauty: choosing styles, safety and hand & foot care” at VaraaAi Academy, short videos for customers of the Moja Beauty salon in Helsinki. It is not medical advice; for questions about your own skin, the right person to ask is a dermatologist.",
  ],
  sections: [
    {
      id: "led-lamps-uv",
      title: "Claim 1: “LED gel lamps have no UV light”: False",
      blocks: [
        { p: "Many people assume LED means no UV. LED only describes the light source. LED nail lamps still give off UVA, because that is the kind of light gel needs to harden. The difference is that an LED lamp concentrates its light on the wavelengths the gel reacts to, so each layer cures faster." },
        { img: { src: img("den-led-ho-gel-phat-anh-sang-tim-xanh"), alt: "A hand with pale pink gel nails resting inside a white LED lamp that glows violet-blue on a clean nail table", caption: "The light inside an LED nail lamp includes UVA." } },
        {
          table: {
            head: ["", "LED lamp", "Older UV lamp"],
            rows: [
              ["Gives off UVA", "Yes", "Yes"],
              ["Typical curing time", "About 30–60 seconds per layer", "About 2 minutes per layer"],
              ["Works with", "Gels made for LED lamps", "Gels made for UV lamps"],
            ],
          },
        },
        { note: "The times in the table are only a rough guide. The correct time is the one the gel brand gives for its own lamp type.", kind: "info" },
      ],
    },
    {
      id: "sunscreen-and-gloves",
      title: "Claim 2: “Sunscreen on your hands before a manicure is pointless”: False",
      blocks: [
        { p: "If you would like to cover the skin on your hands while they are in the lamp, there are two simple options. Either one works." },
        { img: { src: img("thoa-kem-chong-nang-len-mu-ban-tay"), alt: "One hand smoothing white sunscreen onto the back of the other hand, with a white tube of cream on the table", caption: "Broad-spectrum sunscreen on the backs of the hands and the fingers." } },
        {
          ul: [
            "**Broad-spectrum sunscreen:** one that is labelled to cover both UVA and UVB. Apply it to the backs of your hands and your fingers before you come in, so it has time to sink in.",
            "**Fingerless gloves:** UV-blocking gloves that leave only the nails uncovered. If you have a pair, bring them; the technician works as usual.",
          ],
        },
        { note: "Cream on the nail plate stops gel from bonding well. That is not a problem, since the technician cleans the nails during prep, but try not to put a thick layer on the nails themselves.", kind: "tip", title: "Keep cream off the nails" },
      ],
    },
    {
      id: "curing-time",
      title: "Claim 3: “The longer you cure, the longer the gel lasts”: False",
      blocks: [
        { p: "Gel hardens once it has had enough light for the time the brand has tested. Curing for that time is enough. Leaving your hand in the lamp longer does not make the gel bond better or stay shiny longer." },
        { img: { src: img("bam-nut-hen-gio-tren-den-ho-gel"), alt: "A finger pressing the timer button on a white gel lamp while the other hand with nude gel nails waits beside it", caption: "Curing time follows the gel brand's instructions." } },
        { p: "What makes gel last is something else: careful prep, thin layers and a capped free edge. [Gel manicure layers](lesson:giai-phau-mong-gel) goes through each step." },
        { p: "Under-curing is the real problem: gel that has not fully hardened lifts easily, and uncured gel on the skin can cause irritation. Signs and prevention are covered in [gel nail allergy](lesson:di-ung-hoa-chat)." },
        { note: "Some gels give off heat as they harden, so you may feel a burning sensation for a few seconds. Tell your technician: they can let you take your hand out briefly and then finish the cure, or use a gradual start mode if the lamp has one.", kind: "tip", title: "Feeling heat in the lamp" },
      ],
    },
    {
      id: "moisturising",
      title: "Claim 4: “Moisturising your hands and cuticles keeps skin less dry”: True",
      blocks: [
        { p: "Regular manicures mean a lot of hand washing, alcohol wipes and, every time gel comes off, acetone. The skin around the nails dries out and hangnails appear more easily. Hand cream and cuticle oil every day keep the skin softer." },
        { img: { src: img("xoa-dau-duong-vien-mong-va-kem-tay"), alt: "Two hands with glossy nude gel nails massaging oil into the fingers, next to a brown glass bottle and dropper on a linen cloth", caption: "Cuticle oil and hand cream every day." } },
        {
          ul: [
            "Put a drop of cuticle oil on the skin around each nail and massage it in, ideally in the evening.",
            "Use hand cream after washing your hands, especially in winter when the air is dry.",
            "Wear gloves for washing up and cleaning.",
          ],
        },
        { p: "Finnish winters dry out hands faster. [Winter nail and lash care](lesson:mi-mong-mua-dong) has a few more small habits." },
      ],
    },
    {
      id: "when-to-see-a-dermatologist",
      title: "When to ask a dermatologist",
      blocks: [
        { p: "Your nail technician sees your hands at every appointment, but a technician is not a doctor and cannot diagnose skin. If you notice an unusual spot on your hands, a mark that changes colour or shape, or anything else that worries you, ask a dermatologist." },
        { note: "If the skin on your hands is broken, inflamed or being treated, tell the technician before the appointment. Sometimes it is better to wait until the skin has healed.", kind: "warn", title: "Skin that needs a pause" },
        { p: "Otherwise, a gel manicure can be relaxed: pick your colour and shape, and bring sunscreen or fingerless gloves if you like. You can [book with Moja Beauty](/b/moja-beauty) on VaraaAi and ask the technician about the curing time of the gel the salon uses." },
      ],
    },
  ],
  faq: [
    {
      q: "Do LED nail lamps emit UV?",
      a: "Yes. LED nail lamps still give off UVA, because gel needs that light to harden. They simply cure faster than older UV lamps.",
    },
    {
      q: "Should I wear sunscreen before a gel manicure?",
      a: "If you want to cover your hands, broad-spectrum sunscreen on the backs of your hands and fingers is an easy option. Avoid putting a thick layer on the nails; the technician cleans them before applying gel.",
    },
    {
      q: "What are fingerless gloves for gel nails?",
      a: "UV-blocking gloves that cover the backs of the hands and fingers and leave the nails uncovered. You can bring your own pair to the salon and the technician applies and cures the gel as usual.",
    },
    {
      q: "How long should gel polish be cured?",
      a: "For the time the gel brand gives for its lamp type, often about 30–60 seconds per layer in an LED lamp. Extra time does not make gel last longer, while under-curing makes it lift.",
    },
    {
      q: "Are gel lamps bad for your skin?",
      a: "Gel lamps, LED ones included, give off UVA. If you want to cover your hands, broad-spectrum sunscreen or fingerless gloves are easy options. For questions about your own skin, or if you notice an unusual spot, ask a dermatologist.",
    },
    {
      q: "My hands get dry from regular gel manicures. What helps?",
      a: "Use hand cream after washing your hands and cuticle oil every day. Wearing gloves for washing up and cleaning also helps.",
    },
  ],
  related: ["giai-phau-mong-gel", "son-gel", "di-ung-hoa-chat", "mi-mong-mua-dong", "mong-co-can-tho"],
};

export default article;
