import BookView from "@/components/book/BookView";
import { bookContent, lipstickBookContent } from "@/content/book.content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: lipstickBookContent.metaTitle,
  description: lipstickBookContent.metaDescription,
  path: lipstickBookContent.path,
  image: lipstickBookContent.cover,
});

export default function LipstickBookPage() {
  return <BookView content={lipstickBookContent} other={bookContent} />;
}
