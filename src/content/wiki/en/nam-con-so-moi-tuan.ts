import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/nam-con-so-moi-tuan/${name}.webp`;
const shot = (name: string) => `/wiki/nam-con-so-moi-tuan/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "salon-kpis-five-weekly-numbers",
  lesson: "nam-con-so-moi-tuan",
  category: "salon",
  title: "Salon KPIs made simple: five numbers to check every Monday",
  metaTitle: "Salon KPIs: 5 numbers to check every Monday morning",
  metaDescription:
    "Salon KPIs without spreadsheets full of jargon: clients, sales, next visits booked, empty hours and no-shows. A one-row log, how to read it and what to fix.",
  keyword: "salon KPIs",
  keywords: ["nail salon numbers to track", "weekly salon report", "salon rebooking rate", "empty hours salon", "how to track salon performance"],
  excerpt: "“How's the salon doing?” “All right, I guess.” Five numbers in one row every Monday give you a real answer, and one thing to work on this week.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-nam-con-so-moi-tuan"),
    alt: "Illustration of a salon owner: on the left she sits with a calculator, on the right she holds up two fingers",
  },
  takeaways: [
    "Five numbers: **clients, sales, next visits booked, empty hours, cancelled or no-show**.",
    "Every **Monday, ten minutes**, one row in a notebook.",
    "One week tells you little. **Compare it with the weeks before.**",
    "When a number gets worse, **fix just that one** this week.",
    "If you don't know one of them, start counting it now. A rough count will do.",
  ],
  intro: [
    "Salon KPIs sound like something for a chain with a head office. For a small salon, five numbers are enough, and they all come from your calendar and your till. Without them you end up like Hanna, who gets asked how the salon is doing and says: “All right, I guess.”",
    "This article goes with the video lesson “Five numbers to check every Monday morning” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna is an illustrative character and the figures are examples. The sums, the four-week table and the list of fixes are extra.",
  ],
  sections: [
    {
      id: "the-five-numbers",
      title: "Five numbers, five questions",
      blocks: [
        {
          table: {
            head: ["Number", "Example week", "The question it answers", "Where to find it"],
            rows: [
              ["Clients", "62", "Were we busy?", "Finished appointments"],
              ["Sales", "€3,100", "Did being busy bring in money?", "Your daily totals"],
              ["Next visit booked", "25", "Will the coming weeks be full?", "Tick it at the till"],
              ["Empty hours", "18", "How much room is left?", "Techs' hours minus booked hours"],
              ["Cancelled or no-show", "5", "What did we lose at the last minute?", "Mark it in the calendar"],
            ],
          },
        },
        { h3: "Clients and sales belong together" },
        { img: { src: shot("tien-thu-tuan-nay"), w: 900, h: 980, alt: "Video frame “Sales”: €3,100 for the week, marked as an example", caption: "€3,100 divided by 62 clients is €50 each." } },
        { p: "Divide €3,100 by 62 clients and you get €50 a client. If client numbers go up while that figure drops, you may have discounted a lot or sold mostly your cheapest sets. Sales aren't profit either. The article on [the profit in one set of nails](lesson:loi-nhuan-mot-bo-mong) shows what's left." },
        { h3: "Next visits booked: the one that looks ahead" },
        { img: { src: shot("hen-lan-sau-25-tren-62"), w: 900, h: 980, alt: "Video frame “Next visit booked”: 25 of 62 clients, marked as an example", caption: "Roughly four clients in ten leave with their next appointment." } },
        { p: "25 out of 62 is about 40%. The other four numbers describe last week. This one hints at how full the next few will be, and raising it costs you a single question at the till." },
        { h3: "Empty hours: note which day" },
        { img: { src: shot("gio-trong-chieu-thu-ba"), w: 900, h: 980, alt: "Video frame “Empty hours”: 18 hours, Tuesdays, marked as an example", caption: "Once you know when, you know who to invite." } },
        { p: "Eighteen hours that fall mostly on Tuesdays are easier to work with than 18 scattered across the week. At 90 minutes a set, that's room for 12 sets, or €600 at €50 each. Nobody fills every gap, so use the figure only to see where effort pays best." },
        { h3: "Cancelled or no-show" },
        { p: "Five clients at €50 is €250 if nobody else takes those times. Count early cancellations and no-shows separately. With an early cancellation you can still offer the time to someone else." },
      ],
    },
    {
      id: "one-row-a-week",
      title: "One row a week",
      blocks: [
        { img: { src: shot("bang-nam-con-so"), w: 900, h: 980, alt: "Video frame with the five numbers in a table: clients 62, sales €3,100, next visit booked 25, empty hours 18, cancelled or no-show 5, marked as an example", caption: "More is better for next visits. Fewer is better for empty hours and no-shows." } },
        { p: "A notebook is fine. Week 1 below is Hanna's. The other three are made up, to show how you read the columns:" },
        {
          table: {
            head: ["Week", "Clients", "Sales", "Next visit", "Empty hours", "Cancelled, no-show"],
            rows: [
              ["1", "62", "€3,100", "25", "18", "5"],
              ["2", "60", "€3,000", "31", "19", "4"],
              ["3", "64", "€3,200", "33", "16", "5"],
              ["4", "66", "€3,300", "34", "14", "9"],
            ],
          },
        },
        { p: "Read down, column by column. Next visits climb and empty hours shrink, so something is working. But in week 4 the last column jumps from 5 to 9. Someone looking only at sales would call it the best week of the month and miss that." },
        { note: "One bad week can be a public holiday, a storm or a tech with the flu. Write a word next to the row and look at three or four weeks together.", kind: "tip", title: "Look at the run, not the week" },
      ],
    },
    {
      id: "fix-one-number",
      title: "Fix one number at a time",
      blocks: [
        { p: "Change five things at once and you won't know which one helped. Pick one number, try one thing, and look again next Monday." },
        {
          table: {
            head: ["What got worse", "One thing to try", "Read more"],
            rows: [
              ["Clients", "Write to ten regulars you haven't seen lately", "[Win back old clients](lesson:khach-3-thang-khong-toi)"],
              ["Sales per client", "Ask about her nails, then offer one extra", "[Offer extras without pushing](lesson:moi-them-dich-vu)"],
              ["Next visit booked", "Ask every client at the till and suggest a date", "[Why new clients don't return](lesson:khach-moi-khong-quay-lai)"],
              ["Empty hours", "Suggest quiet times to flexible clients, or train in them", "[Busy months, quiet months](lesson:thang-dong-thang-vang)"],
              ["Cancelled, no-show", "Remind clients the day before and look at your deposit rule", "[Deposits that hold a booking](lesson:dat-coc-giu-lich)"],
            ],
          },
        },
        { p: "If two numbers slip, start with the easier one. Next visits are often the gentlest place to begin, because the whole team can ask the question today." },
        { note: "These are the salon's numbers, so don't turn them into a league table. A tech who does long, detailed sets sees fewer clients, and a new one has more gaps. Talk to people one to one.", kind: "warn", title: "Don't rank your techs" },
      ],
    },
    {
      id: "where-the-numbers-come-from",
      title: "Where the numbers come from",
      blocks: [
        { p: "With a paper diary, make a mark for every finished client, circle the ones who booked again and put an X by each cancellation. On Monday you only count. For empty hours, add up the hours your techs worked and subtract the booked ones." },
        { p: "If your bookings are in VaraaAi, the [Overview page](lesson:tong-quan) shows the month's revenue, bookings and new customers next to the same period last month, and [revenue per staff member](lesson:doanh-thu-nhan-vien) covers the dates you choose. Mark no-shows in the calendar so you can count them later. Still write the row yourself. Ten minutes with a pen makes you notice things a screen lets you scroll past." },
        { p: "If one box stays empty the first week, write “don't know” in it. That's the number to count this week." },
      ],
    },
  ],
  howTo: {
    title: "Your ten minutes on Monday",
    id: "ten-minutes-on-monday",
    after: "where-the-numbers-come-from",
    lead: "Do it before you open, with a coffee.",
    supplies: ["Last week's calendar", "Last week's daily totals", "A page with six columns"],
    steps: [
      { name: "Three minutes: count", text: "Clients served, next visits booked, cancellations and no-shows." },
      { name: "Two minutes: add up sales", text: "The week's total, then divide it by the number of clients." },
      { name: "Two minutes: empty hours", text: "Add up the gaps for all techs and note the emptiest day." },
      { name: "One minute: write the row", text: "Five numbers, plus a word if the week was unusual." },
      { name: "Two minutes: pick one thing", text: "Compare with last week, choose one number and tell the team what you'll try." },
    ],
  },
  faq: [
    { q: "What KPIs should a small salon track?", a: "Start with five: clients, sales, next visits booked, empty hours, and cancellations or no-shows. Sales per client is a useful sixth once the habit sticks." },
    { q: "What is a good rebooking rate for a nail salon?", a: "There's no figure that suits every salon. In the video's example it's 25 of 62, about 40%. Compare yourself with your own last month and aim to go up." },
    { q: "Why once a week and not once a month?", a: "A month is a long time to miss a problem. A weekly look takes ten minutes and shows a change early. Profit is easier to work out monthly, because rent and wages are monthly." },
    { q: "I work alone. Is this still useful?", a: "Yes, and it's quicker. With one calendar, empty hours and no-shows are probably the two numbers to watch most closely." },
  ],
  related: ["tong-quan", "doanh-thu-nhan-vien", "khach-3-thang-khong-toi", "thang-dong-thang-vang"],
};

export default article;
