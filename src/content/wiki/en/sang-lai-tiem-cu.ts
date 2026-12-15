import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/sang-lai-tiem-cu/${name}.webp`;
const shot = (name: string) => `/wiki/sang-lai-tiem-cu/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "buying-an-existing-salon",
  lesson: "sang-lai-tiem-cu",
  category: "salon",
  title: "Buying an existing salon: five questions to ask before you pay anything",
  metaTitle: "Buying an existing salon: 5 questions before you pay",
  metaDescription:
    "Buying an existing salon? Ask why they're leaving, talk to the landlord, check debts, switch on every machine and don't pay for clients who may not stay.",
  keyword: "buying an existing salon",
  keywords: ["taking over a salon lease", "what to check when buying a salon", "salon equipment valuation", "buying a hair salon business", "salon takeover checklist"],
  excerpt: "€8,000 for everything: chairs, mirrors, even the regulars. Nina pulls Hanna's sleeve. Five questions and one afternoon of testing later, the price is €5,000.",
  published: "2026-12-16",
  updated: "2026-12-16",
  hero: {
    src: img("minh-hoa-sang-lai-tiem-cu"),
    alt: "Illustration: a salon owner looking critically at a torn old hairdressing chair beside its seller on the left, the owner with a calculator on the right",
  },
  takeaways: [
    "Ask five things before any money moves: **why they're leaving, whether the landlord agrees, debts, what still works, and whether clients will stay**.",
    "Talk to **the landlord yourself**. A promise from the seller doesn't count.",
    "**Switch on every machine.** Pay for what works and take off what doesn't.",
    "Clients are free to go elsewhere, so don't pay for what isn't certain.",
    "Put everything on paper before you pay, and have an expert check old debts, staff and the lease.",
  ],
  intro: [
    "Buying an existing salon is tempting because it's all there already. The place Hanna chose is an old hair salon, and the owner says: “Eight thousand, and you get everything.” Chairs, mirrors, even the regulars. Hanna is ready to say yes when Nina, who is putting money in as well, pulls her sleeve: “Ask first, pay later.”",
    "This article goes with the video lesson “Taking over an old salon: what do you ask before you pay?” from the course “The Salon Owner's Notebook” in VaraaAi Academy. The characters and amounts are examples. This is general information, not legal advice. Who ends up with old debts, staff and the lease depends on your country and on how the deal is made, so ask an expert before you pay anything.",
  ],
  sections: [
    {
      id: "why-are-you-leaving",
      title: "1. Why are you leaving?",
      blocks: [
        { p: "Ask the owner first, in a friendly way. Retiring, moving or having a baby are perfectly normal reasons. Then ask the neighbours, because everyone knows a different part of the story. The woman at the pharmacy might say: “It's been dead here since they moved the bus stop.” You want to hear that before you talk about chairs." },
        { p: "Ask them how long the salon has been there, what was in the space before and which days are quiet. Then sit down and [count who walks by](lesson:chon-mat-bang-mo-tiem) yourself." },
      ],
    },
    {
      id: "does-the-landlord-agree",
      title: "2. Is the landlord happy for you to take over?",
      blocks: [
        { img: { src: shot("chu-nha-chiu-khong"), w: 900, h: 980, alt: "Video frame for question two: “Does the landlord agree? Ask them yourself”", caption: "Without the space, the chairs have nowhere to go." } },
        { p: "Skipping this one can hurt the most. You pay the old owner, and then the landlord says the lease was only with her, or that the rent is going up. Now you own four chairs and no salon." },
        { p: "Meet the landlord in person. How long does the lease run? Do you sign a new one or take over the old one? Does the rent stay the same, and what happens to the old owner's deposit? Then go through [the lease](lesson:hop-dong-thue-mat-bang) point by point. Ideally you have the landlord's yes in writing before you pay for the salon." },
      ],
    },
    {
      id: "any-debts",
      title: "3. Does the salon owe anyone?",
      blocks: [
        { img: { src: shot("con-no-ai-khong"), w: 900, h: 980, alt: "Video frame for question three: “Any debts? Rent, power, wages”", caption: "Ask to see the bills for the last few months." } },
        { p: "Start with rent, electricity and wages. Then ask about the ones people rarely think of:" },
        {
          ul: [
            "Chairs or machines that are leased or not paid off. The owner can't sell what isn't hers yet.",
            "Gift cards and packages that clients have paid for and not used.",
            "Deposits for appointments after the handover.",
            "Open invoices with suppliers.",
            "Unpaid tax. Let an accountant look at that one.",
          ],
        },
        { p: "Whether debts follow the salon to a new owner depends on the country and on what you buy. Buying equipment isn't the same as buying a whole business. The same goes for staff: in some cases a buyer has to keep the employees on their current terms. Don't guess here. An hour with a lawyer costs less than someone else's debts." },
      ],
    },
    {
      id: "test-everything",
      title: "4. What still works? Switch on each one",
      blocks: [
        { img: { src: shot("bat-thu-tung-mon"), w: 900, h: 980, alt: "Table “Everything tested”: hair chairs, 3 work and 1 broken; water heater too old, replace; new price, first €8,000, now €5,000; marked as an example", caption: "After testing, the price goes from 8,000 to 5,000 euros." } },
        { p: "Bring a list and work your way from the front door to the back room. Sit in each chair, raise it, lower it, tilt it. Run the hot water for ten minutes. Turn on every lamp, socket and extractor. Hanna finds three good chairs, one broken one and a water heater that has to go." },
        { p: "Then she works out the price again. The video only gives the result, 5,000 euros. This table shows one way to get there, so you can see the method:" },
        {
          table: {
            head: ["Item", "Condition", "What to pay"],
            rows: [
              ["3 hair chairs", "Work", "3 × 800 = €2,400"],
              ["1 hair chair", "Broken", "€0"],
              ["Mirrors, shelves, front desk", "Usable", "€1,600"],
              ["Wash basin", "Usable", "€1,000"],
              ["Water heater", "Replace", "€0"],
              ["Regular clients", "May not stay", "€0"],
              ["Total", "", "€5,000"],
            ],
          },
        },
        { p: "Showing the owner this list works better than simply naming a lower number. Look up what each item costs new, as in [buying a machine](lesson:mua-may-gia-re), so you know what a used one is worth. The new heater and the missing chair go into [your repair budget](lesson:sua-tiem-doi-gia)." },
      ],
    },
    {
      id: "will-clients-stay",
      title: "5. Will the regulars stay?",
      blocks: [
        { img: { src: shot("khach-co-o-lai"), w: 900, h: 980, alt: "Video frame for question five: “Will clients stay? Not certain? Don't pay”", caption: "In Hanna's sum the regulars count as zero." } },
        { p: "“I've got two hundred regulars” sounds wonderful. But they know her, and they're used to her hands. When she goes, they may go too. Hanna decides to pay nothing for this part and to be happy about everyone who stays." },
        { p: "Don't buy a list of names and phone numbers either. Those people gave their details to the old owner, not to you. Passing them on needs a legal basis, and in the EU that means GDPR. A simpler way is to ask the old owner to write to her own clients:" },
        { note: "“I'm closing my salon at the end of the month. Hanna is opening a new one in the same place, with hair, nails and lashes. If you'd like to book with her, here's the link.”", kind: "tip", title: "A message the old owner can send" },
        { p: "Whoever taps the link books for themselves and gives you their own details. VaraaAi gives you a booking link for free, and [sharing your link](lesson:chia-se-link) explains where to put it. Hang a note on the door during the repairs too, with the opening date and a QR code." },
      ],
    },
    {
      id: "on-paper",
      title: "On paper first, then you pay",
      blocks: [
        { p: "“You get everything” tends to shrink by moving day, when a hairdryer and two mirrors have gone missing. Your paper should have:" },
        {
          ul: [
            "Names and addresses of both sides, and the day you get the keys.",
            "Every item that stays, how many and in what condition, with photos.",
            "The price, what you pay now and when the rest is due.",
            "A line where the seller confirms that the items are paid for and hers to sell.",
            "Who takes care of debts, gift cards and client deposits from before the handover.",
            "How you get your money back if the landlord says no.",
          ],
        },
        { p: "That last line may save you the most. Have an expert read the draft, and pay by bank transfer so there's a record. If you have a partner, [both of you read it](lesson:hun-von-voi-ban) before anyone signs." },
      ],
    },
  ],
  howTo: {
    title: "Viewing an old salon, step by step",
    id: "viewing-steps",
    after: "on-paper",
    lead: "Bring someone who is less in love with the place than you are.",
    steps: [
      { name: "Ask the owner and the neighbours", text: "Why is it for sale, and which days are quiet? Compare the answers." },
      { name: "Meet the landlord", text: "Can you take over, at what rent and for how long?" },
      { name: "Look at the papers", text: "Rent, power and wages for the last few months. Ask what isn't paid off." },
      { name: "Test and take photos", text: "One item at a time. Write “works”, “broken” or “replace”." },
      { name: "Price it and write it down", text: "Add up only what works. Write the list, have it checked, then pay." },
    ],
  },
  faq: [
    { q: "Is it cheaper to buy an existing salon or start from scratch?", a: "It depends on how much of the equipment you can use. Add the price, the replacements and the repairs, and compare that with buying new. Hanna pays 5,000 and still needs a water heater." },
    { q: "Do I take over the old owner's debts?", a: "That depends on your country and on whether you buy the equipment or the whole business. Ask a lawyer and an accountant before you pay, and don't rely on a spoken promise." },
    { q: "Should I pay extra for the client list?", a: "Hanna doesn't, because nobody knows who will stay. Asking the old owner to recommend you is safer, and it keeps you clear of privacy problems." },
    { q: "The seller says someone else is interested. What do I do?", a: "Say thanks and ask for the time you need: “I need three days to meet the landlord and test the machines.” If that isn't allowed, you've learned something important." },
  ],
  related: ["chon-mat-bang-mo-tiem", "hop-dong-thue-mat-bang", "sua-tiem-doi-gia", "mua-may-gia-re"],
};

export default article;
