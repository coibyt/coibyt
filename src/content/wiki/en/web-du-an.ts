import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-du-an/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "real-estate-project-sales-plan-and-reservations",
  lesson: "web-du-an",
  category: "website",
  title: "Real estate project sales software: a live master plan, lot holds, deposit approval and an LED screen for launch day",
  metaTitle: "Real estate project sales software with a live master plan",
  metaDescription:
    "How the VaraaAi Estate project portal works: a live master plan, price calculator, timed lot holds, VietQR deposits, accountant approval and a launch LED screen.",
  keyword: "real estate project sales software",
  keywords: [
    "online master plan for developers",
    "lot reservation software",
    "property launch inventory system",
    "real estate sales launch LED screen",
    "plot price calculator",
  ],
  excerpt: "A walk through the Marlowe Riverside sample project: lot colours by status, filters, a discount and payment calculator, timed holds, VietQR deposits, accountant approval, the reservation slip and the LED screen.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("gio-hang-du-an-bat-dong-san-truc-tuyen", 1200, 675),
    alt: "The Marlowe Riverside inventory on a desktop with the role bar, filters and a master plan of green, yellow, red and grey lots",
  },
  takeaways: [
    "Every lot has a colour: green **Available**, yellow **On hold**, orange **Deposit pending**, red **Sold**, grey **Not released**. Everyone sees the same data.",
    "Tap a lot to see its size, price, the **Price calculator** with discounts, the deposit and the **Payment schedule**.",
    "Four roles: **Buyer**, **Sales agent**, **Accountant**, **Developer**. Buyers never see who bought a lot.",
    "Agents hold lots with a countdown. Without a receipt in time, the lot goes back on sale by itself. If two agents tap at once, only one wins.",
    "The accountant checks the receipt and taps **Confirm deposit received**. The lot turns red on every screen, including the LED screen in the hall.",
  ],
  intro: [
    "On launch day many developers still run their inventory from a spreadsheet shared in chat groups. Agents phone in to ask if a lot is free, accounting checks bank statements by hand, and two agents sometimes close the same lot. Real estate project sales software puts it all on one live master plan: everyone sees which lots are free, held or sold within seconds.",
    "This guide uses Marlowe Riverside, the sample project in [VaraaAi Estate](/estate). It is made up and its data resets every 6 hours, so try every role. Prices in the sample are in Vietnamese dong (VND); use your own. To set up your own project, read [set up a project, lots and team](lesson:web-du-an-quan-ly). If you are a brokerage selling for many owners, see the [agency website guide](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "sample-project",
      title: "The Marlowe Riverside sample",
      blocks: [
        { p: "Open the VaraaAi Estate page and tap **See the Marlowe Riverside sample**, or go to varaaai.com/estate/marlowe-riverside. The project page has a cover render, the name, a tagline, **See the inventory** and **LED screen** buttons, and the key figures: 86 hectares, 304 units, 3 zones, handover Q4 2027, developer Marlowe Land." },
        { img: { ...img("trang-du-an-marlowe-riverside-dien-thoai"), alt: "Marlowe Riverside project page on a phone, Vietnamese version, with the cover render, a sample project badge and the inventory and LED buttons", caption: "The sample project page on a phone." } },
        {
          table: {
            head: ["Zone", "Type", "Size", "Holding deposit"],
            rows: [
              ["The Oakwood", "Garden villa", "240 to 280 m²", "500 million VND"],
              ["Willow Park", "Townhouse", "120 to 160 m²", "200 million VND"],
              ["Harbor Lane", "Shophouse", "154 to 198 m²", "300 million VND"],
            ],
          },
        },
        { p: "Harbor Lane is **Not released**: the whole zone is grey and hatched, and nobody can hold a lot until the developer opens it. That is how a phased launch works." },
      ],
    },
    {
      id: "master-plan",
      title: "The master plan and the five lot statuses",
      blocks: [
        { p: "Tap **See the inventory** to jump to the **Live master plan**. Above it is a legend with the number of lots in each status:" },
        {
          table: {
            head: ["Colour", "Status", "Meaning"],
            rows: [
              ["Green", "Available", "Can be held now"],
              ["Yellow", "On hold", "An agent holds it, the timer is running"],
              ["Orange", "Deposit pending", "Receipt uploaded, waiting for accounting"],
              ["Red", "Sold", "Accounting confirmed the deposit"],
              ["Grey", "Not released", "Kept back, or the zone is not open"],
            ],
          },
        },
        { img: { ...img("so-do-phan-lo-mau-trang-thai"), alt: "Master plan on a phone, Vietnamese version, with the legend counts 102 available, 8 on hold, 2 pending, 68 sold, 124 not released and the filters", caption: "Legend, filters and the plan." } },
        { p: "The plan works like a map: pinch to zoom, drag to move, or use **Zoom in**, **Zoom out** and **Fit**. Zoomed in, lot codes appear on each lot. The page refreshes the statuses every few seconds on its own." },
        { h3: "Filters" },
        {
          ul: [
            "**Available only** fades out every lot you cannot sell.",
            "**All zones** lets you pick one zone.",
            "**Price**: under 5 bn, 5 to 8 bn, 8 to 12 bn, over 12 bn VND.",
            "**Area**: under 130 m², 130 to 200 m², over 200 m².",
            "**Facing**: North or South.",
          ],
        },
        { p: "While filtering, the bar shows how many **lots match**. When a buyer says \"I have 5 billion and want south-facing\", two taps show the answer." },
      ],
    },
    {
      id: "price-calculator",
      title: "Lot details and the price calculator",
      blocks: [
        { p: "Tap a lot and a panel slides up on a phone. It shows the zone, type, lot code, status, a **Corner lot** tag if it is one, then area, frontage and facing, the **List price** and the **Unit price** per m²." },
        { p: "The **Price calculator** has two boxes: **Pay 95% up front** (8% off in the sample) and **Buying 2 or more lots** (2% off). Tick one and the **Price after discount** and the schedule update at once." },
        { img: { ...img("bang-tinh-gia-chiet-khau-lich-thanh-toan"), alt: "Price calculator for a townhouse lot of 3.86 billion VND with two discount boxes, a 200 million deposit and a five-round payment schedule", caption: "The price calculator for a townhouse." } },
        { p: "Example: a 120 m² townhouse listed at 3.86 billion VND, no discount. The **Holding deposit** is 200 million. Round 1 is 30% fifteen days after signing, minus the deposit (958 million). Then 20% after 90 days, 20% after 180 days, 25% after 360 days, and the last 5% with the title deed. With **Pay 95% up front**, there are only two rounds: 95% after 15 days and 5% with the title deed." },
        { note: "Buyers see list prices, the calculator and the statuses. The names and phone numbers of people holding or buying lots never show to them. In the activity list a buyer only sees \"A buyer\".", kind: "info", title: "What buyers see" },
      ],
    },
    {
      id: "four-roles",
      title: "The four roles",
      blocks: [
        { p: "In the sample, the **You're viewing as** bar lets you switch roles. In a real project the role comes from the account: visitors are buyers, agents and accountants join by invite link." },
        {
          table: {
            head: ["Role", "Sees", "Can do"],
            rows: [
              ["Buyer", "List prices and statuses", "Filter, view lots, use the calculator, call the project hotline or Zalo"],
              ["Sales agent", "Buyer names in own deals", "Hold, upload receipts, cancel holds, print the slip"],
              ["Accountant", "Every deal and receipt", "Confirm or return deposits, cancel holds, print slips"],
              ["Developer", "Everything", "Open or close zones, keep lots back, adjust prices, plus all accountant tasks"],
            ],
          },
        },
        { p: "Agents get a **My deals** list with their holds and timers. Accountants and the developer get **Deposits to check**. Everyone sees **Latest activity** with times." },
      ],
    },
    {
      id: "holds",
      title: "Holding a lot: countdown and auto-release",
      blocks: [
        { p: "The agent taps a green lot and fills in the buyer: **Buyer's full name**, **Phone number**, **ID card number (optional)**, **Address (optional)**. Then the agent ticks the personal-data consent box, after asking the buyer. Until it is ticked, **Hold this lot** stays greyed out." },
        { img: { ...img("sales-giu-cho-lo-nhap-thong-tin-khach"), alt: "Hold form for a sales agent, Vietnamese version, with name, phone, ID and address fields, a consent checkbox and the hold button", caption: "Buyer details and consent before the hold." } },
        { p: "After the hold the lot turns yellow and the timer starts: 15 minutes in the sample, your own setting in your project. Without a receipt by then, the lot goes back on sale. Under 2 minutes, the timer turns red." },
        {
          ul: [
            "**Two taps in the same second**: only one wins. The other sees \"Sorry, someone held this lot just before you.\"",
            "**Same buyer twice**: if another agent already registered that phone or ID number, the hold is blocked and the other agent is named. No commission fights later.",
            "**Limit**: an agent can hold at most 3 lots at a time.",
            "**Closed zone**: no holds.",
          ],
        },
        { note: "The sample says clearly that it is test data. Do not type real buyer names or numbers when you try it.", kind: "warn", title: "Trying the demo" },
      ],
    },
    {
      id: "deposit",
      title: "Paying the deposit with VietQR",
      blocks: [
        { p: "On a held lot the agent sees **Transfer the deposit**. The VietQR code already has the deposit amount and a note with the lot code and the buyer's phone. Any Vietnamese banking app can scan it." },
        { img: { ...img("ma-vietqr-chuyen-khoan-tien-coc"), alt: "Deposit transfer box, Vietnamese version, with a VietQR code marked DEMO, 500,000,000 VND, Vietcombank and the upload receipt button", caption: "The VietQR code has the amount and the note." } },
        { p: "Once the buyer has paid, the agent taps **Upload the transfer receipt** and picks the photo. The lot turns orange, **Deposit pending**, and the timer stops. It is no longer released by itself." },
        { note: "The QR code in the sample is a DEMO account. Do not send real money. In a real project the money goes straight to the developer's bank account; VaraaAi never holds it.", kind: "warn" },
      ],
    },
    {
      id: "approval-and-slip",
      title: "Accounting approval and the reservation slip",
      blocks: [
        { p: "The accountant opens **Deposits to check**, taps a lot and sees the receipt with the agent, buyer and phone. After checking the bank statement:" },
        {
          ul: [
            "**Confirm deposit received**: the lot turns red, **Sold**, on every screen.",
            "**Money not in yet, return**: the lot goes back to yellow with a fresh hold, so the buyer can pay again.",
            "**Cancel hold**: the lot is available again and the buyer's details are removed from it.",
          ],
        },
        { img: { ...img("ke-toan-duyet-bien-lai-coc"), alt: "Accountant view, Vietnamese version, with a sample receipt of 200,000,000 VND, the confirm and return buttons and the reservation slip button", caption: "The accountant checks the receipt and approves." } },
        { p: "For held, pending or sold lots, the agent of that deal, the accountant and the developer can open the **Reservation slip (PDF)**. It lists the buyer, lot, size, facing, list price, deposit, agent, the payment schedule at list price, three terms and three signature lines. **Print / Save PDF** prints it or saves a file." },
        { img: { ...img("phieu-dat-cho-pdf"), alt: "Reservation slip for lot WP-C27 Willow Park, Vietnamese version, with buyer details, 120 m² area, list price and the print button", caption: "The slip, ready to sign at the desk." } },
      ],
    },
    {
      id: "led-screen",
      title: "The LED screen for launch events",
      blocks: [
        { p: "The **LED screen** button opens a page for the big screen in the hall: the master plan, counts of **Sold**, **Available** and **On hold**, a bar with the share sold and the latest sales. **Full screen** hides the browser bars." },
        { img: { ...img("man-hinh-led-le-mo-ban", 1200, 675), alt: "Launch LED screen for Marlowe Riverside with the master plan, 68 sold, 102 available, 10 on hold and 22 percent sold", caption: "The LED screen updates as lots sell." } },
        { p: "Each time accounting confirms a lot, the screen plays a short celebration with **Congratulations** and the lot code. Buyer names are shortened, like \"Anh N.\", so no full name shows to the crowd." },
      ],
    },
    {
      id: "personal-data",
      title: "Buyers' personal data",
      blocks: [
        { p: "Buyer details are saved only after the agent ticks the consent box, so read it to the buyer first. Each agent sees only their own buyers; accounting and the developer see all. When a hold ends or is cancelled, the buyer's name, phone, ID and address are removed from the lot." },
      ],
    },
  ],
  howTo: {
    title: "Try a whole deal in the sample project",
    lead: "About 10 minutes, no sign-in needed.",
    supplies: ["A phone or computer", "A made-up name and phone number"],
    steps: [
      { name: "Open the sample", text: "Open VaraaAi Estate, tap See the Marlowe Riverside sample, then See the inventory." },
      { name: "Filter", text: "Tap Available only, pick Willow Park and a price band." },
      { name: "Work out the price", text: "Tap a green lot and tick Pay 95% up front to see the schedule change." },
      { name: "Hold", text: "Switch to Sales agent, enter a made-up name and phone, tick consent, tap Hold this lot." },
      { name: "Upload a receipt", text: "In Transfer the deposit, upload any picture as a test receipt." },
      { name: "Approve", text: "Switch to Accountant, open Deposits to check and tap Confirm deposit received." },
      { name: "Watch the LED screen", text: "Open the LED screen in another tab to see the lot you sold." },
    ],
  },
  faq: [
    { q: "What if two agents hold the same lot at once?", a: "Only one wins. The other gets a message that someone held it first, and their plan updates." },
    { q: "What if the hold runs out before the buyer pays?", a: "The lot goes back to Available and the buyer's details are removed. The agent has to hold it again if it is still free." },
    { q: "Can buyers see who bought the lot next door?", a: "No. Buyers see only statuses and prices. The LED screen shows shortened names only." },
    { q: "Where does the deposit go?", a: "To the bank account the developer enters in the project settings. The VietQR code carries the amount and the lot code with the buyer's phone." },
    { q: "What if the accountant returns a deal by mistake?", a: "The lot goes back to On hold with a new timer. The agent uploads the receipt again and accounting approves it." },
    { q: "Are the LED screen and the slip free?", a: "No. The LED screen, VietQR and the reservation slip are Pro features. Every new project gets a 14-day Pro trial." },
  ],
  related: ["web-du-an-quan-ly", "web-moi-gioi", "web-moi-gioi-hoa-hong"],
};

export default article;
