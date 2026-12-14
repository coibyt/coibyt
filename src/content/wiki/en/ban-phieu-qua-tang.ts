import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ban-phieu-qua-tang/${name}.webp`;
const shot = (name: string) => `/wiki/ban-phieu-qua-tang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "selling-gift-cards-nail-salon-rules",
  lesson: "ban-phieu-qua-tang",
  category: "salon",
  title: "Selling gift cards in a nail salon: when is the money really yours?",
  metaTitle: "Selling gift cards in a nail salon: 3 money rules",
  metaDescription:
    "Selling gift cards before Christmas is easy. January is the hard part. Three rules for the money, a simple log to copy, and what to print on every card.",
  keyword: "selling gift cards",
  keywords: ["nail salon gift card", "gift card log for salons", "Christmas gift cards salon", "what to write on a gift card", "gift card expiry date salon"],
  excerpt: "Twenty gift cards bring in €1,000 in December, and twenty clients who have already paid in January. Three rules keep both months comfortable.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-ban-phieu-qua-tang"),
    alt: "Illustration of a nail salon: on the left the owner hands a client a gold gift envelope, on the right she sits at a desk full of bills",
  },
  takeaways: [
    "A sold gift card is **a treatment you owe**. The money isn't yours yet.",
    "**Keep gift card money apart** and move it only when the work is done.",
    "Give every card **its own number** and log how much is left on it.",
    "Print **the expiry date** and **the number to call** on the card.",
    "The person holding the card is often new to you. Look after her and offer the next visit.",
  ],
  intro: [
    "Selling gift cards feels like the easiest money of the year. A client pays, takes an envelope home, and nobody has had to pick up a file. The work comes later, though, and it comes when the money may already be spent.",
    "This article goes with the video lesson “Gift cards: the money is in, can you spend it?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna is an illustrative character and the figures are examples. The log, the weekly check and the phrases are extra, so you can copy them.",
  ],
  sections: [
    {
      id: "hannas-twenty-cards",
      title: "Hanna's twenty cards",
      blocks: [
        { p: "Just before Christmas, a client asks: “Can I buy my mum a manicure as a gift?” Hanna writes a €50 card by hand. Others see it and want one too. By the end of the month she has sold 20." },
        { img: { src: shot("20-tam-10-trieu"), w: 900, h: 980, alt: "Video frame: 20 cards equal €1,000, all spent on supplies, marked as an example", caption: "20 × €50 = €1,000, spent before a single set was done." } },
        { p: "She spends all of it on supplies. In January, all 20 come at once. The team works all day and no new money comes in. If each visit takes 90 minutes, that's 30 hours of work, with wages, rent and product to pay as usual." },
        { p: "The cards weren't a mistake. Hanna had simply spent January's money in December." },
      ],
    },
    {
      id: "a-card-is-a-debt",
      title: "Think of every sold card as something you owe",
      blocks: [
        { img: { src: shot("phieu-la-tiem-dang-no"), w: 900, h: 980, alt: "Video frame: a sold gift card is something you owe", caption: "Worth writing on the box where you keep the money." } },
        { p: "The client gives you €50, and you owe her a €50 treatment. When the treatment is done, the debt is gone and the money is yours. Until then you are looking after it." },
        { p: "One sum a week keeps you safe: **unused cards × value = the money that should still be in the box**. Twenty sold and six used leaves 14 cards, so the box should hold €700." },
        {
          table: {
            head: ["When", "Unused cards", "Kept apart", "Yours to spend"],
            rows: [
              ["Just sold", "20", "€1,000", "€0"],
              ["After 6 clients", "14", "€700", "€300"],
              ["After 15 clients", "5", "€250", "€750"],
              ["After 20 clients", "0", "€0", "€1,000"],
            ],
          },
        },
        { note: "Bookkeeping, VAT and expiry rules for gift cards differ by country and by the type of card. Ask your tax office or accountant before you start selling. This article is about a habit with cash, and it doesn't replace their advice.", kind: "warn", title: "Check the rules first" },
      ],
    },
    {
      id: "three-rules",
      title: "Hanna's three rules",
      blocks: [
        { h3: "1. Keep the money apart" },
        { p: "An envelope, a box or a second account will do, as long as it isn't mixed with the money for polish and rent. At the end of the day, move across the value of the cards that were used. If you already [divide your income into pots](lesson:thang-dong-thang-vang), this is one more pot." },
        { h3: "2. One number per card" },
        { img: { src: shot("moi-phieu-mot-ma"), w: 900, h: 980, alt: "Video frame “One number per card”: card number and amount left", caption: "The number stops double use. The balance stops arguments." } },
        { p: "Start at 001 and write the number on the card and in the book at the same moment. When someone comes in, find the number before you start work. If she has a €35 service on a €50 card, write down €15 and tell her." },
        {
          table: {
            head: ["No.", "Sold", "Value", "Valid until", "Used", "Left"],
            rows: [
              ["001", "10 Dec", "€50", "10 Dec next year", "8 Jan", "€0"],
              ["002", "10 Dec", "€50", "10 Dec next year", "9 Jan", "€15"],
              ["003", "12 Dec", "€50", "12 Dec next year", "", "€50"],
            ],
          },
        },
        { p: "The dates, including the one-year validity, are only there to show how the log works." },
        { h3: "3. Clear details on the card" },
        { img: { src: shot("ghi-ro-tren-phieu"), w: 900, h: 980, alt: "Video frame “Clear details on the card”: expiry date and number for booking", caption: "The person using the card may never have heard of you." } },
        {
          ul: [
            "Salon name, address and the number to call for booking",
            "Card number and value",
            "The expiry date written out in full",
            "“Please book ahead and tell us you have a gift card.”",
            "What happens to money left on the card, and that she can pay the difference for something more expensive",
          ],
        },
      ],
    },
    {
      id: "spread-the-visits",
      title: "Stop all twenty arriving in one week",
      blocks: [
        { p: "You can't choose the day, but you can suggest one. Ask the buyer when her mum is usually free and offer to book straight away. You see the busy weeks coming, and the card doesn't end up forgotten in a drawer." },
        {
          table: {
            head: ["When", "You could say"],
            rows: [
              ["Selling the card", "“It's valid until … The first weeks of January are busy, so she'll have more choice from the middle of the month.”"],
              ["She calls to book", "“Lovely. Could you read me the number on the card?”"],
              ["The service costs more", "“That set is €60 and your card is €50, so there's €10 to pay. Or we can do one that fits the card exactly.”"],
              ["The card is about to expire", "“Your card runs out in a month. I have Wednesday morning free. Would that suit you?”"],
            ],
          },
        },
        { p: "Look at your calendar before you print another batch. A card is a chair you've already sold, and twenty cards at 90 minutes need 30 free hours." },
      ],
    },
    {
      id: "a-new-client",
      title: "The person with the card is a new client",
      blocks: [
        { p: "The client's mum comes in, then books her next visit. That's one new client, and Hanna didn't pay for an ad. It only works if she gets the same care as someone paying on the day. Ask what she likes, write it down, and offer a time before she leaves. There's more in [why new clients don't come back](lesson:khach-moi-khong-quay-lai)." },
        { p: "If you'd rather not write cards by hand, VaraaAi lets you [create and email gift cards](lesson:the-qua-tang-salon) with their own code, QR code, validity and number of uses. You check the code when she arrives and record a use. Those cards count uses, so if you sell by amount and let people spend it bit by bit, keep the balance in your log. Either way, the money still needs its own place." },
      ],
    },
  ],
  howTo: {
    title: "Get ready for gift card season",
    id: "get-ready-for-season",
    after: "a-new-client",
    lead: "Three or four weeks before the holiday is a good time to start.",
    supplies: ["Blank cards", "A log with six columns", "An envelope, box or separate account for the money"],
    steps: [
      { name: "Ask about the rules", text: "Call your accountant or tax office: expiry dates, bookkeeping and when VAT is due." },
      { name: "Set value and quantity", text: "Match the value to a popular service, and the quantity to your free hours after the holiday." },
      { name: "Number the cards", text: "Write the numbers on the cards and in the log before you sell the first one." },
      { name: "Separate the money daily", text: "Put it aside the same evening. By the end of the month it's too easy to have spent it." },
      { name: "Check once a week", text: "Unused cards times value should equal the money you're holding." },
    ],
  },
  faq: [
    { q: "Is gift card money income straight away?", a: "Hanna only spends it once the work is done. When it counts as income for bookkeeping and VAT depends on the country and the type of card, so ask an accountant or the tax office." },
    { q: "How long should a salon gift card be valid?", a: "Long enough to plan a visit comfortably, and within the rules where you work. Some countries regulate expiry dates. Check before you print." },
    { q: "What if a client loses her gift card?", a: "Look up the number or the buyer's name in your log. If it hasn't been used, you can issue a new number and cross out the old one. It helps to print this rule on the card." },
    { q: "What if she doesn't spend the full amount?", a: "Write the balance in the log and on the card, so she can use it next time. Whether you must pay out leftovers depends on local rules. Say how it works when you sell the card." },
  ],
  related: ["the-qua-tang-salon", "thang-dong-thang-vang", "khach-moi-khong-quay-lai", "tach-tien-tiem-tien-nha"],
};

export default article;
