import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lich-dang-bai-7-ngay/${name}.webp`;
const shot = (name: string) => `/wiki/lich-dang-bai-7-ngay/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-post-ideas-7-days",
  lesson: "lich-dang-bai-7-ngay",
  category: "marketing",
  title: "Nail salon post ideas for seven days, prepared in one quiet hour",
  metaTitle: "Nail salon post ideas: a simple 7-day plan",
  metaDescription:
    "Nail salon post ideas for every day from Monday to Sunday, with sample captions to adapt, a one-hour plan for a quiet afternoon and the line each post needs.",
  keyword: "nail salon post ideas",
  keywords: ["what to post for a nail salon", "nail salon Instagram captions", "salon content calendar", "salon social media plan", "nail salon Facebook posts"],
  excerpt: "It's nine in the evening and you have no idea what to post. Give each weekday one fixed idea, prepare the lot in an hour, and end every post with where to book.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-lich-dang-bai-7-ngay"),
    alt: "Illustration of a nail salon: the owner holding her phone on the left, a tech with a ponytail photographing a client's nails on the right",
  },
  takeaways: [
    "Give each weekday **one fixed idea**, so there is nothing to decide in the evening.",
    "Use a quiet slot to **shoot and write the whole week** in about an hour.",
    "Check the calendar again just before you post open times.",
    "End every post with **one line: where to book**.",
    "Ask first if a client's hand or face, or a colleague, is in the photo.",
  ],
  intro: [
    "Most owners don't lack nail salon post ideas. They lack them at nine in the evening, when Hanna is standing there with her phone, tired, wondering what to post. Nothing comes to mind, so she skips it. The page stays quiet for two weeks, and a new client who looks it up may wonder whether the salon is still open.",
    "This article goes with the video lesson “What to post today? A 7-day plan for your nail salon” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters. The captions and the plan for the hour are extra, and you should change them until they sound like you.",
  ],
  sections: [
    {
      id: "seven-ideas",
      title: "Seven days, seven ideas",
      blocks: [
        { p: "Lina puts it simply: “Have one idea ready for each day, and you won't have to think.” Choose the topics once and the evening job shrinks to pressing a button." },
        {
          table: {
            head: ["Day", "Idea", "Sample caption"],
            rows: [
              ["Monday", "A set you just finished", "“Milky pink and short, for a client who types all day.”"],
              ["Tuesday", "Open times this week", "“We still have Wednesday at 2 pm and Thursday at 10 am.”"],
              ["Wednesday", "A tip to make nails last", "“Wear gloves for the washing-up. Hot water and soap are hard on a manicure.”"],
              ["Thursday", "Meet one of the team", "“This is Lina. She loves tiny flowers and makes very strong coffee.”"],
              ["Friday", "Before and after", "“One broken corner, repaired. Swipe to see.”"],
              ["Saturday", "Behind the scenes", "“Eight o'clock: tables wiped, tools laid out, kettle on.”"],
              ["Sunday", "A question", "“Deep red or gold glitter for the holidays?”"],
            ],
          },
        },
        { p: "Read each caption aloud. If you wouldn't say it to a client in your chair, rewrite it." },
      ],
    },
    {
      id: "monday-to-thursday",
      title: "Monday to Thursday: post the work you already do",
      blocks: [
        { p: "Monday needs one good photo. If your team takes one set a day, as in the lesson on [photographing nails with your phone](lesson:chup-anh-mong-dien-thoai), it's already in the folder. Say who the set suits or how long it took." },
        { p: "Tuesday's post can fill gaps. Name two or three exact times." },
        { img: { src: shot("thu-ba-gio-trong"), w: 900, h: 980, alt: "Video frame “Tuesday: open times this week”", caption: "Tuesday: real times on real days." } },
        { p: "One trap: a time you wrote down yesterday may be gone today. Look at the [appointment calendar](lesson:lich-hen) right before posting, and edit the post once the slot is taken. If the same hours are empty every week, the article on [busy and slow months](lesson:thang-dong-thang-vang) is more use than another post." },
        { p: "For Wednesday, collect the questions clients ask you: why not peel gel off, when to use cuticle oil, what to do with a broken nail. One question is one post. On Thursday introduce a colleague, after asking her. If she'd rather not show her face, photograph her hands at work." },
      ],
    },
    {
      id: "the-weekend",
      title: "Friday to Sunday: something to look at and talk about",
      blocks: [
        { img: { src: shot("cuoi-tuan"), w: 900, h: 980, alt: "Video frame “The weekend”: Friday before and after, Saturday behind the scenes, Sunday ask a question", caption: "Three days, three lighter posts." } },
        {
          ul: [
            "**Friday, before and after.** Same place, same light, same angle for both photos. Get the client's permission, and don't make fun of the old nails.",
            "**Saturday, behind the scenes.** A tidied polish shelf, clean tools, the team's lunch. Check that no client's face and no page with names or phone numbers is visible.",
            "**Sunday, a question.** Make it answerable in two words: short or long, glossy or matte. Reply to the people who answer.",
          ],
        },
        { p: "Sunday's answers can feed Monday. If most people say matte, start the week with a matte set." },
      ],
    },
    {
      id: "one-hour",
      title: "Prepare the whole week in one hour",
      blocks: [
        { p: "Monday afternoon is quiet at Hanna's salon, so that's when she shoots and writes. It takes an hour. Over seven posts, that is eight or nine minutes each." },
        { img: { src: shot("chuan-bi-mot-lan"), w: 900, h: 980, alt: "Video frame with the words “Do it once for the whole week”", caption: "One session covers the week." } },
        { p: "Here is one way to split the hour:" },
        {
          table: {
            head: ["Minutes", "Job"],
            rows: [
              ["0 to 10", "Pick photos for Monday and Friday and check who agreed to be posted"],
              ["10 to 25", "Take the missing ones: a colleague, a corner of the salon, oil on a nail"],
              ["25 to 50", "Write seven short captions of two or three sentences"],
              ["50 to 60", "Add the booking line, then save as drafts or schedule"],
            ],
          },
        },
        { p: "Business pages on Facebook and Instagram can schedule posts. If that feels like too much, keep the captions in your phone's notes and copy one each day. Start by posting at the time clients usually message you, and adjust later." },
        { note: "In a hectic week, post on Monday, Tuesday and Friday only. Three steady posts are easier to keep up than ten in a row followed by silence.", kind: "tip", title: "When seven is too many" },
      ],
    },
    {
      id: "where-to-book",
      title: "End every post with where to book",
      blocks: [
        { p: "Someone likes the photo and then has to hunt for your number. Many won't bother. Put the same last line on every post, including the tips and the questions." },
        { img: { src: shot("cuoi-moi-bai"), w: 900, h: 980, alt: "Video frame “End every post with: where to book”", caption: "The same line, every time." } },
        {
          ul: [
            "“See the open times and book here: (your booking link).”",
            "“The booking link is in our bio. It works at midnight too.”",
            "“Address and open times: (link). Questions? Send us a message.”",
          ],
        },
        { p: "Links in an Instagram caption can't be tapped, so keep yours in the bio and point to it. VaraaAi gives your salon a free [booking link](lesson:chia-se-link) where clients choose a service, a tech and an open time. Why this matters when your hands are full is the subject of [booking by message](lesson:mat-khach-vi-dat-lich-tin-nhan)." },
        { p: "To see if the plan helps, look past the likes. Ask new clients how they found you and write it down. After four weeks you will have 28 posts and a short list of the ones people mention." },
      ],
    },
  ],
  howTo: {
    title: "Start your first week",
    id: "first-week",
    after: "where-to-book",
    steps: [
      { name: "Save the list", text: "Copy the seven ideas and pin them up where the whole team can see them." },
      { name: "Block an hour", text: "Find the quietest slot in your calendar and keep it for this every week." },
      { name: "Shoot and write", text: "One photo and two or three sentences per post. Ask everyone who appears in a picture." },
      { name: "Add the booking line", text: "Paste the same sentence and the same link under all seven." },
      { name: "Post and reply", text: "Recheck Tuesday's open times on the day, and spend a few minutes each evening on comments." },
    ],
  },
  faq: [
    { q: "How often should a nail salon post?", a: "The video suggests trying all seven days, with one idea a day. If that is too much, choose three days and keep to them." },
    { q: "What should I write under a nail photo?", a: "Say the colour, who it suits or how long it takes, in two or three plain sentences. Finish with where to book." },
    { q: "Can I repeat the same seven ideas every week?", a: "Yes. The idea stays the same, but the photo and the story change. Every Monday has a new set and every Thursday can have another person." },
    { q: "Will posting every day bring in new clients?", a: "Nobody can promise that. It shows visitors that the salon is open and active. Ask new clients where they found you to see what works in your area." },
  ],
  related: ["chup-anh-mong-dien-thoai", "chia-se-link", "thang-dong-thang-vang", "quang-cao-500-nghin"],
};

export default article;
