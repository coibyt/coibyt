import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-cho-nguoi-deo-kinh/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "lash-extensions-with-glasses",
  lesson: "mi-cho-nguoi-deo-kinh",
  category: "tips",
  title: "Lash extensions with glasses: the length and curl that won't touch your lenses",
  metaTitle: "Lash extensions with glasses: length and curl that fit",
  metaDescription:
    "You can wear lash extensions with glasses if the length and curl are right. Four tests from 13 mm C curl to 9 mm L curl, and why to bring your glasses along.",
  keyword: "lash extensions with glasses",
  keywords: ["can you get lash extensions if you wear glasses", "lash extensions touching glasses", "best lash curl for glasses", "L curl lashes", "lash extensions and contact lenses", "what length lashes with glasses"],
  excerpt: "Glasses and lash extensions get along fine once the length and curl suit the gap between your eyes and your lenses. Here are the four tests from the video and one simple tip.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("co-gai-deo-kinh-can-voi-mi-noi"),
    alt: "A smiling woman with brown hair in a loose bun wearing round tortoiseshell glasses in a café, her curled lash extensions clearly visible behind the lenses",
  },
  takeaways: [
    "You can have lash extensions with glasses; the length and curl just have to be right.",
    "Long lashes with a gentle curl (for example 13 mm, C curl) tend to hit the lens every time you blink.",
    "A stronger curl such as D or L points the tips upwards and away from the lens; L lifts almost straight up, which suits glasses that sit close to the eyes.",
    "Bring the glasses you wear every day so the technician can measure the real distance on your face.",
    "If you wear contact lenses, take them out before the appointment and bring the case.",
  ],
  intro: [
    "Lash extensions with glasses work well as long as you respect one small number: the gap between your eyes and your lenses, usually only a little over a centimetre. If an extension is long and only gently curled, its tip points straight forwards and brushes the lens each time you blink. Go slightly shorter and curl it more, and the lashes point upwards and leave the glass alone.",
    "This article follows the lesson “Glasses and lash extensions: the length and curl that won't touch your lenses” from the course “Moja Beauty: choosing styles, safety and hand & foot care” at VaraaAi Academy, short videos for customers of the Moja Beauty salon in Helsinki. By the end you will know what to ask your technician and what to bring along.",
  ],
  sections: [
    {
      id: "why-lashes-touch",
      title: "Why lash extensions touch glasses",
      blocks: [
        { p: "How far a lash reaches forwards depends on two things: how long it is and how much it curls. A long, gently curled extension travels almost straight towards the lens. A shorter or more curled one turns its tip upwards, so less of it sticks out in front." },
        { p: "When lashes touch your glasses you feel it every time you blink, the lenses get smudged and need constant wiping, and the extensions are rubbed many times a day, which can push them out of line. Nobody wants new lashes that force them to wear their glasses halfway down their nose." },
      ],
    },
    {
      id: "four-tests",
      title: "Four tests: from 13 mm C curl to 9 mm L curl",
      blocks: [
        { p: "The video tries four combinations of length and curl with the same pair of glasses. The results show that the curl matters as much as the length:" },
        {
          table: {
            head: ["Test", "Length", "Curl", "Result"],
            rows: [
              ["1", "13 mm", "C", "Touches the lens with every blink"],
              ["2", "11 mm", "C", "Better, but still close and can leave smudges"],
              ["3", "10 mm", "D", "Curls upwards, well clear of the lens"],
              ["4", "9 mm", "L", "Lifts almost straight up, great for glasses that sit close"],
            ],
          },
        },
        { img: { src: img("mi-noi-cong-khong-cham-trong-kinh"), alt: "Close-up of brown eyes behind round tortoiseshell glasses, with curled lash extensions pointing upwards and not touching the lenses", caption: "Curled lashes point upwards and leave a gap between the tips and the lens." } },
        { note: "The numbers in the video are an example for one pair of glasses and one pair of eyes. The right length for you depends on your frames, how you wear them and your natural lashes.", kind: "info", title: "No single number for everyone" },
      ],
    },
    {
      id: "choosing-the-curl",
      title: "D or L curl for glasses wearers",
      blocks: [
        { p: "D is a strong curl that clearly lifts the tips. For most prescription glasses, a D curl at a moderate length is enough to keep the lashes off the lenses while still looking long and open." },
        { p: "L has a straight base and turns up almost vertically near the tip. It suits glasses that sit very close to the eyes, and it also suits natural lashes that grow straight or point slightly down." },
        { p: "Your technician looks at your natural lashes as well as your glasses. The base of each extension has to lie along your own lash to bond well, so they may choose a slightly different curl from the table. [Lash extension curls by eye shape](lesson:do-cong-theo-mat) explains C, CC, D and L in detail." },
        { note: "Want to choose a style for your eye shape too, such as Doll Eye, Squirrel, Cat Eye or Wispy? See [the best lash style for your eye shape](lesson:dang-mi-dang-mat). With glasses, the longest lashes in that style still need to stay clear of the lenses.", kind: "tip" },
      ],
    },
    {
      id: "bring-your-glasses",
      title: "A simple tip: bring your glasses to the appointment",
      blocks: [
        { p: "The distance between your eyes and your lenses varies with the frame, the bridge of your nose, the nose pads and how you wear your glasses. A few millimetres decide whether the lashes touch or not. That is why the video suggests bringing the glasses you wear every day, so the technician can measure the real distance and choose your length." },
        { img: { src: img("khach-dua-kinh-cho-tho-mi-do-khoang-cach"), alt: "A smiling client sitting on a lash bed hands her tortoiseshell glasses to a lash technician wearing black gloves, with a lash style chart on the table", caption: "Bring your glasses so the technician can check the real distance." } },
        {
          ul: [
            "If you have several pairs, bring the ones you wear most, or the pair whose lenses sit closest to your eyes.",
            "Large sunglasses and sports glasses often wrap closer to the face; mention them if you wear them a lot.",
            "When the set is finished, put your glasses on and blink a few times before you leave. If a lash touches, that is the easiest moment to adjust it.",
          ],
        },
      ],
    },
    {
      id: "contact-lenses",
      title: "What about contact lenses?",
      blocks: [
        { p: "You can still have extensions if you wear contact lenses. Usually the technician will ask you to take them out before starting, because your eyes stay closed for quite a while, especially for a first set. Bring your case and solution, or your glasses for the trip home." },
        { note: "If your eyes stay red, stinging or itchy after an appointment, don't wait it out: contact the salon and see a doctor. [Glue fume sting or lash glue allergy](lesson:cay-mat-hay-di-ung) helps you tell the two apart.", kind: "warn" },
        { p: "If you only want more curl and no extra length, a lash lift is also a good match for glasses, since your natural lashes stay the same length. [Lash extensions or a lash lift](lesson:noi-mi-vs-uon-mi) compares the two." },
        { p: "When you book, you can add a note that you wear glasses so the technician knows in advance. [Book with Moja Beauty](/b/moja-beauty) on VaraaAi: pick a service, pick a time, done." },
      ],
    },
  ],
  howTo: {
    title: "Getting ready for lash extensions when you wear glasses",
    id: "glasses-checklist",
    after: "bring-your-glasses",
    lead: "Four small things that help your new lashes fit your glasses from the first set.",
    supplies: ["The glasses you wear every day", "Your contact lens case, if you use lenses"],
    steps: [
      { name: "Bring your glasses", text: "Show the technician the pair you wear most so they can measure the distance from your eyes to the lenses." },
      { name: "Describe your habits", text: "Tell them how many hours a day you wear glasses and whether you also use sunglasses, sports glasses or contact lenses." },
      { name: "Take out contact lenses", text: "If you wear contacts, remove them before you start and put them in their case." },
      { name: "Test before you leave", text: "When the set is done, put your glasses on and blink a few times. If any lash touches the lens, say so straight away so it can be checked." },
    ],
  },
  faq: [
    {
      q: "Can you get lash extensions if you wear glasses?",
      a: "Yes. The length and curl just need to keep the tips off the lenses when you blink. Bring your glasses to the appointment so the technician can measure the real distance.",
    },
    {
      q: "What length lash extensions should I get with glasses?",
      a: "There is no single number. In the video, 13 mm with a C curl touched the lens, while 10 mm D and 9 mm L did not. The right length depends on your frames, how you wear them and your natural lashes.",
    },
    {
      q: "Which lash curl is best for glasses?",
      a: "A strong curl such as D or L usually works better than C, because the tips point upwards rather than towards the lens. L lifts almost straight up and suits glasses that sit close to the eyes.",
    },
    {
      q: "Is it a problem if my lash extensions touch my glasses?",
      a: "It is annoying with every blink, smudges the lenses and rubs the extensions many times a day. If it happens, ask your technician to look at the length and curl at your next refill.",
    },
    {
      q: "Do I need to remove contact lenses for lash extensions?",
      a: "Usually, yes. Your eyes stay closed for a long time during the appointment, so the technician will ask you to take them out first. Bring the case or your glasses for the way home.",
    },
  ],
  related: ["do-cong-theo-mat", "dang-mi-dang-mat", "noi-mi-vs-uon-mi", "cham-soc-sau-lam-mi"],
};

export default article;
