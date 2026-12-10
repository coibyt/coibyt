import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "en",
  slug: "real-estate-agency-website",
  lesson: "web-moi-gioi",
  category: "website",
  title: "A real estate agency website: pages for buyers, a listing stock, lead sharing and commission in one system",
  metaTitle: "Free real estate agency website with listing stock",
  metaDescription:
    "VaraaAi's real estate agency website template: clients search homes and book viewings, while staff add listings, share leads and track commission.",
  keyword: "real estate agency website",
  keywords: [
    "real estate brokerage software",
    "website for townhouse and apartment listings",
    "real estate listing management",
    "lead distribution for real estate agents",
    "real estate commission tracking",
    "free real estate website template",
  ],
  excerpt: "One website for people who want to buy or rent, and one workspace for the director, team leaders and sales agents. This guide covers both sides and how to set up your own firm.",
  published: "2026-12-10",
  updated: "2026-12-10",
  hero: {
    ...img("chuyen-vien-moi-gioi-dan-khach-xem-can-ho", 1200, 675),
    alt: "A real estate agent showing a young couple around an apartment with large glass windows looking out over the city",
  },
  takeaways: [
    "A real estate agency website here has **two sides**: pages where clients look for a home, and a **Staff area** for managing listings, leads and money.",
    "Clients filter by **buy or rent, type of home, district, price and number of bedrooms**, look at photos and details, work out a loan and leave their number to **book a viewing**.",
    "The exact house number is **never shown publicly**. Clients only see the area until they book a viewing.",
    "There are three roles: **Director, Team leader and Sales agent**. Each one sees and does different things.",
    "The **An Cu Realty** demo has 20 sample homes, and you can try every role without signing up.",
  ],
  intro: [
    "A real estate agency website is often just a place to post listings. The stock sits in an Excel file, the leads sit in each agent's Zalo, and commission is worked out by hand at the end of the month. VaraaAi's brokerage website template puts all of that in one place: clients look at homes on the website, while staff add listings, call owners, follow up leads and check their commission on their phones.",
    "This guide shows the whole system through the An Cu Realty demo, a made-up brokerage in Ho Chi Minh City. Two more guides go deeper into [adding listings and managing stock](lesson:web-moi-gioi-nhap-can) and [lead sharing and commission](lesson:web-moi-gioi-hoa-hong).",
  ],
  sections: [
    {
      id: "xem-ban-demo",
      title: "Look at the An Cu Realty demo",
      blocks: [
        { p: "Go to the [Website](/website) page, open the **Services & Education** group and choose **Real Estate Agencies**. The An Cu Realty template card has three buttons: **“View site”** opens the pages for clients, **“Try the back office”** opens the Staff area, and **“Use this template”** creates your own firm." },
        { img: { ...img("the-mau-moi-gioi"), alt: "The An Cu Realty template card in the website library with a picture of the home page and the buttons to view the site, try the back office and use the template", caption: "The brokerage template card in the website library." } },
        { p: "You can also open the demo directly at [varaaai.com/estate/agency/an-cu-realty](/estate/agency/an-cu-realty). A yellow strip at the top reminds you that this is a sample site: the names and phone numbers are not real, and the data resets every 6 hours. Feel free to try every button." },
      ],
    },
    {
      id: "trang-cho-khach",
      title: "The client side: searching for townhouses and apartments",
      blocks: [
        { p: "The home page opens with a large photo, the firm's headline and a search box. Clients choose **Buy** or **Rent**, then filter by:" },
        {
          ul: [
            "**Type**: townhouse or apartment.",
            "**District**: the districts where the firm has listings.",
            "**Price**: ranges of sale price or monthly rent.",
            "**Bedrooms**.",
          ],
        },
        { img: { ...img("web-moi-gioi-trang-chu"), alt: "The home page of the An Cu Realty brokerage site with a city photo, a headline about townhouses and apartments with checked papers, and a Buy or Rent search box", caption: "The home page has a search box right at the top." } },
        { p: "When they tap **“Search”**, clients see a list of matching homes. Each card has a photo, the price, a status such as **For sale**, the type, district, listing code, area, and the number of bedrooms, bathrooms and floors. Below the search box are **Featured homes**, **Just listed** and the reasons to buy through the firm." },
        { img: { ...img("web-moi-gioi-tim-can"), alt: "Search results showing 2 matching homes, each with a townhouse photo, a price of 9.8 bn and 23.5 bn VND, a listing code, the area and the number of rooms", caption: "Search results: photo, price, listing code and the main details." } },
      ],
    },
    {
      id: "trang-tung-can",
      title: "The page for each home: photos, details, a loan calculator and booking a viewing",
      blocks: [
        { p: "When clients tap a home, they see swipeable photos, the listing code, the headline, the street and district, the price, and then a table of details: area, floors, bedrooms, bathrooms, facing, frontage, lane or road, and the **papers** (own pink book, shared title, sale contract, mortgaged)." },
        { img: { ...img("web-moi-gioi-chi-tiet-can"), alt: "The detail page of listing AC101, a 4-storey townhouse on a car lane, with photos, a price of 9.8 bn VND, 72 square metres and the Call now and Book a viewing buttons", caption: "The page for one home: photos, price, details, and two buttons that stay at the bottom of the screen." } },
        { p: "The exact house number is not shown. Clients only see the street, ward, district and a map of the area. That way clients cannot go straight to the owner and skip the firm." },
        { p: "Further down there is a **loan calculator**: clients slide the loan percentage, the number of years and the interest rate to see the first monthly payment. At the bottom of the page is the **Book a viewing** form: clients leave their name and phone number, and the request goes straight to an agent together with the code of the home they were looking at." },
        { img: { ...img("web-moi-gioi-hen-xem-nha"), alt: "The loan calculator showing a first monthly payment of about 82.9 million VND and the Book a viewing form with name, phone and needs fields and a send button", caption: "The loan calculator and the form for booking a viewing." } },
        { note: "The **“Call now”** button calls the firm's hotline, not the owner's number. Every client goes through the firm.", kind: "info" },
      ],
    },
    {
      id: "khu-vuc-nhan-vien",
      title: "The Staff area and the three roles",
      blocks: [
        { p: "At the bottom of the home page there is a **Staff area** link. In the demo you pick one of six people to see the system the way they see it. In a real firm, each staff member signs in with their own VaraaAi account." },
        { img: { ...img("web-moi-gioi-chon-vai-tro"), alt: "The Try as screen listing director Tran Minh Quan, team leader Le Thu Ha and four sales agents who either bring in listings or sell to buyers", caption: "The demo: pick a person to try their role." } },
        {
          table: {
            head: ["Role", "What they can do"],
            rows: [
              ["Director", "Approve listings, close deals, pay commission, change the split and bonuses, add staff or deactivate them"],
              ["Team leader", "Approve new listings, reassign leads, see the team's whole stock"],
              ["Sales agent", "Add new listings, call owners, follow up the leads they are given, see their own commission"],
            ],
          },
        },
        { p: "The Staff area has these tabs: **Today** (things to do now), **Stock**, **Add home**, **Review** (for managers), **Leads**, **Commission** and **Settings** (for the director)." },
      ],
    },
    {
      id: "tao-cong-ty",
      title: "Create a real estate agency website for your own firm",
      blocks: [
        {
          ol: [
            "Sign in or create a VaraaAi account.",
            "In the website library, on the An Cu Realty card, tap **“Use this template”**.",
            "Enter the **Firm / office name**, **Hotline** and **City**, then tap **“Create site”**.",
            "You are taken into the Staff area as the **Director**. The website for clients already has its own address based on your firm's name.",
            "Go to **Settings**, add staff and send them an invite link on Zalo. How to do this is in the guide to [lead sharing and commission](lesson:web-moi-gioi-hoa-hong).",
            "Your staff start [adding their first listing](lesson:web-moi-gioi-nhap-can) right on their phones.",
          ],
        },
        { p: "The website is free to use. New firms get a 30-day Pro trial, and the top of the Staff area shows how many days are left. Each account can create one firm." },
        { note: "Add a few real homes and approve them before you send the website link to clients. An empty website makes clients lose trust.", kind: "tip", title: "Have listings before you advertise" },
      ],
    },
  ],
  howTo: {
    title: "Try the whole system on the demo in 10 minutes",
    steps: [
      { name: "Open the client side", text: "Go to varaaai.com/estate/agency/an-cu-realty, choose Buy and Townhouse, then tap Search." },
      { name: "Book a viewing of one home", text: "Open listing AC101, scroll down to the Book a viewing form and enter a test name and phone number." },
      { name: "Go into the Staff area", text: "Tap Staff area at the bottom of the page and choose a Sales agent." },
      { name: "Find the lead you just left", text: "On the Today or Leads tab, the request you just sent has already been given to an agent." },
      { name: "Switch to Director", text: "Tap Switch role, choose the Director and look at the Commission and Settings tabs." },
    ],
  },
  faq: [
    { q: "Does the brokerage website cost anything?", a: "The website is free to use. New firms get a 30-day Pro trial." },
    { q: "Can clients see the owner's phone number?", a: "No. Clients only see the firm's hotline and the area of the home, not the exact house number or the owner's number." },
    { q: "Can I list homes for rent?", a: "Yes. Each listing is set to Buy or Rent. Homes for rent show the monthly rent." },
    { q: "How many staff can a firm have?", a: "The director can add as many staff as needed and put them in teams with a team leader." },
    { q: "Can other people see the demo data?", a: "The demo is a shared, made-up firm. Anyone can try it and the data resets after 6 hours. The firm you create is yours alone." },
    { q: "Is the website available in three languages?", a: "Yes. Clients and staff switch between Vietnamese, English and Finnish with the button at the top." },
  ],
  related: ["web-moi-gioi-nhap-can", "web-moi-gioi-hoa-hong", "web-chon-mau"],
};

export default article;
