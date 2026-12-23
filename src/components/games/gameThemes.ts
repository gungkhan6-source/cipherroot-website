import type { GameTheme } from "@/content/gameShowcases.content";

/** Full class names per theme, so Tailwind finds them. */
export const gameThemes: Record<
  GameTheme,
  { glow: string; heroGlow: string; eyebrow: string; title: string; button: string; dot: string; imageShadow: string; heroImage: string }
> = {
  lantern: {
    glow: "bg-[radial-gradient(ellipse_at_15%_0%,rgba(220,38,38,0.2),transparent_55%),radial-gradient(ellipse_at_90%_60%,rgba(245,158,11,0.1),transparent_55%)]",
    heroGlow: "bg-[radial-gradient(ellipse_at_20%_0%,rgba(220,38,38,0.24),transparent_60%),radial-gradient(ellipse_at_85%_40%,rgba(245,158,11,0.12),transparent_55%)]",
    eyebrow: "text-amber-400",
    title: "from-amber-200 via-amber-400 to-red-500",
    button: "bg-red-700 hover:bg-red-600",
    dot: "bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.7)]",
    imageShadow: "shadow-red-950/30",
    heroImage: "border-amber-500/20 shadow-red-950/50",
  },
  neon: {
    glow: "bg-[radial-gradient(ellipse_at_15%_0%,rgba(219,39,119,0.2),transparent_55%),radial-gradient(ellipse_at_90%_60%,rgba(14,165,233,0.14),transparent_55%)]",
    heroGlow: "bg-[radial-gradient(ellipse_at_20%_0%,rgba(14,165,233,0.22),transparent_60%),radial-gradient(ellipse_at_85%_40%,rgba(219,39,119,0.18),transparent_55%)]",
    eyebrow: "text-sky-400",
    title: "from-sky-300 via-fuchsia-400 to-pink-500",
    button: "bg-pink-700 hover:bg-pink-600",
    dot: "bg-pink-400 shadow-[0_0_10px_rgba(244,114,182,0.7)]",
    imageShadow: "shadow-fuchsia-950/30",
    heroImage: "border-fuchsia-500/20 shadow-fuchsia-950/50",
  },
};
