import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chu-tiem-giao-viec/${name}.webp`;
const shot = (name: string) => `/wiki/chu-tiem-giao-viec/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-delegate-as-a-salon-owner",
  lesson: "chu-tiem-giao-viec",
  category: "salon",
  title: "How to delegate as a salon owner: what to hand over first and what to keep",
  metaTitle: "How to delegate as a salon owner: what to hand over first",
  metaDescription:
    "Learn how to delegate as a salon owner with two questions per job, three tasks to hand over first, three to keep, and five-line instructions you can copy.",
  keyword: "how to delegate as a salon owner",
  keywords: ["salon owner burnout", "tasks to delegate in a salon", "nail salon daily checklist", "salon staff task list", "salon opening and closing duties"],
  excerpt: "It's ten at night and you still haven't had dinner, because every job ends up with you. Two questions show which one you can hand over tomorrow.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-chu-tiem-giao-viec"),
    alt: "Illustration of a salon owner: at night at a desk full of paper on the left, relaxing in an armchair on the right",
  },
  takeaways: [
    "List every job you do, then ask: does it repeat, and can a mistake be fixed?",
    "Two yeses mean you can hand it over. Start with **confirming bookings, stock and orders, cleaning and table setup**.",
    "Keep three jobs: **prices, hiring and the money**.",
    "Give each job five written lines and one demonstration.",
    "The video's example: 1.5 hours saved a day over 22 days is **33 hours a month**.",
  ],
  intro: [
    "Knowing how to delegate as a salon owner starts with picking the right first job. Most owners do nails, answer messages, shop for supplies, clean and keep the books, because showing someone else takes longer than doing it yourself. That is true the first time, and only the first time.",
    "This article goes with the video lesson “What should a salon owner hand over first?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the hours are examples. The three instruction sheets below are extra, ready to copy and adjust.",
  ],
  sections: [
    {
      id: "two-questions",
      title: "Two questions for every job",
      blocks: [
        { p: "It's 10 pm and Hanna still hasn't had dinner. Lina says, “Let us take some of it.” Hanna would love to, but she doesn't know where to begin. So she writes down every job and asks two things about each." },
        { ol: ["**Does this job come back every day?** If it repeats, you explain it once and benefit every time. A steady weekly job counts too.", "**If someone gets it wrong, can it be fixed?** A missing bottle of polish is a small errand. A wrong price list costs you money with every client."] },
        { p: "If both answers are yes, hand it over. If one is no, keep it for now. Here is what the sheet might look like:" },
        {
          table: {
            head: ["Job", "Repeats?", "Can be fixed?", "Decision"],
            rows: [
              ["Confirming bookings", "Yes, every morning", "Yes, call the client", "Hand over"],
              ["Stock and orders", "Yes, every week", "Yes, order again", "Hand over"],
              ["Cleaning, table setup", "Yes, every day", "Yes, redo it", "Hand over"],
              ["Setting prices", "No", "Hard, it costs your profit", "Keep"],
              ["Hiring", "No", "Hard, it affects everyone", "Keep"],
              ["Money and books", "Yes", "Hard, the owner must know", "Keep"],
            ],
          },
        },
      ],
    },
    {
      id: "hand-over-first",
      title: "Three jobs to hand over first",
      blocks: [
        { img: { src: shot("ba-viec-giao-truoc"), w: 900, h: 980, alt: "Video frame “Hand over these 3”: confirming bookings every morning, stock and orders every week, cleaning and table setup every day", caption: "The first three jobs, and how often each one comes up." } },
        { p: "**Confirming bookings, every morning.** One person opens the calendar, looks at today and tomorrow, and contacts the clients who need a message. With [VaraaAi's appointment calendar](lesson:lich-hen), clients who gave an email address get their confirmation and reminder by email, so there are fewer people left to contact." },
        { p: "**Stock and orders, every week.** Count against a list and write down whatever is below the minimum. You can still approve the order before anyone pays. Paper works, and so does the [inventory page](lesson:kho-hang)." },
        { p: "**Cleaning and table setup, every day.** Clean desk, disinfected tools, fresh towel, working lamp. Rotate it, or it will always land on the most easygoing person in the team." },
        { note: "Put **one name** next to each job. If everyone is asked to “keep an eye on the stock”, everyone assumes someone else counted it.", kind: "tip", title: "One job, one name" },
      ],
    },
    {
      id: "keep-for-yourself",
      title: "Three jobs to keep",
      blocks: [
        { img: { src: shot("ba-viec-giu-lai"), w: 900, h: 980, alt: "Video frame “Keep these 3”: prices, a mistake costs your profit; hiring, affects the whole salon; money, the owner must know", caption: "What stays with the owner, and why." } },
        { ul: ["**Prices.** Your techs know which sets take longest, so ask them. You know the costs, so you decide.", "**Hiring.** Let Lina look at a candidate's work. The final yes is yours.", "**Money.** An accountant can do the books, but you should be able to say what came in, what went out and what is left."] },
        { p: "Keeping these jobs doesn't mean keeping secrets. A tech who understands a price explains it better. In VaraaAi you can also choose [what each staff member can see](lesson:nhan-vien), so techs get their own calendar and you keep the admin side." },
      ],
    },
    {
      id: "five-line-instructions",
      title: "Five-line instructions you can copy",
      blocks: [
        { p: "Spoken instructions are remembered differently by everyone. Hanna writes five lines per job and shows it once. Five lines are short enough to tape up next to the place where the work is done." },
        { img: { src: shot("nam-dong-huong-dan"), w: 900, h: 980, alt: "Video frame with two lines of text: “Write 5 lines” and “Show it once”", caption: "Write five lines, show it once." } },
        { h3: "Confirming bookings" },
        { ol: ["At 9 am, open today's and tomorrow's calendar.", "Message anyone who hasn't confirmed: “Hi, a quick reminder of your nail appointment tomorrow at 2 pm.”", "If they want another time, find one and change the booking right away.", "No reply by early afternoon: call once.", "Anything unusual, such as a deposit refund: ask Hanna."] },
        { h3: "Stock and orders" },
        { ol: ["On Monday afternoon, count against the list in the cupboard.", "Write down anything below the minimum.", "Add colors clients kept asking for this week.", "Send the order to Hanna for approval by 5 pm.", "When it arrives, count it, put it away and tick it off."] },
        { h3: "Cleaning and table setup" },
        { ol: ["Wipe the desk and armrest after every client.", "Take used tools away to be washed and disinfected.", "Lay out a fresh towel and new disposables.", "Check the lamp, the drill and the bin.", "Sign the cleaning sheet at closing."] },
        { p: "The times are examples. What matters is that each sheet has a time, concrete steps and one line saying when to ask the owner." },
      ],
    },
    {
      id: "first-week-mistakes",
      title: "Mistakes in week one, and 33 hours back",
      blocks: [
        { p: "In the first week, Lina's order is one bottle short. Hanna doesn't take the job back. Next time there's a checklist. If you step in after the first slip, your team learns that it's safer not to volunteer. Ask instead, “Which line was missing from the sheet?” and fix the sheet." },
        { p: "Then look at what you get back. In the example, Hanna saves an hour and a half a day. With 22 working days, 1.5 × 22 = 33 hours a month, or about four eight-hour days." },
        { img: { src: shot("so-gio-tiet-kiem-moi-thang"), w: 900, h: 980, alt: "Video frame with the sum 1.5 h × 22 days = 33 hours every month, marked as an example", caption: "Example: 1.5 hours a day is 33 hours a month." } },
        { p: "Time your own jobs for a week to get your own figure. Those hours don't vanish, because someone else now does the work. Plan it into paid working time, and check the local rules on hours and pay with an accountant or the labor authority if you're unsure." },
      ],
    },
  ],
  howTo: {
    title: "Hand over your first job tomorrow",
    id: "hand-over-tomorrow",
    after: "first-week-mistakes",
    lead: "Pick one job only. Add the second when the first runs without you.",
    steps: [
      { name: "Write the list tonight", text: "Note everything you did today, including the five-minute jobs." },
      { name: "Ask the two questions", text: "Mark the jobs that repeat and can be fixed. Choose one." },
      { name: "Write five lines", text: "Include the time, the steps, and when to come to you." },
      { name: "Show it once", text: "You do it while they watch. The next day they do it while you stand by." },
      { name: "Review after a week", text: "Ask what was unclear, update the sheet, then leave them to it." },
    ],
  },
  faq: [
    { q: "What should a salon owner delegate first?", a: "Jobs that repeat and can be fixed if they go wrong: confirming bookings every morning, checking stock and ordering every week, and cleaning and setting up tables every day." },
    { q: "What should I never delegate in my salon?", a: "The video keeps three things with the owner: prices, hiring and the money. Others can give input or prepare figures, but a mistake there costs profit or affects the whole salon." },
    { q: "What if a tech makes a mistake?", a: "If it's small, leave the job with them and add the missing line to the instructions. If the same mistake keeps happening with clear instructions, consider giving that job to someone else." },
    { q: "My staff don't want extra tasks. What can I do?", a: "Ask why. Often they fear unpaid work or being blamed. Schedule the task inside working hours, rotate it and write down who does what. If it deserves extra pay, agree on that before you start." },
  ],
  related: ["tho-gioi-muon-nghi", "nghi-mot-tuan-tiem-van-chay", "nhan-vien", "lich-hen"],
};

export default article;
