import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/ui/PageShell";
import SectionTitle from "@/components/SectionTitle";
import ProductCard, { type ProductCardPlatforms } from "@/components/ProductCard";
import GameShowcase from "@/components/games/GameShowcase";
import GameDetail from "@/components/games/GameDetail";
import OfferingDetail from "@/components/OfferingDetail";
import { games } from "@/data/products";
import { digitalProducts } from "@/data/offerings";
import { pageMetadata } from "@/lib/metadata";
import { moduleVisibility } from "@/lib/modules";
import { gamesPageContent } from "@/content/pages.content";
import { gameShowcases } from "@/content/gameShowcases.content";
import { ImmersiveGamesHero } from "@/integrations/immersive";

type Props = {
  params: Promise<{ slug?: string[] }>;
};

/**
 * /games (listing) and /games/[slug] (game) in one optional catch-all route,
 * like /services. Every game comes from the catalog; per-game metadata overrides live in its `seo` field. While Games
 * is hidden or empty no page is generated, so the URLs are a real 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  if (!moduleVisibility.games) {
    return [];
  }

  return [{ slug: [] }, ...games.map((game) => ({ slug: [game.slug] }))];
}

// Games with showcase copy: the card lists every platform and links to the
// showcase below the list; the detail page is the full showcase.
const showcases = gameShowcases.flatMap((content) => {
  const item = digitalProducts.find((product) => product.slug === content.slug);
  return item ? [{ content, releases: item.releases }] : [];
});

function platformsFor(slug: string): ProductCardPlatforms | undefined {
  const showcase = showcases.find((entry) => entry.content.slug === slug);
  if (!showcase) return undefined;

  const { content, releases } = showcase;
  return {
    badge: content.card.badge,
    demo: content.demo,
    releases,
    comingSoon: content.platforms.comingSoon,
    label: `${content.name} ${content.platforms.platformsLabel.toLowerCase()}`,
    showcase: { href: `#${content.anchor}`, label: content.card.showcaseLabel },
  };
}

function findGame(slug?: string[]) {
  return slug?.length === 1
    ? games.find((game) => game.slug === slug[0])
    : undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  if (!slug || slug.length === 0) {
    return pageMetadata({
      title: gamesPageContent.metaTitle,
      description: gamesPageContent.metaDescription,
      path: "/games",
    });
  }

  const product = findGame(slug);

  if (!product) {
    return {};
  }

  return pageMetadata({
    title: product.name,
    description: product.seo?.description ?? product.longDescription,
    path: product.href,
    image: product.seo?.image ?? product.image,
  });
}

export default async function GamesPage({ params }: Props) {
  const { slug } = await params;

  if (!moduleVisibility.games) {
    notFound();
  }

  if (!slug || slug.length === 0) {
    // Immersive hero: it holds the page title (h1), the list gets an h2.
    if (moduleVisibility.immersiveGames) {
      return (
        <main id="main-content" className="bg-surface-3 text-ink">

          <ImmersiveGamesHero />

          <section
            id="games-list"
            aria-labelledby="games-list-title"
            className="mx-auto max-w-7xl scroll-mt-20 px-6 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-28"
          >

            <h2
              id="games-list-title"
              className="mb-12 text-center text-balance text-3xl font-bold leading-tight tracking-tight text-ink sm:mb-16 sm:text-4xl md:text-5xl"
            >
              {gamesPageContent.listTitle}
            </h2>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {games.map((game) => (
                <ProductCard
                  key={game.slug}
                  app={game}
                  platforms={platformsFor(game.slug)}
                />
              ))}
            </div>

          </section>

          {showcases.map(({ content, releases }) => (
            <GameShowcase key={content.slug} content={content} releases={releases} />
          ))}

        </main>
      );
    }

    return (
      <PageShell>

        <SectionTitle
          as="h1"
          badge={gamesPageContent.badge}
          title={gamesPageContent.title}
          description={gamesPageContent.description}
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {games.map((game) => (
            <ProductCard
              key={game.slug}
              app={game}
              platforms={platformsFor(game.slug)}
            />
          ))}
        </div>

        {showcases.map(({ content, releases }) => (
          <GameShowcase key={content.slug} content={content} releases={releases} embedded />
        ))}

      </PageShell>
    );
  }

  const product = findGame(slug);

  if (!product) {
    notFound();
  }

  const showcase = showcases.find((entry) => entry.content.slug === product.slug);

  if (showcase) {
    return <GameDetail content={showcase.content} releases={showcase.releases} />;
  }

  return (
    <PageShell>

      <OfferingDetail product={product} />

    </PageShell>
  );
}
