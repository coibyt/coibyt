import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/luong-an-chia-thue-ghe/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-pay-nail-techs-salary-commission-chair-rental",
  lesson: "luong-an-chia-thue-ghe",
  category: "salon",
  title: "How to pay nail techs: salary, commission or chair rental?",
  metaTitle: "How to pay nail techs: salary, commission or rental",
  metaDescription:
    "How to pay nail techs: fixed salary, 40% commission and chair rental compared in a busy and a slow month, with the break-even sum and a deal checklist.",
  keyword: "how to pay nail techs",
  keywords: ["nail tech commission or salary", "salon commission split", "nail tech chair rental", "base salary plus commission salon", "booth rental vs commission", "salon staff pay structure"],
  excerpt: "The same tech, two months, two very different paychecks. Run the numbers on each pay model before you pick one for your salon.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("minh-hoa-luong-an-chia-thue-ghe"),
    alt: "Illustration: a salon owner in a maroon top and gold apron thinking on the left, four techs sitting on stools on the right",
  },
  takeaways: [
    "**Fixed salary:** the tech feels secure, and the owner carries every slow month.",
    "**Commission:** great in a busy month, worrying in a slow one.",
    "**Chair rental:** steady income for the owner, but one standard is hard to keep.",
    "**Base plus commission:** both sides share the risk of slow months.",
    "Test each model on your busiest and slowest month, put the deal in writing and ask your accountant.",
  ],
  intro: [
    "Deciding how to pay nail techs is one of the first real choices after you open the door. Fixed salary, commission and chair rental can all work. Choose the wrong one and you can lose money, and then lose the people who bring your clients back.",
    "This article goes with the video lesson “Salary, commission or chair rental?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, the owner, and Lina, her tech, are illustrative characters. The figures are examples, so swap in your own before you decide.",
  ],
  sections: [
    {
      id: "three-models",
      title: "Salary, commission, chair rental: who carries a slow month?",
      blocks: [
        { p: "That question separates the models better than any other. With a salary, the owner carries it. With commission, both earn less, but the tech feels it in her rent money. With chair rental, the renter carries nearly all of it, because the rent is due however few clients came." },
        {
          table: {
            head: ["Model", "What the tech gets", "Good side", "Hard side"],
            rows: [
              ["Fixed salary", "For example €2,100 a month, busy or not", "Security, easy to plan", "Full cost in slow months"],
              ["Commission", "For example 40% of the price without VAT", "Doing more pays more", "Pay drops when bookings drop"],
              ["Chair rental", "Her own client income, minus rent and costs", "Steady rent for the owner", "Everyone works their own way"],
              ["Base + commission", "A secure part, plus a share per client", "Risk is shared", "More bookkeeping"],
            ],
          },
        },
      ],
    },
    {
      id: "busy-and-slow",
      title: "The same tech in a busy month and a slow month",
      blocks: [
        { p: "In the video, a set is €48 without VAT and Lina gets 40% of that, about €19. In a busy month she sees 130 clients: 130 × €19 = €2,470. That beats the €2,100 salary by €370." },
        { img: { src: img("en/thang-dong-80-bo"), alt: "Chart for a busy month with 130 clients: salary €2,100, commission 40% €2,470, marked as an example", caption: "Busy month: commission pays the tech more.", w: 900, h: 980 } },
        { p: "Then comes a slow month with 80 clients: 80 × €19 = €1,520. Same hands, same skill, €950 less than in the busy month. Lina gets worried, and a worried tech reads job ads." },
        { img: { src: img("en/thang-vang-40-bo"), alt: "Chart for a slow month with 80 clients: salary €2,100, commission 40% only €1,520, marked as an example", caption: "Slow month: commission falls €580 below the salary.", w: 900, h: 980 } },
        { h3: "Find your break-even point" },
        { p: "Divide the salary by the commission on one client: €2,100 ÷ €19 is about 110.5. From 111 clients a month, commission pays Lina more. Below that, the salary does. If your techs usually sit well under the line, a pure commission offer will sound like a pay cut to them." },
        { h3: "The owner's side of the same months" },
        { p: "130 clients bring in €6,240 without VAT, so a €2,100 salary takes about 34% of it. With 80 clients, income is €3,840 and the same salary takes about 55%. Employer contributions, rent and products come on top. The article on [profit per nail set](lesson:loi-nhuan-mot-bo-mong) shows how to count those." },
      ],
    },
    {
      id: "chair-rental",
      title: "Chair rental in a nail salon: steady rent, less control",
      blocks: [
        { p: "The tech is self-employed, pays a fixed rent every month and handles her own clients and prices. For the owner it is calm money: no calendar to fill for that chair." },
        { img: { src: img("en/cho-thue-ghe"), alt: "Chair rental card: the tech pays a fixed rent every month, clients and prices are handled by the tech", caption: "Rent is fixed. Clients and prices belong to the renter.", w: 900, h: 980 } },
        { p: "The price is control. One person repairs a lifted nail for free, the next one charges. Clients remember the name on your window, so they blame the salon either way. Agree early on tool hygiene, opening hours, who buys products and who answers a complaint." },
        { note: "Chair rental also means contracts and taxes, and every country has its own rules. If you set the renter's hours, prices and clients, the authorities may see an employee. In Finland, for instance, the tax administration looks at the whole picture. Ask an accountant before anyone signs.", kind: "warn", title: "Check the rules first" },
      ],
    },
    {
      id: "base-plus-commission",
      title: "Base salary plus commission: the middle way",
      blocks: [
        { p: "Many salons land here. The tech has a part she can count on, the owner doesn't carry slow months alone, and doing more still pays more." },
        { img: { src: img("en/luong-co-ban-cong-phan-tram"), alt: "The in-between model: a base salary as the secure part, plus commission, do more and earn more", caption: "A secure part, and a part that grows with the work.", w: 900, h: 980 } },
        { p: "The video gives no figures for this model. As an example, let's halve both: a base of €1,050 plus 20%, or €9.50 per client." },
        {
          table: {
            head: ["Month", "Salary", "Commission 40%", "€1,050 + 20%"],
            rows: [
              ["Busy, 130 clients", "€2,100", "€2,470", "€2,285"],
              ["Slow, 80 clients", "€2,100", "€1,520", "€1,810"],
            ],
          },
        },
        { p: "In the slow month Lina is €290 under the salary instead of €580. The gap is cut in half, and so is the owner's extra burden. Check minimum pay first: some countries set it by law, others, like Finland, through collective agreements. Your total has to meet it." },
      ],
    },
    {
      id: "in-writing",
      title: "What to put in writing before the first payday",
      blocks: [
        { p: "Pay arguments rarely start with the percentage. They start with something nobody spelled out. Answer these on one page and have both sides sign it:" },
        {
          ul: [
            "Is commission counted on the list price, the discounted price or the price without VAT?",
            "Who pays for gel, tips and files?",
            "If a nail lifts and the client comes back, who covers the time?",
            "Do tips go to the tech in full?",
            "When is payday, and where can the tech see her numbers?",
            "How much notice is needed to change the deal?",
          ],
        },
        { note: "“I've worked out a busy month and a slow month for you. Here's what you'd get in each. Tell me what isn't clear, then we'll write it down together.”", kind: "tip", title: "A sentence to open the talk" },
        { p: "Fair commission needs a fair count. In VaraaAi, which is free, each tech gets her own calendar when you [add staff](lesson:nhan-vien), and [income by team member](lesson:doanh-thu-nhan-vien) shows what each one took in over a period, with tips kept separate. You still work out the pay yourself, based on your agreement." },
      ],
    },
  ],
  howTo: {
    title: "Choose a pay model in five steps",
    id: "choose-steps",
    after: "base-plus-commission",
    lead: "You need your bookings from the last few months, a calculator and a quiet hour.",
    steps: [
      { name: "Pick your busiest and slowest month", text: "Count the clients each tech had in both. Don't guess, because everything else rests on these two numbers." },
      { name: "Run every model on both months", text: "Write salary, commission and base plus commission side by side. Add a column for what the salon has left." },
      { name: "Mark the break-even point", text: "Salary divided by commission per client. Compare it with what your techs really do." },
      { name: "Ask your accountant and your techs", text: "One knows minimum pay, contributions and contracts. The others know whether they value security or a higher ceiling." },
      { name: "Write it down and set a review date", text: "Sign it, then sit down again in about three months with real numbers on the table." },
    ],
  },
  faq: [
    { q: "What is a fair commission for a nail tech?", a: "There is no single right figure. The video uses 40% of the price without VAT as an example. Take your rent, products, taxes and employer costs off one set, see what the salon keeps, and compare with what salons near you offer." },
    { q: "Is salary or commission better for a new nail tech?", a: "A new tech has few clients, so pure commission usually means thin first months. A base salary gives her time to learn and build a client list. You can review the split once her calendar fills up." },
    { q: "Is a chair renter an employee or self-employed?", a: "Usually the idea is self-employed, but the name on the contract may not settle it. Authorities can look at who sets hours, prices and clients. Rules differ by country, so ask an accountant or the tax office." },
    { q: "How do I work out the break-even between salary and commission?", a: "Divide the monthly salary by the commission on one client. In the example, €2,100 divided by €19 is about 110.5, so from 111 clients a month commission pays more." },
    { q: "Can I switch my team from salary to commission?", a: "Don't do it from one month to the next. Show each tech both a busy and a slow month, listen, check the existing contract and the law with your accountant, and put any new deal in writing." },
  ],
  related: ["loi-nhuan-mot-bo-mong", "tho-gioi-muon-nghi", "chia-khach-cho-tho", "doanh-thu-nhan-vien"],
};

export default article;
