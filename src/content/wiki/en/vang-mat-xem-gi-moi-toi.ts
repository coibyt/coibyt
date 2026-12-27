import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/vang-mat-xem-gi-moi-toi/${name}.webp`;
const shot = (name: string) => `/wiki/vang-mat-xem-gi-moi-toi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-manage-a-salon-remotely",
  lesson: "vang-mat-xem-gi-moi-toi",
  category: "salon",
  title: "How to manage a salon remotely: four things to check in ten minutes every evening",
  metaTitle: "How to manage a salon remotely: a 10-minute check",
  metaDescription:
    "How to manage a salon remotely without calling all day: tomorrow's calendar, today's cash, no-shows and one message. With a cash check and a message template.",
  keyword: "manage a salon remotely",
  keywords: ["salon end of day checklist", "cash drawer short salon", "running two salons", "salon owner not on site", "daily report from salon manager"],
  excerpt: "Two salons, one Hanna and six phone calls a day. Lina can't get anything done, so they agree on something else: no calls in the daytime and ten minutes every evening.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-vang-mat-xem-gi-moi-toi"),
    alt: "Illustration: a salon owner at home in the evening with a tablet and tea on the left, the owner standing beside a sad tech on the right",
  },
  takeaways: [
    "**No calls during the day** unless it's urgent. Ten minutes every evening.",
    "Check four things: **tomorrow's calendar, today's money, no-shows and one message** from the manager.",
    "When the cash doesn't match, **ask and don't blame**.",
    "Message a client who didn't come to **see if she's okay**.",
    "Visit each salon once a week, and go there **to listen**.",
  ],
  intro: [
    "To manage a salon remotely, many owners simply pick up the phone. Hanna has two salons and can only be in one, so she calls Lina six times a day. Lina sighs: “You keep calling. I can't get anything done.”",
    "This article goes with the video lesson “When you're not at the salon: four things to check each night” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples. The cash calculation, the list of urgent things, the message template and the two-week review are extra.",
  ],
  sections: [
    {
      id: "six-calls",
      title: "What six calls a day really cost",
      blocks: [
        { p: "Say each call takes five minutes. That's half an hour a day, and every time Lina has to stop what she's doing while a client looks on. Hanna isn't any calmer afterwards either, because “it's all fine” tells her nothing." },
        { img: { src: shot("ban-ngay-khong-goi"), w: 900, h: 980, alt: "Video frame: “Daytime: no calls. Evening: 10 minutes”", caption: "The new deal." } },
        { p: "So they agree on no calls during the day and ten minutes every evening. That only holds if both know what counts as urgent. Here's a list to start from:" },
        {
          table: {
            head: ["Call right away", "Wait until the evening"],
            rows: [
              ["Someone is hurt, fire, no power, a water leak", "A colour has run out, a dryer is noisy"],
              ["A client has swelling, pain or feels unwell after a visit", "A client didn't like the colour and it's been redone"],
              ["Someone makes the team feel unsafe", "Two techs want to swap shifts next week"],
              ["The salon can't open", "Ideas about prices, packages or decoration"],
            ],
          },
        },
        { p: "In an emergency the team calls the emergency number first and the owner second. Write down what Lina can decide on her own as well. There's a table for that in [first time as manager](lesson:lan-dau-lam-quan-ly)." },
      ],
    },
    {
      id: "four-checks",
      title: "The four checks",
      blocks: [
        { h3: "1. Tomorrow's calendar" },
        { img: { src: shot("lich-ngay-mai"), w: 900, h: 980, alt: "Video frame “Tomorrow's calendar”: which times are open?", caption: "Tomorrow comes first, because you can still change it." } },
        { p: "Which times are open, and who has no clients yet? In VaraaAi each [branch](lesson:chi-nhanh) has its own [calendar](lesson:lich-hen) with a column per person, so you look at one salon and then switch to the other. If there are gaps, ask Lina to message a few regulars who have agreed to hear from you." },
        { h3: "2. Today's money" },
        { p: "Does the cash drawer match the records? The person who closes does the counting, and you look at the result. The sum is always the same:" },
        {
          table: {
            head: ["Line", "Example"],
            rows: [
              ["Change in the drawer this morning", "€100"],
              ["Plus cash from clients, from the records", "+ €320"],
              ["Minus cash paid out, with receipts", "− €15"],
              ["Should be in the drawer", "€405"],
              ["Counted", "€400"],
              ["Difference", "€5 short"],
            ],
          },
        },
        { p: "Check card payments against the terminal separately." },
        { h3: "3. Who didn't show up?" },
        { p: "Ask if they're okay, and don't blame them. “Hi Julia, we missed you today. Is everything all right? Tell me when it suits you and I'll find you a new time.” For people who often don't come, see [deposits](lesson:dat-coc-giu-lich)." },
        { h3: "4. One message from Lina" },
        { img: { src: shot("mot-tin-cua-linh"), w: 900, h: 980, alt: "Video frame “One message from Lina”: “All good. One order to sign tomorrow.”", caption: "One message in place of six calls." } },
        { p: "The question is always the same: “Did anything happen today that needs me?” On a quiet day, “all good” is a full answer. Hanna just needs to get it." },
      ],
    },
    {
      id: "tuesday-evening",
      title: "Hanna's Tuesday evening",
      blocks: [
        { img: { src: shot("bang-toi-thu-ba"), w: 900, h: 980, alt: "Video frame “Tuesday evening”: tomorrow's calendar 3 hours open, message your regulars; cash drawer €5 short, compare with the records; no-shows 1 client, ask if they're okay; marked as an example", caption: "The whole evening in three rows." } },
        { p: "Three open hours tomorrow, the cash is five euros short, and one client didn't show up. This is how the ten minutes could go:" },
        {
          table: {
            head: ["Minute", "What she sees", "What she does", "What she leaves alone"],
            rows: [
              ["1–4", "3 hours open tomorrow", "Asks Lina to message regulars", "No panic discount"],
              ["5–7", "€5 short", "Asks Lina and Emma to think back", "No guessing who took it"],
              ["8", "One no-show", "Asks the salon to check in with her", "No messages late at night"],
              ["9–10", "An order to sign", "“I'll sign it before ten”", "No list of extra questions"],
            ],
          },
        },
        { p: "Then the tablet goes away. Anything that needs a longer talk waits for the weekly visit." },
      ],
    },
    {
      id: "cash-difference",
      title: "When the cash doesn't match",
      blocks: [
        { p: "Hanna asks about the five euros and doesn't blame anyone. It turns out that Emma gave the wrong change. If the first question had been “who took it?”, Emma would keep quiet the next time." },
        { p: "Look for the mistake in this order: count again, check the morning's change, look for a purchase nobody wrote down, look for a card payment marked as cash, and only then think about wrong change." },
        { note: "“The drawer is five euros short today. Can you think of anything we didn't write down, or change that went wrong? It's all right, I'd just like to find it.”", kind: "tip", title: "How to ask" },
        { p: "Don't take a shortfall out of anyone's pay on your own decision. What an employer may do here depends on the country, so check first. Write down a small one-off difference and move on. If it keeps happening, change the routine: two people count the morning's change, each shift closes its own cash, and change is counted out loud." },
        { p: "It's quicker to find when each tech reports a payment right after the client. In VaraaAi's [revenue by staff member](lesson:doanh-thu-nhan-vien), the amount reported is next to the amount due for every appointment." },
      ],
    },
    {
      id: "weekly-visit",
      title: "Visit once a week, and listen",
      blocks: [
        { p: "A screen shows numbers and no faces. Once a week Hanna visits each salon. She doesn't walk around with a clipboard. She sits down and asks: what wore you out this week, what do clients complain about, what do you need from me?" },
        { p: "After two weeks, look at all fourteen evenings together. One bad evening means little. The same thing five times is worth a talk:" },
        {
          table: {
            head: ["What keeps coming up", "Possible reason", "Try"],
            rows: [
              ["Empty every Wednesday morning", "Clients aren't used to that time", "Other shifts, or a [slow-hour package](lesson:combo-van-co-loi)"],
              ["Cash is off on the same shift", "Closing the till isn't clear", "A [one-page guide](lesson:quy-trinh-mot-trang) for closing"],
              ["More and more no-shows", "People forget", "Check your reminders and deposits"],
              ["Lina needs a decision every night", "She can't decide enough herself", "Give her one more thing to decide"],
            ],
          },
        },
        { p: "Weekly figures have their own place on Monday morning: [five numbers to check every week](lesson:nam-con-so-moi-tuan). If you want to go away for several days, read [how to take a week off](lesson:nghi-mot-tuan-tiem-van-chay)." },
      ],
    },
  ],
  howTo: {
    title: "Swap the phone calls for ten minutes",
    id: "start-this-week",
    after: "weekly-visit",
    steps: [
      { name: "Make a deal with your manager", text: "Pick a fixed time after closing and write down what counts as urgent." },
      { name: "Agree on the message", text: "Four lines: cash matches or not, who didn't come, what I sorted out, what I need from you." },
      { name: "Check your access", text: "Make sure you can open both calendars and the revenue on your phone." },
      { name: "Keep to it for a week", text: "When you want to call, write the question down. By evening, many will have been answered." },
      { name: "Ask how it went", text: "At the end of the week, ask your manager what's better and what's missing." },
    ],
  },
  faq: [
    { q: "What should a salon owner check every day when she isn't there?", a: "Tomorrow's open times, whether the cash matches the records, who didn't show up, and one message from the manager. It takes about ten minutes." },
    { q: "What do I do when the cash drawer is short?", a: "Count again, check the morning's change, missing receipts and payments marked the wrong way. Ask calmly. Don't deduct it from pay on your own decision, since the rules differ by country." },
    { q: "What if something serious happens during the day?", a: "Agree on a list in advance. Injuries, fire, a client with swelling or pain, or a salon that can't open mean an immediate call." },
    { q: "How often should an owner visit each salon?", a: "Hanna visits each one once a week. A new salon may need more. Tell people when you're coming so that they have time to talk." },
  ],
  related: ["lan-dau-lam-quan-ly", "nam-con-so-moi-tuan", "nghi-mot-tuan-tiem-van-chay", "doanh-thu-nhan-vien"],
};

export default article;
