import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-son-theo-tong-da/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-colour-for-skin-tone",
  lesson: "mau-son-theo-tong-da",
  category: "tips",
  title: "Nail colour for your skin tone: the best shades for fair, medium and deep skin",
  metaTitle: "Nail colour for your skin tone: fair, medium, deep",
  metaDescription:
    "Nail colour by skin tone: rosy nude and cherry red for fair skin, caramel and brick red for medium, mocha and wine red for deep, plus the wrist vein test.",
  keyword: "nail colour for skin tone",
  keywords: ["nail colours for dark skin", "best nail colour for fair skin", "nail colours for medium skin", "cool or warm undertone", "nude nail polish for your skin tone", "nail colours that make hands look slimmer"],
  excerpt: "The same bottle can brighten one pair of hands and dull another. Here are three shades to try for each skin tone, what to skip and how to find your undertone.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("ba-ban-tay-ba-tong-da-son-mau-hop"),
    alt: "Three hands with fair, medium and deep skin on cream paper, nails painted rosy nude, earthy red and wine red, surrounded by polish bottles and colour samples",
  },
  takeaways: [
    "**Fair skin** suits rosy nude, cherry red and navy. Very yellow nudes can make hands look washed out.",
    "**Medium skin** suits caramel nude, brick red and olive green. Warm tones make the hands look fresh and bright.",
    "**Deep skin** suits mocha nude, wine red and gold. Deep, glossy shades make the hands look slimmer.",
    "Unsure of your undertone? Look at your wrist veins: bluish points to cool, greenish to warm.",
    "Treat these as a starting point. Hold the swatch against your nail in daylight before you decide.",
  ],
  intro: [
    "Picking a nail colour for your skin tone is the quickest way to make your hands look brighter and slimmer without changing anything else about your manicure. The same nude can look polished on one person and leave another's fingers looking grey. The difference comes from the depth and undertone of the skin, not from the bottle.",
    "This article follows the lesson “Nail colour by skin tone: fair, medium, deep” from the VaraaAi Academy course “Moja Beauty: choosing styles, safety and hand & foot care”, short videos for customers of the Moja Beauty salon in Helsinki. By the end you will know which group you belong to, which three shades to try first and which ones to think twice about.",
  ],
  sections: [
    {
      id: "depth-and-undertone",
      title: "Skin tone and undertone are two different things",
      blocks: [
        { p: "When people talk about skin tone they often mix up two things. One is depth: fair, medium or deep. The other is undertone, the colour that sits underneath: pink or bluish (cool), or yellow and peachy (warm). Plenty of people fall in between, which is called neutral." },
        { p: "The lesson groups shades by depth, because anyone can see that in the mirror. Undertone is the fine-tuning. Two people with fair skin can need different nudes: the cool one usually looks better in rosy nude, the warm one may suit a beige nude." },
        { note: "Polish rarely looks the same on the nail as in the bottle, and salon lighting is not daylight. To see how a colour really looks on you, hold the swatch against your nail near a window.", kind: "info", title: "Bottle colour vs nail colour" },
      ],
    },
    {
      id: "wrist-vein-test",
      title: "The wrist vein test for your undertone",
      blocks: [
        { p: "The tip from the lesson is simple: turn your wrist over and look at the veins in daylight." },
        {
          ul: [
            "**Bluish or purple veins:** you most likely have a cool undertone.",
            "**Greenish veins:** you most likely have a warm undertone.",
            "**Hard to say, or a bit of both:** you may be neutral, and most shades will work for you.",
          ],
        },
        { p: "It is a rough guide rather than an exact science. Jewellery is another clue: if silver looks better against your skin you probably lean cool, if gold does you probably lean warm. If you are still unsure, your nail technician can hold a few swatches next to your hand so you can compare them side by side." },
      ],
    },
    {
      id: "shades-by-skin-tone",
      title: "The best nail colours for each skin tone",
      blocks: [
        {
          table: {
            head: ["Skin tone", "Three shades to try", "Think twice about"],
            rows: [
              ["Fair", "Rosy nude, cherry red, navy", "Very yellow nudes, which wash the hands out"],
              ["Medium", "Caramel nude, brick red, olive green", "Very cool, pale shades that can look greyish"],
              ["Deep", "Mocha nude, wine red, gold", "Very pale nudes that look chalky on the nail"],
            ],
          },
        },
        { h3: "Fair skin: rosy nude, cherry red, navy" },
        { p: "Fair skin, especially with a pink undertone, suits colours with a hint of pink or blue in them. A rosy nude looks clean and easy for every day. Cherry red is the classic red: clear and bright without being harsh. Navy works as a dark shade instead of black and looks softer on light skin." },
        { p: "The lesson suggests skipping very yellow nudes. On fair skin a yellowish beige blends in the wrong way and can leave the fingers looking pale and tired." },
        { img: { src: img("da-sang-son-nude-hong"), alt: "A fair-skinned hand holding a cream ceramic mug, almond nails in glossy rosy nude gel, an ivory knit sleeve", caption: "Rosy nude on fair skin: fresh and light, never washed out." } },
        { h3: "Medium skin: caramel nude, brick red, olive green" },
        { p: "Medium and olive skin often has a warm undertone. Warm shades such as caramel nude, brick red and olive green pick up on that warmth, so the hands look brighter and healthier. Brick red leans towards earthy orange, which makes it softer than a bright red and a good choice for autumn and winter." },
        { img: { src: img("da-trung-binh-son-do-gach"), alt: "A medium, warm-toned hand resting on white bedding, almond nails in glossy brick red gel, a camel knit sleeve", caption: "Brick red is a warm red that lifts medium skin." } },
        { h3: "Deep skin: mocha nude, wine red, gold" },
        { p: "Deep skin looks stunning in rich, glossy colours. Mocha nude is a true nude for deep skin, close to the skin colour rather than several shades lighter. Wine red looks elegant, and gold stands out beautifully against deep skin, especially around the holidays." },
        { p: "According to the lesson, deep and glossy shades make the hands look slimmer. A dark colour outlines the nail shape clearly and the shine catches the light, so the fingers look neater." },
        { img: { src: img("da-ngam-son-do-ruou-vang"), alt: "A deep-skinned hand with a thin gold ring raised against a light curtain, nails in high-shine wine red gel", caption: "Glossy wine red on deep skin." } },
      ],
    },
    {
      id: "testing-colours",
      title: "How to test a colour before you commit",
      blocks: [
        { p: "The table is a starting point. The colour you love and the clothes you wear matter just as much. A few ways to choose with more confidence:" },
        {
          ol: [
            "Hold the swatch directly on your nail rather than looking at a colour chart. The shade next to your skin is the one you will see every day.",
            "Check it in daylight if you can. Both cool white and warm yellow indoor lights shift colours.",
            "Think about the occasion and how long you will wear it: deep glossy shades are lovely for a party, while nudes suit the office and look tidier as the nails grow.",
            "Consider the nail shape: dark colours on longer, slimmer nails make the hands look even slimmer, and on very short nails they look neat and modern.",
          ],
        },
        { note: "Nudes and light shades hide regrowth at the cuticle much better than dark colours. If you want your manicure to look tidy right up to the next appointment, that is worth keeping in mind.", kind: "tip", title: "Regrowth" },
        { p: "Colour is only half the picture. The shape of the nail also changes how your hands look; see [5 popular nail shapes](lesson:5-dang-mong). If you are getting ready for a particular occasion, [lash and nail combos for 4 occasions](lesson:combo-4-dip) pairs nail colours with lash styles." },
      ],
    },
    {
      id: "keep-it-looking-good",
      title: "Keeping the colour looking good",
      blocks: [
        { p: "Even the best shade looks less polished next to dry, ragged cuticles. A drop of oil every evening keeps them soft so the manicure looks fresh for longer; read more in [cuticle oil](lesson:dau-duong-vien-mong). To stop gel from lifting early, see [5 habits that make gel polish lift](lesson:5-thoi-quen-gel-bong)." },
        { p: "Not sure which colour suits you? At Moja Beauty the technician holds swatches next to your hand and helps you choose. You can [book with Moja Beauty](/b/moja-beauty) on VaraaAi: pick a service, pick a time, done." },
      ],
    },
  ],
  faq: [
    {
      q: "What nail colours suit dark skin?",
      a: "Deep skin looks great in mocha nude, wine red and gold. Rich, glossy shades make the hands look slimmer, while very pale nudes can look chalky on the nail.",
    },
    {
      q: "Which nude nail polish suits fair skin?",
      a: "Fair skin usually suits a rosy nude better than a beige one. Yellowish nudes can wash the hands out, while a touch of pink keeps the fingers looking fresh.",
    },
    {
      q: "How do I know if my undertone is cool or warm?",
      a: "Look at the veins on your wrist in daylight: bluish suggests cool, greenish suggests warm, and if you cannot tell you may be neutral. It is only a rough guide, so a technician comparing swatches against your hand gives a better answer.",
    },
    {
      q: "Which nail colours make hands look slimmer?",
      a: "The lesson points to deep, glossy shades, especially on deep skin. A slim nail shape of moderate length also makes the fingers look longer.",
    },
    {
      q: "Can I wear a colour that is not on the list for my skin tone?",
      a: "Of course. The skin tone guide only helps you choose faster. If you love a colour outside it, your technician can look for a slightly warmer or cooler version that sits better with your skin.",
    },
  ],
  related: ["5-dang-mong", "combo-4-dip", "dau-duong-vien-mong", "5-thoi-quen-gel-bong"],
};

export default article;
