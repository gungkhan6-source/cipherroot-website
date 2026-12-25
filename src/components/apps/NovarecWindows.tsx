import Link from "next/link";
import { novarecPrivacyPath, novarecWindowsContent } from "@/content/novarec.content";

/** Windows edition on /apps/novarec: features and why a YouTube account can be connected. */
export default function NovarecWindows() {
  const { title, description, features, youtube } = novarecWindowsContent;

  return (
    <div className="mt-20 sm:mt-28">
      <section aria-labelledby="novarec-windows-title">
        <h2 id="novarec-windows-title" className="text-balance text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="mt-4 max-w-3xl text-pretty leading-8 text-ink-muted">{description}</p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <li key={feature.title} className="rounded-2xl border border-line bg-card p-6">
              <h3 className="text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-pretty leading-7 text-ink-muted">{feature.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="novarec-youtube-title" className="mt-16">
        <h2 id="novarec-youtube-title" className="text-balance text-2xl font-bold sm:text-3xl">{youtube.title}</h2>
        {youtube.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="mt-4 max-w-3xl text-pretty leading-8 text-ink-muted">{paragraph}</p>
        ))}
        <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-6 leading-8 text-ink-muted marker:text-brand-mid">
          {youtube.bullets.map((bullet) => (
            <li key={bullet.slice(0, 40)}>{bullet}</li>
          ))}
        </ul>
        <Link href={novarecPrivacyPath} className="mt-6 inline-block font-semibold text-brand-light underline underline-offset-4 hover:text-ink">
          {youtube.linkLabel}
        </Link>
      </section>
    </div>
  );
}
