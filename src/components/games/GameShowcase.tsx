import Image from "next/image";
import Link from "next/link";
import YandexAd from "@/components/YandexAd";
import YouTubeVideo from "@/components/media/YouTubeVideo";
import type { GameShowcaseContent } from "@/content/gameShowcases.content";
import type { PlatformRelease } from "@/types/catalog";
import { gameThemes } from "./gameThemes";
import PlatformChips from "./PlatformChips";

type Props = {
  releases: PlatformRelease[];
  content: GameShowcaseContent;
  /**
   * Inside an existing page container (the standard /games layout): a rounded
   * panel instead of a full-width band with its own container.
   */
  embedded?: boolean;
  /**
   * Show the title and description next to the features. Off on the detail
   * page, whose hero already holds them.
   */
  intro?: boolean;
};

/**
 * Game showcase: introduction and features, the trailer with any
 * development videos, a gallery and the platforms it is coming to.
 * Server-rendered; only the click-to-load video players are client islands.
 * The gallery scrolls sideways on phones, inside its own box.
 */
export default function GameShowcase({ releases, content, embedded = false, intro = true }: Props) {
  const { controls, gallery, platforms, play, videos } = content;
  const theme = gameThemes[content.theme];
  const titleId = `${content.anchor}-title`;

  return (
    <section
      id={content.anchor}
      aria-labelledby={titleId}
      className={`relative scroll-mt-20 overflow-hidden bg-surface-0 ${
        embedded ? "mt-20 rounded-3xl border border-line sm:mt-28" : "border-t border-line"
      }`}
    >
      {/* Static glow; no animation. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${theme.glow}`}
      />

      <div className={`relative ${embedded ? "px-6 py-12 sm:px-10 sm:py-16" : "mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-28"}`}>

        {/* Introduction and features */}
        <div className={intro ? "grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16" : ""}>

          {intro ? (
            <div>
              <p className={`text-sm font-semibold uppercase tracking-[0.25em] ${theme.eyebrow}`}>{content.eyebrow}</p>

              <h2
                id={titleId}
                className={`mt-4 bg-gradient-to-r ${theme.title} bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-5xl lg:text-6xl`}
              >
                {content.title}
              </h2>

              <p className="mt-3 text-xl font-semibold text-ink sm:text-2xl">{content.subtitle}</p>

              <p className="mt-6 max-w-2xl text-pretty text-base leading-8 text-ink-muted sm:text-lg">
                {content.description}
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                {play && (
                  <a
                    href={play.href}
                    className={`inline-flex w-full items-center justify-center whitespace-nowrap rounded-xl ${theme.button} px-6 py-4 font-semibold text-ink transition  sm:w-auto`}
                  >
                    {play.label}
                  </a>
                )}
                <Link
                  href={content.detailHref}
                  className={`inline-flex w-full items-center justify-center whitespace-nowrap rounded-xl ${
                    play ? "border border-line-strong hover:border-brand hover:text-brand-light" : theme.button
                  } px-6 py-4 font-semibold text-ink transition  sm:w-auto`}
                >
                  {content.detailLabel}
                </Link>
              </div>
            </div>
          ) : (
            <h2 id={titleId} className="mb-8 text-2xl font-bold text-ink sm:text-3xl">
              {content.featuresTitle}
            </h2>
          )}

          <ul
            aria-label={`${content.name} features`}
            className={`grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 ${intro ? "" : "lg:grid-cols-4"}`}
          >
            {content.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-3 rounded-2xl border border-line bg-card/70 px-4 py-3 text-sm font-medium text-ink"
              >
                <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${theme.dot}`} />
                {feature}
              </li>
            ))}
          </ul>

        </div>

        {/* Controls, on the detail page only */}
        {controls && !intro && (
          <div className="mt-16 sm:mt-20">
            <h3 className="text-2xl font-bold text-ink sm:text-3xl">{controls.title}</h3>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {controls.groups.map((group) => (
                <div key={group.title} className="rounded-2xl border border-line bg-card/70 p-6">
                  <h4 className="text-lg font-semibold text-ink">{group.title}</h4>
                  <dl className="mt-4 space-y-3 text-sm leading-6">
                    {group.items.map((item) => (
                      <div key={item.input} className="grid grid-cols-[9rem_1fr] gap-4">
                        <dt className="font-semibold text-ink">{item.input}</dt>
                        <dd className="text-ink-muted">{item.action}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trailer, then any further videos */}
        {videos && (
          <div id={videos.anchor} className="mt-16 scroll-mt-24 sm:mt-20">
            <h3 className="text-2xl font-bold text-ink sm:text-3xl">{videos.title}</h3>

            <ul className="mt-8 grid gap-6 lg:grid-cols-2">
              {[videos.trailer, ...videos.more].map((video, index) => (
                <li key={video.id} className={index === 0 ? "lg:col-span-2" : ""}>
                  <YouTubeVideo
                    id={video.id}
                    title={video.title}
                    poster={video.poster}
                    playLabel={videos.play(video.title)}
                    sizes={index === 0 ? "(min-width: 1280px) 1216px, 100vw" : "(min-width: 1024px) 600px, 100vw"}
                  />
                  <h4 className="mt-4 text-pretty text-lg font-semibold text-ink">{video.title}</h4>
                  <p className="mt-1 text-sm leading-6 text-ink-muted">{video.description}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Banner on the page of a playable game: away from the play button, with its height
            reserved so nothing jumps under the pointer when it loads. */}
        {play && !intro && (
          <aside aria-label="Advertisement" className="mt-16 min-h-[280px] sm:mt-20">
            <YandexAd />
          </aside>
        )}

        {/* Gallery */}
        <div className="mt-16 sm:mt-20">
          <h3 className="sr-only">{gallery.title}</h3>

          <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-6">
            {gallery.images.map((image) => (
              <li key={image.src} className="w-[85%] shrink-0 snap-center sm:w-auto">
                <figure>
                  <div className={`relative aspect-video overflow-hidden rounded-2xl border border-line bg-black shadow-xl ${theme.imageShadow}`}>
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 85vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm leading-6 text-ink-muted">{image.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>

        {/* Platforms */}
        <div className="mt-16 sm:mt-20">
          <h3 className="text-2xl font-bold text-ink sm:text-3xl">{platforms.title}</h3>
          <p className="mt-3 text-base leading-7 text-ink-muted">{platforms.description}</p>

          <PlatformChips
            releases={releases}
            comingSoon={platforms.comingSoon}
            label={`${content.name} ${platforms.platformsLabel.toLowerCase()}`}
            size="large"
            className="mt-8"
          />
        </div>

      </div>
    </section>
  );
}
