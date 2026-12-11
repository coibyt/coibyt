import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-nhuom-may-theo-toc/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "brow-tint-colour-for-hair-colour",
  lesson: "mau-nhuom-may-theo-toc",
  category: "tips",
  title: "Brow tint colour for your hair colour: black, brown and bleached hair",
  metaTitle: "Brow tint colour for your hair: black, brown, blonde",
  metaDescription:
    "Which brow tint suits your hair: dark brown for black hair, neutral or ash brown for brown hair, taupe for bleached hair, shades to avoid and a quick rule.",
  keyword: "brow tint colour",
  keywords: ["brow tint for black hair", "brow tint for brown hair", "brow tint for blonde hair", "ash brown brow tint", "should I tint my brows black", "taupe brow tint"],
  excerpt: "The wrong brow tint makes a face look harsh or washed out. Here is the shade that suits black, brown and bleached hair, what to avoid and one quick rule to remember.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("ba-co-gai-toc-den-nau-tay-sang-voi-may-hop-mau"),
    alt: "Three women side by side against a grey background with black, chestnut brown and platinum blonde hair, each with shaped brows tinted in a shade that matches her hair",
  },
  takeaways: [
    "**Black hair:** dark brown or dark ash brows, a touch lighter than the hair. Jet black tends to look harsh.",
    "**Brown hair:** neutral brown or ash brown, close to the hair colour. Skip red-brown unless your hair has red tones.",
    "**Bleached hair:** taupe or light ash, one or two shades darker than the hair. Avoid anything too dark or too warm.",
    "Quick rule: dark hair, brows a little lighter; light hair, brows a little darker.",
    "Tint is a chemical used close to the eyes, so do a patch test before your first tint as the manufacturer instructs.",
  ],
  intro: [
    "The right brow tint colour is one nobody notices. People just see that your face looks balanced and defined. Get it wrong and the opposite happens: brows that are too dark look severe, brows that are too light make the whole face fade. The easiest way to choose is to start from your hair colour.",
    "This article follows the lesson “Brow tint colour by hair colour: black, brown, bleached” from the VaraaAi Academy course “Moja Beauty: choosing styles, safety and hand & foot care”, short videos for customers of the Moja Beauty salon in Helsinki. By the end you will know which shade to ask for, which to avoid and why.",
  ],
  sections: [
    {
      id: "why-brows-follow-hair",
      title: "Why your brow colour should follow your hair",
      blocks: [
        { p: "Brows frame the eyes and are one of the first things people notice on a face. When brow and hair colour are far apart, the eye is pulled straight to the brows and the face looks either harsh or tired." },
        { p: "Brow tint colours the hairs you already have, so the result also depends on how thick and how light your natural brows are. That is why a brow artist looks at your brows, your hair and your skin, rather than simply picking from a colour chart." },
        { note: "Right after tinting the colour often looks a little stronger, because some tint stays on the skin around the brows. That fades within a few days, while the colour on the hairs lasts longer. Give it a day or two before you judge the shade.", kind: "info", title: "Darker on day one" },
      ],
    },
    {
      id: "brow-colour-by-hair-colour",
      title: "Brow tint colour for each hair colour",
      blocks: [
        {
          table: {
            head: ["Hair colour", "Brow shade", "Avoid"],
            rows: [
              ["Black", "Dark brown or dark ash, a touch lighter than the hair", "Jet black, which looks harsh"],
              ["Brown", "Neutral brown or ash brown, close to the hair", "Red-brown, unless the hair has red tones"],
              ["Bleached", "Taupe or light ash, 1–2 shades darker than the hair", "Too dark or too warm, so the brows stand apart"],
            ],
          },
        },
        { h3: "Black hair: dark brown, not jet black" },
        { p: "Black hair suits dark brown brows, slightly lighter than the hair. It sounds backwards, since most people assume black hair means black brows. But jet black brows are a heavy block of colour right above the eyes and can easily make the face look stern. Dark brown or dark ash still gives definition, just softer." },
        { img: { src: img("toc-den-may-nhuom-nau-dam"), alt: "A woman in her thirties with straight black hair and fair skin, her brows tinted dark brown and a little softer than her hair, against a grey background", caption: "Black hair, dark brown brows: defined but not harsh." } },
        { h3: "Brown hair: neutral brown or ash brown" },
        { p: "With brown hair, a brow colour close to the hair looks best: neutral brown or ash brown. The lesson warns against red-brown if your hair has no red tones. A red tint in the brows that is missing from the hair looks out of place, especially in daylight." },
        { img: { src: img("toc-nau-may-nau-trung-tinh"), alt: "A young woman with wavy chestnut brown hair, her brows tinted a neutral brown close to her hair colour, against a grey background", caption: "Brown hair, neutral brown brows close to the hair colour." } },
        { h3: "Bleached hair: taupe or light ash" },
        { p: "Bleached or platinum blonde hair suits taupe or light ash, one or two shades darker than the hair. Brows as light as the hair almost vanish from the face. Brows that are too dark or too warm, on the other hand, stand apart from the face and look drawn on." },
        { img: { src: img("toc-tay-sang-may-nau-taupe"), alt: "A young woman with platinum blonde hair and very fair skin, her brows tinted a soft taupe slightly darker than her hair, against a grey background", caption: "Bleached hair, soft taupe brows one or two shades darker." } },
      ],
    },
    {
      id: "quick-rule",
      title: "The quick rule, and a few special cases",
      blocks: [
        { p: "The rule from the lesson is easy to remember: **dark hair, brows a little lighter; light hair, brows a little darker.** For anyone who does not fit neatly into the three groups, a few things are worth telling your brow artist:" },
        {
          ul: [
            "**Coloured hair with visible roots:** say whether you plan to keep your current colour or grow it out, because the brows should suit the hair you will have over the next few weeks.",
            "**Grey hairs in the brows:** tint helps them blend in, and a slightly lighter shade usually gives a softer result.",
            "**Natural red or auburn hair:** this is where a warm or slightly red brown can work, because it picks up the red in the hair.",
            "**Bolder or more natural:** the brow artist can go half a shade up or down within the same colour family.",
          ],
        },
        { p: "Tinting usually comes with shaping, and many people combine it with brow lamination. [Brow lamination, tint or permanent make-up](lesson:brow-lami-tint-phun) compares the three, and [keeping a brow lamination looking good](lesson:giu-nep-brow-lamination) covers the aftercare." },
      ],
    },
    {
      id: "tinting-safely",
      title: "Brow tinting safely",
      blocks: [
        { p: "Brow tint is a chemical used very close to the eyes, so a few rules always apply:" },
        {
          ol: [
            "Do a patch test before your first tint, or when the product changes, following the manufacturer's instructions. If the test area turns red, itchy, swollen or sore, do not tint.",
            "Only products made for lashes and brows belong near the eyes. Hair dye is not used around the eyes.",
            "Tell the brow artist if the skin around your brows is irritated or broken, or if you have reacted to a tint before.",
          ],
        },
        { note: "If the skin around your brows or eyes becomes red, swollen, very itchy or sore after tinting, rinse with water and see a doctor. More on the signs of a reaction in [allergies to gel polish, lash glue and tint](lesson:di-ung-hoa-chat).", kind: "warn", title: "If you react" },
        { p: "Not sure which shade suits you? At Moja Beauty the brow artist looks at your hair, brows and skin and suggests a tint colour, along with shaping. You can [book with Moja Beauty](/b/moja-beauty) on VaraaAi: pick a service, pick a time, done." },
      ],
    },
  ],
  faq: [
    {
      q: "What brow tint colour suits black hair?",
      a: "Dark brown or dark ash brown, a touch lighter than the hair. Jet black brows can easily make the face look harsh and severe.",
    },
    {
      q: "What brow tint should I get with brown hair?",
      a: "Neutral brown or ash brown, close to your hair colour. Avoid red-brown if your hair has no red tones, because the brows will look out of tone.",
    },
    {
      q: "What brow tint colour suits bleached or platinum blonde hair?",
      a: "Taupe or light ash, one or two shades darker than the hair. A shade that is too dark or too warm makes the brows stand apart from the face.",
    },
    {
      q: "Is there an easy rule for choosing a brow colour?",
      a: "Yes: dark hair, brows a little lighter than the hair; light hair, brows a little darker.",
    },
    {
      q: "Do I need a patch test before a brow tint?",
      a: "Yes, before your first tint or when the product changes, as the tint manufacturer instructs. If the test area turns red, itchy, swollen or sore, skip the tint, and talk to a doctor if you are worried.",
    },
  ],
  related: ["brow-lami-tint-phun", "giu-nep-brow-lamination", "di-ung-hoa-chat", "combo-4-dip"],
};

export default article;
