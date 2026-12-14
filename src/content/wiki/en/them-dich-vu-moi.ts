import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/them-dich-vu-moi/${name}.webp`;
const shot = (name: string) => `/wiki/them-dich-vu-moi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "add-a-new-service-to-your-salon",
  lesson: "them-dich-vu-moi",
  category: "salon",
  title: "How to add a new service to your salon: four questions before you buy anything",
  metaTitle: "Add a new service to your salon: how to pick the right one",
  metaDescription:
    "Want to add a new service to your salon, such as lashes or brows? Count what clients ask for, work out the payback and test it small, with a worked example.",
  keyword: "add a new service to your salon",
  keywords: ["what services to add to a nail salon", "adding lash extensions to a nail salon", "salon equipment payback", "test a new salon service", "new salon service ideas"],
  excerpt: "Three techs, three ideas: lashes, brows, hair washing. Hanna puts the same four questions to each one, counts for two weeks and then picks. With a payback sum.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-them-dich-vu-moi"),
    alt: "Illustration of a nail salon: two techs laughing together on the left, the new tech doing a client's nails on the right",
  },
  takeaways: [
    "Put the **same four questions** to every idea: do clients ask, who can do it, what does it cost, is there room?",
    "**Count for two weeks** how many clients ask on their own.",
    "Set-up cost divided by what each client leaves you gives the number of clients to **break even**.",
    "Train first and buy later. Check whether the service needs a certificate or a permit.",
    "Start with two clients a day, all regulars.",
  ],
  intro: [
    "When you decide to add a new service to your salon, everyone on the team has a favourite. Mia wants lashes, Ella wants brows, Lina suggests hair washing. They all sound good to Hanna, but money is limited. Pick the loudest idea and you may end up with a treatment bed that nobody uses.",
    "This article goes with the video lesson “Adding a new service: which one is right for your salon?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples. The payback sum, the tally and the sentences for clients are extra.",
  ],
  sections: [
    {
      id: "same-four-questions",
      title: "Everyone has an idea, so ask the same four questions",
      blocks: [
        { img: { src: shot("moi-nguoi-mot-y"), w: 900, h: 980, alt: "Video frame “Everyone has an idea”: Mia wants lash extensions, Ella wants brows, Lina suggests a hair wash", caption: "Three ideas, one budget." } },
        { p: "Hanna doesn't say who is right. She draws three columns and asks each idea the same things. It's fair, and the person whose idea has to wait can see why." },
        {
          table: {
            head: ["Question", "Where to find the answer"],
            rows: [
              ["Do our clients ask for it?", "A two-week count at the desk"],
              ["Who can do it? Does it need a course or a certificate?", "Your team, the training provider and your local authority"],
              ["What does it cost, and how many clients until it pays for itself?", "Real quotes, including the course"],
              ["Is there room for it?", "Your calendar: which chair is free, and when"],
            ],
          },
        },
      ],
    },
    {
      id: "count-for-two-weeks",
      title: "Do clients ask? Count for two weeks",
      blocks: [
        { p: "Leave a sheet at the desk. Every time a client asks for something you don't offer, whoever hears it makes a mark. Count only people who bring it up themselves. If you ask “would you like lashes here?”, many will say yes to be nice and never book." },
        { img: { src: shot("khach-hoi-gi-hai-tuan"), w: 900, h: 980, alt: "Video frame “What they asked for” in 2 weeks: lashes 14, brows 6, hair wash 3, marked as an example", caption: "Two weeks of marks on a sheet of paper." } },
        { p: "At Hanna's salon, 14 ask about lashes, 6 about brows and 3 about hair washing. A question isn't a booking yet, so follow it up:" },
        { note: "“We're thinking about offering lashes. Which days would suit you, and may I message you when we start?”", kind: "tip", title: "What to ask back" },
        { p: "Those who say yes are your first test clients. In VaraaAi you can write it in the notes of each person in your [client book](lesson:khach-hang)." },
      ],
    },
    {
      id: "when-does-it-pay-off",
      title: "What does it cost, and when does it pay off?",
      blocks: [
        { img: { src: shot("von-bao-nhieu"), w: 900, h: 980, alt: "Video frame for question three: “What does it cost? When does it pay off?”", caption: "The question you need a calculator for." } },
        { p: "The video gives no amounts, so these are made-up figures to show the method. Courses, equipment and prices will be different where you are." },
        {
          table: {
            head: ["Example: lashes", "Amount"],
            rows: [
              ["Course for one tech", "€500"],
              ["Bed, lamp, lashes, glue, tweezers", "€300"],
              ["Total to set up", "€800"],
              ["Price of a set without VAT", "€60"],
              ["Minus materials €5 and wages €30", "€25 left per client"],
              ["Clients to break even: 800 divided by 25", "32"],
            ],
          },
        },
        { p: "How long do 32 clients take? Suppose half of the 14 who asked really book, so seven in two weeks. Thirty-two divided by seven is about four and a half, so roughly nine weeks. With two clients every working day it would be 16 days. Plan with the slow figure. If the salon can live with nine weeks, go on to the next question." },
        { p: "Run hair washing through the same sum. Three people asked, and you'd need a basin and plumbing. Few clients and a high cost make for a very long wait. If a piece of equipment looks suspiciously cheap, read [should you buy the cheap machine](lesson:mua-may-gia-re) first." },
      ],
    },
    {
      id: "people-and-room",
      title: "Who does it, and where?",
      blocks: [
        { p: "Lashes, brows and skin care are different from nails: glue close to the eyes, tint and chemicals on skin. Some places ask for a certificate or a permit, a separate room or a separate basin. Rules vary by country and sometimes by city, so check before you pay for a course. Ask your insurer whether the new service is covered, too." },
        { note: "Do patch tests the way the product maker tells you to. If a client has had a reaction before, or her eyes are red or sore, don't go ahead and suggest she asks a doctor. More in [before lash extensions](lesson:truoc-khi-noi-mi).", kind: "warn", title: "Slow down near eyes and skin" },
        { p: "Then there's space. Don't take away a chair that is always busy. In our example, nails leave 17 euros for 90 minutes and lashes 25 euros for two hours. Per hour that is about 11 and 12.50. Replacing a fully booked nail hour with lashes earns you almost nothing extra, and you may upset a regular. Putting lashes into an empty hour adds the whole 25 euros. Look through the last two weeks of your calendar to find those hours." },
      ],
    },
    {
      id: "test-it-small",
      title: "Pick one, learn first, then test it small",
      blocks: [
        { p: "Hanna chooses lashes. Mia takes the course first, and only then do they buy the equipment. If Mia finds out it isn't for her, the salon has no bed to sell. Agree in writing who pays for the course and whether the course hours are paid. Employment rules differ by country, so check before you tie anyone to anything." },
        { img: { src: shot("thu-hai-khach-moi-ngay"), w: 900, h: 980, alt: "Video frame: “A test: 2 clients a day. Slow and steady”", caption: "Few clients at first, and time to do it well." } },
        { p: "In the first month they take two clients a day, all regulars. Tell them openly: “Mia has just trained in this, so we're taking only a few clients to do it properly. Would you like to be one of the first?” Regulars tend to be honest about what could be better." },
        { p: "In VaraaAi, add the new treatment under [services](lesson:dich-vu) with a generous duration, and give it only to the trained person under [staff](lesson:nhan-vien). Clients who want lashes then see only Mia's free times. After a month, check how many came, how many rebooked and whether nail bookings suffered. Then open more times, fix something, or stop while the cost is still small." },
        { p: "Remember the others. Six clients asked about brows, so tell Ella: “If lashes work out, brows are next. Will you keep the count going?” When the service is ready, [offering an add-on without pushing](lesson:moi-them-dich-vu) helps you mention it to existing clients." },
      ],
    },
  ],
  howTo: {
    title: "From an idea to the first client",
    id: "idea-to-first-client",
    after: "test-it-small",
    lead: "Finish each step before you start the next, so the money goes out slowly.",
    steps: [
      { name: "Collect the ideas", text: "Each tech names one service. Write them all down without judging." },
      { name: "Count for two weeks", text: "One mark per client who asks on her own. Note who wants to hear from you." },
      { name: "Check the rules", text: "Ask about certificates, permits, insurance and the space you need for the top idea." },
      { name: "Work out the break-even", text: "Add the course and equipment, divide by what's left per client, and use the slow scenario." },
      { name: "Train, then buy", text: "Let the tech finish the course and practise before you order equipment." },
      { name: "Open two places a day", text: "Invite the people on your list. After a month, decide to grow, adjust or stop." },
    ],
  },
  faq: [
    { q: "What services should a nail salon add?", a: "The one your own clients ask for. In the video that's lashes, with 14 questions in two weeks. Your count may point somewhere else." },
    { q: "How do I know if a new service will pay off?", a: "Add up training and equipment, then divide by what each client leaves after materials and wages. In the example, 800 divided by 25 is 32 clients." },
    { q: "Should I buy equipment before training?", a: "Train first. After the course your tech knows what is needed, and you haven't spent money on equipment if she changes her mind." },
    { q: "Do I need a licence to offer lashes in a nail salon?", a: "It depends on the country and sometimes the city. Ask your local authority about certificates, hygiene and the room before you invest." },
  ],
  related: ["moi-them-dich-vu", "mua-may-gia-re", "dich-vu", "nhan-vien"],
};

export default article;
