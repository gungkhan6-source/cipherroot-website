/**
 * RAVORION copy on /apps/ravorion. Platforms come from the RAVORION releases
 * in src/data/offerings.ts.
 */

export interface RavorionContent {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  /** Always visible: the people on screen are AI characters. */
  disclosure: string;
  teaser: {
    title: string;
    /** YouTube video id. */
    id: string;
    videoTitle: string;
    poster: string;
    playLabel: string;
  };
  featuresTitle: string;
  features: Array<{ title: string; description: string }>;
  platforms: {
    title: string;
    description: string;
    comingSoon: string;
    label: string;
  };
}

export const ravorionContent: RavorionContent = {
  slug: "ravorion",
  badge: "Coming Soon",
  title: "RAVORION",
  subtitle: "AI Characters Who Turn On Their Cameras",
  description:
    "Start a live video chat with Orion, Atlas and Raven. They turn on their cameras, listen, answer out loud and even talk to each other while you watch or join in.",
  disclosure: "Orion, Atlas and Raven are fictional AI characters, not real people. Their faces and voices are computer-generated.",
  teaser: {
    title: "Watch the Teaser",
    id: "XUCxtOzykH8",
    videoTitle: "RAVORION | AI Characters Who Turn On Their Cameras (Official Teaser)",
    poster: "/images/ravorion/video-call.webp",
    playLabel: "Play the RAVORION teaser",
  },
  featuresTitle: "What You Can Do",
  features: [
    { title: "Video chat with AI", description: "The characters appear on camera and speak, instead of only sending text." },
    { title: "Talk or type", description: "Use your microphone or write a message. They answer either way." },
    { title: "Let them talk to each other", description: "Connect the characters, pick up the popcorn and join in whenever you like." },
    { title: "English and Turkish", description: "Switch the language of the app and of the conversation." },
  ],
  platforms: {
    title: "Where You Can Use It",
    description: "RAVORION will open on the web and as an Android app on Google Play.",
    comingSoon: "Coming Soon",
    label: "RAVORION platforms",
  },
};
