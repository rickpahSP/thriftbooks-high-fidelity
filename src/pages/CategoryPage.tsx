import { BookCover } from "../components/BookCover";
import { Header } from "../components/Header";
import { books, type Book, type View } from "../data/books";

const categoryDescriptions: Record<string, string> = {
  Teen: "Discover memorable stories and new favorites for teen readers.",
  Fiction: "Explore stories that transport, surprise, and stay with you.",
  "Self-Help": "Find thoughtful reads for learning, growth, and everyday life.",
};

function getBooksForCategory(category: string): (Book & { genre: string })[] {
  return books.filter(
    (book): book is Book & { genre: string } =>
      "genre" in book &&
      typeof book.genre === "string" &&
      book.genre.toLowerCase() === category.toLowerCase(),
  );
}

function hasGenreData(): boolean {
  return books.some(
    (book) => "genre" in book && typeof book.genre === "string",
  );
}

export default function CategoryPage({
  onNavigate,
  category,
}: {
  onNavigate: (view: View, book?: Book, query?: string) => void;
  category: string;
}) {
  const matchingBooks = getBooksForCategory(category);
  const showComingSoon = !hasGenreData();
  const description =
    categoryDescriptions[category] ?? `Browse ${category.toLowerCase()} books.`;

  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="category-page">
        <nav className="category-breadcrumb" aria-label="Breadcrumb">
          <button type="button" onClick={() => onNavigate("home")}>
            Home
          </button>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{category}</span>
        </nav>

        <header className="children-heading">
          <span className="eyebrow">Browse the collection</span>
          <h1>{category}</h1>
          <p>{description}</p>
        </header>

        {showComingSoon ? (
          <p className="category-coming-soon">Coming soon</p>
        ) : matchingBooks.length > 0 ? (
          <section aria-label={`${category} books`}>
            <div className="book-row">
              {matchingBooks.map((book) => (
                <button
                  key={book.isbn}
                  type="button"
                  className="book-tile"
                  onClick={() => onNavigate("product", book)}
                >
                  <div className="cover-wrap">
                    <BookCover book={book} />
                    <span>{book.condition}</span>
                  </div>
                  <h3>{book.title}</h3>
                  <p>{book.author}</p>
                  <strong>{book.price}</strong>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <p className="category-coming-soon">No books found yet</p>
        )}
      </main>
    </>
  );
}
