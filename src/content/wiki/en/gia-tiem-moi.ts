import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/gia-tiem-moi/${name}.webp`;
const shot = (name: string) => `/wiki/gia-tiem-moi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-price-salon-services",
  lesson: "gia-tiem-moi",
  category: "salon",
  title: "How to price salon services in a second salon: same service, same price, and new ones from scratch",
  metaTitle: "How to price salon services in a new salon",
  metaDescription:
    "How to price salon services when you open a second place: keep one price for the same service, cost new ones from scratch, and give a gift, not a discount.",
  keyword: "how to price salon services",
  keywords: ["salon pricing for two locations", "blow-dry cost calculation", "salon opening offer", "salon service cost formula", "salon price list with VAT"],
  excerpt: "Mia says raise everything, Ella says go lower. Hanna keeps one price for the same service, works out new ones from scratch and opens with a gift.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-gia-tiem-moi"),
    alt: "Illustration: a salon owner holding a blank sign on the left, a pleased client looking at her phone on the right",
  },
  takeaways: [
    "The same nails cost **the same in both salons**, so nobody has to wonder why.",
    "For a new service, add up **supplies, work and rent** before you think about profit.",
    "The example wash and blow-dry costs €28 to do. At €40 before tax, €12 is left.",
    "Open with **a gift that has an end date**. A lowered price has to go back up.",
    "Put both price lists online, with minutes and prices.",
  ],
  intro: [
    "How to price salon services feels settled once your first salon is running. Then you open a second one and a regular asks: “Is the new salon more expensive?” Mia says raise them all. Ella says go lower, so people come. Hanna listens to both and gets out a sheet of paper.",
    "This article goes with the video lesson “Prices in a new salon: the same or different?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples. The VAT example, the comparison of a gift and a discount, and the reply for clients are extra. Tax rules differ by country, so check yours with an accountant.",
  ],
  sections: [
    {
      id: "same-service-same-price",
      title: "Way 1: same service, same price",
      blocks: [
        { img: { src: shot("mon-giong-nhau-cung-gia"), w: 900, h: 980, alt: "Video frame for way one: “Same service. Same price”", caption: "One set of nails, two salons, one price." } },
        { p: "Clients talk to each other and they look up prices online. If the same nails cost more in one salon, people there feel overcharged. In the cheaper one they wonder what is wrong with it." },
        { p: "What if rent is higher at the new place? Divide it before you worry. Say it costs €400 more a month and you have 200 visits. That's €2 per visit. If your nail price can carry €2, leave it alone. If it can't, work out a new price and change it in both salons on the same day, as in [raising your prices](lesson:tang-gia-lam-nail)." },
        { p: "A different price needs a different service: more time, another product, a more experienced tech. Give it its own line on the list and clients will understand." },
      ],
    },
    {
      id: "new-service-own-price",
      title: "Way 2: a new service gets its own price",
      blocks: [
        { img: { src: shot("bang-tinh-goi-va-say"), w: 900, h: 980, alt: "Video frame “Wash and blow-dry, 45 min”: supplies €3, work €18, rent and power by the hour €7, total with no profit yet €28, marked as an example", caption: "€28 is what one wash and blow-dry costs the salon." } },
        { p: "The old salon doesn't do hair, so Hanna has no price to start from. Copying the salon next door is quick, but you don't know their rent or their wages. She adds up her own costs for 45 minutes:" },
        {
          table: {
            head: ["Cost", "What's in it", "Amount"],
            rows: [
              ["Supplies", "Shampoo, conditioner, towel", "€3"],
              ["Work", "Hairdresser, 45 minutes", "€18"],
              ["Rent and power", "By the hour", "€7"],
              ["Total", "No profit yet", "€28"],
            ],
          },
        },
        { p: "Rent is the one people forget. Take a month of rent and power, divide it by the hours your chairs really have clients, and multiply by the length of the service. Use busy hours and not opening hours, because the empty ones have to be paid for too." },
        { p: "For a full breakdown of a nail service, see [what one set of nails really earns](lesson:loi-nhuan-mot-bo-mong). Lashes work the same way. They take longer, so work and rent weigh more." },
      ],
    },
    {
      id: "what-is-left",
      title: "At €40 before tax, what is left?",
      blocks: [
        { img: { src: shot("gia-ban-con-lai"), w: 900, h: 980, alt: "Video frame: “Before tax €40, leaves €12”, marked as an example", caption: "40 minus 28 leaves 12. Tax is added on top." } },
        { p: "Hanna's price before tax is €40. Minus €28, that leaves €12. It still isn't her own pocket money, because it has to cover quiet hours, repairs and marketing." },
        { p: "Tax goes on top. In Finland, prices shown to consumers must include VAT, and the general rate is 25.5 percent in 2026. So the price on the wall would be 40 × 1.255 = €50.20. If Hanna prefers a round €50, the price before tax is about €39.84, and roughly €11.84 is left. Rates and rules are different elsewhere, so check your own." },
        { p: "To compare services, turn what is left into an hourly figure: €12 for 45 minutes is €16 an hour. Then see how much the price can take:" },
        {
          table: {
            head: ["If", "Cost", "Left from €40"],
            rows: [
              ["Everything goes to plan", "€28", "€12"],
              ["Supplies go up to €5", "€30", "€10"],
              ["It takes 60 minutes instead of 45", "3 + 24 + about 9.30 = about €36.30", "About €3.70"],
              ["You give 20% off", "€28", "32 minus 28, so €4"],
            ],
          },
        },
        { p: "Look at the third row. Fifteen extra minutes eat up most of what is left. Time your first ten blow-dries before you fix the price and the length in the calendar." },
      ],
    },
    {
      id: "gift-not-discount",
      title: "Way 3: an opening gift, not a discount",
      blocks: [
        { img: { src: shot("qua-khai-truong"), w: 900, h: 980, alt: "Video frame for way three: “A gift, not a discount. Hand treatment, 2 weeks”", caption: "The gift ends after two weeks. The price stays the same." } },
        { p: "An opening discount sticks in people's minds. When the normal price comes back, it feels like a rise. A gift leaves the price alone. Hanna offers a free hand treatment for two weeks." },
        { p: "Here is the cost for 30 clients. The €3 for cream and a towel is our own example:" },
        {
          table: {
            head: ["Offer", "Cost per client", "Cost for 30 clients"],
            rows: [
              ["20% off a €40 service", "€8", "€240"],
              ["Free hand treatment", "€3", "€90"],
            ],
          },
        },
        { p: "Count the time as well. Do the hand treatment while a hair mask is working, so that it doesn't make the next client wait. For deeper discounts, read [is a 50% discount worth it?](lesson:giam-gia-50-co-loi)" },
      ],
    },
    {
      id: "prices-online",
      title: "Put it online so nobody has to ask",
      blocks: [
        { p: "Many people don't like asking about prices. They just don't book. Hanna puts both price lists online, written the same way: service, minutes, price. Services that only the new salon offers are marked." },
        { p: "In VaraaAi each branch has its own list of [services and prices](lesson:dich-vu), so when you change a price in one, open the other and change it there too. For a sheet to print or post, there's the free [price list tool](lesson:bang-gia)." },
        { p: "Some clients will still ask. Give the whole team the same answer:" },
        { note: "“No, nails cost the same in both salons. The new one also does hair and lashes, and all the prices are online. If you come in the first two weeks, there's a free hand treatment too.”", kind: "tip", title: "“Is the new salon more expensive?”" },
      ],
    },
  ],
  howTo: {
    title: "Price a new service in fifteen minutes",
    id: "price-a-new-service",
    after: "prices-online",
    lead: "Take one service at a time and write it down.",
    steps: [
      { name: "Time it", text: "From the client sitting down to the chair being ready for the next one." },
      { name: "Add supplies", text: "Divide the price of a bottle by the number of uses, and add laundry." },
      { name: "Add work", text: "Hourly cost × minutes / 60. Include the employer's extra costs, not only the wage." },
      { name: "Add rent and power", text: "One month's bill divided by the hours with clients, times the length of the service." },
      { name: "Set the price and test it", text: "Add what you want to have left, then the tax. After a month, check it against real numbers." },
    ],
  },
  faq: [
    { q: "Should two salons with the same owner have the same prices?", a: "For the same service, one price keeps questions away. Different prices make sense when the time, product or skill level is different, and the list says so." },
    { q: "What if the new salon is in a more expensive area?", a: "Divide the extra rent by the number of visits to see what it adds to each one. If your price can't carry it, change it in both salons on the same day, or rethink the location before you sign." },
    { q: "How much should I charge for a blow-dry?", a: "Add up your own supplies, work and rent. The example comes to €28 in costs and €40 before tax, but your numbers will be different." },
    { q: "Is a discount a good idea for a salon opening?", a: "It can bring people in, but the price then has to go back up. Hanna gives a small gift with an end date. Work out both with your own figures and compare." },
  ],
  related: ["giam-gia-50-co-loi", "loi-nhuan-mot-bo-mong", "ngay-khai-truong", "bang-gia"],
};

export default article;
