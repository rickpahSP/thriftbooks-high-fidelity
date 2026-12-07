import type { Book } from "../data/books";

export function BookCover({ book, className = "" }: { book: Book; className?: string }) {
  return (
    <img className={`book-cover ${className}`} src={book.cover} alt={`Cover of ${book.title}`} />
  );
}