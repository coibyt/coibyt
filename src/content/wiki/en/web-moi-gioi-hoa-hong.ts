import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi-hoa-hong/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "real-estate-commission-split-and-lead-sharing",
  lesson: "web-moi-gioi-hoa-hong",
  category: "website",
  title: "Sharing leads and splitting real estate commission automatically: lead rotation, deals, split rates and staff",
  metaTitle: "Real estate commission split and lead sharing",
  metaDescription:
    "Share leads among agents in turn, pass them on after 15 minutes without a call, create deals, split real estate commission 20/40/5/35 and invite staff.",
  keyword: "real estate commission split",
  keywords: [
    "lead distribution for real estate agents",
    "how to split brokerage commission",
    "real estate lead management",
    "commission for listing agent and selling agent",
    "managing real estate agency staff",
  ],
  excerpt: "Clients who leave their number are shared among agents in turn, and passed on if nobody calls within 15 minutes. Once a deal closes, the commission is split automatically between the agent who brought in the home, the seller, the team leader and the firm.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("van-phong-cong-ty-moi-gioi-bat-dong-san", 1200, 675),
    alt: "A real estate agency office with staff working at computers and glass windows looking out at tall buildings",
  },
  takeaways: [
    "Clients who leave their number on the website are **shared in turn** among the agents who are working.",
    "If nobody taps call within **15 minutes**, the lead **passes on** to the next person.",
    "When a deal closes, a manager creates a **deal**. The fee the firm receives is split **20% to the agent who brought in the home, 40% to the seller, 5% to the team leader and 35% to the firm**.",
    "Commission goes through three statuses: **Deposit · pending**, **Earned** and **Paid**. Each agent sees only their own share.",
    "The director changes the split, bonuses, the time before a lead passes on, and adds staff in **Settings**.",
  ],
  intro: [
    "The two things that cause the most friction in a brokerage office are sharing leads and the real estate commission split. A client who fills in the website form and never gets a call back is a lost client. If leads only go to a few people, the others leave. And when commission is worked out by hand, someone always has questions at the end of the month. VaraaAi's brokerage website template handles both with clear rules that everyone can see.",
    "This guide goes through the **Leads**, **Commission** and **Settings** tabs in the Staff area. The screenshots come from the [An Cu Realty](/estate/agency/an-cu-realty/team) demo. If you have not seen the overview yet, read the guide to the [real estate agency website](lesson:web-moi-gioi) first.",
  ],
  sections: [
    {
      id: "chia-khach",
      title: "Leads are shared among agents in turn",
      blocks: [
        { p: "When a client sends the **Book a viewing** form on the website, the system picks who gets the lead at once: among the sales agents and team leaders who are working, the one who has **gone longest without a lead** gets it. It keeps going in turn, so leads are shared evenly without anyone having to hand them out." },
        { p: "The agent sees the lead on the **Today** tab under **New leads to call**, and on the **Leads** tab. Each lead has a name, a phone number, a source (Web, Facebook, Zalo, Referral, Walk-in), the home the client is interested in and what they need." },
        { img: { ...img("moi-gioi-khach-duoc-chia"), alt: "The Leads tab with My leads and All leads, a web lead named Ms My interested in listing AC110, marked Not called, with Call lead, Change status and Give to buttons", caption: "Each lead has a source, the home they want, the agent in charge and a call button." } },
        { p: "The agent taps **“Call lead”** to open the call. From that moment the lead belongs to that agent. After the call, they tap **“Change status”**: Called, Viewed, Won or Lost." },
        { p: "For clients who come from Facebook, Zalo, a referral or a walk-in visit to the office, the agent taps **“+ Add lead”** to enter them by hand. That way every client is in the system, not just in one person's phone." },
      ],
    },
    {
      id: "chuyen-sau-15-phut",
      title: "No call after 15 minutes: the lead passes to someone else",
      blocks: [
        { p: "People looking for a home often ask several agencies at once, and the one who calls back first is usually chosen. So every new lead shows a line saying **how many minutes are left before it goes to someone else**. If 15 minutes pass and the agent has not tapped “Call lead”, the lead passes automatically to the next person in the list." },
        { p: "Team leaders and the director see **All leads**, and can give a lead to someone else at any time with the **“Give to”** button, for example when an agent is on leave." },
        { note: "Agents should turn on notifications and keep the Staff area on their phone's home screen. 15 minutes go by very fast when you are showing another client around a home.", kind: "tip", title: "Do not let your leads pass on" },
        { p: "The director changes the number of minutes in **Settings**, in the field **“Pass a lead on if not called after (min)”**." },
      ],
    },
    {
      id: "tao-giao-dich",
      title: "Closing a sale and creating a deal",
      blocks: [
        { p: "When the client pays a deposit, the team leader or director opens the home in the Staff area and taps **“Close a deal”**. They fill in:" },
        {
          ul: [
            "**Sale price (VND)**. The fee to the firm is worked out automatically as the sale price times the fee percentage the owner agreed to pay, entered when the home was added.",
            "**Sold by**: the agent who showed the home and closed the sale.",
            "**Buyer's name**, and **From lead** if the buyer came from the Leads tab.",
          ],
        },
        { p: "Tap **“Create deal”**. The system works out each person's share at once, records the deal with the status **Deposit · pending**, and moves the home to **Deposit paid** so nobody brings other clients to see it." },
      ],
    },
    {
      id: "chia-hoa-hong",
      title: "How the real estate commission split works: 20/40/5/35",
      blocks: [
        { p: "The fee the firm receives is split into four shares at the rates the director sets. By default:" },
        {
          table: {
            head: ["Share", "Rate", "Example: a 9.5 bn VND home, a 190 million VND fee"],
            rows: [
              ["Agent who brought in the home", "20%", "38 million VND"],
              ["Agent who sold it", "40%", "76 million VND"],
              ["The seller's team leader", "5%", "9.5 million VND"],
              ["The firm", "35%", "66.5 million VND"],
            ],
          },
        },
        { p: "If one person both brought in the home and sold it, they get both shares. If the team has no team leader, the team leader's share goes to the firm." },
        { img: { ...img("moi-gioi-hoa-hong"), alt: "The director's Commission tab with 210 million VND pending, 312 million VND earned, nothing paid yet and deal AC103 split between the agent who brought it in, the seller, the team leader and the firm", caption: "The director sees every deal and each person's share." } },
        { p: "A deal goes through three statuses, and the director taps to move it along:" },
        {
          ol: [
            "**Deposit · pending**: the client has paid a deposit, the money has not come in yet.",
            "**Earned**: tap **“Notarised & fee received”** once the firm has received its fee.",
            "**Paid**: tap **“Paid to staff”** once the commission has been paid out.",
          ],
        },
        { p: "Each agent only sees **My commission**: totals for Pending, Earned and Paid, and each deal they have a share in. The **Today** tab shows their total commission this month and **This month's ranking** by listings brought in and deals closed." },
        { img: { ...img("moi-gioi-hoa-hong-nhan-vien"), alt: "An agent's My commission tab with 125 million VND earned and deal AC109 with the seller's share of 124.8 million VND highlighted in bold", caption: "Agents see their own share highlighted in bold." } },
      ],
    },
    {
      id: "cai-dat",
      title: "Commission settings and rules",
      blocks: [
        { p: "Only the director sees the **Settings** tab. It contains:" },
        {
          ul: [
            "**Commission split (% of the firm's fee)**: four percentage fields. They must add up to 100%.",
            "**Bonus per approved listing (VND)**, 100,000 by default.",
            "**Default hold (months)**, 3 by default.",
            "**Pass a lead on if not called after (min)**, 15 by default.",
            "**Hide a listing if the owner wasn't called for (days)**, 30 by default.",
          ],
        },
        { img: { ...img("moi-gioi-cai-dat-hoa-hong"), alt: "Commission and rules settings with four split fields of 20, 40, 5 and 35 percent adding up to 100 percent, a bonus of 100000 per listing and a 3-month hold", caption: "The director sets the split and the rules." } },
        { note: "A new split only applies to deals created after you save. Older deals keep the amounts already worked out, so nobody's commission changes after a sale has closed.", kind: "info" },
      ],
    },
    {
      id: "them-nhan-vien",
      title: "Adding staff with an invite link",
      blocks: [
        { p: "At the bottom of the **Settings** tab is the **Staff** list. The director taps **“Add staff”** and enters the person's name, phone number, role (Director, Team leader, Sales agent) and team." },
        { img: { ...img("moi-gioi-them-nhan-vien"), alt: "The staff list with the Add staff button, director Tran Minh Quan, team leader Le Thu Ha and sales agent Pham Van Tai with a Deactivate button", caption: "The staff list in Settings." } },
        { p: "The system creates a personal **invite link**. Tap **“Copy”** and send it on Zalo. The person signs in to VaraaAi, opens the link and taps **“Join”** to get into the Staff area. Each link works only once. The list shows clearly who has **Joined** and who has **Not joined**." },
        { p: "When someone leaves, tap **“Deactivate”**. They can no longer get in and receive no new leads, but the homes they added and their deal history stay with the firm. Tap **“Reactivate”** if they come back." },
      ],
    },
  ],
  howTo: {
    title: "Set up a new firm in 10 minutes",
    steps: [
      { name: "Open Settings", text: "Sign in as the director and tap the Settings tab." },
      { name: "Set the split", text: "Enter the percentages for the agent who brings in the home, the seller, the team leader and the firm so that they add up to 100%." },
      { name: "Set the rules", text: "The bonus per listing, the hold period, the minutes before a lead passes on and the days before a listing is hidden. Tap Save." },
      { name: "Add staff", text: "Tap Add staff and enter the name, phone number, role and team." },
      { name: "Send invite links", text: "Tap Copy and send the link to each person on Zalo." },
      { name: "Check it works", text: "Wait until the list shows Joined, then send a test viewing request on the website to see the lead being shared." },
    ],
  },
  faq: [
    { q: "Is the 20/40/5/35 split required?", a: "No. It is the default. The director changes it in Settings, as long as the total is 100%." },
    { q: "Who can create a deal?", a: "Team leaders and the director. Only the director moves a deal to Earned and Paid." },
    { q: "Can agents see other people's commission?", a: "No. Agents only see deals they have a share in. The director sees all of them." },
    { q: "Does the director get leads?", a: "No. Leads are only shared among sales agents and team leaders who are working." },
    { q: "What if a staff member loses their invite link?", a: "The director copies the link again from the staff list, as long as the person has not joined yet." },
    { q: "Do leads that an agent adds by hand pass on after 15 minutes?", a: "A lead an agent adds by hand belongs to that agent. They still need to tap “Call lead” within 15 minutes, or the lead passes on just like a web lead. Leads added by a manager are shared in turn." },
  ],
  related: ["web-moi-gioi", "web-moi-gioi-nhap-can"],
};

export default article;
