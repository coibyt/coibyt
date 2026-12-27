import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/quy-trinh-mot-trang/${name}.webp`;
const shot = (name: string) => `/wiki/quy-trinh-mot-trang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-sop-one-page-template",
  lesson: "quy-trinh-mot-trang",
  category: "salon",
  title: "A salon SOP on one page: the four-line client welcome your team will really use",
  metaTitle: "Salon SOP on one page: a four-line welcome template",
  metaDescription:
    "Write a salon SOP people read: one task, one page, four lines. Copy the client welcome template, test it on a new person and use it in every salon you run.",
  keyword: "salon SOP",
  keywords: ["salon procedures template", "salon client welcome checklist", "ask clients about allergies", "salon staff guide", "running two salons the same way"],
  excerpt: "Hanna writes twenty pages and nobody reads them. Mia writes four lines, they go up next to the desk, and both salons welcome clients the same way.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-quy-trinh-mot-trang"),
    alt: "Illustration: a salon owner and a tech pinning one checklist page to a board on the left, the owner puzzled by a messy polish cabinet on the right",
  },
  takeaways: [
    "Write **one task at a time**, and start with the one people forget most.",
    "**The person who does the job** writes the page.",
    "The welcome fits in four lines: name, allergies, price and time, a drink.",
    "Give it to **someone new** and fix the line where they get stuck.",
    "Put the same page up in every salon, with the date in the corner.",
  ],
  intro: [
    "A salon SOP (standard operating procedure) sounds like something for a big chain. Hanna needs one with two salons. A regular visits the new place and asks: “Why did nobody here ask about my allergies?” The old salon asks. The new one forgot. So Hanna writes a guide of twenty pages, and a week later all of it is in a cupboard.",
    "This article goes with the video lesson “A one-page guide: two salons, one way of working” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative. The template with things to say, the closing page and the part about storing allergy notes are extra.",
  ],
  sections: [
    {
      id: "why-nobody-reads",
      title: "Why nobody reads twenty pages",
      blocks: [
        { img: { src: shot("sao-khong-ai-hoi-di-ung"), w: 900, h: 980, alt: "Video frame: a client's message “Why did nobody ask about allergies?”", caption: "The client noticed the difference before the owner did." } },
        { p: "There was nothing wrong in Hanna's guide. But when a client is standing at the door, nobody walks to a cupboard to look up page fourteen. A guide works when you can glance at it with your hands full and see what comes next." },
        { p: "She had also written it alone, in the evening. Some of the steps were from the days when she welcomed clients herself. The team read it, didn't recognise their own work, and put it away." },
      ],
    },
    {
      id: "pick-one-task",
      title: "Steps 1 and 2: pick one task and let the doer write it",
      blocks: [
        { img: { src: shot("chon-mot-viec-thoi"), w: 900, h: 980, alt: "Video frame “Pick just one task”: the one people forget", caption: "Hanna picks the welcome." } },
        { p: "Choose the task that gets forgotten most. If you aren't sure, keep a tally at the desk for a week. It could look like this:" },
        {
          table: {
            head: ["Forgotten", "Times this week (example)", "Does the client notice?"],
            rows: [
              ["Didn't ask about allergies", "6", "Yes, and it could hurt someone"],
              ["Didn't say the price before starting", "4", "Yes, at the till"],
              ["Left a gel pot open", "3", "No, but it costs money"],
              ["Left the sign on overnight", "1", "No"],
            ],
          },
        },
        { p: "The top two both happen when a client arrives, so the welcome comes first. The rest can wait for another month." },
        { p: "Mia welcomes clients every day, so Mia writes it. The owner sits next to her and only asks “and then what?” You'll have a first version in about fifteen minutes. Correct anything to do with safety or money, and leave her words alone. They're the ones the team uses." },
      ],
    },
    {
      id: "four-line-template",
      title: "The template: a welcome in four lines",
      blocks: [
        { img: { src: shot("don-khach-bon-dong"), w: 900, h: 980, alt: "Video frame “The welcome: 4 lines”: 1 greet them by name, check the calendar first; 2 ask about allergies, write it in their notes; 3 repeat price and time, before you start; 4 offer a drink, show them where to sit", caption: "This is the whole guide." } },
        { p: "Copy the table and change the words to suit your salon. The right-hand column is for new people, and you can drop it later:" },
        {
          table: {
            head: ["THE WELCOME", "What to do", "What to say"],
            rows: [
              ["1. Greet them by name", "Check the calendar before they arrive", "“Hi Laura, I'm Mia. Gel polish today, is that right?”"],
              ["2. Ask about allergies", "Write it in their notes. If there is one, tell the tech before anything starts", "“Are you allergic to any glue, polish or anything else we use?”"],
              ["3. Repeat price and time", "Before you start", "“That's 45 euros and about 40 minutes, so you'll be done at 10:40.”"],
              ["4. Offer a drink", "Show them where to sit and hang their coat", "“Have a seat here. Would you like some tea?”"],
            ],
          },
        },
        { p: "In the bottom corner, add: **Written by: Mia. Updated: 27 December.** With a date, everybody can tell which copy is the latest. Use the price your client really pays, tax included." },
        { p: "Regulars get the question too, only shorter: “Any new allergies or itching since last time?” If the answer is yes, stop and check with the tech or the owner. Don't guess." },
      ],
    },
    {
      id: "test-and-put-up",
      title: "Steps 3 and 4: test it, then put it where the work happens",
      blocks: [
        { img: { src: shot("nguoi-moi-lam-thu"), w: 900, h: 980, alt: "Video frame “Let a new person try”: stuck? Fix that line", caption: "New eyes find what everyone else takes for granted." } },
        { p: "Give the page to Emma without explaining it, and watch her welcome three clients. If she stops at “write it in their notes” because she doesn't know which notes, that line needs more words: “in the private note in the client's profile”. Tell her first that you're testing the page and not her." },
        { p: "Then put it up at eye level next to the desk, where the team can see it and clients can't. Both salons get the same copy. When you change a line, print two and take down two." },
        { p: "Next month comes page two, cleaning up at closing. One page a month is enough. Here's a start for that one:" },
        {
          ul: [
            "Throw away single-use items and collect tools for washing and disinfecting.",
            "Wipe the table, the lamp and the armrests.",
            "Close every pot and bottle, and stand bottles upright.",
            "Write down anything that's running out.",
          ],
        },
        { p: "Four lines on a wall don't replace proper hygiene steps. Those are in [cleaning your tools](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "allergy-notes",
      title: "Where do you keep allergy notes?",
      blocks: [
        { p: "An allergy is health information. Ask only what today's service needs, and ask quietly. Don't write the answer on a paper at the desk or in the team chat." },
        { p: "In VaraaAi each client in the [customer book](lesson:khach-hang) has a private note that only the salon sees. Keep it short and factual: “Allergic to lash glue, told us 27 December.” Every branch has its own book, so a regular from one salon has to be asked again in the other. That's one more reason for line two to be on both walls." },
        { note: "In the EU, health data has special protection under the GDPR, and other countries have rules of their own. Ask your data protection authority or an expert what permission you need and how long you may keep the notes.", kind: "warn", title: "Check the rules where you are" },
        { p: "Asking lowers the risk, but it can't rule out a reaction. If a client gets itchy or swollen afterwards, see [itchy eyes after lash extensions](lesson:noi-mi-bi-ngua-mat). For a new person, this page and the [five lines for the front desk](lesson:nguoi-moi-dung-quay) make a good first-week kit." },
      ],
    },
  ],
  howTo: {
    title: "Write your first page in one week",
    id: "first-page-in-a-week",
    after: "allergy-notes",
    steps: [
      { name: "Monday: pick one task", text: "The one that's forgotten most, or the one clients mind most." },
      { name: "Tuesday: the doer writes it", text: "One page at the most, one action per line." },
      { name: "Wednesday: cut it", text: "Read it out loud. Take out what everyone does anyway, and aim for four to six lines." },
      { name: "Thursday: a new person tries it", text: "No explaining. Fix the line where they get stuck." },
      { name: "Friday: put it up", text: "Same copy in every salon, with the date. Look at it again in a month." },
    ],
  },
  faq: [
    { q: "What is an SOP in a salon?", a: "A short written guide for how a task is done, so that it's done the same way whoever is working. In the video it's four lines for welcoming a client." },
    { q: "Who should write salon procedures?", a: "The person who does the task every day. The owner checks safety, prices and legal points." },
    { q: "How many procedures does a salon need?", a: "Start with one, and add a page a month. Ten at once tend to end up in the cupboard with Hanna's twenty pages." },
    { q: "What if the team doesn't follow the page?", a: "Ask which line is hard to do and when it gets forgotten. The page may be in the wrong place or have a line too many. If it still doesn't work after that, talk to people one by one." },
    { q: "How often should it be updated?", a: "When a price or service changes, or when a client complains about that very task. Change the date in the corner and replace the copy in both salons." },
  ],
  related: ["nguoi-moi-dung-quay", "tuan-dau-cua-tho-moi", "khach-hang", "ve-sinh-dung-cu"],
};

export default article;
