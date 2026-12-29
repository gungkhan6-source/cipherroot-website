import type {
  CatalogItem,
  DigitalProductItem,
  PortfolioItem,
  ServiceItem,
} from "@/types/catalog";

export const offerings: CatalogItem[] = [
  {
    id: "gunner-dns",
    slug: "gunner-dns",
    name: "Gunner DNS",
    kind: "product",
    category: "app",
    tagline: "Privacy Shield & DNS Protection",
    description:
      "Privacy-first DNS protection, spyware scanner, ad blocking and network security for Android.",
    longDescription:
      "Privacy-first DNS protection with ad blocking, malware filtering, spyware protection and secure browsing for Android.",
    image: "/images/gunner-dns.webp",
    featured: true,
    href: "/apps/gunner-dns",
    releases: [
      {
        platform: "android",
        label: "Android",
        status: "released",
        storeUrl:
          "https://play.google.com/store/apps/details?id=com.gunner.dns&pcampaignid=web_share",
        ctaLabel: "Google Play",
      },
    ],
  },

  {
    id: "novarec",
    slug: "novarec",
    name: "NovaRec Studio",
    kind: "product",
    category: "tool",
    tagline: "Screen Recorder & Live Streaming",
    description:
      "Record gameplay and tutorials, stream live to Twitch and YouTube, and convert video up to 4K. For Android and Windows.",
    longDescription:
      "Professional screen recorder and live streaming app for creators, gamers and educators. Available now on Android via Google Play and on Windows via the Microsoft Store. Both editions stream live to Twitch and YouTube and include a video converter with output up to 4K UHD (3840×2160).",
    image: "/images/novarec.webp",
    featured: true,
    href: "/apps/novarec",
    releases: [
      {
        platform: "android",
        label: "Android",
        status: "released",
        storeUrl:
          "https://play.google.com/store/apps/details?id=com.shadowrec.shadowrec",
        ctaLabel: "Google Play",
      },
      {
        platform: "windows",
        label: "Windows / PC",
        status: "released",
        storeUrl: "https://apps.microsoft.com/detail/9MTV6FDDQP1V",
        ctaLabel: "Microsoft Store",
      },
    ],
  },

  {
    id: "ravorion",
    slug: "ravorion",
    name: "RAVORION",
    kind: "product",
    category: "saas",
    tagline: "AI Characters on Video Chat",
    description:
      "Live video chat with AI characters. Orion, Atlas and Raven turn on their cameras, talk to you and even to each other.",
    longDescription:
      "RAVORION is a live video chat with fictional AI characters. Orion, Atlas and Raven turn on their cameras, listen, answer out loud and talk to each other. Coming soon to the web and Google Play.",
    image: "/images/ravorion.webp",
    seo: {
      image: "/images/ravorion/video-call.webp",
    },
    featured: true,
    href: "/apps/ravorion",
    releases: [
      {
        platform: "web",
        label: "Web",
        status: "coming-soon",
        ctaLabel: "Coming Soon",
      },
      {
        platform: "android",
        label: "Google Play",
        status: "coming-soon",
        ctaLabel: "Coming Soon",
      },
    ],
  },

  {
    id: "zerogol",
    slug: "zerogol",
    name: "ZeroGol: Zero-Gravity Football",
    kind: "product",
    category: "game",
    tagline: "Zero-Gravity Neon Football",
    description:
      "Neon football without gravity: fly, dash and shoot in fast 3 v 3 matches. Free in your browser.",
    longDescription:
      "ZeroGol is neon football without gravity. Fly through a glass arena above the city, pass, dodge and shoot in three-minute 3 v 3 matches against the computer. Play free in your browser on a PC or a phone.",
    image: "/images/zerogol.webp",
    seo: {
      image: "/images/zerogol/key-art.webp",
    },
    featured: true,
    href: "/games/zerogol",
    // The game itself is static: public/play/zerogol (copied by ZeroGol/Tools/siteye_koy.py).
    releases: [
      {
        platform: "web",
        label: "Web Browser",
        status: "released",
        storeUrl: "/play/zerogol/index.html",
        ctaLabel: "Play Free",
      },
    ],
  },

  {
    id: "matfall",
    slug: "matfall",
    name: "MATFALL: Wrestling Demo",
    kind: "product",
    category: "game",
    tagline: "Pro Wrestling That Looks Real",
    description:
      "A wrestling match that looks like a TV broadcast, and you are in it. Early demo, playable free in your browser.",
    longDescription:
      "MATFALL is a pro wrestling game in development that looks like a live broadcast. Grab, slam, leap from the ropes and beat the count of three. An early demo with one match is playable free in your browser on a PC or a phone.",
    image: "/images/matfall.webp",
    seo: {
      image: "/images/matfall/key-art.webp",
    },
    featured: true,
    href: "/games/matfall",
    // Early demo, still in development. The game is static: public/play/matfall
    // (made by GuresOyunu/Kaynak/siteye_koy.py; run it again for every update).
    releases: [
      {
        platform: "web",
        label: "Web Browser",
        status: "released",
        storeUrl: "/play/matfall/index.html",
        ctaLabel: "Play Demo",
      },
      {
        platform: "android",
        label: "Android",
        status: "coming-soon",
        ctaLabel: "In Development",
      },
    ],
  },

  {
    id: "woklume",
    slug: "woklume",
    name: "Woklume: Chinese Restaurant Simulator",
    kind: "product",
    category: "game",
    tagline: "Chinese Restaurant Simulator",
    description:
      "Run your own Chinese restaurant on the lake: cook in the wok, hire staff, serve guests and grow your business.",
    longDescription:
      "Woklume is a 3D Chinese restaurant simulator. Order supplies, hire your team, cook classic dishes, serve your guests and grow a small dining hall into a famous restaurant. Play free in your browser now; coming soon to Google Play and Windows PC.",
    image: "/images/woklume.webp",
    seo: {
      image: "/images/woklume/key-art.webp",
    },
    featured: true,
    href: "/games/woklume",
    // The browser build is static: public/play/woklume (copied from F:/Woklume/Builds/Web/web).
    releases: [
      {
        platform: "web",
        label: "Web Browser",
        status: "released",
        storeUrl: "/play/woklume/index.html",
        ctaLabel: "Play Free",
      },
      {
        platform: "android",
        label: "Google Play",
        status: "coming-soon",
        ctaLabel: "Coming Soon",
      },
      {
        platform: "windows",
        label: "Windows / PC",
        status: "coming-soon",
        ctaLabel: "Coming Soon",
      },
    ],
  },

  {
    id: "neon-break",
    slug: "neon-break",
    name: "Neon Break: 3D Multiplayer Pool",
    kind: "product",
    category: "game",
    tagline: "3D Multiplayer Pool",
    description:
      "3D billiards in a neon club: pick your character, line up your shot and play against the bot or other players.",
    longDescription:
      "Neon Break is a 3D multiplayer pool game set in a neon club. Pick your character, line up your shot and play against the bot or other players. Coming soon to the web and Google Play.",
    image: "/images/neon-break.webp",
    seo: {
      image: "/images/neon-break/key-art.webp",
    },
    featured: true,
    href: "/games/neon-break",
    releases: [
      {
        platform: "web",
        label: "Web Browser",
        status: "coming-soon",
        ctaLabel: "Coming Soon",
      },
      {
        platform: "android",
        label: "Google Play",
        status: "coming-soon",
        ctaLabel: "Coming Soon",
      },
    ],
  },

  {
    id: "novarec-lyric-studio",
    slug: "novarec-lyric-studio",
    name: "NovaRec Lyric Studio",
    kind: "product",
    category: "tool",
    tagline: "Lyric Video & Music Creation Studio",
    description:
      "Desktop studio for creating and editing lyric videos, built around music, timing and visual presentation.",
    longDescription:
      "NovaRec Lyric Studio is a Windows desktop application currently in development. It focuses on lyric video creation and editing — arranging lyrics against an audio timeline and producing music visuals. Individual features are still being built and no public release is available yet.",
    image: "/images/novarec-lyric-studio.png",
    featured: false,
    href: "/apps/novarec-lyric-studio",
    releases: [
      {
        platform: "windows",
        label: "Windows / PC",
        status: "coming-soon",
        ctaLabel: "Coming Soon",
      },
    ],
  },
];

export const digitalProducts = offerings.filter(
  (item): item is DigitalProductItem => item.kind === "product",
);

// Services are catalog items with kind "service". CipherRoot lists none, so the
// Services module stays hidden on this site.
export const services = offerings.filter(
  (item): item is ServiceItem => item.kind === "service",
);

// Portfolio projects are catalog items with kind "portfolio" — separate from
// products, which are never listed here. CipherRoot has none, so the Portfolio
// module stays hidden on this site.
export const portfolioItems = offerings.filter(
  (item): item is PortfolioItem => item.kind === "portfolio",
);
