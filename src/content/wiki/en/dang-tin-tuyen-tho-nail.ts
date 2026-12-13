import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dang-tin-tuyen-tho-nail/${name}.webp`;
const shot = (name: string) => `/wiki/dang-tin-tuyen-tho-nail/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "nail-tech-job-ad",
  lesson: "dang-tin-tuyen-tho-nail",
  category: "salon",
  title: "How to write a nail tech job ad that people actually answer",
  metaTitle: "Nail tech job ad: 4 things to include, with a template",
  metaDescription:
    "Nobody answering your nail tech job ad? State the pay, the hours, the work and what the salon is like. Includes a template to copy and first-reply messages.",
  keyword: "nail tech job ad",
  keywords: ["nail tech job description", "how to hire nail techs", "nail tech wanted ad example", "salon job ad template", "where to find nail techs"],
  excerpt: "“Good pay, call if interested” got zero calls in a week. With the pay, hours, work and a real photo in the ad, three people got in touch.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-dang-tin-tuyen-tho-nail"),
    alt: "Illustration: a salon owner in a maroon top looks worried at her phone on the left, a young applicant with a yellow headband holds a folder on the right",
  },
  takeaways: [
    "Replace “good pay” with a range, **from and to**, and say how it's worked out.",
    "Give start time, finish time and the fixed days off.",
    "List the actual work, and say whether beginners can apply.",
    "Add **one real photo** of the salon and the name of the person to call.",
    "Send the ad to your own team first. Every tech has friends in the trade.",
  ],
  intro: [
    "Most owners write a nail tech job ad at the worst possible moment: the calendar is full, the phone is ringing, and one quick line has to do. A few days later the ad has some views and no messages.",
    "This article goes with the video lesson “Nail tech job ad: the 4 things techs want to know” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, Lina and Ella are illustrative characters and the pay figures are examples. The template and the reply messages are extra, for you to copy.",
  ],
  sections: [
    {
      id: "why-nobody-calls",
      title: "Why “good pay” gets no calls",
      blocks: [
        { p: "Hanna is fully booked and short of staff. She posts: “Nail tech wanted, good pay. Call if you're interested.” A week later, nobody has called. Lina, who works for her, reads the ad and asks, “Good pay. How much is that?”" },
        { img: { src: shot("tin-tuyen-cu"), w: 900, h: 980, alt: "Video frame of the first job ad: “Nail tech wanted, good pay. Call if you're interested.”", caption: "Hanna's first ad leaves every question open." } },
        { p: "Anyone reading the ad has the same question. Many of them already have a job and are scrolling on a lunch break. To learn the pay they would have to phone a stranger, perhaps with their current boss in the room. It's easier to scroll on, and you never find out they were there." },
      ],
    },
    {
      id: "four-things",
      title: "The four things a tech wants to know",
      blocks: [
        { h3: "1. Pay: from, to, and how it's worked out" },
        { p: "Hanna writes “€2,300 to €2,700 a month, salary plus commission”. A range tells a tech roughly where she would land. The method tells her what moves her up." },
        { img: { src: shot("muc-luong-trong-tin"), w: 900, h: 980, alt: "Video frame on pay: €2,300 to €2,700 a month, salary plus commission, marked as an example", caption: "One range and one method fit on a single line." } },
        { p: "Check that your range is real before you print it. Say the salary is €2,100 and commission is 10% of the tech's own sales. With €2,000 of sales she earns 2,100 + 200 = €2,300. With €6,000 she earns 2,100 + 600 = €2,700. If a new tech at your salon is unlikely to reach the top figure in the first year, say so at the interview. Still choosing a pay model? Read [salary, commission or chair rental](lesson:luong-an-chia-thue-ghe)." },
        { h3: "2. Hours: start, finish, days off" },
        { p: "“9 to 5, Sunday and Monday off.” A parent can tell from that line whether the job is possible. If you stay late before holidays, put it in the ad too." },
        { h3: "3. The work: what, and for whom" },
        { p: "Gel, extensions or feet? Name the two or three main services. If you can train someone, write “beginners can apply”. People fresh out of school tend to assume the answer is no when the ad is silent." },
        { img: { src: shot("cong-viec-trong-tin"), w: 900, h: 980, alt: "Video frame on the work: gel, extensions, feet; beginners can apply", caption: "The last line tells a beginner it's fine to write." } },
        { h3: "4. The salon: a real photo and a name" },
        { p: "A phone photo of clean tables with the lights on is enough. Skip stock pictures, since applicants will see the real place anyway. “Call Hanna” is friendlier than a bare number." },
      ],
    },
    {
      id: "job-ad-template",
      title: "A job ad template to copy",
      blocks: [
        { p: "Here is the old ad next to the new one:" },
        {
          table: {
            head: ["A tech wants to know", "Old ad", "New ad"],
            rows: [
              ["Pay", "Good pay", "€2,300 to €2,700 a month, salary plus commission"],
              ["Hours", "Nothing", "9 to 5, Sunday and Monday off"],
              ["The work", "Nail tech", "Gel and feet, beginners can apply"],
              ["The salon", "Nothing", "5 chairs, a real photo, call Hanna"],
            ],
          },
        },
        { img: { src: shot("tin-tuyen-viet-lai"), w: 900, h: 980, alt: "Video frame of the new ad: €2,300 to €2,700 a month, salary plus commission, 9 to 5, Sunday and Monday off, gel and feet, beginners can apply, 5 chairs and a real photo, call Hanna", caption: "The new ad answers all four questions." } },
        { note: "“Our 5-chair salon is looking for a nail tech for gel and feet. €2,300 to €2,700 a month, salary plus commission on your own sales. 9 to 5, Sunday and Monday off. Beginners can apply, and someone will work beside you in your first week. The photo is our real salon. Call or text Hanna on …, evenings are fine.”", kind: "tip", title: "Template" },
        { note: "Ask for skills, experience and available hours. Leave out age, gender and origin: discriminatory job ads are against the law in many countries, for example under section 17 of Finland's Non-Discrimination Act. Pay rules differ too. Finland has no statutory minimum wage, and minimums come from collective agreements. Check the rules where your salon is before you post.", kind: "warn", title: "What to keep out of the ad" },
      ],
    },
    {
      id: "where-to-post",
      title: "Where to send it first",
      blocks: [
        { p: "Hanna sends the ad to her own team before anyone else. Techs know people from school and from earlier jobs, and a friend can answer what an ad can't: is the owner fair, and is the pay on time?" },
        { p: "Make it easy to forward and leave it at that:" },
        { ul: [
          "“We need one more person, the ad is below. If you know someone who's looking, please pass it on.”",
          "“Tell your friend to mention your name, and I'll reply the same day.”",
          "If you pay a referral bonus, say how much and when, for example after the new person's first full month.",
        ] },
        { p: "After that come trade groups, beauty schools and your own pages. Applicants will look you up before they write, so add a link. A free [salon page](lesson:ho-so-salon) on VaraaAi shows your photos and services in one place." },
      ],
    },
    {
      id: "reply-the-same-day",
      title: "Reply the same day",
      blocks: [
        { p: "That week three people get in touch with Hanna, and one of them is Ella. It's an example story, so your number may be higher or lower. Whoever writes to you has probably written to other salons as well, and a quick answer counts." },
        { p: "A good first reply has a thank-you, one question and two times: “Thanks for writing! Which services are you most comfortable with? Could you drop by on Wednesday at 10 or Thursday at 5 for half an hour?”" },
        { p: "Answer the people you don't choose, too: “We've found someone this time. Thank you for coming in. May I keep your number for next time?” It's a small trade and you will meet again. The next step is [the interview and one trial set](lesson:phong-van-tho-nail)." },
      ],
    },
  ],
  howTo: {
    title: "Rewrite your ad in 20 minutes",
    id: "rewrite-your-ad",
    after: "job-ad-template",
    steps: [
      { name: "Cross out the vague words", text: "“Good pay”, “nice team”, “call for details”. If a tech has to call to understand it, it goes." },
      { name: "Fill in the four things", text: "Pay, hours, work, salon. One line each, with real figures." },
      { name: "Take one photo", text: "Clear the tables, turn the lights on, shoot at eye level. Ask permission from anyone in the picture." },
      { name: "Have a tech read it", text: "Ask, “What would you still want to know?” The answer is your missing line." },
      { name: "Share it with the team, then post", text: "Forward it inside the salon first, then in trade groups. Ask every applicant where they saw it." },
    ],
  },
  faq: [
    { q: "What should a nail tech job ad include?", a: "A pay range and how it's calculated, the hours and days off, the services, and what the salon is like, with one real photo and a name to call." },
    { q: "Should I put the pay in the ad if my current staff will see it?", a: "Yes, but talk to your team first if the new range is above what they earn. That conversation is easier before they read it online." },
    { q: "Should I hire a beginner nail tech?", a: "It can work if somebody has time to check her sets and you have simple services to give her. If the answer is yes, write it in the ad, because beginners rarely ask." },
    { q: "Where can I find nail techs?", a: "Start with your own team's contacts, then trade groups, beauty schools and your salon's pages. Ask each applicant how they heard about you and use that channel again." },
  ],
  related: ["phong-van-tho-nail", "luong-an-chia-thue-ghe", "tho-gioi-muon-nghi", "ho-so-salon"],
};

export default article;
