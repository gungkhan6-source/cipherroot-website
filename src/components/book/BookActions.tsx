import { bookContent, type BookContent } from "@/content/book.content";
import { uiContent } from "@/content/ui.content";

type Props = {
  content?: BookContent;
};

const button =
  "inline-flex w-full items-center justify-center rounded-xl px-6 py-3 text-center text-base font-semibold transition sm:w-auto";

/** Buy link (or "Coming Soon" while there is no store link yet) and the free chapter. */
export default function BookActions({ content = bookContent }: Props) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
      {content.buyUrl ? (
        <a
          href={content.buyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={uiContent.accessibility.newTab(`${content.buyLabel}, ${content.price}`)}
          className={`${button} bg-brand text-ink hover:bg-brand-hover`}
        >
          {content.buyLabel} · {content.price}
        </a>
      ) : (
        <span className={`${button} bg-warning/15 text-yellow-400`}>{content.comingSoon}</span>
      )}

      <a
        href={content.sample.href}
        className={`${button} border border-line-strong text-ink hover:border-brand hover:text-brand-light`}
      >
        {content.sample.label}
      </a>
    </div>
  );
}
