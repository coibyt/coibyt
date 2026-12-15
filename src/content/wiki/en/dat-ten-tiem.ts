import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dat-ten-tiem/${name}.webp`;
const shot = (name: string) => `/wiki/dat-ten-tiem/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-choose-a-salon-name",
  lesson: "dat-ten-tiem",
  category: "salon",
  title: "How to choose a salon name: four tests and the checks to make before you order a sign",
  metaTitle: "How to choose a salon name: 4 tests before the sign",
  metaDescription:
    "How to choose a salon name clients remember and can find: say it on the phone, search for it, think of new services and five years on, then check it's free.",
  keyword: "how to choose a salon name",
  keywords: ["salon name ideas", "nail salon name", "beauty salon name check", "is my business name taken", "renaming a salon"],
  excerpt: "Nail Princess, Byootee Stylz or Hanna Two? Hanna gives each name four tests, and then notices that her regulars named the salon long ago.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-dat-ten-tiem"),
    alt: "Illustration: the salon team of four cheering on the left, the owner with a phone on the right",
  },
  takeaways: [
    "Say the name **on the phone**. If people spell it wrong, clients will search for it wrong too.",
    "Look it up online and on the map. **Is someone nearby already using it?**",
    "A name with “nail” in it gets tight once you also do hair and lashes.",
    "Ask yourself whether you'll still like it **in five years**.",
    "Check the business register, trademarks, web address and social media **before ordering the sign**.",
  ],
  intro: [
    "How to choose a salon name is a question everybody on the team has an answer to. Mia wants “Nail Princess”. Ella likes “Byootee Stylz”. Lina jokes: “Hanna Two, since it's your second one.” They have a good laugh, but Hanna still needs to know two things. Will clients remember it, and can they find it?",
    "This article goes with the video lesson “Naming your salon: four tests before the sign” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters and all the salon names in the story are made up. The comparison table, the list of checks and the part on renaming are extra.",
  ],
  sections: [
    {
      id: "collect-ideas",
      title: "Let the whole team come up with names",
      blocks: [
        { img: { src: shot("ca-nhom-nghi-ten"), w: 900, h: 980, alt: "Video frame “The team's ideas”: Nail Princess from Mia, Byootee Stylz from Ella, Hanna Two from Lina", caption: "Collect first, judge later." } },
        { p: "Asking the team makes sense, because they will say the name to clients every day. Have everyone write down five names, and don't criticise any of them yet. If you're stuck, try these directions:" },
        { ul: [
          "A person: what do regulars call you already?",
          "A place: the street, the neighbourhood, the tree outside the door.",
          "A feeling: calm, warm, bright.",
          "A short word that works in both languages, if your clients speak more than one.",
          "A story about the salon that you can tell in one sentence.",
        ] },
        { p: "Keep three or four names for testing. Say from the start that the owner decides in the end, so nobody is hurt later." },
      ],
    },
    {
      id: "say-it-on-the-phone",
      title: "Test 1: say it on the phone",
      blocks: [
        { img: { src: shot("doc-ten-qua-dien-thoai"), w: 900, h: 980, alt: "Video frame for test one: “Say it on the phone. Can they spell it?”", caption: "Call someone who hasn't seen the name." } },
        { p: "Call three people, say the name once and ask them to text you what they heard. Don't spell it out. If all three get it right, it passes. If two get it wrong, think again. A client who hears about you from a friend is in the same position: she hears it once and types it in at home." },
        { p: "Creative spelling usually fails here. People hear Byootee Stylz and type “Beauty Styles”, and they get a page full of other salons." },
      ],
    },
    {
      id: "three-more-tests",
      title: "Tests 2, 3 and 4: taken, too narrow, or soon out of date?",
      blocks: [
        { p: "**Search for it.** Type the name with your town, then try the map and social media. If a salon nearby has the same name or a similar one, drop it. Their unhappy clients could end up leaving a review on your page." },
        { p: "**Add services.** Hanna's second salon does nails, hair and lashes. A name that only talks about nails makes hair clients think they have the wrong door. Even if you have no plans for [a new service](lesson:them-dich-vu-moi) yet, the sign will hang there for years." },
        { p: "**Jump five years ahead.** Fashionable names age quickly. Picture yourself answering the phone with it twenty times a day. If that makes you cringe now, you have your answer." },
      ],
    },
    {
      id: "test-results",
      title: "The results: three fun names, and none of them passes",
      blocks: [
        { img: { src: shot("ket-qua-bon-phep-thu"), w: 900, h: 980, alt: "Video frame “Test results”: Nail Princess, hair clients feel lost; Byootee Stylz, nobody can spell it; Hanna Two, so where's Hanna One?", caption: "Each one fails for its own reason." } },
        { p: "Here are the results from the story side by side. The last column is the name Hanna found afterwards." },
        {
          table: {
            head: ["Test", "Nail Princess", "Byootee Stylz", "Hanna Two", "Hanna's Place"],
            rows: [
              ["Spelled right by phone", "Yes", "Nobody can", "“Two” or “2”?", "Yes"],
              ["Fits hair and lashes", "No", "Yes", "Yes", "Yes"],
              ["What clients think", "Wrong place for hair", "How do I write that?", "Where is Hanna One?", "They say it already"],
            ],
          },
        },
        { p: "“Hanna Two” is funny if you know the story. If you don't, it raises a question, and the team would be answering it every day." },
        { p: "Then it hits her. Her regulars always say “I'm off to Hanna's place.” They had chosen the name themselves. Look through your old messages and online reviews, and see what people call your salon." },
        { note: "A personal name has a downside. Clients may expect that person to do the work, and the name is harder to pass on if you sell. Hanna accepts that, because everyone who walks in is visiting Hanna's place, whoever does their nails. [Clients only want the owner](lesson:khach-chi-chon-chu-tiem) has more on this.", kind: "info", title: "Using your own name" },
      ],
    },
    {
      id: "is-the-name-free",
      title: "Is the name free? Check before the sign",
      blocks: [
        { img: { src: shot("ten-con-trong-khong"), w: 900, h: 980, alt: "Video frame “Is the name free?”: business register, check before the sign; web address, try a search; social media, the same name is easy to find", caption: "Three places, and one afternoon is enough." } },
        { p: "Liking a name and being allowed to use it are two different things. Hanna checks three places before she pays anyone. Add trademarks to the list, because a name can be missing from the business register and still belong to someone." },
        {
          table: {
            head: ["Where", "What to do"],
            rows: [
              ["Business register", "In Finland, use the name search at [PRH](https://www.prh.fi) and [YTJ](https://www.ytj.fi). Elsewhere, ask the register in your country"],
              ["Trademarks", "Search the trademark database of your country, and the EU one if you're in the EU. Ask an expert if something looks close"],
              ["Web address", "Type it with and without a hyphen. Avoid an address that differs from another salon's by one letter"],
              ["Social media", "Look for the same name on every channel you use and reserve them all on the same day"],
            ],
          },
        },
        { p: "A free web address doesn't mean the name is free to use. Someone may still hold it in a register or as a trademark. If you find something similar, ask before you print anything." },
        { p: "Once you're sure, write the name the same way everywhere: on the sign, on the map, on social media and in your [salon profile](lesson:ho-so-salon) on VaraaAi. That also helps people [find you on Google](lesson:tiem-vang-tim-tren-google)." },
      ],
    },
    {
      id: "renaming",
      title: "Renaming a salon that's already open",
      blocks: [
        { p: "Change the name only if the old one causes real trouble: clients end up elsewhere, someone else has it, or your services are completely different now. Tell people a few weeks ahead and show both names side by side for a while." },
        { note: "“Hi! From next month we'll be called Hanna's Place. Same address, same team, same phone number, and your booking stays as it is.”", kind: "tip", title: "Telling your regulars" },
        { p: "For a second salon, you can share the name and add the neighbourhood. Clients see that you belong together, as long as the address is very clear. In VaraaAi, each [branch](lesson:chi-nhanh) has its own booking page with its own address." },
      ],
    },
  ],
  howTo: {
    title: "Choose a name in three days",
    id: "three-days",
    after: "renaming",
    lead: "Call the sign maker only when you've done all five.",
    steps: [
      { name: "Day 1: collect", text: "Five names each. Read old messages to see what clients call you. Keep three or four." },
      { name: "Day 2: call three people", text: "Say each name once and ask them to text it back. Then search online and on the map." },
      { name: "Day 2, evening: two questions", text: "Does it fit if you add a service? Will you like it in five years?" },
      { name: "Day 3: check that it's free", text: "Register, trademarks, web address, social media. Ask if anything looks close." },
      { name: "Fix the spelling", text: "Write down capitals, spaces and apostrophes, and send exactly that to the sign maker." },
    ],
  },
  faq: [
    { q: "What makes a good salon name?", a: "People can spell it after hearing it once, nobody nearby has it, and it still fits when you add services. A name your clients already use is a strong start." },
    { q: "Should the word “nails” be in the name?", a: "It tells people at once what you do. It also gets in the way if you add hair or lashes later. You can keep the name open and put the services on a smaller line below." },
    { q: "Can I use a name that a salon in another town has?", a: "That depends on where and how it's registered or protected. Ask the business register in your country first. Even when it's allowed, people searching online may mix you up." },
    { q: "The web address is free. Can I use the name?", a: "Not necessarily. Web addresses, business names and trademarks are separate things, so check all three." },
    { q: "Should I name the salon after myself?", a: "It works well if clients already say it that way. Think about clients who'll only want you, and about selling the salon one day." },
  ],
  related: ["gia-tiem-moi", "them-dich-vu-moi", "tiem-vang-tim-tren-google", "ho-so-salon"],
};

export default article;
