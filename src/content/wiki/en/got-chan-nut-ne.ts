import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/got-chan-nut-ne/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "cracked-heels",
  lesson: "got-chan-nut-ne",
  category: "tips",
  title: "Cracked heels in winter: nightly home care plus a regular salon pedicure",
  metaTitle: "Cracked heels: home care plus a salon spa pedicure",
  metaDescription:
    "Cracked heels in winter: rich cream and cotton socks every night, a regular spa pedicure for thick skin, why not to use a razor, when to see a professional.",
  keyword: "cracked heels",
  keywords: ["dry cracked heels in winter", "how to soften cracked heels at home", "foot cream and socks overnight", "can I shave my heels with a razor", "how often to get a pedicure", "when to see a professional about cracked heels"],
  excerpt: "Dry, cracked heels soften fastest when you combine two things: a few minutes of care every night and a spa pedicure at the salon now and then. Plus two things to avoid and when to see a professional.",
  published: "2026-12-11",
  updated: "2026-12-11",
  hero: {
    src: img("thoa-kem-duong-got-chan-o-nha-buoi-toi"),
    alt: "A woman in knitwear sitting on a sofa applies a thick layer of white cream to her heel, with a pair of white cotton socks draped over the armrest behind her",
  },
  takeaways: [
    "**At home, every night:** rich cream on your heels, then cotton socks overnight.",
    "**At the salon, regularly,** for example once a month: thick skin is filed safely, followed by a mask and a massage.",
    "**Don't shave your heels with a razor:** it can cause cuts and deeper cracks.",
    "**Don't skip moisturiser** after the heels have been done, or they dry out again fast.",
    "Cracks that are **deep, painful, bleeding, swollen or red** need a foot care professional (in Finland a jalkahoitaja) or a doctor.",
  ],
  intro: [
    "Cracked heels turn up every winter for a lot of people: the skin goes hard and dry, small splits appear around the rim of the heel, and the rough edges catch on your socks. Most people pick one approach, either looking after their feet at home or booking a pedicure once in a while. The two actually do different jobs, and together they work best.",
    "This article follows the lesson “Cracked heels: home care plus a spa pedicure at the salon” from the course “Moja Beauty: choosing styles, safety and hand & foot care” at VaraaAi Academy, short videos from the Moja Beauty salon in Helsinki. By the end you will know what to do each evening, what the salon does for your heels, two things to avoid, and which signs mean it is time to see a professional.",
  ],
  sections: [
    {
      id: "why-heels-crack",
      title: "Why heels crack in winter",
      blocks: [
        { p: "Your heels take your full weight with every step, so the skin there is thicker than anywhere else. While it has enough moisture, that thick skin stays supple. Once it dries out, it turns stiff. Each time you put your foot down the heel spreads a little, and stiff skin cannot stretch with it, so it splits at the edge." },
        { p: "Winter dries the skin faster: closed shoes all day and heated, dry air indoors. The thicker the dry layer gets, the more easily it cracks. That is why heel care has two parts: keeping the skin moisturised every day, and thinning the thick layer safely from time to time." },
      ],
    },
    {
      id: "home-and-salon",
      title: "Home care and the salon: each does its own job",
      blocks: [
        {
          table: {
            head: ["", "At home", "At the salon"],
            rows: [
              ["How often", "Every night", "Regularly, e.g. monthly"],
              ["What", "Rich cream, cotton socks overnight", "Thick skin filed, mask, massage"],
              ["Don't", "Shave heels with a razor", "Skip moisturiser afterwards"],
            ],
          },
        },
        { p: "Home care is the moisturising part: a small job, done daily. The salon handles the thick skin, which needs the right tools and a practised hand, so it is done every few weeks. Cream alone struggles to get through a thick layer of hard skin, and a salon visit alone does not last if the heels get no cream afterwards." },
        { img: { src: img("dua-lop-da-day-o-got-chan-tai-tiem"), alt: "A technician in black nitrile gloves holds a client's ankle and files the heel with a metal foot file, the foot resting on a towel-covered footrest in a bright salon", caption: "At the salon, the thick skin on the heel is filed down gradually and safely." } },
      ],
    },
    {
      id: "what-the-salon-does",
      title: "What a spa pedicure does for your heels",
      blocks: [
        { p: "A spa pedicure usually starts with a foot soak to soften the skin. The technician then files the thick skin on the heels with a foot file, a little at a time, and stops once the surface is smooth. The goal is not baby-soft heels but removing the excess hard skin that keeps pulling the rim apart." },
        { p: "Next comes a moisturising mask and a massage. The mask helps the freshly smoothed skin hold on to moisture, and the massage relaxes your feet. The full breakdown of a 60-minute treatment is in [winter pedicure](lesson:pedicure-mua-dong)." },
        { img: { src: img("massage-kem-duong-vao-got-chan-mem"), alt: "A hand in a pale glove rubs cream into a client's soft, glowing heel as the foot rests on a white towel" } },
        { p: "How often? The lesson suggests going regularly, for example once a month. If your heels are very dry, the technician may suggest a different rhythm after seeing them." },
      ],
    },
    {
      id: "what-not-to-do",
      title: "Two things not to do",
      blocks: [
        { h3: "Shaving your heels with a razor" },
        { p: "A razor cuts quickly and it is hard to tell how deep you have gone. One slip and the skin is cut, and that thin or broken patch can crack more deeply than before. If you want to do something yourself at home, use a foot file only, lightly, on dry skin." },
        { h3: "Skipping moisturiser afterwards" },
        { p: "After filing, the newly exposed skin is thinner and loses moisture quickly. Without cream, the heels are rough again within days. Cream straight after, and then every night, is what keeps the result." },
        { note: "Don't pick or pull at flaps of dry skin either. Pulling them off can take healthy skin with them and leave the area sore.", kind: "tip" },
      ],
    },
    {
      id: "when-to-see-a-professional",
      title: "When to see a professional",
      blocks: [
        { p: "A salon spa pedicure is for heels that are dry, rough or slightly cracked on otherwise healthy skin. Some signs mean it is no longer a beauty matter:" },
        {
          ul: [
            "Cracks that are deep or hurt when you walk.",
            "Cracks that bleed.",
            "Swelling or redness around a crack.",
          ],
        },
        { note: "If you notice any of these, see a foot care professional, in Finland a jalkahoitaja (a regulated health care profession), or a doctor. If you have diabetes or poor circulation in your feet, ask a professional before caring for your feet at home, filing included.", kind: "warn", title: "A job for a professional" },
        { p: "If your heels show these signs when you arrive for a pedicure, an experienced technician will suggest you see a professional first rather than carry on. That is the right call, because a beauty salon does not treat medical conditions." },
      ],
    },
    {
      id: "booking",
      title: "Booking a spa pedicure",
      blocks: [
        { p: "Moja Beauty offers a 60-minute spa pedicure (Spa-jalkahoito) at its Kamppi, Hakaniemi and Sörnäinen salons in Helsinki. You can [book with Moja Beauty](/b/moja-beauty) on VaraaAi: pick the service, pick a time, done. To keep your hands and nails from drying out in the cold as well, read [winter nail and lash care](lesson:mi-mong-mua-dong)." },
      ],
    },
  ],
  howTo: {
    title: "Nightly care for cracked heels at home",
    id: "nightly-heel-care",
    lead: "Five minutes before bed, every night.",
    supplies: ["A rich foot cream", "A pair of clean cotton socks", "A towel"],
    steps: [
      { name: "Dry your feet", text: "After a shower or a foot wash, dry your feet thoroughly, between the toes too." },
      { name: "Apply a rich cream to the heels", text: "Use enough rich cream to cover the heels and especially the rim, where cracks usually start. A thick cream stays on the skin longer than a light lotion." },
      { name: "Rub it in", text: "Massage gently in small circles around the heel and sole for about a minute. No need to scrub." },
      { name: "Cotton socks overnight", text: "Put on clean cotton socks and go to bed. The socks keep the cream on your skin rather than on the sheets, and keep your feet warm all night.", image: { src: img("di-tat-cotton-qua-dem-sau-khi-thoa-kem"), alt: "Feet in white ribbed cotton socks on a cream knitted blanket next to a tube of foot cream, in warm bedside lamp light" } },
    ],
    after: "home-and-salon",
  },
  faq: [
    {
      q: "Why do my heels crack in winter?",
      a: "Heel skin is thick and carries your weight. Closed shoes and dry, heated air dry it out, the thick layer turns stiff, and when the heel spreads as you walk, the stiff skin splits at the edge.",
    },
    {
      q: "How do I care for cracked heels at home?",
      a: "Every evening, dry your feet, apply a rich cream to your heels, rub it in and wear cotton socks overnight. Doing it every night matters more than an expensive cream.",
    },
    {
      q: "Can I shave my heels with a razor?",
      a: "No. A razor can easily cut the skin and make cracks deeper. At home, use only a foot file with a light hand, and leave thick hard skin to a salon technician.",
    },
    {
      q: "How often should I get a spa pedicure for dry heels?",
      a: "Regularly, for example once a month, with nightly care at home in between. Your technician may suggest a different rhythm depending on your heels.",
    },
    {
      q: "When should I see a professional about cracked heels?",
      a: "When the cracks are deep, painful, bleeding, swollen or red. Then see a foot care professional (in Finland a jalkahoitaja) or a doctor rather than booking a pedicure.",
    },
    {
      q: "I have diabetes. How should I look after my heels?",
      a: "Ask a foot care professional or your doctor before caring for your feet at home, including filing your heels, and tell the salon when you book a pedicure.",
    },
  ],
  related: ["pedicure-mua-dong", "mi-mong-mua-dong", "dau-duong-vien-mong", "spa-tay-chan-hieu-dung"],
};

export default article;
