import Image from "next/image";
import Link from "next/link";
import BookActions from "@/components/book/BookActions";
import PageShell from "@/components/ui/PageShell";
import type { BookContent } from "@/content/book.content";
import { bookJsonLd } from "@/lib/jsonLd";

type Props = {
  content: BookContent;
  /** The other book, linked at the end of the page. */
  other: BookContent;
};

/** The page of one e-book. */
export default function BookView({ content, other }: Props) {
  return (
    <PageShell width="6xl">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookJsonLd(content)) }}
      />

      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-16">
        <Image
          src={content.cover}
          alt={content.coverAlt}
          width={800}
          height={1135}
          priority
          sizes="(min-width: 768px) 352px, 288px"
          className="mx-auto h-auto w-72 rounded-lg border border-line shadow-2xl md:w-full"
        />

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-mid sm:text-sm">{content.badge}</p>
          <h1 className="mt-4 text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{content.title}</h1>
          <p className="mt-4 text-pretty text-lg font-medium sm:text-xl">{content.subtitle}</p>

          {content.intro.map((paragraph) => (
            <p key={paragraph} className="mt-6 text-pretty text-base leading-8 text-ink-muted sm:text-lg">{paragraph}</p>
          ))}

          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink sm:text-base">
            {content.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>

          <div className="mt-8">
            <BookActions content={content} />
          </div>

          {content.buyUrl && <p className="mt-4 text-sm text-ink-subtle">{content.buyNote}</p>}
        </div>
      </div>

      <section aria-labelledby="book-pages-title" className="mt-20 sm:mt-28">
        <h2 id="book-pages-title" className="text-2xl font-bold sm:text-3xl">{content.pagesTitle}</h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {content.pages.map((page) => (
            <li key={page.src}>
              <a href={page.src} className="block transition hover:opacity-85">
                <Image
                  src={page.src}
                  alt={page.alt}
                  width={600}
                  height={852}
                  sizes="(min-width: 1024px) 264px, 50vw"
                  className="h-auto w-full rounded-md"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="book-chapters-title" className="mt-20 sm:mt-28">
        <h2 id="book-chapters-title" className="text-2xl font-bold sm:text-3xl">{content.chaptersTitle}</h2>
        <ol className="mt-8 grid gap-x-12 md:grid-cols-2">
          {content.chapters.map((chapter, index) => (
            <li key={chapter} className="flex gap-4 border-b border-line py-4 text-base sm:text-lg">
              <span aria-hidden="true" className="w-7 shrink-0 tabular-nums text-ink-subtle">{index + 1}</span>
              {chapter}
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="book-details-title" className="mt-20 sm:mt-28">
        <h2 id="book-details-title" className="text-2xl font-bold sm:text-3xl">{content.detailsTitle}</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-12">
          {content.details.map((detail) => (
            <div key={detail.title}>
              <h3 className="text-lg font-semibold">{detail.title}</h3>
              <p className="mt-2 text-pretty leading-7 text-ink-muted">{detail.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-sm leading-6 text-ink-muted">{content.disclosure}</p>
      </section>

      <aside aria-labelledby="other-book-title" className="mt-20 flex items-center gap-6 rounded-2xl border border-line bg-surface-1 p-6 sm:mt-28 sm:gap-8 sm:p-8">
        <Image
          src={other.cover}
          alt=""
          width={800}
          height={1135}
          sizes="112px"
          className="h-auto w-20 shrink-0 rounded-md sm:w-28"
        />
        <div>
          <h2 id="other-book-title" className="text-balance text-xl font-bold sm:text-2xl">{other.title}</h2>
          <p className="mt-2 text-pretty text-ink-muted">{other.subtitle}</p>
          <Link href={other.path} className="mt-4 inline-block text-brand-light transition hover:text-ink">
            {other.learnMore} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </aside>

    </PageShell>
  );
}
