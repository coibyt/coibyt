import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dang-mi-dang-mat/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "best-lash-style-for-your-eye-shape",
  lesson: "dang-mi-dang-mat",
  category: "tips",
  title: "The best lash style for your eye shape: Doll Eye, Squirrel, Cat Eye or Wispy",
  metaTitle: "Best lash style for your eye shape: Doll Eye to Wispy",
  metaDescription:
    "Best lash style for your eye shape: Doll Eye for upturned eyes, Squirrel for downturned, Cat Eye for close-set, Wispy for wide-set, and how to spot yours.",
  keyword: "best lash style for your eye shape",
  keywords: ["lash extensions for downturned eyes", "lash extensions for upturned eyes", "doll eye lash extensions", "squirrel lash extensions", "cat eye lash extensions", "wispy lash extensions"],
  excerpt: "Upturned, downturned, close-set or wide-set: each eye shape has a lash style that flatters it. Learn to spot your eye shape and why each style works.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("bon-dang-mat-xech-cup-gan-xa"),
    alt: "Four European women looking straight ahead against a pale lilac-grey background: upturned eyes, downturned eyes, close-set eyes and wide-set eyes, each wearing a different lash extension style",
  },
  takeaways: [
    "**Upturned eyes** suit **Doll Eye**: the longest lashes sit in the middle, so the eyes look rounder and more open and the outer corner softer.",
    "**Downturned eyes** suit **Squirrel**: the longest point sits about two thirds of the way out, lifting the outer corner without dragging it down.",
    "**Close-set eyes** suit **Cat Eye**: the lashes get longer towards the outer corner, so the eyes look further apart.",
    "**Wide-set eyes** suit **Wispy** with the focus in the middle and inner corner, so the eyes look closer together.",
    "Where the longest lash sits decides how your eyes look; your technician still checks your natural lashes before settling on a style.",
  ],
  intro: [
    "The best lash style for your eye shape is mostly a question of where the longest lashes go. With the same fullness and curl, putting the longest point in the middle, two thirds of the way out or at the outer corner gives three quite different faces. Upturned, downturned, close-set and wide-set eyes each have a style that balances them.",
    "This article follows the lesson “Which lash style suits your eye shape: Doll Eye, Squirrel, Cat Eye, Wispy” from the course “Moja Beauty: choosing styles, safety and hand & foot care” at VaraaAi Academy, short videos for customers of the Moja Beauty salon in Helsinki. By the end you will be able to recognise your own eye shape and understand why a technician suggests one style over another.",
  ],
  sections: [
    {
      id: "your-eye-shape",
      title: "Recognising your eye shape",
      blocks: [
        { p: "The lesson looks at two pairs of eye shapes. The first pair is about the angle of the outer corner, the second about the distance between the eyes. You can belong to one of each, for example upturned and wide-set." },
        {
          ul: [
            "**Upturned eyes:** the outer corner sits higher than the inner corner, giving a slightly feline look.",
            "**Downturned eyes:** the outer corner sits lower than the inner corner, giving a gentle, sometimes sleepy look.",
            "**Close-set eyes:** the space between the eyes is narrower than the width of one eye.",
            "**Wide-set eyes:** the space between the eyes is wider than the width of one eye.",
          ],
        },
        { p: "If your inner and outer corners sit roughly level and the gap between your eyes is about one eye wide, your eyes are fairly balanced and many styles will suit you. Then the choice comes down to taste: natural or dramatic." },
      ],
    },
    {
      id: "lash-map",
      title: "The lash map: the longest point changes everything",
      blocks: [
        { p: "A lash technician divides the lash line into zones from the inner to the outer corner and picks a length for each zone. This plan is called lash mapping. The eye is drawn to wherever the longest lashes are: longest in the middle and the eye looks round, longest at the end and it looks elongated." },
        {
          table: {
            head: ["Style", "Example lengths, inner → outer (mm)", "Longest point"],
            rows: [
              ["Doll Eye", "8 · 9 · 11 · 12 · 11 · 9 · 8", "Middle, right above the iris"],
              ["Squirrel", "7 · 8 · 9 · 10 · 12 · 11 · 9", "About two thirds of the way out"],
              ["Cat Eye", "7 · 8 · 9 · 10 · 11 · 12 · 13", "Outer corner"],
              ["Wispy", "9 · 12 · 10 · 12 · 9 · 10 · 8", "Longer spikes in the inner half and middle"],
            ],
          },
        },
        { note: "These numbers are the illustrative maps from the video. The real lengths on your eyes depend on how long and strong your natural lashes are, so your technician may go shorter. The technical side is covered in [what lash mapping is](lesson:mi-mapping-hieu-dung).", kind: "info", title: "Examples only" },
      ],
    },
    {
      id: "styles-by-eye-shape",
      title: "Four eye shapes, four lash styles",
      blocks: [
        { h3: "Upturned eyes: Doll Eye" },
        { p: "Doll Eye places the longest lashes in the centre and shortens them towards both corners. On upturned eyes, this pulls attention to the middle, making the eyes look rounder and more open. The outer corner is already lifted, so it does not need extra length, and the look becomes softer and gentler." },
        { img: { src: img("mat-xech-noi-mi-doll-eye"), alt: "Close-up of grey-blue eyes with slightly upturned outer corners, wearing Doll Eye extensions that are longest in the middle and shorter at both corners", caption: "Doll Eye: longest in the middle for rounder, more open eyes." } },
        { h3: "Downturned eyes: Squirrel" },
        { p: "Squirrel puts the longest point about two thirds of the way from the inner corner, then shortens slightly right at the end. Those longer lashes lift the outer part of the eye. Because the very end is shorter, nothing weighs down the corner, so downturned eyes are lifted instead of pulled further down." },
        { img: { src: img("mat-cup-noi-mi-squirrel"), alt: "Close-up of brown eyes with slightly downturned outer corners, wearing Squirrel extensions that are longest towards the outer part and shorter at the very end", caption: "Squirrel: lifts the outer part without weighing down the corner." } },
        { note: "Downturned eyes usually do not suit Cat Eye. The longest, heaviest lashes at the outer corner can drag it down further and make the eyes look tired.", kind: "warn" },
        { h3: "Close-set eyes: Cat Eye" },
        { p: "Cat Eye starts short at the inner corner and gets gradually longer, with the longest lashes at the outer corner. The emphasis moves towards the sides of the face, so the eyes look further apart and more balanced. Keeping the inner corner short also opens up the space between the eyes." },
        { img: { src: img("mat-gan-nhau-noi-mi-cat-eye"), alt: "Close-up of grey-green eyes set fairly close together, wearing Cat Eye extensions that are short at the inner corners and longest at the outer corners", caption: "Cat Eye: longer towards the outer corner, widening the eyes." } },
        { h3: "Wide-set eyes: Wispy with an inner focus" },
        { p: "Wispy mixes longer, spiky lashes in among shorter ones for a textured, slightly feathery line. For wide-set eyes, the longer spikes go in the middle and towards the inner corner while the outer end stays short. The focus moves inwards, so the eyes look closer together and the face more balanced." },
        { img: { src: img("mat-xa-nhau-noi-mi-wispy"), alt: "Close-up of the green eyes of a freckled woman with wide-set eyes, wearing Wispy extensions with longer spikes in the middle and towards the inner corners", caption: "Wispy: longer spikes in the middle and inner corner, short at the end." } },
      ],
    },
    {
      id: "when-the-technician-chooses-otherwise",
      title: "When your technician chooses differently",
      blocks: [
        { p: "The pairings above are a general trend from trade experience. Your technician may change the style or blend two styles when:" },
        {
          ul: [
            "Your natural lashes are short or fine. An extension cannot be much longer than the lash it sits on, so your map will be shorter than the examples. [Do lash extensions ruin your natural lashes](lesson:noi-mi-co-hai-mi-that) explains why.",
            "You have hooded eyes or monolids. The curl matters as much as the length; see [lash extension curls by eye shape](lesson:do-cong-theo-mat).",
            "You wear glasses. The longest lashes must stay short enough not to touch the lenses, as in [lash extensions with glasses](lesson:mi-cho-nguoi-deo-kinh).",
            "You have two features at once, for example downturned and close-set eyes. The technician then decides whether lifting the corner or widening the eyes comes first.",
          ],
        },
        { p: "Your two eyes are rarely identical either, so the left and right maps sometimes differ slightly to make the result look even." },
      ],
    },
    {
      id: "not-sure",
      title: "Not sure about your eye shape?",
      blocks: [
        { p: "You do not have to decide in advance. At Moja Beauty the technician looks at your eyes while you are sitting up and looking straight ahead, asks whether you want natural or bold, and then suggests a style. If you are still choosing between classic, hybrid and volume, read [types of lash extensions](lesson:4-kieu-noi-mi) first." },
        { p: "When you are ready, [book with Moja Beauty](/b/moja-beauty) on VaraaAi: pick a service, pick a time, done." },
      ],
    },
  ],
  howTo: {
    title: "Check your eye shape in the mirror",
    id: "check-your-eye-shape",
    after: "your-eye-shape",
    lead: "Four quick steps with nothing more than a mirror and a pen.",
    supplies: ["A mirror at eye level", "Daylight", "A pen or a straight ruler"],
    steps: [
      { name: "Look straight into the mirror", text: "Stand or sit up straight with your eyes relaxed and open, without heavy eye make-up, so you can see the outline of your eyes." },
      { name: "Compare inner and outer corners", text: "Hold a pen horizontally so it touches both inner corners. If your outer corners sit above the pen, your eyes are upturned; below it, downturned." },
      { name: "Compare the gap between your eyes", text: "Estimate the space between your inner corners. Narrower than one eye means close-set, wider means wide-set." },
      { name: "Take a photo", text: "Take a straight-on photo looking into the camera and bring it to your consultation. The technician will confirm it in person." },
    ],
  },
  faq: [
    {
      q: "What lash extensions suit downturned eyes?",
      a: "Downturned eyes usually suit the Squirrel style: the longest lashes sit about two thirds of the way out and get a little shorter at the very end. The outer part of the eye lifts without the corner being dragged down.",
    },
    {
      q: "What lash style suits upturned eyes?",
      a: "Upturned eyes suit Doll Eye, with the longest lashes in the middle. The eyes look rounder and more open, and the outer corner looks softer.",
    },
    {
      q: "What is the difference between Doll Eye and Cat Eye lashes?",
      a: "Doll Eye is longest in the middle, so the eyes look round and big. Cat Eye is short at the inner corner and longest at the outer corner, so the eyes look longer and further apart.",
    },
    {
      q: "What are wispy lash extensions?",
      a: "Wispy lashes mix longer spikes in among shorter lashes for a textured look. For wide-set eyes the spikes go in the middle and towards the inner corner, which makes the eyes look closer together.",
    },
    {
      q: "Which lash style is best for close-set eyes?",
      a: "Cat Eye usually works best: short at the inner corner and gradually longer to the outer corner, which moves the emphasis outwards so the eyes look further apart.",
    },
    {
      q: "What if I don't know my eye shape?",
      a: "Check it with a mirror and a pen, or let the technician look when you arrive. At Moja Beauty the technician goes through your eye shape and lash style before starting.",
    },
  ],
  related: ["do-cong-theo-mat", "4-kieu-noi-mi", "mi-mapping-hieu-dung", "mi-cho-nguoi-deo-kinh"],
};

export default article;
