import { siteConfig } from "@/config/site.config";
import type { LegalPageContent } from "@/content/legal.content";

/**
 * NovaRec Studio for Windows: extra copy on /apps/novarec and its own privacy
 * policy. Google's OAuth review reads both pages, so the text must match what
 * the app really does (electron/main.js: youtube.readonly, liveStreams.list,
 * liveBroadcasts.list). Update it before the app asks for any other data.
 */
export const novarecPrivacyPath = "/apps/novarec/privacy-policy";

export const novarecWindowsContent = {
  slug: "novarec",
  title: "NovaRec Studio for Windows",
  description:
    "The Windows edition records your screen and games, streams live and edits your videos on your own computer. It is free on the Microsoft Store, with no watermark and no account required.",
  store: {
    label: "Get it from Microsoft Store",
    href: "https://apps.microsoft.com/detail/9MTV6FDDQP1V",
  },
  screenshots: [
    { src: "/images/novarec/windows-record.webp", alt: "NovaRec Studio recording a game in 1080p at 60 frames per second", caption: "Record your screen in up to 4K" },
    { src: "/images/novarec/windows-gallery.webp", alt: "NovaRec Studio gallery with screen, live and replay recordings", caption: "Play, trim and convert recordings in one place" },
    { src: "/images/novarec/windows-live.webp", alt: "NovaRec Studio live page with YouTube, Twitch and custom RTMP options", caption: "Stream to YouTube, Twitch or your own server" },
    { src: "/images/novarec/windows-convert.webp", alt: "NovaRec Studio converter with vertical Shorts layouts", caption: "Convert videos up to 4K or turn them into vertical Shorts" },
  ],
  features: [
    { title: "Screen and game recording", description: "Record in up to 4K with system sound, your microphone and a camera overlay." },
    { title: "Instant replay", description: "Keep the last moments in memory and save them with one key." },
    { title: "Live streaming", description: "Stream to YouTube, Twitch or your own RTMP server and record at the same time." },
    { title: "4K video converter", description: "Convert videos to 4K UHD (3840×2160), 1080p, 720p, square or vertical Shorts, and save them as MP4, MKV, WebM, GIF or MP3." },
  ],
  youtube: {
    title: "How NovaRec Studio Uses Your YouTube Account",
    paragraphs: [
      "Connecting a YouTube account is optional. You can always stream by pasting your stream key yourself.",
      "If you connect, NovaRec Studio asks Google for read-only access to your YouTube account. It cannot upload, change or delete anything on your channel. It uses the access only to:",
    ],
    bullets: [
      "Fetch your stream key when you press the button, so you do not have to copy it by hand",
      "Show whether your broadcast is public, unlisted or private before you go live",
      "Notice that you ended the broadcast in YouTube Studio and stop sending video",
    ],
    linkLabel: "Read the NovaRec Studio Privacy Policy",
  },
};

export const novarecPrivacyContent: LegalPageContent = {
  title: "NovaRec Studio for Windows Privacy Policy",
  metaDescription:
    "What NovaRec Studio for Windows stores on your computer, how it uses read-only YouTube data and how to disconnect your Google account.",
  updated: "2026-12-25",
  intro:
    "NovaRec Studio for Windows is a screen recorder, live streaming and video editing app by CipherRoot Software. This policy covers the Windows edition only. Your recordings stay on your computer, and we do not run a server that receives your data.",
  sections: [
    {
      title: "Recordings and Settings",
      paragraphs: [
        "The app captures your screen, sound, microphone and camera only when you use those features. Recordings, instant replays and converted videos are saved in the folder you choose. We never receive them.",
        "Your settings, including any stream key you enter or fetch, are saved in a settings file in your Windows user folder. They are not sent to us. The app contains no advertising and no analytics.",
      ],
    },
    {
      title: "Live Streaming",
      paragraphs: [
        "When you start a live stream, the app sends your video, sound and stream key directly to the service you selected, such as YouTube, Twitch or your own RTMP server. That service handles the stream under its own terms and privacy policy.",
      ],
    },
    {
      title: "Google and YouTube Data We Access",
      paragraphs: [
        "Connecting a YouTube account is optional. NovaRec Studio uses YouTube API Services and asks for one permission: read-only access to your YouTube account (youtube.readonly). With it, the app reads only:",
      ],
      bullets: [
        "Your live stream settings: stream key, stream address and stream title",
        "Your live broadcasts: identifier, title, visibility (public, unlisted or private), status and whether they start automatically",
      ],
    },
    {
      title: "How We Use Google and YouTube Data",
      paragraphs: ["The data is used only for features you can see in the app:"],
      bullets: [
        "To fill in your stream key when you ask for it",
        "To show the visibility of your broadcast before you go live",
        "To stop streaming when you end the broadcast in YouTube Studio",
      ],
    },
    {
      title: "Storage and Protection",
      paragraphs: [
        "The Google sign-in tokens are saved only on your computer and are encrypted with Windows data protection for your Windows account. If you fetch your stream key, it is saved in the app's settings file on your computer. Broadcast information is used while the app is running and is not saved.",
        "The app talks to Google directly over an encrypted connection. Google and YouTube data does not pass through our servers.",
      ],
    },
    {
      title: "Sharing",
      paragraphs: [
        "We do not receive, sell or share your Google or YouTube data. The app does not use it for advertising or to train artificial intelligence models. Your stream key is sent only to YouTube, when you start a stream.",
        "NovaRec Studio's use and transfer of information received from Google APIs to any other app will adhere to the Google API Services User Data Policy, including the Limited Use requirements.",
      ],
    },
    {
      title: "Disconnecting and Deleting Your Data",
      paragraphs: [
        "Press the disconnect button on the Live page. The app deletes the saved tokens from your computer and asks Google to revoke the permission. You can also remove NovaRec Studio at any time in your Google Account security settings.",
        "To delete a saved stream key, clear it in the app's settings and save. Uninstalling the app does not delete your recordings.",
      ],
    },
    {
      title: "Changes and Contact",
      paragraphs: [
        "If the app starts to use other data, we will update this policy and its date first.",
        `For questions about this policy, contact CipherRoot Software at ${siteConfig.email}.`,
      ],
    },
  ],
};

export const novarecPrivacyLinks = {
  title: "Related Links",
  items: [
    { label: "YouTube Terms of Service", href: "https://www.youtube.com/t/terms" },
    { label: "Google Privacy Policy", href: "https://policies.google.com/privacy" },
    { label: "Google API Services User Data Policy", href: "https://developers.google.com/terms/api-services-user-data-policy" },
    { label: "Remove app access in your Google Account", href: "https://myaccount.google.com/permissions" },
  ],
};
