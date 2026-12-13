import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mong-co-dau-hieu-la/${name}.webp`;
const shot = (name: string) => `/wiki/mong-co-dau-hieu-la/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "when-to-refuse-a-nail-client",
  lesson: "mong-co-dau-hieu-la",
  category: "salon",
  title: "When to refuse a nail client: three signs to stop, and how to say it kindly",
  metaTitle: "When to refuse a nail client: 3 signs to stop",
  metaDescription:
    "When to refuse a nail client: red or swollen skin, broken skin, a nail that lifts or changes colour. What to say, what never to say, and how to clean up.",
  keyword: "when to refuse a nail client",
  keywords: ["red swollen finger manicure", "dark streak under nail client", "nail tech sees something wrong", "how to turn a client away politely", "should you cover a discoloured nail with gel"],
  excerpt: "One finger is red and swollen, and the client says to just cover it. Your tech doesn't have to know what it is. She has to know when to stop and what to say.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-mong-co-dau-hieu-la"),
    alt: "Illustration of a nail salon: a tech looking closely at a client's finger on the left, the owner standing with her tech on the right",
  },
  takeaways: [
    "Techs **don't name illnesses, don't treat and don't recommend medicine**. They notice and stop.",
    "Stop if the skin round the nail is red, swollen, sore or has pus, if skin is broken or bleeding, or if the nail lifts or has an odd colour.",
    "A **dark streak** under the nail and no memory of an injury: tell the client to see a doctor soon.",
    "Don't cover it. She can't see it getting worse, and tools can pass it on.",
    "Speak quietly. Afterwards wash your hands, wipe the table and disinfect the tools.",
  ],
  intro: [
    "Knowing when to refuse a nail client is the part of the job nobody enjoys. She holds out her hand, one finger is red and swollen, and she says: “It's nothing, just cover it with polish.” Your tech looks at you across the room.",
    "This article goes with the video lesson “Something looks wrong with a nail: go ahead or say no?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna, Lina and the client are illustrative characters. **This article is not medical advice** and doesn't replace a doctor. It is about when to put the file down and how to say so.",
  ],
  sections: [
    {
      id: "we-dont-guess",
      title: "We do nails, we don't guess at illnesses",
      blocks: [
        { p: "Hanna's answer to Lina is short: “We do nails. We're not doctors. We don't guess at illnesses.” Nobody in a salon can tell for certain by looking." },
        { p: "A wrong guess can scare a client for no reason. It can also reassure her, so that she never gets it checked. **Describing what you see** is always true: “This finger looks red and swollen.” Your tech has one question to answer: does this look normal enough to work on? If she isn't sure, the answer is no." },
        { p: "Tell the team in advance that anyone may stop, the newest tech included, without asking first and without being blamed for a lost booking." },
      ],
    },
    {
      id: "three-signs",
      title: "Three signs that mean stop",
      blocks: [
        { p: "Look at all ten fingers in good light once the old polish is off and before you file or touch the cuticles." },
        { img: { src: shot("ba-dau-hieu-dung-lai"), w: 900, h: 980, alt: "Video frame “Don't do it if you see”: red, swollen, sore skin or pus around the nail; broken skin or bleeding, even a small cut; nail lifting or an odd colour the client can't explain; marked not medical advice", caption: "Three groups of signs. Not medical advice." } },
        {
          table: {
            head: ["What you see", "What to do", "What not to do"],
            rows: [
              ["Skin round the nail is red, swollen or sore, or there's pus", "Stop and suggest she sees a doctor", "Don't press, open or soak it"],
              ["Broken skin or bleeding, even a small cut", "Stop and rebook when it has healed", "Don't put product on it"],
              ["The nail is lifting or has an odd colour, and she doesn't know why", "Leave it bare and suggest a doctor", "Don't file it thin or cover it with gel"],
              ["A dark streak under the nail, and she doesn't remember hurting it", "Tell her to see a doctor soon", "Don't guess, and don't say “it's probably nothing”"],
            ],
          },
        },
        { p: "The last row deserves a calm extra sentence. If there's a dark streak and no injury she can remember, she should see a doctor soon, because doctors want to rule out serious causes. Pass that on and leave it there." },
        { note: "If she has a fever, the redness is spreading fast or it hurts a lot, don't suggest waiting a few days. Tell her to contact a doctor or health service the same day.", kind: "warn", title: "If she feels unwell" },
      ],
    },
    {
      id: "why-not-cover-it",
      title: "Why you shouldn't just cover it",
      blocks: [
        { p: "Clients ask because they are embarrassed, or because there's a party tonight. There are two reasons to say no. Under polish she can't see if it gets worse, perhaps for weeks. And the file, nippers or brush that touched that finger can pass it on to somebody else." },
        { p: "What about the other nine? The video only talks about the nail that looks wrong. Our lesson on [when not to treat a customer](lesson:khi-nao-khong-lam) says healthy nails can still be done if the tools are processed very carefully afterwards. If you are in any doubt, postpone the whole set." },
      ],
    },
    {
      id: "what-to-say",
      title: "What to say, and three things to avoid",
      blocks: [
        { p: "Lina says kindly: “I can't do this nail today. Could you have a doctor look at it?” The word “today” tells her she is welcome back." },
        { img: { src: shot("linh-noi-nhe-nhang"), w: 900, h: 980, alt: "Video frame of Lina speaking to the client: I can't do this nail today. Could a doctor look at it?", caption: "Two short sentences are enough." } },
        { img: { src: shot("ba-dieu-dung-lam"), w: 900, h: 980, alt: "Video frame “3 things not to do”: naming an illness, that's the doctor's job; suggesting medicine, we don't prescribe; saying it out loud, it's her private business", caption: "No illness names, no medicine, no audience." } },
        { ul: [
          "**Don't name an illness**, even if it looks just like something you saw last month.",
          "**Don't suggest medicine.** That includes creams from the pharmacy and home remedies.",
          "**Don't let others hear.** Lean in and lower your voice, or step aside with her.",
        ] },
        {
          table: {
            head: ["She says", "You could answer"],
            rows: [
              ["“What do you think it is?”", "“I can't tell. I can see it's red and swollen, and a doctor can tell you more.”"],
              ["“But I have a party tonight.”", "“I'm sorry, I know that's bad timing. I wouldn't feel right covering it. Come back when it's better and I'll find you an early slot.”"],
              ["“The other salon always does it.”", "“I'd still rather not. Please get it checked first.”"],
              ["“What should I put on it?”", "“That's one for a doctor or a pharmacist.”"],
            ],
          },
        },
        { p: "Decide beforehand what happens to a deposit, for instance that it moves to the next visit or is paid back. Then nobody insists on going ahead for the sake of the money. Rules on deposits differ by country, so check yours." },
      ],
    },
    {
      id: "after-she-leaves",
      title: "When she has left: wash, wipe, disinfect",
      blocks: [
        { p: "Do this even if you only held her hand. Wash your hands, wipe the table and disinfect every tool that touched the finger. Throw away single-use items such as paper files. Tools need scrubbing before they go in the solution, and they must stay there for the time on the label. The full routine is in [how to disinfect nail tools](lesson:ve-sinh-dung-cu)." },
        { img: { src: shot("rua-tay-khu-trung"), w: 900, h: 980, alt: "Video frame with the steps after the client has left: wash hands, wipe the table, disinfect the tools", caption: "Before the next client sits down." } },
        { p: "Then write one line with what you saw: “5 May, right index finger red and swollen, not done, advised to see a doctor.” Leave out any illness. In VaraaAi the private note in the [customer book](lesson:khach-hang) is visible only to the salon. This is health information, so write no more than the next appointment needs and check the privacy rules where you are." },
        { p: "In the story the client is back a few weeks later: “The doctor says it's fine now. I'm glad you told me.” It won't always end that well. When someone does return, look again, and go ahead only if skin and nail look normal." },
        { note: "Ask one thing: “Did the doctor say anything about having your nails done?” You don't need to know what it was.", kind: "tip", title: "When she comes back" },
      ],
    },
  ],
  howTo: {
    title: "Six steps when a nail looks wrong",
    id: "six-steps",
    after: "after-she-leaves",
    lead: "Hang this in the staff room, out of clients' sight.",
    steps: [
      { name: "Look first", text: "Check all ten fingers in good light with the polish off." },
      { name: "Stop", text: "Put the tools down. Don't file a little more to see." },
      { name: "Describe, don't guess", text: "“This looks red and swollen.” No illness names." },
      { name: "Suggest a doctor, quietly", text: "“I can't do this nail today. Could you have a doctor look at it?”" },
      { name: "Clean up", text: "Wash your hands, wipe the table, disinfect the tools and bin single-use items." },
      { name: "Write one line", text: "Date, finger, what you saw and what you advised." },
    ],
  },
  faq: [
    { q: "Can you do a manicure on a red, swollen finger?", a: "Not on that finger. Red, swollen or sore skin round the nail, or pus, means stop. Suggest that the client sees a doctor and rebook when it's better." },
    { q: "Should I cover a discoloured nail with gel?", a: "No, not when the client doesn't know why it changed colour. Covered, it can't be watched. Leave the nail bare and suggest a doctor." },
    { q: "What do I say about a dark streak under a nail?", a: "Ask if she remembers hurting it. If she doesn't, tell her calmly and in private to see a doctor soon. Don't guess at the cause." },
    { q: "What if the client gets upset when I say no?", a: "Talk about your concern for her and not about salon rules, and offer a new time when it has cleared up. If she is still annoyed, you can stand by your answer." },
  ],
  related: ["khi-nao-khong-lam", "ve-sinh-dung-cu", "khach-hang", "khach-noi-lam-tu-nhien"],
};

export default article;
