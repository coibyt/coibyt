import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-dua-hinh-mau/${name}.webp`;
const shot = (name: string) => `/wiki/khach-dua-hinh-mau/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "client-brings-nail-inspiration-photo",
  lesson: "khach-dua-hinh-mau",
  category: "salon",
  title: "The nail inspiration photo: three things to do before you say “no problem”",
  metaTitle: "Nail inspiration photo: what to ask before you start",
  metaDescription:
    "A client shows a nail inspiration photo, but her own nails are short and thin. Three steps before you start, what your tech can say, and a side-by-side table.",
  keyword: "nail inspiration photo",
  keywords: ["client wants nails exactly like the picture", "nail consultation questions", "long nails on thin natural nails", "nails broke after three days", "how to advise a nail client"],
  excerpt: "The photo shows somebody else's hands. Three steps help your tech keep what the client loves in it and still suit the nails in front of her.",
  published: "2026-12-13",
  updated: "2026-12-13",
  hero: {
    src: img("minh-hoa-khach-dua-hinh-mau"),
    alt: "Illustration of a nail salon: a client holding up a phone on the left, the new tech doing nails at a table on the right",
  },
  takeaways: [
    "Don't nod straight away. **Ask what she likes, look at the real nails, suggest a version that fits.**",
    "Clients often love one or two things in a photo: the colour, the style or the length.",
    "Thin nails made very long break easily. Say so **before** you start.",
    "If she still wants them long, tell her the risk once and let her decide.",
    "Ask to take a photo at the end. Next time, the example is her own nails.",
  ],
  intro: [
    "A nail inspiration photo lands on your table every day: “Make mine exactly like this.” In the picture the nails are long, pointed and covered in stones. The hand on the towel has short, thin nails.",
    "This article goes with the video lesson “Nails exactly like the photo? Three things to do first” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and her new tech Ella are illustrative characters and the story is an example. The comparison table and the phrases for other kinds of photos are extra.",
  ],
  sections: [
    {
      id: "nodding-along",
      title: "What happens when a tech just nods",
      blocks: [
        { p: "Ella is new and afraid to say anything. “Sure, no problem.” Three days later two of the nails have broken. The client is annoyed, Ella feels awful and the salon has a repair to do." },
        { img: { src: shot("trong-hinh-va-mong-that"), w: 900, h: 980, alt: "Video frame comparing two sets: in the photo long, pointed, with stones; the client's nails short and thin", caption: "One sentence, “exactly like this”, and two very different hands." } },
        { p: "A photo leaves a lot out. You can't tell whether those are extensions, whether it was taken minutes after the last coat, or how much the colour was edited. The client can't either. Your tech is the only person who sees both the picture and the real nails, so she has to speak up." },
        { p: "Keeping quiet feels polite, but it only moves the awkward talk to the day the client comes back disappointed. If that has happened to you, the article on [gel that peels after three days](lesson:mong-bong-loi-tai-ai) helps you find the cause." },
      ],
    },
    {
      id: "three-things-first",
      title: "Three things to do before you start",
      blocks: [
        { h3: "1. Ask what she likes in the photo" },
        { p: "Is it the colour, the style or the length? Often she has fallen for the shade or the sparkle and hardly noticed how long the nails are. Keep the part she loves and you can adjust the rest." },
        { img: { src: shot("thich-gi-trong-hinh"), w: 900, h: 980, alt: "Video frame “What does she like in it?” with three choices: colour, style, length", caption: "One question, three answers to choose from." } },
        { p: "Try “What do you like most here, the colour, the style or the length?” Avoid “Are you sure?”, which sounds as if you'd rather not do it. For clients who arrive with no picture at all, see [what to ask when she wants “something natural”](lesson:khach-noi-lam-tu-nhien)." },
        { h3: "2. Look at the real nails" },
        { p: "Hold her hand under a good light. How long is the nail, how thin, is anything splitting, and what does she do with her hands all day? If the nails are thin, say honestly that long ones break easily. Red or swollen skin or an odd nail colour is a different matter: stop there and read [when not to treat a client](lesson:khi-nao-khong-lam)." },
        { h3: "3. Suggest a version that fits" },
        { p: "Don't leave her with “that won't work”. Offer the alternative in the same breath: same colour, same stones, but shorter and rounded." },
        { img: { src: shot("so-hai-ban"), w: 900, h: 980, alt: "Video frame “Compare the two”: in the photo long, pointed, stones on 10; your version short, rounded, stones on 2", caption: "Name both versions so she can compare." } },
        {
          table: {
            head: ["", "In the photo", "Her version", "Why"],
            rows: [
              ["Colour", "As it is", "The same", "It's what she likes"],
              ["Length", "Long", "Short", "Thin nails break easily when long"],
              ["Shape", "Pointed", "Rounded", "A point catches and chips more easily"],
              ["Stones", "On ten nails", "On two nails", "Still some sparkle, fewer places to catch"],
            ],
          },
        },
      ],
    },
    {
      id: "what-your-tech-can-say",
      title: "What your tech can say",
      blocks: [
        { p: "New techs usually know something is off. They just don't know how to begin. Ella practises one sentence: “I'll keep the colour and the stones, and make them shorter, so they last.” It starts with what stays." },
        { img: { src: shot("han-tap-noi"), w: 900, h: 980, alt: "Video frame of Ella practising: I'll keep the colour and stones, and make them shorter", caption: "First what stays, then what changes." } },
        {
          table: {
            head: ["The photo shows", "Your tech could say"],
            rows: [
              ["Very long nails, and she types or cooks all day", "“Lovely shape. I'd take them a bit shorter so they don't get in your way at work.”"],
              ["Hand-painted art the tech has never done", "“I'm not confident with that art yet. Lina can do it, or I can do something similar and simpler.”"],
              ["A shade you don't have", "“Colours look different on a screen. Let's find the closest one on the real swatches.”"],
              ["A set that takes longer than her booking", "“I need more time for this one. A simpler version today, or the full set another day?”"],
            ],
          },
        },
        { note: "Tell her the price at this point too. Show both versions on the price list before you start, because extra charges at the till are what people argue about.", kind: "info", title: "Price before polish" },
      ],
    },
    {
      id: "if-she-still-wants-them-long",
      title: "If she still wants them long",
      blocks: [
        { p: "They are her nails. Tell her once that they break easily, then let her decide: “Your nails are thin, so at this length they can break. If you still love it, I'll do it, and you know where to find me if one goes.”" },
        { p: "Agree in the team what that last part means. Is a repair free for a few days, or does it cost something? Any answer works if everybody gives the same one and the client hears it before you start. Write it down as well, for example “thin nails, told her, chose long”. VaraaAi has a private note in the [customer book](lesson:khach-hang) that only the salon sees." },
        { p: "Sometimes the right answer is still no, if the skin or nail doesn't look right or the design is beyond your tech's skills today. Offer something else instead." },
      ],
    },
    {
      id: "take-your-own-photo",
      title: "Ask to take a photo when you're done",
      blocks: [
        { p: "When the set is finished and she's pleased, ask if you may take a picture. Next time the example is her own nails: the right length, her own hand, a colour you actually stock." },
        { p: "Be clear about what it's for. “Can I keep a photo for next time? And would it be all right to post it on our page?” Those are two questions, and a yes to the first is not a yes to the second. Pictures you may publish belong on your [salon page](lesson:ho-so-salon), where new clients see real work on ordinary hands." },
      ],
    },
  ],
  howTo: {
    title: "A five-minute consultation with a photo",
    id: "five-minute-consultation",
    after: "take-your-own-photo",
    steps: [
      { name: "Ask", text: "“That's a pretty set. What do you like most, the colour, the style or the length?”" },
      { name: "Look", text: "Check length, thickness and splits in good light, and ask what she does with her hands." },
      { name: "Be honest", text: "“Your nails are a little thin, so this length would break easily.” Short and kind." },
      { name: "Offer the better fit, with the price", text: "Say what stays, then what changes, and point to the price." },
      { name: "Repeat her choice", text: "Say back what she picked before you open a bottle." },
      { name: "Ask for a photo", text: "Keep it with her notes as the example for next time." },
    ],
  },
  faq: [
    { q: "What do I do when a client wants nails exactly like the picture?", a: "Ask what she likes most in it, look at her real nails, then suggest a version that keeps her favourite part and suits her. If she still wants the original, explain the risk and let her choose." },
    { q: "Can short, thin nails be made long and pointed?", a: "Long ones on thin nails break easily, so tell the client before you start. In the video the better fit is short and rounded, with the same colour and stones on two nails." },
    { q: "How do I teach a new tech to speak up?", a: "Give her one sentence that begins with what stays the same, and practise it out loud. Let her call over an experienced colleague whenever she is unsure." },
    { q: "May I post photos of a client's nails?", a: "Ask first and say where you will post it. Agreeing to a photo for your notes is not the same as agreeing to have it published." },
  ],
  related: ["khach-noi-lam-tu-nhien", "mong-bong-loi-tai-ai", "khach-hang", "ho-so-salon"],
};

export default article;
