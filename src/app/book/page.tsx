import BookView from "@/components/book/BookView";
import { bookContent, lipstickBookContent } from "@/content/book.content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: bookContent.metaTitle,
  description: bookContent.metaDescription,
  path: bookContent.path,
  image: bookContent.cover,
});

export default function BookPage() {
  return <BookView content={bookContent} other={lipstickBookContent} />;
}
