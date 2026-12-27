/**
 * The e-books: their pages under /book and their sections on the home page.
 */

export interface BookContent {
  /** Page address on this site. */
  path: string;
  pageCount: number;
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  badge: string;
  cover: string;
  coverAlt: string;
  facts: string[];
  intro: string[];
  /** Gumroad product link. While it is empty the page says "Coming Soon". */
  buyUrl: string;
  price: string;
  buyLabel: string;
  comingSoon: string;
  buyNote: string;
  sample: { href: string; label: string };
  pagesTitle: string;
  pages: Array<{ src: string; alt: string }>;
  chaptersTitle: string;
  chapters: string[];
  detailsTitle: string;
  details: Array<{ title: string; description: string }>;
  disclosure: string;
  learnMore: string;
}

export const bookContent: BookContent = {
  path: "/book",
  pageCount: 80,
  metaTitle: "My Werewolf Is a German Shepherd: Making Games with AI",
  metaDescription:
    "An 80-page e-book about building games with Claude and Gemini: the real requests, the screenshots and the mistakes. Read chapter 1 for free.",
  title: "My Werewolf Is a German Shepherd",
  subtitle: "How I build games with Claude and Gemini, mistakes included",
  badge: "E-Book",
  cover: "/images/book/cover.webp",
  coverAlt: "Cover of My Werewolf Is a German Shepherd: a German Shepherd on the left, a werewolf on the right",
  facts: ["80 pages", "12 chapters", "PDF", "English"],
  intro: [
    "My werewolf started out as a dog from a model pack. This book shows how he got into the game, and what went wrong on the way.",
    "It isn’t a coding course and it doesn’t promise you a hit. It is a record of real work on real games: what I asked the AI for, what came back, where it broke and how it was fixed.",
  ],
  buyUrl: "https://gungkhan.gumroad.com/l/werewolf",
  price: "$7",
  buyLabel: "Buy the PDF",
  comingSoon: "Coming Soon",
  buyNote: "Payment and download are handled by Gumroad.",
  sample: {
    href: "/books/my-werewolf-is-a-german-shepherd-sample.pdf",
    label: "Read Chapter 1 Free (PDF)",
  },
  pagesTitle: "A Look Inside",
  pages: [
    { src: "/images/book/dog-to-wolf.webp", alt: "Page 17: the dog model, the same head on the workbench, and the finished werewolf in the game" },
    { src: "/images/book/one-by-one.webp", alt: "Page 29: the same hand photographed four times while effects are switched off one by one" },
    { src: "/images/book/bot-pictures.webp", alt: "Page 41: pictures taken by the test bot before and after a lighting repair" },
    { src: "/images/book/picture-and-game.webp", alt: "Page 60: the picture a racing game was meant to look like, and the game itself" },
  ],
  chaptersTitle: "Twelve Chapters",
  chapters: [
    "One street, one flash",
    "A request the AI can’t misread",
    "Where do the characters come from?",
    "From man to wolf: a transformation scene",
    "The dark line on the wrist: hunting a bug",
    "It says “Succeeded,” but the game won’t open",
    "Bots that play the game for me",
    "From a PC to a cheap phone",
    "The one line that froze my computer",
    "The game I deleted",
    "Faces that turn on their camera and answer",
    "From folder to store: name, price, trailer",
  ],
  detailsTitle: "Good to Know",
  details: [
    { title: "Who it is for", description: "People who want to make a game with AI and don’t have a team. You don’t need to know how to program to read it." },
    { title: "What you can use right away", description: "Request patterns, “Your turn” pages to fill in, and twelve requests to copy at the end." },
  ],
  disclosure:
    "This book was written and designed with help from Claude. It is not affiliated with Anthropic or Google.",
  learnMore: "Look Inside",
};

export const lipstickBookContent: BookContent = {
  path: "/book/her-lipstick-kept-turning-pink",
  pageCount: 77,
  metaTitle: "Her Lipstick Kept Turning Pink: Building AI Video Characters",
  metaDescription:
    "A 77-page e-book about building AI characters that turn on their cameras and answer: real pictures, measured numbers and the mistakes. Read chapter 3 for free.",
  title: "Her Lipstick Kept Turning Pink",
  subtitle: "How I built AI characters that turn on their cameras and answer, mistakes included",
  badge: "E-Book",
  cover: "/images/lipstick/cover.webp",
  coverAlt: "Cover of Her Lipstick Kept Turning Pink: an invented woman with red hair and black lipstick, and six close-ups in which the lipstick changes from pink to black",
  facts: ["77 pages", "12 chapters", "PDF", "English"],
  intro: [
    "Raven wears black lipstick. Every time she spoke, the AI painted it pink. This book follows five days of building RAVORION, a video call with invented characters.",
    "One face tore itself apart, a woman answered with a man’s voice, and the cat joined the call. You see what I asked for, what came back and how it was fixed.",
  ],
  buyUrl: "https://gungkhan.gumroad.com/l/lipstick",
  price: "$7",
  buyLabel: "Buy the PDF",
  comingSoon: "Coming Soon",
  buyNote: "Payment and download are handled by Gumroad.",
  sample: {
    href: "/books/her-lipstick-kept-turning-pink-sample.pdf",
    label: "Read Chapter 3 Free (PDF)",
  },
  pagesTitle: "A Look Inside",
  pages: [
    { src: "/images/lipstick/lipstick.webp", alt: "Page 17: six close-ups of a speaking mouth, from pink lipstick to black" },
    { src: "/images/lipstick/three-ways.webp", alt: "Page 23: a room in which the character has turned into a black shadow" },
    { src: "/images/lipstick/her-own-blink.webp", alt: "Page 32: ten small pictures of the character blinking" },
    { src: "/images/lipstick/the-cat.webp", alt: "Page 47: an orange cat laughing in front of a computer" },
  ],
  chaptersTitle: "Twelve Chapters",
  chapters: [
    "A face that answers",
    "People who were never born",
    "Her lipstick kept turning pink",
    "The face that tore itself apart",
    "Eight seconds of being alive",
    "A high voice is not a woman’s voice",
    "The longest three seconds",
    "The cat joins the call",
    "Two people, one camera",
    "Honestly, stop saying honestly",
    "The label stays on",
    "Now they play games",
  ],
  detailsTitle: "Good to Know",
  details: [
    { title: "Who it is for", description: "People who want to build an AI character, or are curious what is behind one. You don’t need to know how to program to read it." },
    { title: "What you can use right away", description: "Requests to adapt, a “Your turn” page in every chapter, and twelve requests to copy at the end." },
    { title: "What it is not", description: "It isn’t a coding course, and it doesn’t include the software. RAVORION itself is still a prototype and isn’t on sale." },
    { title: "The people in the pictures", description: "Every character is invented. No face in the book belongs to a real person." },
  ],
  disclosure:
    "This book was written and designed with help from Claude. It is not affiliated with Anthropic or Google.",
  learnMore: "Look Inside",
};
