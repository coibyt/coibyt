import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cay-mat-hay-di-ung/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "stinging-eyes-after-lash-extensions",
  lesson: "cay-mat-hay-di-ung",
  category: "tips",
  title: "Stinging eyes after lash extensions: glue fumes or a lash glue allergy?",
  metaTitle: "Stinging eyes after lash extensions: fumes or allergy?",
  metaDescription:
    "Stinging eyes after lash extensions usually come from glue fumes and ease the same day. An allergy tends to show 1–2 days later as itchy, swollen, red lids.",
  keyword: "stinging eyes after lash extensions",
  keywords: ["lash glue allergy", "eyelash extension allergy symptoms", "swollen eyelids after lash extensions", "lash glue fumes", "lash patch test", "itchy eyes after lash extensions"],
  excerpt: "Stinging and watery eyes right after a lash appointment are usually glue fumes. Itchy, swollen, red lids a day or two later point to an allergy. How to tell them apart and what to do.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("khach-chay-nuoc-mat-cay-ngay-sau-khi-noi-mi"),
    alt: "A young woman with freshly applied lash extensions smiles while dabbing the corner of her slightly red, watery eye with a tissue in a bright salon",
  },
  takeaways: [
    "**Glue fumes** usually make the eyes sting and water during the appointment or right after, and it eases the same day.",
    "**A glue allergy** usually shows up later, about 1–2 days after: itchy, swollen, red eyelids that do not settle on their own.",
    "If your eyes sting on the lash bed, keep them closed and tell your lash artist straight away. Don't peek and don't rub.",
    "If you suspect an allergy, contact the salon to have the lashes removed and ask a doctor. Swelling, pain or blurred vision means seeing a doctor right away.",
    "Before your first full set, have a patch test with a few lashes and wait 24–48 hours.",
  ],
  intro: [
    "Stinging eyes after lash extensions happen to plenty of people at some point, and most of the time it is harmless: the glue gives off a little vapour as it cures, your eyes water for a while, and that is it. A lash glue allergy is a different thing. It turns up later, looks different and needs a different response. Knowing which is which saves you from worrying about nothing, and from brushing off something that deserves attention.",
    "This article follows the lesson “Glue fume sting or lash glue allergy? How to tell” from the course “Moja Beauty: choosing styles, safety and hand & foot care” at VaraaAi Academy, short videos for customers of the Moja Beauty salon in Helsinki. It is not medical advice. It is meant to help you judge when to wait it out, when to call the salon and when to see a doctor.",
  ],
  sections: [
    {
      id: "why-eyes-sting",
      title: "Why lash extensions can make your eyes sting",
      blocks: [
        { p: "Lash glue sets fast because it reacts with moisture in the air, and while it sets it releases a small amount of vapour. You lie with your eyes closed, but if your lids part even slightly, the vapour gets in and your eyes sting and water. That is irritation: a direct reaction of the eye to the fumes, with no immune system involved." },
        { p: "An allergy works differently. The immune system learns to react to an ingredient in the glue, and that usually takes time rather than happening on the spot. Some people wear extensions for years without trouble and then start reacting, so a good experience last time does not guarantee the next one." },
        { note: "Lash artists use under-eye pads and keep the glue away from the skin. Eyes still differ in how sensitive they are, so mild stinging can happen even when the work is careful.", kind: "info", title: "Mild stinging is not a sign of sloppy work" },
      ],
    },
    {
      id: "fumes-or-allergy",
      title: "Glue fumes or allergy: how to tell",
      blocks: [
        { p: "Four questions sort it out: when it started, what it looks like, how long it lasts and what to do about it." },
        {
          table: {
            head: ["", "Glue fume stinging", "Glue allergy"],
            rows: [
              ["When", "During the appointment or right after", "Usually 1–2 days later"],
              ["Signs", "Stinging, watery eyes, maybe a little redness", "Itchy, swollen, red eyelids"],
              ["How long", "Usually eases the same day", "Doesn't go away on its own, can be worse next time"],
              ["What to do", "Keep eyes closed, tell your artist", "Salon removes the lashes, ask a doctor"],
            ],
          },
        },
        { h3: "Fume stinging: comes early, leaves quickly" },
        { p: "You feel it while lying down or just as you sit up and open your eyes. Tears run and the whites may look a bit pink. A few hours later it usually feels better, and by the evening it has mostly gone." },
        { img: { src: img("khach-chay-nuoc-mat-cay-ngay-sau-khi-noi-mi"), alt: "Close-up of a woman with new lash extensions, her eyes watery and a little pink, pressing a white tissue to the corner of one eye", caption: "Stinging and tears right after the appointment usually come from glue fumes." } },
        { h3: "Allergy: comes late, does not settle" },
        { p: "The appointment goes fine, but the next morning or the day after, your eyelids start to itch, swell and turn red. The reaction is on the lids and around the lash line, not just watery eyes. It does not fade the way fume stinging does, and if you carry on with the same glue, the next reaction can be stronger." },
        { img: { src: img("mi-mat-sung-do-mot-hai-ngay-sau-khi-noi-mi"), alt: "A woman wearing lash extensions with mildly puffy, pinkish upper eyelids looks into the camera with a worried expression, holding a cloth to her cheek by a window", caption: "Itchy, swollen, red lids a day or two later point to an allergy." } },
      ],
    },
    {
      id: "during-the-appointment",
      title: "If your eyes sting on the lash bed",
      blocks: [
        { ol: [
          "Keep your eyes closed. Peeking lets more vapour in.",
          "Tell your lash artist straight away, out loud or by raising a hand. They can pause for a moment to let the fumes clear before carrying on.",
          "Don't rub your eyes, during or after. Rubbing makes the discomfort worse and tugs on the fresh lashes.",
        ] },
        { p: "Speaking up is not a nuisance. Your artist needs to know so they can adjust, and a comfortable client lies stiller, which makes for a better result. For what to skip before the appointment to keep it comfortable, see [what not to do before lash extensions](lesson:truoc-khi-noi-mi)." },
      ],
    },
    {
      id: "suspected-allergy",
      title: "If you suspect a lash glue allergy",
      blocks: [
        { p: "If your lids are itchy, swollen or red a day or two after the appointment, contact the salon. They will remove the extensions with a proper remover, which is far gentler than pulling them off at home. At the same time, ask a doctor about your eyes." },
        { p: "Then don't simply book the next fill as if nothing happened. Tell the salon what you experienced, and check with a doctor before having extensions again." },
        { note: "If your eye is badly swollen, painful or your vision is blurry, don't wait: see a doctor right away.", kind: "warn", title: "When to see a doctor right away" },
        { p: "For a wider look at allergies in beauty treatments, from gel polish to hair dye, read [gel nail allergy, lash glue and hair dye reactions](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "patch-test",
      title: "Prevention: a patch test before your first set",
      blocks: [
        { p: "Before your first set, a patch test is the safe way to start. The artist attaches a few extensions at the outer corner, you go home and wait 24 to 48 hours. If your lids stay free of itching, swelling and redness, you come back for the full set." },
        { img: { src: img("thu-keo-vai-soi-mi-o-duoi-mat-truoc-lan-dau"), alt: "Gloved hands holding two pairs of tweezers attach a few lash extensions to the outer corner of a client's closed eye, with a white pad under the eye", caption: "A patch test: just a few lashes at the outer corner, then 24–48 hours before the full set." } },
        { ul: [
          "It costs you one extra short visit, but if you do react, it is a handful of lashes rather than a full set.",
          "A clear patch test is a good sign, not a lifetime promise; allergies can develop later.",
          "If you have reacted to glue, cosmetics or dye before, mention it at the consultation.",
        ] },
        { p: "A first full set takes a while, and [how long lash extensions take](lesson:noi-mi-lan-dau-2-tieng) explains where the time goes. To arrange a patch test before your first set, ask the salon or [book with Moja Beauty](/b/moja-beauty) on VaraaAi." },
      ],
    },
  ],
  faq: [
    {
      q: "Is it normal for my eyes to sting after lash extensions?",
      a: "Stinging and watering during the appointment or right after usually come from glue fumes and tend to ease the same day. If your eye is swollen, painful or your vision is blurry, see a doctor right away.",
    },
    {
      q: "How do I know if I'm allergic to lash glue?",
      a: "An allergy usually shows up later, about one or two days after the appointment, as itchy, swollen, red eyelids that don't settle on their own. If you suspect it, contact the salon to remove the lashes and ask a doctor.",
    },
    {
      q: "How long does stinging from lash glue fumes last?",
      a: "Usually only for the day. If your eyes are still uncomfortable the next day, or your lids start to itch and swell, it no longer looks like fume stinging and you should contact the salon.",
    },
    {
      q: "Can I remove the extensions myself if I have a reaction?",
      a: "It's better not to pull them off, as that can take natural lashes with them. Contact the salon so they can remove the extensions with a proper remover, and ask a doctor about your eyes.",
    },
    {
      q: "What is a lash patch test?",
      a: "The artist attaches a few extensions at the outer corner and you wait 24 to 48 hours. If there's no itching, swelling or redness, you go ahead with the full set. It's worth doing before your first set.",
    },
    {
      q: "My last set was fine. Can I still develop an allergy?",
      a: "Yes. Allergies can appear after repeated contact, so keep an eye on your lids after every appointment and tell the salon if they itch, swell or turn red.",
    },
  ],
  related: ["di-ung-hoa-chat", "truoc-khi-noi-mi", "noi-mi-lan-dau-2-tieng", "cham-soc-sau-lam-mi"],
};

export default article;
