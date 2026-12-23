/**
 * Game showcase copy on /games and on the detail pages, one entry per game.
 *
 * Platforms are not listed here: they come from each game's releases in
 * src/data/offerings.ts, so the card, the showcase and the detail page always
 * agree on what is released and what is still coming soon.
 */

export interface GameImage {
  src: string;
  alt: string;
  caption: string;
}

export interface GameVideo {
  /** YouTube video id. */
  id: string;
  title: string;
  description: string;
  poster: string;
}

/** Color set of a showcase, defined in components/games/gameThemes.ts. */
export type GameTheme = "lantern" | "neon";

export interface GameShowcaseContent {
  /** Catalog slug of the game. */
  slug: string;
  theme: GameTheme;
  name: string;
  /** In-page anchor of the showcase section (without "#"). */
  anchor: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  keyArt: { src: string; alt: string };
  featuresTitle: string;
  features: string[];
  videos: {
    /** In-page anchor of the videos (without "#"). */
    anchor: string;
    title: string;
    watchTrailer: string;
    play: (title: string) => string;
    trailer: GameVideo;
    more: GameVideo[];
  };
  gallery: {
    title: string;
    images: GameImage[];
  };
  platforms: {
    title: string;
    description: string;
    comingSoon: string;
    platformsLabel: string;
  };
  detailHref: string;
  detailLabel: string;
  /** Card additions on the /games list. */
  card: {
    badge: string;
    showcaseLabel: string;
  };
}

const woklume: GameShowcaseContent = {
  slug: "woklume",
  theme: "lantern",
  name: "Woklume",
  anchor: "woklume",
  eyebrow: "Featured game",
  title: "WOKLUME",
  subtitle: "Chinese Restaurant Simulator",
  description:
    "Open your own Chinese restaurant on the lake. Order supplies, hire your team, cook in the wok, steam dumplings, serve your guests and close the till at the end of the day. Take any job yourself or let your staff run it, and grow a small dining hall into a famous restaurant.",
  keyArt: {
    src: "/images/woklume/key-art.webp",
    alt: "Woklume: Chinese Restaurant Simulator title art with a lakeside pagoda restaurant at sunset",
  },
  featuresTitle: "Features",
  features: [
    "Cook Classic Chinese Dishes",
    "Hire and Manage Staff",
    "Play as Cook, Waiter or Dishwasher",
    "Order Supplies and Plan Your Menu",
    "Guests Who Eat, Drink and Pay",
    "Lakeside 3D Restaurant",
    "Guided Tutorials or Free Play",
    "Grow From Opening Day",
  ],
  videos: {
    anchor: "woklume-videos",
    title: "Trailer and Development Videos",
    watchTrailer: "Watch Trailer",
    play: (title) => `Play video: ${title}`,
    trailer: {
      id: "03hPKWfcef0",
      title: "WOKLUME: Chinese Restaurant Simulator | Official Gameplay Trailer",
      description: "The official gameplay trailer: the restaurant, the kitchen and the guests.",
      poster: "/images/woklume/key-art.webp",
    },
    more: [
      {
        id: "CjAz2FDka98",
        title: "WOKLUME: Chinese Restaurant Simulator | First Development Diary #1",
        description: "The first development diary: how the restaurant is being built.",
        poster: "/images/woklume/main-menu.webp",
      },
      {
        id: "N9ZOThwpXrA",
        title: "One Character, Two Games! | Blender Rigging & Animation",
        description: "Rigging and animating a restaurant character in Blender.",
        poster: "/images/woklume/guest-animation.webp",
      },
    ],
  },
  gallery: {
    title: "Woklume gallery",
    images: [
      {
        src: "/images/woklume/main-menu.webp",
        alt: "Woklume main menu in front of the lakeside restaurant",
        caption: "The main menu.",
      },
      {
        src: "/images/woklume/grand-opening.webp",
        alt: "Comic page announcing the grand opening of Woklume",
        caption: "Opening day, told as a comic.",
      },
      {
        src: "/images/woklume/how-to-play.webp",
        alt: "Comic page explaining the tutorials and free play in Woklume",
        caption: "Follow the guided tutorials or switch them off and play freely.",
      },
      {
        src: "/images/woklume/kitchen-counter.webp",
        alt: "Cook behind the kitchen counter with finished dishes and steamer baskets",
        caption: "Finished dishes on the kitchen counter, ready to serve.",
      },
      {
        src: "/images/woklume/dining-hall.webp",
        alt: "Red dining hall with laid tables and paper lanterns",
        caption: "The dining hall before the first guests arrive.",
      },
      {
        src: "/images/woklume/lake-bridge.webp",
        alt: "Wooden bridge over the lake with blossoming cherry trees",
        caption: "The bridge over the lake, lined with cherry trees.",
      },
    ],
  },
  platforms: {
    title: "Platforms",
    description: "Woklume has passed testing and is being prepared for release on these platforms.",
    comingSoon: "Coming Soon",
    platformsLabel: "Platforms",
  },
  detailHref: "/games/woklume",
  detailLabel: "More About Woklume",
  card: {
    badge: "Coming Soon",
    showcaseLabel: "View Showcase",
  },
};

const neonBreak: GameShowcaseContent = {
  slug: "neon-break",
  theme: "neon",
  name: "Neon Break",
  anchor: "neon-break",
  eyebrow: "Featured game",
  title: "NEON BREAK",
  subtitle: "3D Multiplayer Pool",
  description:
    "Step into a neon club where 3D billiards meets competitive multiplayer. Pick your character, line up your shot and play against the bot or other players around the table.",
  keyArt: {
    src: "/images/neon-break/key-art.webp",
    alt: "Neon Break: 3D Multiplayer Pool title art with three players around a neon-lit pool table",
  },
  featuresTitle: "Features",
  features: [
    "3D Billiards Gameplay",
    "Multiplayer Matches",
    "Matches Against the Bot",
    "Character Selection",
    "Neon 3D Environments",
    "Coins, XP and High Scores",
  ],
  videos: {
    anchor: "neon-break-videos",
    title: "Gameplay Trailer",
    watchTrailer: "Watch Trailer",
    play: (title) => `Play video: ${title}`,
    trailer: {
      id: "Yz9f3Ng7qWI",
      title: "NEON BREAK | Official 3D Multiplayer Pool Gameplay Trailer",
      description: "The official gameplay trailer: the table, the players and the neon club.",
      poster: "/images/neon-break/key-art.webp",
    },
    more: [],
  },
  gallery: {
    title: "Neon Break gallery",
    images: [
      {
        src: "/images/neon-break/pool-table.webp",
        alt: "Two characters at a pool table in the neon club during a match",
        caption: "A match in the neon club.",
      },
      {
        src: "/images/neon-break/character-select.webp",
        alt: "Character selection screen with a frog in a tracksuit and three more characters",
        caption: "Choose who you play as, from a frog in a tracksuit to a rock fan.",
      },
      {
        src: "/images/neon-break/table-football.webp",
        alt: "Neon Break artwork with two players at a neon table football table",
        caption: "Neon Break artwork.",
      },
    ],
  },
  platforms: {
    title: "Platforms",
    description: "Neon Break has passed testing and is being prepared for release on these platforms.",
    comingSoon: "Coming Soon",
    platformsLabel: "Platforms",
  },
  detailHref: "/games/neon-break",
  detailLabel: "More About Neon Break",
  card: {
    badge: "Coming Soon",
    showcaseLabel: "View Showcase",
  },
};

export const gameShowcases: GameShowcaseContent[] = [woklume, neonBreak];
