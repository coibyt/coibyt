import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/pedicure-mua-dong/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "winter-pedicure",
  lesson: "pedicure-mua-dong",
  category: "tips",
  title: "Winter pedicure: what happens in a 60-minute foot treatment and why your feet need it",
  metaTitle: "Winter pedicure: the 5 steps of a 60-minute treatment",
  metaDescription:
    "Why heels get dry and rough in winter, the five steps of a 60-minute winter pedicure, why hard skin is filed gently, not shaved, and how to care at home.",
  keyword: "winter pedicure",
  keywords: ["dry heels in winter", "what happens in a pedicure", "pedicure steps", "60 minute spa pedicure", "foot care in winter", "moisturise feet overnight"],
  excerpt: "Closed shoes all day and dry, heated air indoors: winter is when heels get roughest. Here are the five steps of a one-hour pedicure and the small habit that keeps feet soft at home.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("doi-chan-son-mong-do-ben-tat-len-mua-dong"),
    alt: "A pair of bare feet with berry-red toenail polish resting on a white towel, next to chunky knitted wool socks and a lit candle on a wooden bench",
  },
  takeaways: [
    "In winter your feet spend all day in closed shoes and the air indoors is dry, so **heels get dry and rough more easily than in summer**.",
    "A pedicure of about **60 minutes** has five steps: soak, scrub, smooth heels, nails and moisturising.",
    "The step that matters most in winter is the **heels**: dry skin is filed gently, never too deep.",
    "At home, **cream your feet every night and put on socks** to keep the heels soft until your next visit.",
  ],
  intro: [
    "A winter pedicure is easy to skip. Your feet are in socks and boots for months and nobody sees them. Yet this is exactly when heels dry out fastest: closed shoes all day, cold air outside and heated, dry air inside. The skin turns rough, catches on your socks and can start to split at the edges.",
    "This article follows the lesson “Winter pedicure: why your feet need care in the cold” from the course “Moja Beauty: choosing styles, safety and hand & foot care” at VaraaAi Academy, short videos from the Moja Beauty salon in Helsinki. By the end you will know what happens in a one-hour pedicure, what each step is for, and what to do at home between appointments.",
  ],
  sections: [
    {
      id: "why-feet-dry-in-winter",
      title: "Why feet get dry and rough in winter",
      blocks: [
        { p: "The skin on the soles is thick, carries your whole weight with every step and has none of the oil glands your face has. How moist it stays depends a lot on its surroundings, and in winter those surroundings are much drier." },
        {
          ul: [
            "**Closed shoes all day:** feet get warm and damp inside boots, then dry out once the boots come off indoors.",
            "**Indoor heating:** the air warms up but gains no moisture, so skin loses water faster.",
            "**Out of sight:** with your feet in socks all season, the dry layer on the heels builds up without you noticing.",
          ],
        },
        { p: "Dry heel skin is stiff and not very elastic, so as it thickens it tends to crack at the rim. A pedicure in the cold months takes that dry layer down before it becomes a problem." },
      ],
    },
    {
      id: "what-happens-in-60-minutes",
      title: "What happens in a 60-minute pedicure",
      blocks: [
        { p: "The lesson breaks a pedicure of about an hour into five steps. The times are approximate; if your heels are very dry, more of the hour may go to step three." },
        {
          table: {
            head: ["Step", "What happens", "About"],
            rows: [
              ["1. Foot soak", "Warm water softens the skin and warms the feet", "10 min"],
              ["2. Scrub", "Tops of the feet and ankles", "10 min"],
              ["3. Smooth heels", "Dry skin filed gently, never too deep", "15 min"],
              ["4. Nails", "Trimmed, shaped, cuticles tidied", "15 min"],
              ["5. Moisturise", "Rich cream and a massage", "10 min"],
            ],
          },
        },
        { h3: "Step 1: a warm foot soak" },
        { p: "Warm water softens the skin, especially the dry layer on the heels, which makes the later steps gentler. After a cold day it is also when your feet finally warm up and you start to relax. The water should feel comfortably warm, not hot." },
        { img: { src: img("ngam-chan-nuoc-am-trong-bon-pedicure"), alt: "Feet soaking in a white pedicure basin of warm, foamy water with orange slices floating in it and a folded white towel on the rim", caption: "Step one: warm water softens the skin before the heels are done." } },
        { h3: "Step 2: a gentle scrub for the tops of the feet and ankles" },
        { p: "The technician massages a scrub lightly over the tops of the feet and the ankles. The skin here is far thinner than on the heels, so a light hand is enough to lift dry flakes and help the cream in the last step spread evenly." },
        { h3: "Step 3: smoothing the heels, the key step in winter" },
        { p: "This is the step the lesson stresses most. The technician files the dry skin on the heels with a foot file until the surface feels smooth, and then stops. Heels do not need to look like a baby's. A moderate layer of thicker skin is natural padding that makes walking comfortable." },
        { img: { src: img("dua-nhe-da-kho-o-got-chan"), alt: "Hands in black nitrile gloves gently filing the dry skin on a client's heel with a metal foot file while the leg rests on a white towel", caption: "Dry skin is filed gently, and the filing stops once the heel is smooth." } },
        { p: "Why not take it all off? Going too deep can graze the skin and make walking sore, and the thin skin underneath dries and splits again quickly. Gentle, regular smoothing gives a better result over the whole winter." },
        { h3: "Step 4: toenails and cuticles" },
        { p: "The toenails are trimmed and filed into a neat shape, and the cuticle area is cleaned up. Tidy toenails do not press against your shoes or wear holes in your socks, which you notice quickly in winter boots." },
        { img: { src: img("dua-mong-chan-gon-gang"), alt: "A technician in black gloves holds a client's big toe and files the toenail with a nail file over a white towel" } },
        { h3: "Step 5: rich cream and a massage" },
        { p: "The pedicure ends with a rich cream massaged into the heels and soles. The cream keeps the freshly smoothed skin moisturised, and the massage relaxes your feet before they go back into winter boots." },
        { img: { src: img("thoa-kem-duong-dac-va-massage-gan-ban-chan"), alt: "A technician in black gloves massages white cream into a client's heel and sole, with a pair of grey wool socks on the wooden table beside the foot", caption: "Rich cream keeps the newly smoothed skin soft." } },
      ],
    },
    {
      id: "at-home-between-visits",
      title: "At home between pedicures",
      blocks: [
        { p: "A pedicure makes your heels soft straight away, but how long they stay that way depends on what you do at home. The lesson's advice is short: cream every night, then socks on." },
        {
          ol: [
            "In the evening, after a shower, dry your feet well, between the toes too.",
            "Apply a rich foot cream to the heels and soles and rub it in.",
            "Put on clean socks so the cream stays on your feet and not the bedding, and the heels stay moist overnight.",
          ],
        },
        { note: "Keep the foot cream on your bedside table. If you see it every night, the habit sticks far more easily.", kind: "tip", title: "Small trick" },
        { p: "If your heels have already started to crack, the article on [cracked heels](lesson:got-chan-nut-ne) explains how home care and a salon pedicure work together, and when to see a professional instead. Hands and nails dry out in the cold too; see [winter nail and lash care](lesson:mi-mong-mua-dong) and [cuticle oil](lesson:dau-duong-vien-mong)." },
      ],
    },
    {
      id: "safety",
      title: "When to ask a professional first",
      blocks: [
        { note: "If you have diabetes or poor circulation in your feet, ask a foot care professional (in Finland a jalkahoitaja, a regulated health care profession) or a doctor before caring for your feet at home, and tell the salon when you book. Cracks that are deep, painful, bleeding, swollen or red are for a foot care professional or a doctor, not for a beauty pedicure.", kind: "warn", title: "Safety first" },
        { p: "A salon pedicure is care for healthy skin and nails. In a clean salon the metal tools are sterilised and the foot basin is cleaned after every client, and you are welcome to ask about it. The technician's side of a spa pedicure is covered in [what a spa pedicure is](lesson:spa-tay-chan-hieu-dung)." },
        { p: "Moja Beauty in Helsinki offers a 60-minute spa pedicure (Spa-jalkahoito). You can [book with Moja Beauty](/b/moja-beauty) on VaraaAi: pick the service, pick a time, done." },
      ],
    },
  ],
  faq: [
    {
      q: "Do I need a pedicure in winter if my feet are always in socks?",
      a: "Yes. Closed shoes and dry, heated air are exactly why heels get drier and rougher in winter than in summer. The dry layer builds up unnoticed until the heels start to crack at the edges.",
    },
    {
      q: "What happens during a pedicure?",
      a: "A pedicure of about 60 minutes has five steps: a warm foot soak, a gentle scrub for the tops of the feet and ankles, smoothing the heels, trimming and shaping the nails and tidying the cuticles, and finally a rich cream with a massage.",
    },
    {
      q: "Should all the hard skin on my heels be removed?",
      a: "No. The dry skin should only be filed gently until the heel is smooth. Going too deep can graze the skin and make it sore, and the thin skin underneath dries and cracks again faster.",
    },
    {
      q: "How often should I get a pedicure in winter?",
      a: "Regularly, for example about once a month, with cream on your heels every night in between. Your technician can suggest a rhythm once she has seen your feet.",
    },
    {
      q: "How should I look after my feet after a pedicure?",
      a: "Every evening, dry your feet, apply a rich cream to the heels and soles and put on clean socks for the night. This small habit keeps the heels soft much longer after a salon visit.",
    },
    {
      q: "Can I have a pedicure if I have diabetes?",
      a: "Ask a foot care professional or your doctor first, and tell the salon when you book. Feet affected by diabetes or poor circulation should be looked after with advice from someone qualified.",
    },
  ],
  related: ["got-chan-nut-ne", "mi-mong-mua-dong", "dau-duong-vien-mong", "spa-tay-chan-hieu-dung"],
};

export default article;
