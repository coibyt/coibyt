import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-3-thang-khong-toi/${name}.webp`;
const shot = (name: string) => `/wiki/khach-3-thang-khong-toi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "win-back-salon-clients-message",
  lesson: "khach-3-thang-khong-toi",
  category: "salon",
  title: "Win back salon clients: a short message that is easy to answer",
  metaTitle: "Win back salon clients: what to write after 3 months",
  metaDescription:
    "Win back salon clients who haven't been in for three months. Who to write to first, the three parts of a good message, templates to copy and when to stop.",
  keyword: "win back salon clients",
  keywords: ["message to clients you haven't seen", "lapsed salon clients", "we miss you message salon", "salon client reactivation text", "how to get old clients back"],
  excerpt: "A client who has been away for three months may just be busy. A message with her name, one exact time and an easy way out beats a discount blast.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-khach-3-thang-khong-toi"),
    alt: "Illustration of a salon owner: on the left she sits at a desk going through her client list, on the right she writes a message on her phone",
  },
  takeaways: [
    "Three months away doesn't prove she has left. She may have **got busy and forgotten**.",
    "Filter your list, then **write to the ten people you know best**.",
    "A good message has three parts: **a name and a memory, one exact time, an easy way to say no**.",
    "No reply? **One message is enough.**",
    "Write only to clients who agreed to messages, and stop at once when someone asks.",
  ],
  intro: [
    "Most owners know they could win back salon clients with a message, and most keep putting it off. What do you say after three months without sounding desperate? So the message either never gets written, or it becomes “50 percent off!” sent to everyone.",
    "This article goes with the video lesson “Gone for three months: what do you write?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, Lina and Laura are illustrative characters and the figures are examples. The templates and the way to count results are extra.",
  ],
  sections: [
    {
      id: "gone-or-just-busy",
      title: "Gone for good, or just busy?",
      blocks: [
        { p: "Hanna opens her client list. Laura hasn't been in for three months. Lina shrugs: “She's probably found another salon.” Maybe. Or maybe she got busy and forgot: a new baby, a new shift, a month away. After that long, some people even feel a little embarrassed to call." },
        { p: "You can't tell from the list. A friendly message can. If she simply forgot, you've made it easy to return. If something bothered her, she has a chance to say so." },
        { note: "Check how the last visit went. If her nails lifted or she left unhappy, ask about that first and don't invite her to anything yet. See [when nails lift: whose fault is it](lesson:mong-bong-loi-tai-ai).", kind: "tip", title: "Look at the last visit" },
      ],
    },
    {
      id: "pick-ten-people",
      title: "Filter the list, then pick ten people",
      blocks: [
        { p: "Thirty people haven't been in for a while. Hanna picks the ten she knows best, because those are the ones she can write something real to." },
        { img: { src: shot("loc-so-khach"), w: 900, h: 980, alt: "Video frame “Client list”: not seen for over 3 months, 30 people; write first to the best regulars, 10 people; marked as an example", caption: "Thirty on the list, ten messages to begin with." } },
        {
          ol: [
            "Start with clients who came often and left happy.",
            "Keep those you or a tech can remember something about.",
            "Keep only clients who agreed to get messages from you.",
            "Take out anyone who has moved away, asked you to stop or already has a booking.",
          ],
        },
        { p: "In VaraaAi, the [customer book](lesson:khach-hang) has a “Haven't been back” group, and each client's page shows past visits and your private note. On paper, go back four months and cross out everyone who has been in since." },
        { note: "Giving you a phone number for a booking isn't the same as agreeing to invitations. Consent and privacy rules differ by country. In the EU, look at GDPR and the e-privacy rules. Write only to people who said yes, and always offer a way to opt out.", kind: "warn", title: "Consent comes first" },
      ],
    },
    {
      id: "three-parts",
      title: "The three parts of a good message",
      blocks: [
        { p: "“50 percent off!” is the one not to send. It looks like a mass message, and it makes regulars wonder why they've been paying full price. What it does to your till is covered in [does a 50% discount pay off](lesson:giam-gia-50-co-loi)." },
        { h3: "1. A name and a memory" },
        { img: { src: shot("goi-ten-nho-chuyen"), w: 900, h: 980, alt: "Video frame “A name and a memory”: Hanna's message says Hi Laura, is the baby sleeping now?", caption: "A line that could only be for one person." } },
        { p: "“Hi Laura, is the baby sleeping now?” You couldn't send that to anyone else, so Laura knows it's meant for her. Mention only things she told you herself and was happy to talk about. Leave illness, money and family trouble out of it." },
        { h3: "2. One exact time" },
        { img: { src: shot("moi-mot-gio-cu-the"), w: 900, h: 980, alt: "Video frame “One exact time”: Hanna's message says I have Wednesday at 10 open", caption: "All she has to answer is yes or no." } },
        { p: "“I have Wednesday at 10 open” is easier to answer than “come by whenever you like”. Choose a time close to her old habit, and make sure it really is free." },
        { h3: "3. An easy way to say no" },
        { p: "“If you're busy, another time.” That line takes the pressure off, and people who don't feel cornered are more willing to write back, even when the answer is no." },
        { p: "Put together: “Hi Laura, is the baby sleeping now? I have Wednesday at 10 open if you'd like your nails done. If you're busy, another time. Hanna from the salon.”" },
      ],
    },
    {
      id: "templates",
      title: "Templates for different clients",
      blocks: [
        { p: "Change the name, the detail and the time. If your first line would work for anybody, write it again." },
        {
          table: {
            head: ["Who", "What you could write"],
            rows: [
              ["She always picks the same shade", "“Hi Anna, I've just got a milky pink that looks like your usual one. Thursday at 2 is free if you'd like to try it. No worries if not.”"],
              ["She has a favourite tech", "“Hi Maria, Lina was asking about you. She's free on Friday at 9. Shall I keep it for you? Another time is fine too.”"],
              ["She mentioned an event", "“Hi Sara, isn't your sister's wedding this month? I can hold a time before it. If you're all set, have a wonderful day.”"],
              ["Her last visit went badly", "“Hi Emma, I still feel bad that your set lifted so soon. How were your nails afterwards? I'd like to hear, if you have a minute.”"],
              ["She replies that she's busy", "“Of course. Just write to me when it suits you.”"],
              ["She has found another salon", "“Thanks for telling me. If there's something we could have done better, I'd be glad to know. You're always welcome.”"],
            ],
          },
        },
        { p: "Send them one at a time, in working hours, from the salon's own number. Ten messages at three minutes each is half an hour. For a whole group, [email](lesson:email-marketing) is the better tool. Keep handwritten messages for the people you know." },
      ],
    },
    {
      id: "count-and-stop",
      title: "Count the replies, and know when to stop",
      blocks: [
        { img: { src: shot("nhan-muoi-nguoi-bon-nguoi-hen"), w: 900, h: 980, alt: "Video frame “10 messages”: 6 replied within 2 days, 4 booked again the same month, marked as an example", caption: "What happened in the story. Yours will differ." } },
        { p: "In the example, ten messages bring six replies and four bookings. At €50 a set, that's €200. You might get two bookings, or none. Write down three numbers each time: sent, replied, booked." },
        { p: "If she doesn't reply, let it go. No “did you see my message?” and no weekly reminders. Add a line to her notes, such as “Wrote 14 Dec, no reply”, so nobody else in the team writes as well. She may still come back in six months, as long as you haven't annoyed her." },
        { p: "It's less work to keep the list short in the first place. Offering the next visit at the till, as in [why new clients don't come back](lesson:khach-moi-khong-quay-lai), takes one question." },
      ],
    },
  ],
  howTo: {
    title: "One quiet morning, ten messages",
    id: "ten-messages",
    after: "count-and-stop",
    lead: "Once a month is plenty.",
    steps: [
      { name: "Filter", text: "Find clients who haven't been in for over three months and have nothing booked." },
      { name: "Pick ten", text: "The ones you know best, who left happy and agreed to messages. Ask your techs what they remember." },
      { name: "List free times", text: "Write down ten times that are really open this week and next, one for each person." },
      { name: "Write each message", text: "Name and memory, one time, an easy no. Read it aloud before you send it." },
      { name: "Note the result", text: "Who replied, who booked, who asked you to stop. Leave the rest alone." },
    ],
  },
  faq: [
    { q: "How long should I wait before contacting a client?", a: "The video uses three months. Go by her own rhythm: if she used to come every three weeks, you could ask how she is after eight." },
    { q: "Should I offer a discount to bring her back?", a: "Not in the first message. Someone who forgot or got busy didn't leave because of the price. If you want to give something, art on one nail costs you far less than half a set." },
    { q: "Can I send a second message if she doesn't reply?", a: "No, one is enough. Note the date so that nobody else on the team writes to her either." },
    { q: "Do I need permission to message old clients?", a: "Write only to clients who agreed to receive messages. The details differ by country, so check the rules where you work. When someone asks you to stop, take her off the list that day." },
  ],
  related: ["khach-hang", "khach-moi-khong-quay-lai", "email-marketing", "giam-gia-50-co-loi"],
};

export default article;
