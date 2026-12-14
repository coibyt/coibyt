import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tach-tien-tiem-tien-nha/${name}.webp`;
const shot = (name: string) => `/wiki/tach-tien-tiem-tien-nha/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "separate-business-and-personal-finances-salon",
  lesson: "tach-tien-tiem-tien-nha",
  category: "salon",
  title: "How to separate business and personal finances when you own a salon",
  metaTitle: "Separate business and personal finances in a salon",
  metaDescription:
    "Separate business and personal finances in your salon with three steps: one account, fixed pay for yourself, home costs from that pay. With sums to copy.",
  keyword: "separate business and personal finances",
  keywords: ["salon owner pay yourself", "salon busy but no money", "separate bank account for salon", "how much should a salon owner pay themselves", "salon money management"],
  excerpt: "The salon is busy, yet the rent is €250 short. Hanna separates salon money from food money in three steps, and three months later she can see what the salon makes.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-tach-tien-tiem-tien-nha"),
    alt: "Illustration of a nail salon owner: deep in thought on the left, working something out on a calculator on the right",
  },
  takeaways: [
    "With salon money and food money in one wallet, you **can't tell profit from loss**.",
    "Open **a separate account** and send every client payment there.",
    "Pay yourself **the same amount on the same day** each month.",
    "Home costs come out of your pay. If you slip up, write it down and pay it back.",
    "Split incoming money four ways: rent and power, wages, supplies, savings.",
  ],
  intro: [
    "Most owners know they should separate business and personal finances, and many still carry both in one wallet. Hanna does. She puts the day's takings in there every evening and buys groceries from it in the morning. At the end of the month she can't tell if the salon made money. When rent is due she is €250 short, in a busy salon.",
    "This article goes with the video lesson “Salon money and home money: 3 steps to keep them apart” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna is an illustrative character and the figures are examples. The way to work out your own pay and the log for slip-ups are added here.",
  ],
  sections: [
    {
      id: "where-the-money-went",
      title: "A busy salon, so where did €250 go?",
      blocks: [
        { p: "Nobody took it. It went in small amounts. €12.50 for groceries from the salon wallet on 20 mornings makes €250, and a sum that small rarely gets written down." },
        { p: "A wallet shows how much cash is in it. It doesn't show that part of the cash is next week's rent, part is Lina's wages and part is the gel you need to order. A full wallet looks like profit. A thin one looks like a bad month, even if you only paid for a school trip." },
        { p: "Try measuring before you change anything. For seven days, note each time salon money pays for something at home. Multiply the total by four and you have a rough monthly figure." },
      ],
    },
    {
      id: "three-steps",
      title: "Hanna's three steps",
      blocks: [
        { h3: "Step 1: a separate account for the salon" },
        { p: "Every payment from a client goes there: card, transfer and cash. Count the cash at closing, write it down and pay it in on fixed days. Salon bills leave from the same account." },
        { img: { src: shot("tai-khoan-rieng"), w: 900, h: 980, alt: "Video frame for step one, “A separate account”: every payment goes there", caption: "Step 1: all client payments land in one place." } },
        { p: "Depending on your country and type of business, you may need an account in the company's name. Ask your bank or accountant which kind fits." },
        { h3: "Step 2: pay yourself" },
        { p: "Pick a fixed amount and a fixed day, then transfer it to your home account. Owners who never miss a tech's payday often have no payday of their own, so they take money whenever something comes up." },
        { img: { src: shot("tra-luong-cho-minh"), w: 900, h: 980, alt: "Video frame for step two, “Pay yourself”: same amount, same day", caption: "Step 2: the owner has a payday too." } },
        { p: "In the books this may be a wage, a drawing or a share of profit. That depends on the business form and the country, and so does the tax, so let an accountant name it correctly. The habit itself is the same for everyone." },
        { h3: "Step 3: home costs come from your pay" },
        { p: "Food, school and days out are paid from the home account, with nothing more from the salon. Leave the salon card at the salon. It's easier than arguing with yourself at the supermarket till." },
      ],
    },
    {
      id: "how-much-to-pay-yourself",
      title: "How much should a salon owner pay themselves?",
      blocks: [
        { p: "The video gives no figure, because every salon is different. A careful way to choose: take the last three months, subtract all salon costs from sales, and build on **the weakest month**. An example:" },
        {
          table: {
            head: ["Month", "Left after costs", "Note"],
            rows: [
              ["Month 1", "€2,400", "Busy"],
              ["Month 2", "€1,500", "The lowest, so start here"],
              ["Month 3", "€1,900", "Normal"],
            ],
          },
        },
        { p: "From €1,500 you might pay yourself €1,200 and save €300. In the €2,400 month you still take €1,200, and the other €1,200 stays in the salon. Your pay is then steady in weak months too. Look at it again every three to six months." },
        { p: "If the sum is too small to live on, it's better to know now. Check prices and costs next, starting with [what is left from one set of nails](lesson:loi-nhuan-mot-bo-mong). Topping up from the wallet only moves the problem to the next rent day." },
      ],
    },
    {
      id: "split-four-ways",
      title: "Split the money four ways as it comes in",
      blocks: [
        { p: "Once the account is separate, Hanna divides the money right away. Each part has a job, so rent day is no longer a hunt for cash." },
        { img: { src: shot("chia-tien-bon-phan"), w: 900, h: 980, alt: "Video frame “Split it 4 ways”: rent and power paid on time, wages including your own pay, supplies from a list, savings for a quiet month", caption: "Your own pay sits with the wages." } },
        { p: "Here is an example week with €3,000 in sales, after VAT has been taken out. Replace the figures with ones from your own bills:" },
        {
          table: {
            head: ["Part", "Example", "What it covers"],
            rows: [
              ["Rent and power", "€600", "€2,400 over four weeks, paid on time"],
              ["Wages", "€1,700", "Your techs and you"],
              ["Supplies", "€300", "Only what is on the list"],
              ["Savings", "€400", "Quiet months, repairs, income tax"],
            ],
          },
        },
        { p: "If you charge VAT, that money was never yours, so set it aside before you split anything. In Finland, for example, general VAT is 25.5% in 2026. Out of €1,000 paid by clients, about €203 is VAT (1,000 × 25.5 ÷ 125.5), before deductions for what you bought. Rules vary by country. The lesson on [getting ready for taxes](lesson:thue-tiem-nail-chuan-bi) covers the weekly habit, and [busy and slow months](lesson:thang-dong-thang-vang) covers how much to save." },
        { p: "To see what came in, open [revenue by staff member](lesson:doanh-thu-nhan-vien) in VaraaAi and compare it with the account once a week. A gap is much easier to explain after four days than after four weeks." },
      ],
    },
    {
      id: "when-you-slip-up",
      title: "What to do when you slip up",
      blocks: [
        { p: "Hanna takes salon money twice in the first month. She doesn't give up or hide it. She writes it down and pays it back." },
        { img: { src: shot("lo-lay-hai-lan"), w: 900, h: 980, alt: "Video frame “2 slip-ups”: write it down, pay it back", caption: "Two slip-ups, both paid back." } },
        { p: "Four notes are enough: date, amount, reason, when you paid it back. Say it was €40 for groceries on the 6th and €60 for a car part on the 17th. On payday you transfer €1,100 instead of €1,200, and you're even." },
        { p: "If this happens every month, the reasons will tell you why. Either your pay is set too low for your home, or the home budget needs a look." },
        { note: "“From this month I get paid on the 30th, and that's what we use at home. If it isn't enough, let's talk about it. Please don't take money from the salon.” It only works if everyone at home knows.", kind: "tip", title: "Tell the people you live with" },
        { p: "Three months later Hanna looks at the account and knows what the salon makes. Rent, wages and supplies are paid, and what is left is the salon's. Now she can decide about a new chair or another tech from a real number." },
      ],
    },
  ],
  howTo: {
    title: "Separate the money this month",
    id: "separate-this-month",
    after: "when-you-slip-up",
    steps: [
      { name: "Track seven days", text: "Note every time salon money pays for something at home." },
      { name: "Open the account", text: "Ask which type suits your business form, then update your invoices and payment terminal." },
      { name: "Choose your pay and payday", text: "Start from the weakest of the last three months and set up an automatic transfer." },
      { name: "Split once a week", text: "Same day every week, four parts, using real bills." },
      { name: "Review after three months", text: "See what is left once everything is paid, and adjust your pay and savings." },
    ],
  },
  faq: [
    { q: "Do I need a separate account if I work alone?", a: "It's worth it, and easier, because only you handle the money. Ask your bank or accountant whether your type of business requires a business account." },
    { q: "What do I do with cash payments?", a: "Keep them in a locked box, count them at closing, write the total down and pay them in on fixed days. Don't carry them home in your own wallet." },
    { q: "What if a quiet month can't cover my pay?", a: "Use the savings part, which is there for exactly that. If it happens several months in a row, look at prices, costs and the number of clients." },
    { q: "Is the owner's pay taxed?", a: "That depends on the country and the business form. Ask the tax office or an accountant how to record and report what you transfer to yourself." },
  ],
  related: ["thang-dong-thang-vang", "loi-nhuan-mot-bo-mong", "thue-tiem-nail-chuan-bi", "doanh-thu-nhan-vien"],
};

export default article;
