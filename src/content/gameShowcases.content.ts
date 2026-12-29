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
  /** A game that runs in the browser: the main button starts it. */
  play?: { href: string; label: string };
  /** Optional early-access / release notice shown above the browser player. */
  note?: string;
  /** Playable but unfinished: the badge is not shown as a finished release. */
  demo?: boolean;
  /** How to play, one group per device. */
  controls?: {
    title: string;
    /** `wide` groups take the full row; `touch` groups come first on phones. */
    groups: { title: string; wide?: boolean; touch?: boolean; items: { input: string; action: string }[] }[];
  };
  videos?: {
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

const zerogol: GameShowcaseContent = {
  slug: "zerogol",
  theme: "neon",
  name: "ZeroGol",
  anchor: "zerogol",
  eyebrow: "Play now in your browser",
  title: "ZEROGOL",
  subtitle: "Zero-Gravity Neon Football",
  description:
    "Football has left the ground. Fly through a glass arena high above a neon city, chase a glowing ball and score from any angle you like. Matches are 3 v 3 and last three minutes, and your teammates and rivals are played by the computer. Free, with nothing to install and no account.",
  keyArt: {
    src: "/images/zerogol/key-art.webp",
    alt: "ZeroGol title art with two glowing players and a neon football in front of a goal above the city",
  },
  featuresTitle: "Features",
  features: [
    "3 v 3 Matches in Three Minutes",
    "Fly in Every Direction",
    "Three Difficulty Levels",
    "Charged Shots and Wall Bounces",
    "Passes, Boosts and Dodges",
    "Earn Coins in Every Match",
    "Colours, Trails and Goal Effects",
    "On PC and on Your Phone",
  ],
  play: { href: "/play/zerogol/index.html", label: "Play Free" },
  controls: {
    title: "How to Play",
    groups: [
      {
        title: "On a PC",
        items: [
          { input: "Move the mouse", action: "Turn the camera; you fly and shoot where you look" },
          { input: "Left mouse or F", action: "Hold to glide to the ball and charge, release to shoot" },
          { input: "Right mouse or E", action: "Steal the ball, or dodge when you have it" },
          { input: "Middle mouse or Q", action: "Pass" },
          { input: "W A S D", action: "Fly forward, left, back and right" },
          { input: "Space / C", action: "Up / down" },
          { input: "Shift", action: "Hold to boost" },
          { input: "P or Esc", action: "Pause and free the mouse" },
        ],
      },
      {
        title: "On a phone (held sideways)",
        touch: true,
        items: [
          { input: "Left thumb", action: "Fly" },
          { input: "Swipe on the right", action: "Turn the camera" },
          { input: "KICK", action: "Hold to charge, release to shoot" },
          { input: "PASS", action: "Pass to a teammate, who gives it back" },
          { input: "DASH", action: "Steal the ball, or dodge when you have it" },
          { input: "BOOST", action: "Fly faster" },
          { input: "UP / DOWN", action: "Climb or drop" },
        ],
      },
      {
        title: "Combinations",
        wide: true,
        items: [
          { input: "W + Shift", action: "Chase the ball at full speed. Let go now and then so the boost refills." },
          { input: "W + Space or C", action: "Climb or dive while flying forward to meet a high or low ball." },
          { input: "Hold left mouse, aim, release", action: "The longer you hold, the harder the shot. Aim with the mouse while it charges." },
          { input: "Q, fly on, left mouse", action: "Pass, keep flying at the goal and shoot when your teammate plays it back." },
          { input: "E with the ball, then left mouse", action: "Dodge past the defender and shoot before the others close in." },
          { input: "E, then Q", action: "Steal the ball and pass it on at once." },
        ],
      },
    ],
  },
  gallery: {
    title: "ZeroGol gallery",
    images: [
      {
        src: "/images/zerogol/goal.webp",
        alt: "Teal player next to the ball inside the orange goal under the word GOAL",
        caption: "Goal! The ball is over the line.",
      },
      {
        src: "/images/zerogol/strike.webp",
        alt: "Teal player kicking the ball in front of the orange goal while two rivals close in",
        caption: "A shot with two rivals in the way.",
      },
      {
        src: "/images/zerogol/close-range.webp",
        alt: "Teal player with the ball right beside the orange goal",
        caption: "One step from the goal.",
      },
      {
        src: "/images/zerogol/run-up.webp",
        alt: "Teal player flying towards the goal with a coloured trail behind the ball",
        caption: "Flying at the goal with the ball.",
      },
      {
        src: "/images/zerogol/dodge.webp",
        alt: "Teal player passing a rival in front of the goal under the word DODGED",
        caption: "Dodged: past the defender.",
      },
      {
        src: "/images/zerogol/phone.webp",
        alt: "ZeroGol on a phone with the kick, pass, dash and boost buttons on the screen",
        caption: "The same match on a phone.",
      },
    ],
  },
  platforms: {
    title: "Platforms",
    description: "ZeroGol runs in the browser on a PC or a phone. The first start downloads about 16 MB.",
    comingSoon: "Coming Soon",
    platformsLabel: "Platforms",
  },
  detailHref: "/games/zerogol",
  detailLabel: "More About ZeroGol",
  card: {
    badge: "Play Free",
    showcaseLabel: "View Showcase",
  },
};

const matfall: GameShowcaseContent = {
  slug: "matfall",
  theme: "lantern",
  name: "MATFALL",
  anchor: "matfall",
  eyebrow: "Demo · In development",
  title: "MATFALL",
  subtitle: "Pro Wrestling That Looks Real",
  description:
    "Step through the ropes into a match that looks like a live broadcast. Lock up, slam your rival, leap from the corner and hold on until she taps out. This is an early demo with one match-up: the game is still being built, and new moves will be added here as they are ready.",
  keyArt: {
    src: "/images/matfall/key-art.webp",
    alt: "A red-haired wrestler leaping from the ropes at her blonde rival in a packed arena",
  },
  featuresTitle: "In the demo",
  features: [
    "One Full Match Against the Computer",
    "Lock-Ups You Win by Tapping Fast",
    "Body Slams for Both Wrestlers",
    "Punches, Kicks and a Combo",
    "Block or Dodge at the Right Moment",
    "Leaps From the Ropes",
    "Leg Lock and Arm Lock Submissions",
    "A Referee Who Counts to Three",
  ],
  play: { href: "/play/matfall/index.html", label: "Play the Demo" },
  demo: true,
  controls: {
    title: "How to Play",
    groups: [
      {
        title: "On a PC",
        items: [
          { input: "Arrows or WASD", action: "Walk around the ring" },
          { input: "Shift", action: "Hold to run" },
          { input: "Space", action: "Grab your rival when you are close" },
          { input: "X / V", action: "Punch / kick" },
          { input: "F", action: "Defend when the ! appears over your rival" },
          { input: "C", action: "Climb the ropes and leap" },
          { input: "Drag with the mouse", action: "Turn your wrestler around while she stands still (Q / E do the same)" },
          { input: "R", action: "New match" },
        ],
      },
      {
        title: "On a phone (held sideways)",
        touch: true,
        items: [
          { input: "Left pad", action: "Walk around the ring" },
          { input: "THROW", action: "Grab when you are close, then tap fast; also to get up or break free" },
          { input: "PUNCH / KICK", action: "Strike" },
          { input: "DEFEND", action: "Block or dodge when the ! appears" },
          { input: "CLIMB", action: "Climb the ropes and leap" },
          { input: "RUN", action: "Hold while walking" },
        ],
      },
      {
        title: "Combinations",
        wide: true,
        items: [
          { input: "Space, then Space fast", action: "Grab, then tap as fast as you can: win the lock-up and you slam her, lose it and she slams you." },
          { input: "Shift + arrow at her", action: "She charges back, you crash together and go straight into the lock-up with a bigger slam." },
          { input: "X, then V or X", action: "Punch and follow it at once with a kick or another punch." },
          { input: "F on orange", action: "Block: you take almost no damage." },
          { input: "F on green, then X or V", action: "Dodge under the strike. She is open for a moment and your next hit counts double." },
          { input: "C, then Space fast", action: "Leap onto her from the ropes, hook the leg and tap to make her give up." },
          { input: "Space fast on the mat", action: "Get up before the count of three, or pull your arm free." },
          { input: "F as her legs close", action: "Kick your way out of the arm lock early." },
        ],
      },
    ],
  },
  gallery: {
    title: "MATFALL gallery",
    images: [
      { src: "/images/matfall/leap.webp", alt: "Red-haired wrestler in the air above the ring, diving at her blonde rival", caption: "Off the ropes." },
      { src: "/images/matfall/slam.webp", alt: "Red-haired wrestler lifting her rival before a body slam while the referee watches", caption: "Up, and then down: the body slam." },
      { src: "/images/matfall/kick.webp", alt: "Red-haired wrestler landing a kick that doubles her rival over", caption: "A kick that lands." },
      { src: "/images/matfall/count.webp", alt: "Referee on the mat counting one next to the fallen blonde wrestler", caption: "One... will she get up?" },
      { src: "/images/matfall/leg-lock.webp", alt: "Red-haired wrestler holding a leg lock on the mat with a gold bar filling below", caption: "Hold the leg until she taps out." },
      { src: "/images/matfall/winner.webp", alt: "Referee raising the arm of the smiling winner under the words Your rival taps out", caption: "The winner." },
    ],
  },
  platforms: {
    title: "Platforms",
    description:
      "The demo runs in the browser on a PC or a phone. A match downloads about 45 MB, so Wi-Fi is best. The wrestlers are invented characters, and the footage was made with AI.",
    comingSoon: "In Development",
    platformsLabel: "Platforms",
  },
  detailHref: "/games/matfall",
  detailLabel: "More About MATFALL",
  card: {
    badge: "Demo · In Development",
    showcaseLabel: "View Showcase",
  },
};

const woklume: GameShowcaseContent = {
  slug: "woklume",
  theme: "lantern",
  name: "Woklume",
  anchor: "woklume",
  eyebrow: "Play now in your browser",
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
  play: { href: "/play/woklume/index.html", label: "Play Free" },
  note: "Early Web Release: Woklume has passed Google Play testing and is launching soon on Google Play. The game is still actively being polished — if you encounter any visual glitches, updates are on the way. Thanks for playing early!",
  controls: {
    title: "How to Play",
    groups: [
      {
        title: "On a PC",
        items: [
          { input: "W A S D / Arrows", action: "Walk around the restaurant, kitchen and garden" },
          { input: "Mouse (click game)", action: "Look around; Esc releases the cursor" },
          { input: "Left Shift", action: "Run" },
          { input: "E", action: "Interact, pick up, open fridges, cook or serve" },
          { input: "1 – 9", action: "Trigger the action buttons shown on screen" },
          { input: "C", action: "Crouch to reach lower shelves" },
          { input: "V", action: "Switch 1st / 3rd person camera (when playing staff)" },
          { input: "Esc", action: "Release the cursor or open the pause menu" },
        ],
      },
      {
        title: "On a phone (held sideways)",
        touch: true,
        items: [
          { input: "Left thumb", action: "Move with the on-screen joystick" },
          { input: "Drag on the right", action: "Look around" },
          { input: "Hand / Action button", action: "Pick up, cook, serve or open the Manager PC" },
          { input: "Crouch", action: "Reach lower shelves" },
          { input: "1st Cam", action: "Switch 1st / 3rd person camera (when playing staff)" },
        ],
      },
    ],
  },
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
    description:
      "Woklume has passed Google Play testing and is coming soon to Google Play and Windows / PC. The browser version is an early release still receiving regular updates and visual fixes (about 86 MB on first load — Wi-Fi and a desktop browser are recommended).",
    comingSoon: "Coming Soon",
    platformsLabel: "Platforms",
  },
  detailHref: "/games/woklume",
  detailLabel: "More About Woklume",
  card: {
    badge: "Play Free",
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

export const gameShowcases: GameShowcaseContent[] = [zerogol, matfall, woklume, neonBreak];
