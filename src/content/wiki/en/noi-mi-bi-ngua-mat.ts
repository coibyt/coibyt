import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mi-bi-ngua-mat/${name}.webp`;
const shot = (name: string) => `/wiki/noi-mi-bi-ngua-mat/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "client-itchy-eyes-after-lash-extensions",
  lesson: "noi-mi-bi-ngua-mat",
  category: "salon",
  title: "A client has itchy eyes after lash extensions: what the salon should do first",
  metaTitle: "Itchy eyes after lash extensions: what a salon should do",
  metaDescription:
    "A client writes about itchy eyes after lash extensions. What to ask, when to send her to a doctor right away, what never to say, and what to write down.",
  keyword: "itchy eyes after lash extensions",
  keywords: ["lash extension reaction what to do salon", "swollen eyes after lash extensions", "lash glue patch test", "lash client allergy form", "lash tech aftercare message"],
  excerpt: "Seven in the morning, a client's eyes itch. Ella wants to say it will go away. Hanna shakes her head: we're not doctors, so we don't guess.",
  published: "2026-12-27",
  updated: "2026-12-27",
  hero: {
    src: img("minh-hoa-noi-mi-bi-ngua-mat"),
    alt: "Illustration: a worried client with a phone and one hand near her irritated eyes on the left, the owner at a desk on the right",
  },
  takeaways: [
    "**Answer right away** and ask if the eyes are red, swollen or sore.",
    "**Swelling, pain, blurry sight or discharge: a doctor, right now.** Trouble breathing is an emergency.",
    "Tell her not to rub and **not to pull the lashes off**.",
    "Don't name a cause, don't suggest medicine or eye drops, don't promise it will pass.",
    "Write down the date, the glue and her photos. Whether she can have lashes again is for the doctor to say.",
  ],
  intro: [
    "Itchy eyes after lash extensions tend to reach you before the salon opens. At seven in the morning Hanna gets a message: “I got my lashes done yesterday. My eyes are so itchy.” Ella reads it and panics: “Should we say it will go away?” Hanna shakes her head. We're not doctors. Don't guess what it is.",
    "This article goes with the video lesson “Itchy eyes after lash extensions: what to do first” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters are illustrative. It's written for salon owners and it is **not medical advice**. If your own eyes are swollen, sore or blurry, see a doctor first and read later.",
  ],
  sections: [
    {
      id: "why-not-guess",
      title: "Why you can't say “it will go away”",
      blocks: [
        { p: "Ella means well. But she can't see the client's eyes, and even if she could, she can't tell what is going on. If the client trusts her and waits at home, those kind words may delay a doctor's visit." },
        { p: "Four sentences to avoid, and what to say instead:" },
        {
          table: {
            head: ["Don't say", "Why", "Say"],
            rows: [
              ["“It'll be gone in a few days.”", "You don't know that", "“I can't judge this, so let me ask you a few questions.”"],
              ["“You must be allergic.”", "Only a doctor can tell", "“Please let a doctor take a look.”"],
              ["“Try these eye drops.”", "A salon doesn't recommend medicine", "“Ask a doctor or pharmacist before you use anything.”"],
              ["“Everyone gets that.”", "She feels brushed off", "“Thank you for telling us straight away.”"],
            ],
          },
        },
      ],
    },
    {
      id: "answer-right-away",
      title: "One: answer right away and ask",
      blocks: [
        { img: { src: shot("hoi-do-sung-dau"), w: 900, h: 980, alt: "Video frame for step one: “Answer right away. Red? Swollen? Sore?”", caption: "Short questions she can answer at once." } },
        { p: "Reply even if you don't have all the answers. She's scared, and silence makes it worse. Ask if her eyes are red, swollen or sore, and whether her sight is blurry. You're asking so you know how urgently to send her to a doctor. You're not trying to work out what it is." },
        { note: "“Thank you for writing, and I'm sorry you're uncomfortable. Are your eyes red, swollen or sore? Is your sight blurry? Please don't rub them and don't take the lashes off yourself. If there's swelling, pain, blurry sight or discharge, please see a doctor right away.”", kind: "tip", title: "First message, ready to copy" },
        { p: "Nobody on the phone at seven? Put it in your aftercare note and on your salon page: with swelling, pain or blurry sight, see a doctor straight away and don't wait for us to open." },
      ],
    },
    {
      id: "doctor-right-now",
      title: "Two: when it means a doctor, right now",
      blocks: [
        { img: { src: shot("di-bac-si-ngay"), w: 900, h: 980, alt: "Video frame for step two: “Swelling, pain, blurry sight. See a doctor now”", caption: "One of these signs is enough." } },
        { note: "Swollen or painful eyes or lids, blurry sight, discharge: medical help right away. Trouble breathing, or a swollen face or throat: call the emergency number. In Finland that's 112, and 116117 gives advice when it isn't an emergency. Elsewhere, use your local numbers.", kind: "warn", title: "Don't wait and don't keep texting" },
        { p: "And if it only itches? The salon still doesn't decide what it is. Suggest that she asks a doctor or a pharmacist, tell her which signs mean going at once, and agree on when you'll write again today." },
        { p: "If she hesitates, be plain: “Your eyes matter more than the lashes.” Leave any talk about money for later." },
      ],
    },
    {
      id: "do-not-pull",
      title: "Three: no rubbing, no pulling",
      blocks: [
        { p: "When something itches you want to rub it, and an annoyed client may want to tear the lashes off. That can pull out her own lashes and hurt the lid. Glue remover at home is a bad idea too, because it can run into the eye." },
        { p: "Whether the lashes should come off, and when, is a question for the doctor. If the doctor says yes, your lash tech removes them properly at the salon, at no charge. With swollen or painful eyes, the doctor comes first." },
      ],
    },
    {
      id: "write-it-down",
      title: "Four: write it all down the same day",
      blocks: [
        { img: { src: shot("ghi-lai-ngay-ten-keo"), w: 900, h: 980, alt: "Video frame for step four: “Write it all down. Date, glue name, photos”", caption: "The doctor may ask which glue was used." } },
        { p: "A doctor may well ask what she has been in contact with, and she won't know the name of your glue. Send it to her and keep a copy:" },
        {
          ul: [
            "Date and time, the tech's name and the type of set.",
            "Glue: name, maker, batch number and the day the bottle was opened.",
            "Anything else you used: cleanser, under-eye pads, remover.",
            "When she wrote, what she described and which photos she sent.",
            "What you answered, and what the doctor advised if she wants to share it.",
          ],
        },
        { p: "This is private. Note only what the service needs, let only the people who treat her read it, and keep her photos out of the team chat. In the EU, health data gets special protection under GDPR. Elsewhere, check your local rules." },
        { p: "Set that bottle of glue aside until you've looked into it, and tell the supplier. If you have liability insurance, check how soon the insurer wants to hear from you." },
      ],
    },
    {
      id: "check-in",
      title: "In the afternoon, check in",
      blocks: [
        { p: "In the video the client sees a doctor that day, and in the afternoon Ella asks how she's doing. Leave reviews, payment and the next appointment out of this message." },
        { note: "“Hi, it's Ella. How did it go at the doctor's? The name of the glue is in my message above, and if they need anything else, just write to me. Take care of yourself. The lashes can wait.”", kind: "tip", title: "Follow-up message" },
        { p: "Can she have lashes again? The doctor will tell her. Until then, don't offer to try another glue, even if she asks. If she'd like something to read, send her [stinging eyes after lash extensions](lesson:cay-mat-hay-di-ung)." },
      ],
    },
    {
      id: "before-the-next-set",
      title: "From now on: ask, test, write it down",
      blocks: [
        { img: { src: shot("truoc-khi-noi-mi-hoi-gi"), w: 900, h: 980, alt: "Video frame “Before any lashes”: ask about allergies, any itching or swelling before; test the glue first, follow the maker's guide; write it in the client's notes, open them next time", caption: "Three things to do before the client lies down." } },
        { p: "Ella now does three things before every set. She asks if lash glue, make-up or plasters have ever caused itching or swelling. She tests the glue the way its maker says, for as long as the maker says. And she writes it down." },
        { p: "Tell clients honestly that a test can't promise anything. Someone who had no reaction to the test can still react later, so ask again every time, regulars included. If a client has reacted before, don't go ahead. Ask her to talk to a doctor first." },
        { p: "In VaraaAi every client has a [profile with a private note](lesson:khach-hang) that only the salon can read. For protecting your team, see [chemical allergies at work](lesson:di-ung-hoa-chat), and for first-timers there's [what not to do before lash extensions](lesson:truoc-khi-noi-mi)." },
      ],
    },
  ],
  howTo: {
    title: "When a client writes about itchy eyes",
    id: "when-a-client-writes",
    after: "before-the-next-set",
    lead: "Print it and keep it at the desk, so whoever has the phone can follow it.",
    steps: [
      { name: "Answer right away", text: "Thank her and ask about redness, swelling, soreness and blurry sight." },
      { name: "Send her to a doctor", text: "Swelling, pain, blurry sight or discharge: right now. Trouble breathing: the emergency number." },
      { name: "Tell her two things", text: "Don't rub, and don't pull the lashes off or dissolve the glue at home." },
      { name: "Send the glue name and take notes", text: "She can show it to the doctor. Save the date, time and photos in her profile." },
      { name: "Check in the same day", text: "Write once more. New lashes only after the doctor says it's fine." },
    ],
  },
  faq: [
    { q: "Are itchy eyes after lash extensions normal?", a: "Neither a salon nor this article can judge that for one person. Ask a doctor or a pharmacist. With swelling, pain, blurry sight or discharge, get medical help right away, and call the emergency number if breathing is difficult." },
    { q: "Can a lash tech recommend eye drops?", a: "No. Tell the client that a salon can't recommend medicine, and point her to a doctor or a pharmacist. Give her the name of the glue to take along." },
    { q: "Should we remove the lashes straight away?", a: "If the eyes are swollen or painful, the doctor comes first. When the doctor says they should come off, a lash tech removes them properly. She shouldn't pull them off at home." },
    { q: "Does a patch test rule out a reaction?", a: "No. It's worth doing, exactly as the glue maker describes, but a reaction can still come later. Ask about earlier reactions before every appointment." },
  ],
  related: ["cay-mat-hay-di-ung", "truoc-khi-noi-mi", "di-ung-hoa-chat", "mong-co-dau-hieu-la"],
};

export default article;
