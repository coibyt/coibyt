import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/combo-4-dip/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "lash-and-nail-combos-for-occasions",
  lesson: "combo-4-dip",
  category: "tips",
  title: "Lash and nail combos for 4 occasions: office, holiday party, bride, beach",
  metaTitle: "Lash and nail combos for work, parties, weddings, beach",
  metaDescription:
    "Lash and nail combos that go together: classic and nude for work, volume and wine red for parties, hybrid and French for brides, a lash lift for the beach.",
  keyword: "lash and nail combos",
  keywords: ["lashes and nails for a wedding", "office nails", "Christmas party nails", "bridal lash extensions", "milky white French manicure", "lash lift for holiday"],
  excerpt: "One lash style and one nail look that belong together for each occasion. Here are the four combos from the video, why they work and how far ahead to book.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("bon-combo-mi-mong-van-phong-tiec-co-dau-di-bien"),
    alt: "Four women side by side: a woman with a dark bob and blazer at a laptop, a redhead in green velvet at a Christmas party, a platinum-blonde bride holding white roses and a laughing woman in a straw hat on a beach",
  },
  takeaways: [
    "**Office:** natural classic lashes and short, glossy nude nails. Neat all day, and typing stays easy.",
    "**Holiday party:** full volume lashes and wine red nails with gold glitter, made for photos.",
    "**Bride:** soft hybrid lashes and a milky white French manicure, elegant from the ceremony to the honeymoon.",
    "**Beach:** a lash lift instead of extensions and bright coral nails, so you can swim without mascara.",
    "Before a big day, book lashes and nails a few days ahead rather than at the last minute.",
  ],
  intro: [
    "Lash and nail combos save you from deciding everything separately. When your lashes and nails share a style, the whole look feels finished, and it also fits what you will actually be doing that week: typing at a desk, posing under party lights, walking down the aisle or getting in and out of the sea.",
    "This article follows the lesson “Lash + nail combos for 4 occasions: office, holiday party, bride, beach” from the course “Moja Beauty: choosing styles, safety and hand & foot care” at VaraaAi Academy, short videos for customers of the Moja Beauty salon in Helsinki. By the end you will know which combo fits your plans and when to book it.",
  ],
  sections: [
    {
      id: "four-combos",
      title: "The four lash and nail combos at a glance",
      blocks: [
        { p: "The video picks four familiar occasions and pairs one lash style with one nail look for each. Treat them as a starting point. You can swap the polish colour or go lighter on the lashes to suit your own taste." },
        {
          table: {
            head: ["Occasion", "Lashes", "Nails", "Why it works"],
            rows: [
              ["Office", "Natural classic", "Short, glossy nude", "Tidy, comfortable for typing"],
              ["Holiday party", "Full volume", "Wine red with gold glitter", "Stands out under lights and in photos"],
              ["Bride", "Soft hybrid", "Milky white French", "Elegant with the dress and in close-ups"],
              ["Beach", "Lash lift", "Short, bright coral", "Swim freely, no mascara needed"],
            ],
          },
        },
        { note: "Not sure how classic, hybrid and volume differ? [Types of lash extensions](lesson:4-kieu-noi-mi) explains each style with photos.", kind: "info" },
      ],
    },
    {
      id: "office",
      title: "Number 1, office: classic lashes and short nude nails",
      blocks: [
        { p: "Classic extensions put one extension on each natural lash, so the result looks like your own lashes, only longer and darker. You can skip mascara in the morning, and nothing smudges by the afternoon." },
        { p: "Short squoval nails in a glossy nude gel go with any work outfit. Short nails do not get in the way of a keyboard, a phone or a stack of papers, and because the colour is close to your skin tone, regrowth at the base is less noticeable than with a dark shade." },
        { img: { src: img("mong-ngan-nude-bong-ben-ban-phim"), alt: "A hand resting next to a laptop keyboard with short squoval nails in glossy nude-beige gel polish", caption: "Short nude nails: comfortable for a full day of typing." } },
        { note: "To find the nail shape that is strongest and suits your hands, see [5 nail shapes](lesson:5-dang-mong).", kind: "tip" },
      ],
    },
    {
      id: "holiday-party",
      title: "Number 2, holiday party: volume lashes and wine red nails",
      blocks: [
        { p: "Volume extensions use very fine lashes fanned out into small bouquets, with one fan on each natural lash. The lash line looks fuller and darker, almost like eyeliner, which is exactly what you want under party lights and camera flash." },
        { img: { src: img("mi-volume-day-cho-tiec-cuoi-nam"), alt: "Close-up of brown eyes framed by full, dark, fluffy volume lash extensions in warm party light", caption: "Volume lashes: full and dark, and they show up in photos." } },
        { p: "The nails are medium almonds in a deep wine red with a touch of gold glitter. The dark red suits Christmas and office parties, and the glitter catches the light whenever you lift a glass or pose for a picture." },
        { note: "How full your volume set can be depends on your natural lashes. The technician picks a weight they can carry; [do lash extensions ruin your natural lashes](lesson:noi-mi-co-hai-mi-that) explains why that matters.", kind: "info" },
      ],
    },
    {
      id: "bride",
      title: "Number 3, bride: hybrid lashes and a milky white French",
      blocks: [
        { p: "Hybrid extensions mix classic single lashes with light volume fans. The set is soft and a little fluffy but still natural, which works with bridal make-up and looks good in close-up photos." },
        { p: "A milky white French manicure with thin white tips never clashes with a dress or flowers. Medium almond nails make the fingers look slim, and the wedding ring stands out against the pale shade." },
        { img: { src: img("mong-french-trang-sua-co-dau"), alt: "A hand with a thin gold wedding band resting on white satin with rose petals, medium almond nails in a milky white French manicure", caption: "Milky white French: elegant from the wedding to the honeymoon." } },
        { note: "If you have never had extensions, book a trial set a few weeks before the wedding. You will find out what fullness you like and how your eyes react; [glue fume sting or lash glue allergy](lesson:cay-mat-hay-di-ung) explains how to tell the difference.", kind: "tip", title: "Do a trial first" },
      ],
    },
    {
      id: "beach",
      title: "Number 4, beach: a lash lift and coral nails",
      blocks: [
        { p: "For the beach, the video swaps extensions for a lash lift. A lift curls your own lashes from the root and is often paired with a tint for more colour. There are no extensions and no glue, so swimming, snorkelling, towelling your face and putting on sunscreen are no problem." },
        { img: { src: img("mi-uon-lash-lift-di-bien"), alt: "Close-up of the hazel eyes of a freckled woman in bright summer sun, her own lashes lifted and tinted, with no extensions", caption: "Lash lift: your own lashes, curled and darker, no mascara needed." } },
        { p: "Short rounded nails in bright coral suit a tan and summer clothes. A short, round shape is also less likely to snap when you carry bags, hold a paddleboard or dig in the sand." },
        { note: "Keep your lashes dry for the first 24 hours after a lift. Book it a few days before you travel, not the day before your flight. More in [lash aftercare](lesson:cham-soc-sau-lam-mi).", kind: "warn", title: "Don't leave the lift too late" },
        { p: "Wondering which suits you for the rest of the year too? [Lash extensions or a lash lift](lesson:noi-mi-vs-uon-mi) compares how long each lasts and how it feels." },
      ],
    },
    {
      id: "booking-your-combo",
      title: "How to time your combo",
      blocks: [
        { p: "Lashes and nails both need a little time to settle. Book too close to the day and there is no room to fix anything you are unhappy with; book too early and your lashes will have thinned and your nails grown out by the time the day comes. Lashes start to thin after 2–3 weeks and nails grow out after 3–4, as [why refill lashes and nails on time](lesson:dam-mi-mong-dung-hen) explains." },
        { p: "Moja Beauty has three salons, in Kamppi, Hakaniemi and Sörnäinen. You can [book with Moja Beauty](/b/moja-beauty) on VaraaAi: choose a lash service, choose a nail service and pick a time. If you would like both done in one visit, message the salon first so they can plan it." },
      ],
    },
  ],
  howTo: {
    title: "Planning lashes and nails before a big day",
    id: "planning-steps",
    after: "booking-your-combo",
    lead: "Five steps to have your combo looking its best on the day, without a last-minute rush.",
    steps: [
      { name: "Pick a combo and save a few photos", text: "Choose one of the four combos or mix your own, and save a couple of pictures to show at the consultation." },
      { name: "Try it first if it is new", text: "If you have never had extensions, book a trial a few weeks ahead, especially before a wedding or a long trip." },
      { name: "Book lashes a few days before", text: "Get your extensions or lift a few days before the event, so the lashes settle and there is time for a touch-up if needed." },
      { name: "Book nails closer to the day", text: "Have your nails done one or two days before, so the colour is fresh and glossy and no regrowth shows." },
      { name: "Plan the refill", text: "After the event, book a lash refill in about 2–3 weeks and new nails in 3–4 weeks if you want to keep the look." },
    ],
  },
  faq: [
    {
      q: "What lashes and nails are best for the office?",
      a: "The simplest combo is natural classic lashes with short, glossy nude nails. The lashes look like your own and need no mascara, and short nails keep typing comfortable all day.",
    },
    {
      q: "Which lashes and nails suit a Christmas party?",
      a: "The video suggests full volume lashes and wine red nails with gold glitter. Dark, full lashes stand out under the lights, and the deep red with glitter suits the season and looks great in photos.",
    },
    {
      q: "What lash extensions are best for a bride?",
      a: "Soft hybrid lashes are the video's choice: a little fullness while still looking natural in close-ups. If it is your first set, book a trial a few weeks before the wedding.",
    },
    {
      q: "Should I get lash extensions for a beach holiday?",
      a: "The video picks a lash lift instead, because there is no glue or extensions to worry about when you swim. Keep the lashes dry for 24 hours after the lift, so book it a few days before you leave.",
    },
    {
      q: "How far ahead should I book lashes and nails before an event?",
      a: "Usually lashes a few days before and nails one or two days before. The lashes have settled, the nails are fresh, and there is still time for adjustments.",
    },
  ],
  related: ["4-kieu-noi-mi", "noi-mi-vs-uon-mi", "5-dang-mong", "mau-son-theo-tong-da"],
};

export default article;
