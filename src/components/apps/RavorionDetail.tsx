import Image from "next/image";
import PlatformChips from "@/components/games/PlatformChips";
import { ravorionContent, type RavorionContent } from "@/content/ravorion.content";
import type { PlatformRelease } from "@/types/catalog";

type Props = {
  image: string;
  releases: PlatformRelease[];
  content?: RavorionContent;
};

/**
 * /apps/ravorion: introduction, the self-hosted teaser, features and the
 * planned platforms. The video only loads when the visitor presses play.
 */
export default function RavorionDetail({ image, releases, content = ravorionContent }: Props) {
  const { teaser, platforms } = content;

  return (
    <main id="main-content" className="relative overflow-hidden bg-surface-3 text-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(59,130,246,0.2),transparent_45%),radial-gradient(ellipse_at_90%_35%,rgba(124,58,237,0.18),transparent_45%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-28">

        <div className="flex flex-col items-center text-center">
          <Image src={image} alt="" width={112} height={112} priority className="h-24 w-24 sm:h-28 sm:w-28" />

          <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-warning/15 px-4 py-1 text-sm font-medium text-yellow-400">
            <span aria-hidden="true">●</span>
            {content.badge}
          </span>

          <h1 className="mt-6">
            <span className="block bg-gradient-to-r from-sky-400 via-blue-400 to-violet-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
              {content.title}
            </span>{" "}
            <span className="mt-3 block text-balance text-xl font-semibold text-ink sm:text-2xl">{content.subtitle}</span>
          </h1>

          <p className="mt-6 max-w-3xl text-pretty text-base leading-8 text-ink-muted sm:text-lg">{content.description}</p>
        </div>

        <section aria-labelledby="ravorion-teaser-title" className="mt-12 sm:mt-16">
          <h2 id="ravorion-teaser-title" className="sr-only">{teaser.title}</h2>
          <video
            controls
            playsInline
            preload="none"
            poster={teaser.poster}
            aria-label={`${content.title} teaser`}
            className="aspect-video w-full rounded-3xl border border-line bg-black shadow-2xl shadow-violet-950/40"
          >
            <source src={teaser.src} type="video/mp4" />
            {teaser.unsupported}
          </video>
          <p className="mt-4 text-center text-sm leading-6 text-ink-muted">{content.disclosure}</p>
        </section>

        <section aria-labelledby="ravorion-features-title" className="mt-16 sm:mt-20">
          <h2 id="ravorion-features-title" className="text-2xl font-bold sm:text-3xl">{content.featuresTitle}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {content.features.map((feature) => (
              <li key={feature.title} className="rounded-2xl border border-line bg-card/70 p-6">
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-pretty leading-7 text-ink-muted">{feature.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="ravorion-platforms-title" className="mt-16 sm:mt-20">
          <h2 id="ravorion-platforms-title" className="text-2xl font-bold sm:text-3xl">{platforms.title}</h2>
          <p className="mt-3 text-base leading-7 text-ink-muted">{platforms.description}</p>
          <PlatformChips
            releases={releases}
            comingSoon={platforms.comingSoon}
            label={platforms.label}
            size="large"
            className="mt-8"
          />
        </section>

      </div>
    </main>
  );
}
