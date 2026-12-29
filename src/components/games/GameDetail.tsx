import Image from "next/image";
import type { GameShowcaseContent } from "@/content/gameShowcases.content";
import type { PlatformRelease } from "@/types/catalog";
import GameControls from "./GameControls";
import GamePlayer from "./GamePlayer";
import GameShowcase from "./GameShowcase";
import { gameThemes } from "./gameThemes";

type Props = {
  releases: PlatformRelease[];
  content: GameShowcaseContent;
};

/**
 * Detail page of a showcased game: hero with the key art, then the showcase (features,
 * videos, gallery, platforms). The page title is the only h1.
 */
export default function GameDetail({ releases, content }: Props) {
  const theme = gameThemes[content.theme];
  // Playable games start from here; the others lead to their trailer.
  const mainAction =
    (content.play && { href: "#play", label: content.play.label }) ??
    (content.videos && { href: `#${content.videos.anchor}`, label: content.videos.watchTrailer });

  return (
    <main id="main-content" className="bg-surface-3 text-ink">

      <section className="relative overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${theme.heroGlow}`}
        />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <span
              className={`inline-flex items-center gap-2 rounded-full px-4 py-1 text-sm font-medium ${
                content.play && !content.demo ? "bg-success/15 text-green-400" : "bg-warning/15 text-yellow-400"
              }`}
            >
              <span aria-hidden="true">●</span>
              {content.card.badge}
            </span>

            <h1 className="mt-6">
              <span className={`block bg-gradient-to-r ${theme.title} bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl lg:text-7xl`}>
                {content.title}
              </span>{" "}
              <span className="mt-3 block text-xl font-semibold text-ink sm:text-2xl">{content.subtitle}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-pretty text-base leading-8 text-ink-muted sm:text-lg">
              {content.description}
            </p>

            {mainAction && (
              <a
                href={mainAction.href}
                className={`mt-8 inline-flex w-full items-center justify-center gap-3 whitespace-nowrap rounded-xl ${theme.button} px-7 py-4 text-lg font-bold text-ink shadow-lg transition  sm:w-auto`}
              >
                {mainAction.label}
              </a>
            )}
          </div>

          <div className={`relative aspect-video overflow-hidden rounded-3xl border shadow-2xl ${theme.heroImage}`}>
            <Image
              src={content.keyArt.src}
              alt={content.keyArt.alt}
              fill
              priority
              sizes="(min-width: 1280px) 650px, (min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* The game: in the page or full screen */}
      {content.play && (
        <section
          id="play"
          aria-label={`Play ${content.name}`}
          className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-16 sm:px-8 sm:pb-20"
        >
          {content.note && (
            <p className="mb-6 rounded-2xl border border-warning/30 bg-warning/10 px-5 py-4 text-sm leading-6 text-yellow-200 sm:text-base">
              {content.note}
            </p>
          )}
          <GamePlayer
            src={content.play.href}
            name={content.name}
            poster={content.keyArt.src}
            buttonClass={theme.button}
          />
          {content.controls && (
            <div id="how-to-play" className="mt-10 scroll-mt-24">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">{content.controls.title}</h2>
              <GameControls groups={content.controls.groups} />
            </div>
          )}
        </section>
      )}

      <GameShowcase releases={releases} content={content} intro={false} />

    </main>
  );
}
