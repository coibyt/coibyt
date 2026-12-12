import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mong-bong-loi-tai-ai/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-salon-redo-policy-gel-peeling-after-3-days",
  lesson: "mong-bong-loi-tai-ai",
  category: "salon",
  title: "Nail salon redo policy: what to do when a client's gel peels after three days",
  metaTitle: "Nail salon redo policy: gel peeling after 3 days",
  metaDescription:
    "Gel peeling after three days and an unhappy client? A reply to send, questions to ask your tech without blame, and a nail salon redo policy you can copy.",
  keyword: "nail salon redo policy",
  keywords: ["gel peeling after 3 days", "nail salon complaint reply", "free fix within 7 days", "gel manicure guarantee", "nail tech made a mistake", "deduct pay for a redo"],
  excerpt: "A client sends a photo of peeling gel and asks “Is this how your salon works?” Three steps: the salon owns it, you ask your tech why it peeled, and you write the rule down.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: "/wiki/mong-bong-loi-tai-ai/minh-hoa-mong-bong-loi-tai-ai.webp",
    alt: "Drawing of an unhappy client holding a phone on the left and a salon owner in a maroon top with her hands folded in apology on the right",
  },
  takeaways: [
    "**The salon owns it first:** say sorry, invite the client back and fix it for free.",
    "**Don't blame the tech in front of the client, and don't cut her pay.** Next time the problem will be hidden.",
    "**Talk in private after work** and ask why it peeled, never who messed up.",
    "**Make it a written rule**, for example free fixes within 7 days, shown where clients book.",
    "Log every case with the tech, gel and lamp. Three similar cases point to a shared cause.",
  ],
  intro: [
    "A nail salon redo policy is easiest to write before you need one. In the video the need arrives on a Saturday: “My gel is already peeling.” Lina did that set three days ago. Then a photo, and the question “Is this how your salon works?”",
    "This article goes with the video lesson “Gel peeling after 3 days: who takes the blame?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative and the figures are examples. You will find a reply to send, a checklist of causes and a policy text to adapt.",
  ],
  sections: [
    {
      id: "two-mistakes",
      title: "Two mistakes owners make in the first five minutes",
      blocks: [
        { img: { src: img("tin-nhan-mong-bong-3-ngay"), alt: "Screen reading “Only 3 days” with a client's WhatsApp message: “My gel is already peeling.”", caption: "The message that starts the story.", w: 900, h: 980 } },
        { p: "**Mistake one: blaming the tech in front of the client.** You want to look strict. The client sees finger-pointing, and her nails are still peeling. The tech loses face and works nervously for the rest of the day." },
        { p: "**Mistake two: taking it out of the tech's pay.** Next time she will hide the problem or quit. Once mistakes are hidden, you can't find out that a lamp is getting weak or that a new gel doesn't suit it." },
        { note: "Whether you may deduct money for a mistake depends on the country and on the contract. Ask your accountant or the labor authority before you take anything out of anyone's pay.", kind: "warn", title: "About pay deductions" },
      ],
    },
    {
      id: "the-salon-owns-it",
      title: "Step 1: the salon takes responsibility",
      blocks: [
        { p: "The client booked with your salon and paid your salon. To her, the mistake is the salon's, not Lina's. A good reply has three parts: an apology, a free fix and a specific time. Send it the same day, even if you don't know the cause yet." },
        { note: "“I'm sorry, gel should last longer than three days. Please come back and we'll fix it for free. I have 5 pm today or 10 am tomorrow. Which is better for you?”", kind: "tip", title: "A reply to save" },
        { p: "Leave these out of the first message:" },
        {
          ul: [
            "“What did you do to them?” You need to ask, but gently and when she is in the chair.",
            "The tech's name.",
            "A long explanation of gels and lamps.",
            "“Drop by sometime.” Without a time it sounds like a brush-off.",
          ],
        },
        { p: "Put the cost in proportion. At the course's example price of €50, a client who comes once a month spends €600 a year. Fixing a few nails is small next to that." },
      ],
    },
    {
      id: "ask-why-it-peeled",
      title: "Step 2: ask your tech why it peeled",
      blocks: [
        { p: "Wait until the last client has left, then sit down together. “Who messed up?” makes people defend themselves. “Why did it peel?” gets them looking for the answer with you." },
        { img: { src: img("dung-hoi-ai-sai"), alt: "Talk in private: don't ask “Who messed up?”, ask “Why did it peel?”", caption: "One question closes the conversation, the other opens it.", w: 900, h: 980 } },
        { p: "The video names two common suspects: gel that was not fully cured, and a client who does a lot of housework. They need completely different fixes." },
        { img: { src: img("hai-nguyen-nhan-bong-gel"), alt: "Why did it peel? Gel not fully cured: check the lamp and curing time. Lots of housework: suggest wearing gloves", caption: "Each cause has its own prevention.", w: 900, h: 980 } },
        {
          table: {
            head: ["What you see", "Possible cause", "What to do"],
            rows: [
              ["A whole sheet lifts, soft or sticky underneath", "Gel not fully cured", "Check lamp and curing time, apply thinner coats"],
              ["Lifting starts at the cuticle", "Gel on the skin, or dust and oil left on the nail", "Leave a tiny gap, clean the nail before base coat"],
              ["Lifting starts at the tip", "Free edge not sealed, or nails used as tools", "Cap the edge, remind the client"],
              ["A few nails on the dominant hand", "Dishes, laundry, cleaning products", "Suggest gloves for housework"],
              ["Several clients of several techs", "Weak lamp, new batch, gel and lamp that don't match", "Test the lamp, read the maker's instructions, pause the batch"],
            ],
          },
        },
        { p: "For the client's side, share [5 habits that make gel lift](lesson:5-thoi-quen-gel-bong). If she mentions itching, redness or blisters around the nails, don't put new gel on. Stop, suggest she sees a doctor and read up on [gel allergy](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "write-the-policy",
      title: "Step 3: write the redo policy down",
      blocks: [
        { p: "Without a rule, loud clients get a free fix and quiet ones disappear. Hanna's example rule is a free fix within 7 days, shown right when the client books." },
        { img: { src: img("quy-dinh-bao-hanh-7-ngay"), alt: "Make it a rule: 7-day free fix, shown at booking, free, marked as an example policy", caption: "An example policy. Choose the number of days that suits your services.", w: 900, h: 980 } },
        { note: "“If your gel lifts or peels within 7 days, send us a photo and we'll fix it for free. Nails broken by a knock or by picking are repaired at our per-nail price. After 7 days, normal repair prices apply.”", kind: "info", title: "Policy text to adapt" },
        { p: "Put it where people read before they book: in the short description on your [service menu](lesson:dich-vu) and next to your [cancellation policy](lesson:thanh-toan-chinh-sach). Clients read it first and feel safe. Techs know it too, so they aren't afraid to tell you when something goes wrong." },
        { p: "Agree with the team who does the fix and how that time is paid, otherwise people will avoid returning clients. Your promise also sits alongside consumer law, which varies by country. Check the local rules before you write anything like “no refunds”." },
      ],
    },
  ],
  howTo: {
    title: "From the message to a fixed set: five steps",
    id: "handle-a-peeling-complaint",
    after: "write-the-policy",
    lead: "The client is taken care of first, the cause is found second.",
    steps: [
      { name: "Reply the same day", text: "Apologize, offer the free fix and give two times to choose from." },
      { name: "Look before you repair", text: "Check where the lifting starts, take a photo and ask kindly about housework or knocks in the last few days." },
      { name: "Fix it and check the rest", text: "Repair the lifted nails and look over the other fingers. Remind her about gloves and not picking." },
      { name: "Talk to the tech after work", text: "Show the photo, ask why it peeled, and check the lamp, curing time and nail prep together." },
      { name: "Write it down and follow up", text: "Note the date, tech, gel and cause. A week later, ask the client how the nails are holding." },
    ],
  },
  faq: [
    { q: "Is gel peeling after three days the salon's fault?", a: "It can be, for example when the gel was not fully cured. Housework without gloves can cause it too. At three days, fix it first and look for the reason afterwards." },
    { q: "How long should a nail salon guarantee gel?", a: "The video uses 7 days as an example. Choose what fits your services and experience, and make sure clients see it before they book." },
    { q: "Should the tech pay for the redo?", a: "Better not. Techs who lose money over mistakes start hiding them or leave. The legal side differs by country and contract, so check with an accountant or the labor authority." },
    { q: "What if the client wants a refund instead?", a: "Invite her to let you look at the nails and fix them. If she declines, go by your written policy and your local consumer rules, and answer politely and in writing." },
    { q: "What if the same tech keeps getting redos?", a: "Read your notes before you draw conclusions. The same gel, lamp or nail type may be the link. If it is technique, do a practice set together and review again after a few weeks." },
  ],
  related: ["khach-chi-tin-chu-tiem", "tang-gia-lam-nail", "tra-loi-danh-gia-1-sao", "thanh-toan-chinh-sach"],
};

export default article;
