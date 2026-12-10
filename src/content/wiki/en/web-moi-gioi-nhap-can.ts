import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi-nhap-can/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "real-estate-listing-management-on-your-phone",
  lesson: "web-moi-gioi-nhap-can",
  category: "website",
  title: "Adding listings and managing a brokerage's stock on your phone: photos, titles, holds, reviews and owner calls",
  metaTitle: "Real estate listing management on your phone",
  metaDescription:
    "Add a listing at the owner's home by phone: photos, GPS, title and consignment form, a 3-month hold, duplicate checks and owner call reminders.",
  keyword: "real estate listing management",
  keywords: [
    "add a property listing on a phone",
    "real estate inventory software",
    "duplicate listing check for agents",
    "listing hold for the agent who brought it in",
    "hide the owner's phone number",
    "listing bonus for real estate agents",
  ],
  excerpt: "Agents add listings right at the owner's home, managers approve them and pay a bonus, and the system reminds agents to call owners again and hides listings nobody has checked for a long time.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("nha-pho-4-tang-trong-hem-xe-hoi", 1200, 675),
    alt: "A newly built 4-storey townhouse on a car lane, with a wood and glass front and green plants on both sides",
  },
  takeaways: [
    "Agents add a listing at the owner's home on their phone: **at least 5 photos of the home**, a GPS location, **photos of both sides of the title** and the **consignment form** signed by the owner.",
    "The agent who brings in a listing gets a **3-month hold** on it (changeable per listing) and can **extend the hold** themselves.",
    "The system **flags duplicates** when the owner's phone number, the title number or the address match another listing.",
    "When a manager taps **Approve & publish**, the agent who brought in the home earns a **100,000 VND bonus** per listing. The director can change the amount.",
    "After **7 days** without a call to the owner, the listing shows **Call again**. After **30 days** with no call, it hides itself from the website.",
  ],
  intro: [
    "The stock of homes is a brokerage's biggest asset. Yet in many offices it is scattered across each agent's phone: photos in Zalo, owners' numbers in their contacts, old prices in an Excel file. When an agent leaves, the firm loses that stock too. The real estate listing management part of VaraaAi's brokerage website template keeps every home in one place, with a person responsible for it, a full history, and reminders when a listing is forgotten.",
    "This guide follows the path of one home: from the moment an agent sits down at the owner's house, to a manager approving it, to it going live on the website, then being checked with regular calls. The screenshots come from the [An Cu Realty](/estate/agency/an-cu-realty) demo.",
  ],
  sections: [
    {
      id: "nhap-can-moi",
      title: "Add a new home right at the owner's house",
      blocks: [
        { p: "In the Staff area, tap the **Add home** tab. The top of the page shows the bonus for each approved listing. The agent fills in the form from top to bottom:" },
        {
          ul: [
            "**Listing for**: Buy or Rent. **Type**: Townhouse or Apartment.",
            "**Headline**, for example “4-storey townhouse on a car lane”.",
            "**House no. / floor, Street, Ward, District**. Tap **“Use my location”** to pin the location by GPS while standing at the home.",
            "Area, floors, bedrooms, bathrooms, facing, frontage, lane or road, and papers.",
          ],
        },
        { img: { ...img("moi-gioi-form-nhap-can"), alt: "The Add a new home form with Buy or Rent and Townhouse or Apartment buttons, the headline field, the address fields and the Use my location button", caption: "The top part of the form for adding a home." } },
        { p: "The lower part covers the price and the owner's details:" },
        {
          ul: [
            "**Asking price (VND)** and **Owner's lowest price**. Only staff see the lowest price. Clients never see it.",
            "**Fee the owner pays** (as a percentage).",
            "**Hold (months)**, 3 by default.",
            "**Owner's name** and **Owner's phone**.",
            "A **Description** of the home.",
          ],
        },
      ],
    },
    {
      id: "anh-so-ky-gui",
      title: "Photos of the home, the title and the consignment form",
      blocks: [
        { p: "At the end of the form there are three photo buttons. Each one opens the phone's camera, or lets you pick photos you already have:" },
        {
          table: {
            head: ["Button", "What it needs", "Who sees it"],
            rows: [
              ["Take / pick photos", "At least 5, at most 15 photos", "Clients on the website and staff"],
              ["Photograph both sides of the title", "Up to 4 photos", "Only the agent who brought it in and managers"],
              ["Photograph the signed consignment form", "Up to 2 photos", "Only the agent who brought it in and managers"],
            ],
          },
        },
        { img: { ...img("moi-gioi-anh-nhap-can"), alt: "The lower part of the add home form with asking price, lowest price, fee, a 3-month hold, owner details, description and three buttons for photos of the home, title and consignment form", caption: "Price, owner details and the three photo buttons." } },
        { p: "Photos are made smaller before they are sent, so they go through even on a weak signal. Photos of the title and the consignment form never appear on the client website. Tap **“Send for review”** and the home gets a code, for example AC121, and waits with the status **Pending**." },
        { note: "Take photos of the home in daylight and cover the front, living room, kitchen, bedrooms, bathroom and the view. Listings with enough clear photos get approved faster, and clients on the website ask about them more.", kind: "tip", title: "Good photos get approved faster" },
      ],
    },
    {
      id: "kiem-tra-trung",
      title: "Checking for duplicate listings",
      blocks: [
        { p: "Two agents bringing in the same home happens often, and it usually leads to arguments about commission. When a home is sent, the system compares it with the stock on three things: **the owner's phone number**, **the title number** and **the address**. Phone numbers are matched whether they are written with spaces or not." },
        { p: "If it matches a home already in stock, the new listing carries the warning **“May be the same home as AC101. A manager will check when reviewing.”** The manager opens both listings and compares them before deciding to approve or return it. The firm should agree on a rule for duplicates from the start, for example that the home whose consignment form was signed first is the one that stays." },
      ],
    },
    {
      id: "duyet-can",
      title: "Approving listings and the listing bonus",
      blocks: [
        { p: "Team leaders and the director see the **Review** tab. Each waiting home shows its code, the agent who brought it in, the time it was sent, the headline, price, area, district, papers, and the photos of the home placed before the photos of the title." },
        { img: { ...img("moi-gioi-duyet-can"), alt: "The Review tab with two waiting homes, AC118 and AC119, each with photos, price, area, an approve and publish button with a 100,000 VND bonus and a return button", caption: "A manager reviews a listing, with the bonus shown right on the button." } },
        {
          ul: [
            "**“Approve & publish (+100,000 VND)”**: the home goes live on the website with the status **For sale**, and a bonus is recorded for the agent who brought it in.",
            "**“Return”**: the manager writes the reason, for example “no kitchen photo”. The home moves to **Returned** and does not go on the website. The agent adds it again with complete details.",
          ],
        },
        { p: "Listing bonuses add up in the **Commission** tab. The director taps **“Pay bonus”** once the money has been paid. The bonus per listing is set by the director in **Settings**, 100,000 VND by default." },
      ],
    },
    {
      id: "giu-can",
      title: "Holding a listing: whoever brings in a home earns the intake share",
      blocks: [
        { p: "The agent who brings in a home holds it for the period entered when adding it, 3 months by default. If the home sells during that time, the **Brought in** share of the commission is theirs, no matter who makes the sale. The home's page in the Staff area shows the **Held until** date." },
        { p: "When the hold is nearly over, the agent taps **“Extend hold”** and chooses the number of months. If it runs out without being extended, the home shows **Hold expired** so managers know and can give it to someone else to look after. The director changes the default hold for new listings in **Settings**." },
      ],
    },
    {
      id: "kho-hang-goi-chu",
      title: "The stock, calling owners and call-again reminders",
      blocks: [
        { p: "The **Stock** tab has a search box for code, street and district, and two filters, **All** and **Mine**. Each home shows its status, code, price, district, the agent who brought it in, the last call to the owner and the owner." },
        { img: { ...img("moi-gioi-kho-hang"), alt: "The stock list with a search box, the All and Mine filters, three homes with For sale or Pending status and the owner's number partly hidden", caption: "Other agents see the owner's number partly hidden." } },
        { p: "**The owner's number is partly hidden** from agents who did not bring in the home, for example 0123 ••• 120. They tap **“Call owner”**: the system records who called and when, then opens the call. The agent who brought in the home and managers see the full number, along with the lowest price, the fee, the title number, the title photos and the consignment form." },
        { img: { ...img("moi-gioi-goi-chu-nha"), alt: "The staff section on the page of listing AC101 with the agent who brought it in, the hold date, the last owner call, the lowest price and the Call owner, Change price and Extend hold buttons", caption: "The staff section on the page of one home." } },
        { note: "When the call opens, the agent's phone still shows the owner's number. To hide the number completely you need a virtual phone line service as well. The call button today tells you who contacted the owner and when.", kind: "warn", title: "Partly hidden is not fully hidden" },
        { p: "After each call, tap **“Called, still for sale”**, **“Change price”**, add a **note after the call**, or **“Change status”** (Negotiating, Deposit paid, Sold, Paused). Everything is recorded in the home's **History**." },
        { p: "If nobody has called the owner for **7 days**, the home appears under **“Owners to call again”** on the **Today** tab of the agent who brought it in. If nobody calls for **30 days**, the home moves to **Needs check** and hides itself from the website, so clients do not call about a home that has already sold. Call the owner again and tap “Called, still for sale”, and the home goes back on the website." },
        { img: { ...img("moi-gioi-viec-hom-nay"), alt: "An agent's Today tab with 104 million VND commission this month, one new lead waiting for a call and listing AC106 needing a call to the owner after 9 days", caption: "The Today tab gathers leads waiting for a call and owners to call again." } },
      ],
    },
  ],
  howTo: {
    title: "Add one home from start to going live on the website",
    supplies: ["A phone with a camera and GPS", "The title and the consignment form signed by the owner"],
    steps: [
      { name: "Open Add home", text: "In the Staff area, tap the Add home tab." },
      { name: "Fill in the home's details", text: "Choose Buy or Rent, the type, the headline and the address, tap Use my location, then fill in the area and the number of rooms." },
      { name: "Fill in the price and owner", text: "Asking price, lowest price, the fee, the hold period, and the owner's name and number." },
      { name: "Take photos", text: "At least 5 photos of the home, both sides of the title and the consignment form." },
      { name: "Send for review", text: "Tap Send for review. The home gets a code and waits for a manager." },
      { name: "A manager approves it", text: "The team leader or director taps Approve & publish. The home goes live and the agent who brought it in earns the bonus." },
    ],
  },
  faq: [
    { q: "Can clients see the title photos?", a: "No. The title photos, consignment form, lowest price and the owner's number are only visible to the agent who brought in the home and to managers." },
    { q: "What happens if two agents add the same home?", a: "The system flags it as a possible duplicate by the owner's number, title number or address. A manager looks at it and decides when reviewing." },
    { q: "Who can change a home's price?", a: "The agent who brought it in and managers. Every price change is recorded in the home's history." },
    { q: "Is a home that hides itself lost?", a: "No. It is only hidden from the client website. Call the owner again and tap “Called, still for sale” and it shows again." },
    { q: "Can I add a home without a signal?", a: "You need a connection when you tap Send for review. Photos are made smaller, so they send quickly even on a weak signal." },
    { q: "Where do I change the number of days before a home is hidden?", a: "The director goes to Settings, to the field “Hide a listing if the owner wasn't called for (days)”." },
  ],
  related: ["web-moi-gioi", "web-moi-gioi-hoa-hong"],
};

export default article;
