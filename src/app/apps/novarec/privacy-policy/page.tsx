import { notFound } from "next/navigation";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/metadata";
import { moduleVisibility } from "@/lib/modules";
import { novarecPrivacyContent, novarecPrivacyLinks, novarecPrivacyPath } from "@/content/novarec.content";

export const metadata = pageMetadata({
  title: novarecPrivacyContent.title,
  description: novarecPrivacyContent.metaDescription,
  path: novarecPrivacyPath,
});

export default function NovarecPrivacyPolicyPage() {
  if (!moduleVisibility.apps) {
    notFound();
  }

  return (
    <LegalPage
      title={novarecPrivacyContent.title}
      updated={novarecPrivacyContent.updated}
      intro={novarecPrivacyContent.intro}
      sections={novarecPrivacyContent.sections}
    >
      <section className="mt-12">
        <h2 className="text-xl font-semibold sm:text-2xl">{novarecPrivacyLinks.title}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 leading-8 marker:text-brand-mid">
          {novarecPrivacyLinks.items.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-brand-light underline underline-offset-4 hover:text-ink">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </LegalPage>
  );
}
