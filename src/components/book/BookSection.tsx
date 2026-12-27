import Image from "next/image";
import Link from "next/link";
import Section from "@/components/ui/Section";
import BookActions from "@/components/book/BookActions";
import { bookContent, type BookContent } from "@/content/book.content";

type Props = {
  content?: BookContent;
  id?: string;
};

/** The e-book on the home page. */
export default function BookSection({ content = bookContent, id = "book" }: Props) {
  return (
    <Section id={id} surface="1">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-16">

        <Link href={content.path} tabIndex={-1} aria-hidden="true" className="mx-auto w-56 sm:w-64 md:w-full">
          <Image
            src={content.cover}
            alt=""
            width={800}
            height={1135}
            sizes="(min-width: 768px) 288px, 256px"
            className="h-auto w-full rounded-lg border border-line shadow-2xl"
          />
        </Link>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-mid sm:text-sm">{content.badge}</p>
          <h2 className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">{content.title}</h2>
          <p className="mt-4 text-pretty text-lg font-medium sm:text-xl">{content.subtitle}</p>
          <p className="mt-6 max-w-2xl text-pretty text-base leading-8 text-ink-muted sm:text-lg">{content.intro[0]}</p>

          <div className="mt-8">
            <BookActions content={content} />
          </div>

          <Link href={content.path} className="mt-6 inline-block text-brand-light transition hover:text-ink">
            {content.learnMore} <span aria-hidden="true">→</span>
          </Link>
        </div>

      </div>
    </Section>
  );
}
