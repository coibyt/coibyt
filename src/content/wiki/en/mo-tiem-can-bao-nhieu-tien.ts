import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mo-tiem-can-bao-nhieu-tien/${name}.webp`;
const shot = (name: string) => `/wiki/mo-tiem-can-bao-nhieu-tien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-much-does-it-cost-to-open-a-salon",
  lesson: "mo-tiem-can-bao-nhieu-tien",
  category: "salon",
  title: "How much does it cost to open a salon? Add up three parts, slow months included",
  metaTitle: "How much does it cost to open a salon? The 3 parts",
  metaDescription:
    "How much does it cost to open a salon? Add one-off costs, the lease deposit and the first slow months. A worked example, a table to copy and a checklist.",
  keyword: "how much does it cost to open a salon",
  keywords: ["salon startup costs", "nail salon startup budget", "salon running costs first months", "lease deposit for a salon", "how much to save before opening a salon"],
  excerpt: "Hanna has €30,000. Repairs and the deposit take €24,000, so it looks like enough. Then she adds three slow months and finds she is €2,000 short. Here is the sum to copy.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-mo-tiem-can-bao-nhieu-tien"),
    alt: "Illustration: a salon owner with a calculator on the left, the same owner looking up at a salon front on the right",
  },
  takeaways: [
    "The cost has three parts: **what you pay once, the deposit, and the money that keeps the salon going** while clients are few.",
    "The third part is the one people forget. For each early month, take costs minus sales, then add the gaps up.",
    "In the example, 18,000 + 6,000 + 8,000 = **€32,000**. Hanna has €30,000.",
    "Work out a “clients come later” version before you sign anything.",
    "Keep family savings and your first salon's cushion out of the sum.",
  ],
  intro: [
    "How much does it cost to open a salon? Most answers cover the repairs and the chairs, and stop there. Hanna started the same way. She had saved 30,000 euros, added up the repairs and the deposit, and had 6,000 left over. Lina thought that was enough. Then Hanna wrote down one more part.",
    "This article goes with the video lesson “What does it cost to open a salon? Three parts” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters, and every amount is an example that shows the method. It is general information, not financial advice. Rents, building work and permits will cost something else where you are.",
  ],
  sections: [
    {
      id: "paid-once",
      title: "Part 1: what you pay once",
      blocks: [
        { p: "This is the money that gets the doors open: repairs, chairs, the sign. In the video it comes to 18,000 euros. One way to split it, as an example, is 8,000 for the repairs, 8,000 for chairs, tables and machines, and 2,000 for the sign." },
        { img: { src: shot("tien-tra-mot-lan"), w: 900, h: 980, alt: "Video frame: “Paid once: €18,000”, marked as an example", caption: "Repairs, chairs and the sign." } },
        { p: "The big items are hard to forget. The small ones slip through, so go down this list and tick what applies to you:" },
        {
          ul: [
            "Permits, registration and insurance.",
            "Supplies for the first month: polish, gel, disinfectant, towels, single-use items.",
            "Lamps, dust extraction, a water heater, extra sockets.",
            "Internet, a card terminal, a phone for the salon.",
            "Rent for the weeks when builders are in and no client can come.",
            "Pay for techs who train before opening day.",
          ],
        },
        { p: "Write a real price next to each one, from a shop or a builder. If you haven't asked yet, write “guess” beside it. As long as the page is full of guesses, the total is one too." },
      ],
    },
    {
      id: "the-deposit",
      title: "Part 2: the deposit for the space",
      blocks: [
        { p: "Hanna needs 6,000 euros for the deposit. Unlike the repairs, you may get this money back when you leave, if the lease says so. Until then the landlord has it. You can't pay wages or buy gel with it, so it belongs in the sum." },
        { p: "Before you hand it over, ask when it comes back and what can be taken off. There is a list of questions in [what to check in a salon lease](lesson:hop-dong-thue-mat-bang)." },
        { p: "Two parts so far: 18,000 + 6,000 = 24,000 euros. That leaves 6,000 of Hanna's savings, and this is where many people go and sign." },
      ],
    },
    {
      id: "slow-months",
      title: "Part 3: keeping the salon going while clients are few",
      blocks: [
        { p: "Rent, wages and supplies start on day one. Clients arrive bit by bit. Your savings have to fill the gap between the two." },
        { img: { src: shot("thang-dau-tiem-moi"), w: 900, h: 980, alt: "Table of the first month: costs for rent, wages and supplies €7,000; sales with few clients so far €3,000; short by €4,000, which comes from savings; marked as an example", caption: "7,000 minus 3,000 leaves the first month 4,000 short." } },
        { p: "With costs of 7,000 euros a month, Hanna's first three months look like this:" },
        {
          table: {
            head: ["Month", "Costs", "Sales", "Short by", "Total so far"],
            rows: [
              ["Month 1", "€7,000", "€3,000", "€4,000", "€4,000"],
              ["Month 2", "€7,000", "€4,500", "€2,500", "€6,500"],
              ["Month 3", "€7,000", "€5,500", "€1,500", "€8,000"],
            ],
          },
        },
        { img: { src: shot("thieu-ba-thang-dau"), w: 900, h: 980, alt: "Table of the first 3 months: month 1, nobody knows the salon yet, €4,000; month 2, the first regulars, €2,500; month 3, €1,500; €8,000 in total; marked as an example", caption: "The gap shrinks every month, but it still has to be paid." } },
        { p: "Notice that month three is still 1,500 short, and nobody knows whether month four will break even. So three months is a minimum in this story. In [opening a second salon](lesson:mo-tiem-thu-hai) Hanna tested herself against six. Pick the number of months you can live with, and do the sum for it." },
        { note: "The table has no pay for you in it. If your household depends on your income, add a line for it to the monthly costs.", kind: "warn", title: "Don't leave yourself out" },
      ],
    },
    {
      id: "the-total",
      title: "The total, and a worse version of it",
      blocks: [
        { img: { src: shot("tong-tien-can"), w: 900, h: 980, alt: "Video frame: “Needs €32,000, has €30,000”, marked as an example", caption: "€2,000 short, with nothing set aside for surprises." } },
        { p: "18,000 + 6,000 + 8,000 = 32,000 euros. Hanna has 30,000. To see how much bad luck you could take, add two more versions on the same page:" },
        {
          table: {
            head: ["Version", "Sum", "Needed", "Against €30,000"],
            rows: [
              ["As in the video", "18,000 + 6,000 + 8,000", "€32,000", "€2,000 short"],
              ["One-off costs go up 10%", "18,000 + 1,800 + 6,000 + 8,000", "€33,800", "€3,800 short"],
              ["Clients come a month later", "18,000 + 6,000 + (4,000 + 4,000 + 2,500 + 1,500)", "€36,000", "€6,000 short"],
            ],
          },
        },
        { p: "In the third version, month two is as quiet as month one and only then do things pick up. One late month costs 4,000 euros. The 10% and the one-month delay are test values, so change them to suit your situation." },
      ],
    },
    {
      id: "if-you-are-short",
      title: "What if you come up short?",
      blocks: [
        { p: "Finding a gap on paper costs you nothing. There are four ways to close it, and most owners combine two or three:" },
        {
          ul: [
            "**Wait.** If you're 2,000 short and can save 400 a month, that's five months.",
            "**Start smaller.** Open with fewer chairs and buy the decoration later. Also learn how to [keep the repair bill from growing](lesson:sua-tiem-doi-gia).",
            "**Find a cheaper place.** Lower rent shrinks the gap every single month. See [choosing a location](lesson:chon-mat-bang-mo-tiem).",
            "**Bring in money.** Take [a loan you can pay back in a slow month](lesson:vay-tien-mo-tiem), or [a partner](lesson:hun-von-voi-ban), with the terms in writing.",
          ],
        },
        { p: "Don't count the cushion of your first salon or your family's savings. If the new place has a bad start, both would be in trouble at once. If salon and household money still share an account, [separate them](lesson:tach-tien-tiem-tien-nha) before you plan anything." },
        { p: "Sales in the first months may be better if people know about you before you open. With VaraaAi you can set up a free salon page with photos, prices and online booking in advance and send the link to your regulars. [Salon profile](lesson:ho-so-salon) shows how. Leave those clients out of the sum until they have actually booked." },
      ],
    },
  ],
  howTo: {
    title: "Do the sum on one sheet of paper",
    id: "do-the-sum",
    after: "the-total",
    lead: "It takes an evening, plus a few calls the next day to ask for prices.",
    steps: [
      { name: "List what you pay once", text: "Write every item with its price. Mark the ones you haven't checked as “guess”." },
      { name: "Add the deposit", text: "Ask the landlord for the amount, when it is returned and what can be taken off." },
      { name: "Add up one month of costs", text: "Rent, wages, supplies, electricity, water, internet, and your own pay if you need it." },
      { name: "Estimate sales month by month", text: "Clients a day times average price times opening days. Guess low for month one." },
      { name: "Subtract, then add the three parts", text: "Costs minus sales for each month. Add the gaps to parts one and two, and compare with what you have." },
    ],
  },
  faq: [
    { q: "How much money do I need to open a small salon?", a: "There is no single figure, because rent and building work vary so much. Add three parts: one-off costs, the deposit, and the gap between costs and sales in the first months. The example here comes to €32,000." },
    { q: "How many slow months should I save for?", a: "Hanna counts three and knows the third is still short. If your street is quiet or you have no regulars yet, plan for more." },
    { q: "Is the deposit a cost?", a: "It is money you need to have ready, because you can't use it while you rent. Keep it on its own line, since you may get it back under the lease." },
    { q: "How do I estimate sales for the first month?", a: "Take the number of clients you're fairly sure of. For example, 3 clients a day × €50 × 20 days = €3,000. A low guess that turns out better is a much nicer surprise than the opposite." },
  ],
  related: ["vay-tien-mo-tiem", "chon-mat-bang-mo-tiem", "mo-tiem-thu-hai", "tach-tien-tiem-tien-nha"],
};

export default article;
