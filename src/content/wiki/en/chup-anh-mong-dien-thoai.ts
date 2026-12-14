import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chup-anh-mong-dien-thoai/${name}.webp`;
const shot = (name: string) => `/wiki/chup-anh-mong-dien-thoai/en/${name}.webp`;

const article: WikiArticle = {
  locale: "en",
  slug: "how-to-take-nail-photos-with-your-phone",
  lesson: "chup-anh-mong-dien-thoai",
  category: "marketing",
  title: "How to take nail photos with your phone: four fixes for clear, honest pictures",
  metaTitle: "How to take nail photos with your phone: 4 easy fixes",
  metaDescription:
    "How to take nail photos with your phone in a working salon: window light, a plain towel, a clean lens and three angles. With a fix-it table and consent lines.",
  keyword: "how to take nail photos with your phone",
  keywords: ["nail photography tips", "nail photos too dark", "best light for nail photos", "nail salon photos for social media", "asking clients to post their photo"],
  excerpt: "Lovely nails, dark photo, and the client scrolls past. Fix the light, the background, the lens and the angle. No camera needed, and one set a day is plenty.",
  published: "2026-12-14",
  updated: "2026-12-14",
  hero: {
    src: img("minh-hoa-chup-anh-mong-dien-thoai"),
    alt: "Illustration of a nail salon: a tech with a ponytail photographing a client's nails with her phone on the left, the same tech giving a thumbs up on the right",
  },
  takeaways: [
    "Move the client's hand **next to a window** and turn the yellow lamp off.",
    "Lay down **one beige towel** and clear the bottles out of the frame.",
    "**Wipe the lens**, then take three photos: whole hand, closer, at an angle.",
    "Ask before you post, accept a no, and write the answer down.",
    "One set a day over 26 working days gives you **26 real sets** to show.",
  ],
  intro: [
    "If you are wondering how to take nail photos with your phone that look as good as the nails do, start with the light. In the story, Lina finishes a beautiful set and the picture comes out so dark that nobody would guess. A client opens the salon's page, sees a blurry photo and scrolls past.",
    "This article goes with the video lesson “How to photograph nails with your phone: 4 fixes” from the course “The Salon Owner's Notebook” in VaraaAi Academy. Hanna and Lina are illustrative characters and the figures are examples. The troubleshooting table and the wording for asking permission are extra.",
  ],
  sections: [
    {
      id: "light-and-background",
      title: "Fixes one and two: light and background",
      blocks: [
        { p: "Daylight from one side shows the shine and the shape of the nail. A yellow lamp tints everything, skin included, so a milky pink ends up looking like old cream." },
        { img: { src: shot("anh-sang-cua-so"), w: 900, h: 980, alt: "Video frame with the words “Window light, yellow lamp off”", caption: "Window light, with the yellow lamp off." } },
        {
          ul: [
            "Keep the window **to the side** of the hand. If it is behind the hand, the fingers go dark. If it is behind you, your own shadow lands on the nails.",
            "Direct sun burns a white patch into glossy gel. Draw a thin curtain or take a step back into the room.",
            "Use one kind of light at a time, so switch the desk lamp off too.",
            "Leave the phone's flash off. It puts a white dot on every nail.",
          ],
        },
        { p: "Then the background. After a morning's work the table has dust, wipes and a bottle of cleanser on it, and that is what people look at first. One plain beige towel solves it. Keep a clean one in a drawer that is only used for photos." },
        { note: "No window, or mostly evening clients? Use one white lamp, placed to one side, and use the same lamp for every photo. Your page will look consistent.", kind: "tip", title: "Without daylight" },
      ],
    },
    {
      id: "lens-and-three-photos",
      title: "Fixes three and four: the lens and three photos",
      blocks: [
        { p: "Your phone spends the day in hands with cuticle oil and cream on them. A greasy lens gives a foggy picture that no editing will clear. Wipe it with a soft, dry cloth every time." },
        { p: "After that, take the same three photos of every set, in the same order:" },
        { img: { src: shot("chup-ba-tam"), w: 900, h: 980, alt: "Video frame “Take 3 photos”: far, close and angled", caption: "Far, close and angled." } },
        {
          table: {
            head: ["Photo", "How to take it", "What it shows a client"],
            rows: [
              ["Whole hand", "Fingers relaxed and almost together on the towel", "Whether the shape and length suit a hand"],
              ["Closer", "Two to four nails, tap a nail on the screen to focus", "The colour, the art, clean cuticles"],
              ["At an angle", "Lower the phone and shoot from the side", "The shine and the thickness"],
            ],
          },
        },
        { p: "For the close one, move the phone nearer and crop afterwards instead of pinching to zoom. If it won't focus, you are too close, so back off a little. A drop of cuticle oil, blotted, hides dry skin that the camera would otherwise pick out." },
      ],
    },
    {
      id: "ask-first",
      title: "Ask the client before you post",
      blocks: [
        { p: "It is her hand. Lina asks while the client is still admiring the nails: “Is it okay if I post this?” Show her the photo as you ask." },
        { img: { src: shot("xin-phep-khach"), w: 900, h: 980, alt: "Video frame with the words “Ask first, then post it”", caption: "Ask first, then post." } },
        {
          ul: [
            "“It's only your hand, not your face. May I put it on the salon's page?”",
            "“You're in this one. Shall I post it, or crop it to just the nails?”",
            "If she says no: “That's fine. I'll send it to you so you have it.”",
            "If she changes her mind later: “I've taken it down. Thanks for telling me.”",
          ],
        },
        { p: "Write the answer down, so a colleague doesn't post the photo by mistake next month. In VaraaAi you can use the internal note in the [client list](lesson:khach-hang), for example “hand photos OK, no face, 14 Dec”. Only the salon sees it. Privacy rules differ by country, so check what applies to you, and for a child ask the parent." },
      ],
    },
    {
      id: "keep-it-real",
      title: "Edit lightly, so the nails match the photo",
      blocks: [
        { p: "Brighten a dark photo a little, straighten a crooked one, and stop there. If you turn pink into lilac or smooth the skin like plastic, the picture promises something your tech can't deliver. Hold the phone beside the real hand: if the colours match, post it." },
        { p: "The same goes for pictures from the internet. Don't show them as your own work. The article on a [client who brings a photo](lesson:khach-dua-hinh-mau) covers the opposite side of that conversation." },
        {
          table: {
            head: ["What's wrong", "Usual cause", "Try this"],
            rows: [
              ["Dark and grey", "Far from the window, or the window is behind the hand", "Turn so the light comes from the side"],
              ["Yellow", "A warm lamp is still on", "Switch it off and retake"],
              ["Foggy", "Grease on the lens", "Wipe and retake"],
              ["Towel sharp, nails blurred", "The phone focused on the wrong thing", "Tap a nail on the screen"],
              ["White streak on the nail", "Flash or direct sun", "Flash off, thin curtain"],
              ["Looks messy", "Bottles and wipes in the frame", "Plain towel, clear the table"],
            ],
          },
        },
      ],
    },
    {
      id: "one-set-a-day",
      title: "One set a day makes 26 in a month",
      blocks: [
        { p: "Trying to photograph every client wears everyone out. Hanna asks for one set a day from the whole salon. With 26 working days that is 26 sets, and at three photos each, 78 pictures. That is more than you can post." },
        { img: { src: shot("moi-ngay-mot-bo"), w: 900, h: 980, alt: "Video frame “1 set a day”: in a month, 26 real sets", caption: "One a day, 26 in a month." } },
        { p: "Mix them. Include plain one-colour gel, short nails and French as well as the detailed art, on different skin tones and ages. New clients want to see that your ordinary sets are neat, and to spot a hand like their own." },
        { p: "Then use them. Put the best few on your [salon profile](lesson:ho-so-salon), spread the rest over the week with the [7-day posting plan](lesson:lich-dang-bai-7-ngay), and add your [booking link](lesson:chia-se-link) so someone who likes a photo can pick a time." },
      ],
    },
  ],
  howTo: {
    title: "Photograph one set in a few minutes",
    id: "photo-steps",
    after: "lens-and-three-photos",
    supplies: ["Your phone", "A clean, plain beige towel", "A soft, dry cloth for the lens", "Cuticle oil"],
    steps: [
      { name: "Ask", text: "Check that the client is happy to be photographed and posted. If not, offer to take one just for her." },
      { name: "Move to the window", text: "Rest her hand on the towel with the window to one side. Yellow lamp and flash off." },
      { name: "Wipe the lens", text: "Use the dry cloth, then look at the screen to see if the haze is gone." },
      { name: "Take three", text: "Whole hand, closer, then from the side. Tap a nail to focus each time." },
      { name: "Compare", text: "Hold the phone next to the hand, brighten slightly if needed and save to a shared salon folder." },
    ],
  },
  faq: [
    { q: "Do I need a camera or a ring light for nail photos?", a: "No. The video uses a phone, a window, a towel and a clean lens. A white lamp helps in the evening or in a room without daylight." },
    { q: "Why do my nail photos look yellow?", a: "A warm lamp is usually on somewhere, or daylight and lamplight are mixed. Turn the lamps off, go to the window and take it again." },
    { q: "Do I need permission if only the hand is visible?", a: "Ask anyway. People can be recognised from a ring, a tattoo or a scar, and it takes a few seconds. Note the answer." },
    { q: "Can I use a filter?", a: "A small change in brightness is fine. Avoid filters that change the polish colour, because clients choose from those photos and will be let down by the real shade." },
  ],
  related: ["lich-dang-bai-7-ngay", "khach-dua-hinh-mau", "ho-so-salon", "chia-se-link"],
};

export default article;
