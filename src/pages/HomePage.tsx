import { BookCover } from "../components/BookCover";
import { Header } from "../components/Header";
import { books, type Book, type View } from "../data/books";

export default function HomePage({
  onNavigate,
}: {
  onNavigate: (view: View, book?: Book, query?: string) => void;
}) {
  return (
    <>
      <Header onNavigate={onNavigate} />
      <main className="home-page">
        <section
          className="home-categories"
          aria-labelledby="home-categories-title"
        >
          <h2 id="home-categories-title">Shop by Category</h2>
          <div className="home-category-links">
            <button type="button" onClick={() => onNavigate("children")}>
              Children's
            </button>
            <button
              type="button"
              onClick={() => onNavigate("category", undefined, "Teen")}
            >
              Teen
            </button>
            <button
              type="button"
              onClick={() => onNavigate("category", undefined, "Self-Help")}
            >
              Self-Help
            </button>
            <button
              type="button"
              onClick={() => onNavigate("category", undefined, "Fiction")}
            >
              Fiction
            </button>
          </div>
        </section>
        <section className="promo-card">
          <div className="promo-copy">
            <span className="eyebrow">A little something extra</span>
            <h1>Read &amp; Wrap!</h1>
            <p>
              Get your <strong>FREE Gift Wrap Kit</strong> with qualifying
              orders.
            </p>
            <button>
              Shop the offer <span>→</span>
            </button>
          </div>
        </section>
        <section className="recommendations">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Picked for your shelf</span>
              <h2>Our top picks for you</h2>
            </div>
            <button>
              See all <span>→</span>
            </button>
          </div>
          <div className="book-row">
            {books.slice(0, 3).map((book) => (
              <button
                key={book.title}
                onClick={() => onNavigate("product", book)}
                className="book-tile"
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
        <section className="trust-strip">
          <div>
            <strong>Quality guaranteed</strong>
            <span>Every book is hand-graded</span>
          </div>
          <div>
            <strong>Millions of titles</strong>
            <span>Stories for every reader</span>
          </div>
        </section>
      </main>
    </>
  );
}
