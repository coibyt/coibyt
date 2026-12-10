import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-du-an-quan-ly/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "set-up-a-real-estate-project-lots-and-team",
  lesson: "web-du-an-quan-ly",
  category: "website",
  title: "Set up a real estate project on VaraaAi Estate: import the price list from Excel, draw the master plan, set the sales policy and invite your team",
  metaTitle: "Set up a real estate project: lots, master plan and sales team",
  metaDescription:
    "A developer's guide to VaraaAi Estate: create a project, paste the price list from Excel, draw lots on the plan, set deposits and discounts, invite agents.",
  keyword: "set up a real estate project",
  keywords: [
    "import real estate price list",
    "draw a master plan of lots",
    "manage a property sales team",
    "keep lots back from sale",
    "developer sales policy",
  ],
  excerpt: "Step by step for a real project: create it, fill in the details and the sales policy, paste the price list from Excel, draw rows of lots on the plan picture, send invite links to agents and accounting, release zone by zone.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("varaaai-estate-tao-du-an-mo-ban", 1200, 675),
    alt: "VaraaAi Estate landing page on a desktop, Vietnamese version, with the headline about one system for the whole launch day and the free trial button",
  },
  takeaways: [
    "A project name is all you need to start. Every new project gets **14 days of Pro** free, then keeps running on the Free plan without losing data.",
    "The project manager has five tabs: **Details**, **Price list**, **Master plan**, **Team**, **Plan**.",
    "Paste the price list straight from Excel in 8 columns: lot code, zone, area, frontage, depth, facing, price, corner.",
    "Draw on your own plan picture: drag across a whole row and it is split evenly into lots in code order.",
    "Agents and accountants join by **invite link**. Keeping lots back, opening zones and price changes happen on the inventory page in the Developer role.",
  ],
  intro: [
    "This guide is for developers and sales distributors who want to set up a real estate project on VaraaAi Estate, so buyers, agents and accounting share one live inventory. Everything works on a computer, and most of it on a phone too. Prices in this guide are in Vietnamese dong (VND); use your own.",
    "If you have not seen the inventory in action yet, read [real estate project sales software](lesson:web-du-an) first and try the Marlowe Riverside sample. Brokerages selling for many owners should see the [agency website guide](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "create",
      title: "Sign in and create a project",
      blocks: [
        { p: "Open [VaraaAi Estate](/estate) and tap **Start a free 14-day trial**. You land on **My projects**. Signed out, the page has only **Sign in** and **Create account**. It is your normal VaraaAi account." },
        { img: { ...img("trang-gioi-thieu-varaaai-estate"), alt: "VaraaAi Estate page on a phone, Vietnamese version, with the headline, the free trial button and the Marlowe Riverside sample button", caption: "The VaraaAi Estate landing page." } },
        { img: { ...img("dang-nhap-du-an-cua-toi"), alt: "My projects page while signed out, Vietnamese version, with a note to sign in to VaraaAi and the sign in and create account buttons", caption: "Sign in with your VaraaAi account." } },
        { p: "Signed in, the **New project** box asks only for the **Project name**. Tap **Create project** and you go straight to the manager. A new project has one zone, a 30-minute hold time and a **Pro trial** of 14 days." },
        { p: "**My projects** lists each project with its plan, trial days left, your role and the number of lots. As the developer you also get **Manage**. One account can run up to 3 unpaid projects at once." },
      ],
    },
    {
      id: "details",
      title: "Details tab: description, zones and sales policy",
      blocks: [
        { p: "**Details** is one long form with **Save** at the end. The top part is what buyers see: name, **Short tagline**, **About the project**, **Location**, **Developer**, size, handover and legal status. You type it once and the project page shows it in every language." },
        { p: "**Show the project to buyers** decides who can open the page. When off, only project members can. Keep it off while you import and draw, then switch it on." },
        { h3: "Zones" },
        { p: "Each zone has a name, a type (**Villa**, **Townhouse / land lot**, **Shophouse**) and an **On sale** box. **Add zone** adds one, up to 12. A zone that is not on sale is grey on the plan and nobody can hold its lots." },
        { h3: "Sales" },
        {
          table: {
            head: ["Field", "Meaning", "Default"],
            rows: [
              ["Hold time (minutes)", "How long an agent may hold a lot before uploading a receipt, 5 to 240", "30"],
              ["Fast payment discount (%)", "Off when the buyer pays 95% at once, 0 to 30", "0"],
              ["Multi-lot discount (%)", "Off when buying 2 or more lots, 0 to 30", "0"],
              ["Holding deposit (VND)", "Set per townhouse, villa and shophouse", "100, 200 and 150 million"],
            ],
          },
        },
        { p: "**Deposit account (VietQR)**: **Choose bank** from 20 major Vietnamese banks, then enter the **Account number** and **Account holder**. The QR code on the inventory sends the deposit straight to this account with the lot code and buyer's phone in the note." },
        { p: "**Contact for buyers**: a **Hotline** and an optional Zalo link. Buyers tapping an available lot see a call button and a Zalo button." },
        { note: "New projects use this payment schedule: 30% 15 days after signing, 30% after 90 days, 35% after 180 days, 5% with the title deed, with the deposit taken off round 1. A fast-paying buyer gets 95% and 5%. The manager has no field to change the schedule yet.", kind: "info", title: "Payment schedule" },
      ],
    },
    {
      id: "price-list",
      title: "Price list tab: import lots from Excel",
      blocks: [
        { p: "Under **Import the price list from Excel**, the column order is shown:" },
        {
          table: {
            head: ["Column", "Example", "Notes"],
            rows: [
              ["Lot code", "A01", "Required, made upper case"],
              ["Zone", "Zone A", "Zone name or key; no match goes to the first zone"],
              ["Area (m²)", "100", "Required"],
              ["Frontage (m)", "5", "Worked out if empty"],
              ["Depth (m)", "20", "Worked out from area and frontage if empty"],
              ["Facing", "South East", "Reduced to North, South, East or West"],
              ["Price", "3.2 bn", "Required"],
              ["Corner (yes/no)", "no", "yes, x or 1 for a corner lot"],
            ],
          },
        },
        { p: "In Excel, select the columns in this order (a header row is skipped), copy and paste into the box. Or use **Choose CSV file**. **Download template** gives you a CSV with two example rows." },
        {
          ul: [
            "Prices can be written as \"3.2 bn\", \"3200 m\" or the full number. A number under 1000 is read as billions.",
            "Combined facings like South East become South, as the plan uses four directions.",
            "**Preview** shows the rows and how many lots will be imported. Then tap **Import**.",
            "Rows without area or price are skipped and listed.",
            "Importing the same lot code again updates that lot instead of making a copy. Use it to change many prices before launch.",
          ],
        },
        { p: "**Lots in the project** lists every lot with zone, area, price, status and **On plan**. Tick lots and tap **Delete selected**; only available or kept-back lots can be deleted. The Free plan allows 60 lots." },
      ],
    },
    {
      id: "master-plan",
      title: "Master plan tab: draw rows of lots on your plan picture",
      blocks: [
        { p: "Import the price list first. Then in **Master plan**, tap **Upload plan picture** and choose a JPG, PNG or WebP: a photo of the drawing or an export of the PDF or CAD file. Large pictures are made smaller before upload." },
        {
          ol: [
            "On the right, pick the **First lot** of a row, for example A01.",
            "Enter **Lots in the row**, for example 12.",
            "Choose the **Row direction**: **Horizontal** or **Vertical**. For a slanted row, enter the **Tilt (°)**.",
            "Drag across the whole row on the picture, corner to corner. The row is split evenly into 12 lots in code order. Dragging right to left numbers them right to left.",
            "Wrong? Tap **Undo last row**. To take one lot off, tap it and choose **Remove from plan**.",
          ],
        },
        { p: "**Lots not on the plan** shows what is left to draw. Lots not drawn can still be sold: on the inventory they appear as code buttons under the plan. At the end of the tab, **Cover render** uploads the cover picture of the project page." },
        { note: "The **Project setup service** (from 2,000,000 VND) has VaraaAi draw the plan and import the price list for you.", kind: "tip" },
      ],
    },
    {
      id: "team",
      title: "Team tab: invite agents and accounting",
      blocks: [
        { p: "**Team** has three invite links: **Sales**, **Accountant** and **Developer**. Tap **Make link**, then **Copy**, and send it by Zalo or email." },
        { p: "The person opens the link, sees **Project invitation** with the role, signs in to VaraaAi (or creates an account) and taps **Join project**. From then on, **Team sign-in** on the project page shows them the inventory with their own rights." },
        {
          ul: [
            "Link shared too widely? Tap **New link (the old one stops working)**.",
            "An agent leaves: tap the bin next to their name in **Project team**.",
            "The Free plan allows 3 sales agents; Pro has no limit.",
          ],
        },
      ],
    },
    {
      id: "keep-back-and-prices",
      title: "Keeping lots back, releasing zones and changing prices",
      blocks: [
        { p: "These three jobs happen on the inventory page in the **Developer** role. Try them on the Marlowe Riverside sample first." },
        { p: "**Keep a lot back** for VIP buyers: tap an available lot, scroll to the end and tap **Keep lot back**. The lot turns grey, **Not released**, and agents cannot hold it. To sell it later, tap it and choose **Release this lot**." },
        { img: { ...img("khoa-lo-ngoai-giao-chu-dau-tu"), alt: "Lot panel in the Developer role, Vietnamese version, with the payment schedule, the hold form and the keep lot back button at the end", caption: "The keep-back button at the end of the lot panel." } },
        { p: "**Release by zone**: each zone has **Open sales** or **Close sales**. A closed zone turns grey; sold lots stay red." },
        { p: "**Adjust the price of unsold lots**: enter a percentage from minus 20 to plus 30 and tap **Apply**. It changes available and kept-back lots in the zone, rounded to 10 million VND. Held, pending and sold lots keep their price. Each change shows in **Latest activity**." },
        { img: { ...img("mo-khoa-phan-khu-dieu-chinh-gia"), alt: "Release by zone panel, Vietnamese version, with The Oakwood, Willow Park and Harbor Lane, open and close buttons and percentage price fields", caption: "Open or close zones and adjust prices." } },
      ],
    },
    {
      id: "plans",
      title: "Plan tab: Free and Pro",
      blocks: [
        {
          table: {
            head: ["", "Free", "Pro"],
            rows: [
              ["Price", "0 VND", "1,990,000 VND a month per project, or 19,104,000 VND a year"],
              ["Lots", "Up to 60", "Unlimited"],
              ["Sales agents", "Up to 3", "Unlimited"],
              ["Plan, holds, deposit approval", "Yes", "Yes"],
              ["VietQR, PDF slip, LED screen", "No", "Yes"],
              ["VaraaAi branding", "Yes", "No"],
            ],
          },
        },
        { img: { ...img("bang-gia-goi-mien-phi-va-pro"), alt: "VaraaAi Estate pricing on a phone, Vietnamese version, with the Free plan at 0 VND: one project, up to 60 lots, up to 3 agents", caption: "Pricing on the VaraaAi Estate page." } },
        { p: "To upgrade, open **Plan**, pick **Pay 1 month** or **Pay 1 year** and scan the QR code. The note already has the project code, and VaraaAi turns on Pro during working hours. There is also a **Launch day package** (4,990,000 VND) with on-site support, LED screen setup and an inventory check before opening." },
      ],
    },
  ],
  howTo: {
    title: "Set up a project from scratch",
    lead: "About 1 to 2 hours for a few hundred lots.",
    supplies: ["A VaraaAi account", "The price list in Excel", "A picture of the master plan", "A cover render", "The deposit bank account"],
    steps: [
      { name: "Create the project", text: "In My projects, enter the project name and tap Create project." },
      { name: "Fill in the details", text: "In Details, add the description, zones, hold time, deposits, discounts, bank account and hotline. Keep the project hidden for now. Save." },
      { name: "Import the lots", text: "In Price list, paste the 8 columns from Excel, preview and import." },
      { name: "Draw the plan", text: "In Master plan, upload the plan picture, draw each row and upload the cover." },
      { name: "Invite the team", text: "In Team, make invite links for Sales and Accountant and send them by Zalo." },
      { name: "Keep lots back", text: "On the project page, keep back the lots reserved for VIP buyers." },
      { name: "Open to buyers", text: "Switch on Show the project to buyers and share the project link." },
    ],
  },
  faq: [
    { q: "Does creating a project cost anything?", a: "No. A new project gets 14 days of Pro free. After that it runs on the Free plan and keeps its data." },
    { q: "My price list has extra columns. What now?", a: "Select only the 8 columns in order before copying, or rearrange the CSV file first." },
    { q: "How do I change the price of a few lots?", a: "Edit them in Excel and paste those rows again. The same lot code updates the existing lot." },
    { q: "I have no CAD file. Can I still draw the plan?", a: "Yes. Take a clear photo of the paper plan or a screenshot of the PDF, upload it and drag across each row." },
    { q: "Can a former agent still get in?", a: "Remove them in Team and make a new invite link so the old one stops working." },
    { q: "Do buyers see kept-back lots?", a: "Yes, in grey as Not released. Nobody can hold them until you release them." },
  ],
  related: ["web-du-an", "web-moi-gioi", "web-moi-gioi-nhap-can"],
};

export default article;
