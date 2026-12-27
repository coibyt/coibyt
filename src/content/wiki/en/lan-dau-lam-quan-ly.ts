import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lan-dau-lam-quan-ly/${name}.webp`;
const shot = (name: string) => `/wiki/lan-dau-lam-quan-ly/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "managing-a-friend-at-work-in-a-salon",
  lesson: "lan-dau-lam-quan-ly",
  category: "salon",
  title: "Managing a friend at work: how a new salon manager talks about lateness and keeps the friend",
  metaTitle: "Managing a friend at work: a new salon manager's guide",
  metaDescription:
    "Managing a friend at work is hard, and Lina gets it wrong first. Four steps for talking about lateness, a ready script, and a table of who decides what.",
  keyword: "managing a friend",
  keywords: ["new salon manager tips", "how to talk to an employee about being late", "salon staff lateness", "first-time manager conversation", "who decides what in a salon"],
  excerpt: "Mia is late three times in Lina's first week as manager. Lina says so in front of everyone, and her friend is hurt. Hanna shows her how to do it over.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-lan-dau-lam-quan-ly"),
    alt: "Illustration: a tech with a ponytail holding a clipboard and keys on the left, two techs annoyed with each other on the right",
  },
  takeaways: [
    "Talk about it **in private**, just the two of you.",
    "Stick to **what happened**: which days, how late, who had to wait.",
    "**Ask why** before you talk about solutions.",
    "Agree on one exact change and a day to look at it again.",
    "The owner has to tell **the whole team** what the manager decides.",
  ],
  intro: [
    "Managing a friend is one of the hardest parts of a first job as manager. Lina runs the old salon now, and in her first week Mia is late three times. Lina says it in front of everyone. Mia snaps: “So you're the boss now?” That night Lina calls Hanna: “I've lost my friend.”",
    "This article goes with the video lesson “First time as manager: when your friend is late” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the times are examples. It's about how to talk to each other. Working hours, warnings and dismissal are governed by law and agreements that differ by country, so check those with an expert or the authorities.",
  ],
  sections: [
    {
      id: "why-mia-snapped",
      title: "Lina was right, so why did Mia snap?",
      blocks: [
        { p: "Mia really was late. The problem was the audience. In front of the whole team she stopped hearing “late” and only felt embarrassed, by the same person she'd had lunch with the day before." },
        { p: "New managers often go one of two ways. Some say nothing, to keep the peace, and soon others start coming in late too. Some are extra strict so that everyone can see who's in charge. Hanna's way sits between the two: be clear, do it in private, and listen." },
      ],
    },
    {
      id: "four-steps",
      title: "Do it over, in four steps",
      blocks: [
        { h3: "1. Talk in private" },
        { p: "Just the two of you, where nobody can hear. The team's group chat isn't private either. “Have you got ten minutes after your last client?” is enough. If the first try went wrong, start by saying sorry for that part." },
        { h3: "2. Talk about what happened, not about the person" },
        { img: { src: shot("noi-viec-dung-noi-nguoi"), w: 900, h: 980, alt: "Video frame “The facts, not the person”: Lina's message “Late on 3 days, and a client had to wait.”", caption: "Two facts that nobody can argue with." } },
        { p: "“Three days late, and a client had to wait.” There is nothing in that sentence about what kind of person Mia is. Check the calendar first so that you have the right days. Some swaps to practise:" },
        {
          table: {
            head: ["Instead of", "Say"],
            rows: [
              ["“You're always late.”", "“You were late on three days this week.”"],
              ["“You don't care about the salon.”", "“Your first client had to wait.”"],
              ["“Everybody is complaining.”", "“On Wednesday I set up your table for you.”"],
              ["“You should know better.”", "“What would make the mornings work?”"],
            ],
          },
        },
        { h3: "3. Ask why first" },
        { img: { src: shot("hoi-ly-do-truoc"), w: 900, h: 980, alt: "Video frame “Ask why first”: Mia's message “I take my little brother to school.”", caption: "Something she hadn't dared to mention." } },
        { p: "“Is something going on in the mornings?” Then wait. Mia says quietly that she takes her little brother to school. That's a different problem from sleeping in, and it needs a different answer. Keep the reason to yourself. The team only needs to know the new hours." },
        { h3: "4. Find a way, then agree on it" },
        { img: { src: shot("tim-cach-roi-chot"), w: 900, h: 980, alt: "Video frame “Find a way, then agree”: she starts at 9:30", caption: "An agreement with a time in it." } },
        { p: "Mia starts at nine thirty and finishes half an hour later. Her hours stay the same, someone is there to close up, and her first client no longer waits. Write the change down, and check whether her contract or local rules ask for more than that." },
        { p: "Then change the calendar right away. In VaraaAi every [staff member](lesson:nhan-vien) has their own working hours, so once Mia's start is 9:30, nobody can book her at nine." },
      ],
    },
    {
      id: "ten-minute-script",
      title: "The whole talk in ten minutes",
      blocks: [
        { p: "Read it through once, then use your own words:" },
        {
          ul: [
            "**Start:** “I said it in front of everyone yesterday. I'm sorry about that. I should have asked you in private.”",
            "**What happened:** “You were late on three days this week, and your first client had to wait.”",
            "**Ask:** “Is something going on in the mornings?” Listen to the end.",
            "**Find a way:** “What time could you be here every day, for sure?”",
            "**Agree:** “So from Monday you start at 9:30 and finish half an hour later. Let's look at it again in two weeks.”",
            "**Close:** “If something comes up, message me before 8:30 and I'll tell your client.”",
          ],
        },
        { note: "If only one person has talked for ten minutes, it was a telling-off. Ask more than you say.", kind: "tip", title: "A simple test" },
        { p: "In two weeks, keep that date. If it's working, say thank you. If it isn't, talk in private again, go back to what you agreed, and bring Hanna in. From there it may touch the contract, and Lina shouldn't handle that alone." },
      ],
    },
    {
      id: "the-owners-part",
      title: "The owner's part: say who decides what",
      blocks: [
        { p: "Part of the trouble was that nobody had told Mia. One week Lina was a friend at the next table, and the next week she was planning shifts. Fixing that is Hanna's job. She tells the whole team, with Lina there:" },
        { note: "“From this week, Lina decides the schedule and any shift swaps. Tell her a day ahead. For pay and prices, ask me. If you ask me about shifts, I'll send you to Lina.”", kind: "info", title: "What Hanna says to the team" },
        { img: { src: shot("ai-quyet-viec-gi"), w: 900, h: 980, alt: "Video frame “Who decides what?”: schedule, planned every week: Lina; swapping shifts, one day's notice: Lina; pay and prices, ask before you promise: Hanna", caption: "Three rows for the staff room wall." } },
        { p: "The first three rows are from the video. The last two are our additions, because those are the things that come up when the owner is away:" },
        {
          table: {
            head: ["What", "Who decides", "How"],
            rows: [
              ["Schedule", "Lina", "Planned every week, where everyone can see it"],
              ["Swapping shifts", "Lina", "One day's notice"],
              ["Pay and prices", "Hanna", "Lina asks before she promises anything"],
              ["An unhappy client, work to redo", "Lina", "Redo it free, write it down, tell Hanna in the evening"],
              ["Same problem a second time", "Lina and Hanna", "Talk to each other first"],
            ],
          },
        },
        { p: "Then Hanna has to stick to it. If Mia calls her to swap a shift, the answer is “ask Lina”. One quick yes behind Lina's back, and everybody learns the way around her. How to pick a manager and hand over the work bit by bit is covered in [choosing a salon manager](lesson:chon-nguoi-quan-ly)." },
      ],
    },
    {
      id: "still-friends",
      title: "Still friends after closing time",
      blocks: [
        { p: "After work, they still go for bubble tea. It helps to keep the two roles apart. Three rules that Lina could set for herself:" },
        {
          ul: [
            "Friends follow the same rules. Mia got new hours because there was a reason and clients didn't suffer. Anyone else who asks is judged the same way.",
            "Other people's pay and private matters never come up over bubble tea.",
            "Say things the same week. Don't save them up.",
          ],
        },
        { p: "When two techs fall out with each other, you're the one in the middle. That needs other steps, and they're in [when two techs argue](lesson:hai-tho-gian-nhau)." },
      ],
    },
  ],
  howTo: {
    title: "A new manager's first week",
    id: "first-week",
    after: "still-friends",
    steps: [
      { name: "The owner tells the team", text: "Who decides the schedule, the swaps, pay and prices. The new manager is in the room." },
      { name: "Put up the table", text: "Three to five rows in the staff room." },
      { name: "Ten minutes with each person", text: "Ask which hours are hard, what annoys them, and what they need from you." },
      { name: "Write down facts", text: "Date, time, and what it meant for the client. Bring it up in private within a day or two." },
      { name: "Meet the owner on Friday", text: "Fifteen minutes: what you decided, what you weren't sure about, where you need help." },
    ],
  },
  faq: [
    { q: "How do you tell a friend at work that she's late too often?", a: "In private. Name the days and what it meant for the client, then ask why. Agree on one exact change and a day to check how it's going." },
    { q: "What if I already said it in front of everyone?", a: "Say sorry for how you said it, but don't take back the point. “I was wrong to say it in the salon. I'd still like to talk about the mornings.”" },
    { q: "If one person gets new hours, won't everyone ask?", a: "Some may. Look at each request the same way: the reason, whether you have enough people, and what it means for clients. Then you can explain a no as well as a yes." },
    { q: "Staff keep calling the owner and not the manager. What now?", a: "The owner sends them back to the manager, every time. If she answers for her, the manager is only a manager on paper." },
    { q: "Can I cut pay or let someone go for being late?", a: "That depends on the law and the contract where you are, and this article can't answer it. Ask the labour authority or an expert before you do anything." },
  ],
  related: ["chon-nguoi-quan-ly", "hai-tho-gian-nhau", "vang-mat-xem-gi-moi-toi", "chu-tiem-giao-viec"],
};

export default article;
