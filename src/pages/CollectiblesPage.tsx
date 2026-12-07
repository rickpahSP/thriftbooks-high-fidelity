import { BookCover } from "../components/BookCover";
import { Header } from "../components/Header";
import type { Book, View } from "../data/books";

export default function CollectiblesPage({
  onNavigate,
  book,
}: {
  onNavigate: (view: View, book?: Book) => void;
  book: Book;
}) {
  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="collectibles-page">
        <button className="subpage-back" onClick={() => onNavigate("product", book)}>
          Back to Title Page
        </button>

        <h1>Collectibles: {book.title} (2 available)</h1>

        <section className="collectible-card">
          <div className="collectible-topline">
            <button className="active">Book Club Edition</button>
            <button>Reader's Hardcover</button>
          </div>

          <h2>Book Club Edition</h2>
          <p>Hardcover · ISBN 978059025340X · $29.00</p>

          <article>
            <strong>Condition: Very Good</strong>
            <p>Previously read, with unmarked pages. There may be writing inside the cover.</p>
          </article>

          <div className="collectible-photo">
            <BookCover book={book} />
            <span>Exact-copy photo placeholder: Dust jacket</span>
          </div>

          <div className="collectible-tags">
            <button className="active">Dust jacket</button>
            <button>Boards</button>
            <button>Binding</button>
            <button>Pages</button>
          </div>

          <dl className="collectible-details">
            <div>
              <dt>Dust jacket</dt>
              <dd>Minor edge wear</dd>
            </div>
            <div>
              <dt>Boards</dt>
              <dd>Light wear to red boards</dd>
            </div>
            <div>
              <dt>Binding</dt>
              <dd>Tight binding</dd>
            </div>
            <div>
              <dt>Pages</dt>
              <dd>No markings noted</dd>
            </div>
          </dl>

          <section className="overview-section">
            <h3>Book Overview</h3>
            <p>
              Harry Potter has never been the star of a Quidditch team, scoring points while riding
              a broom far above the ground. He knows no spells and has never helped to hatch a
              dragon.
            </p>
            <a href="#">Read Full Overview</a>
          </section>

          <button className="add-cart" onClick={() => onNavigate("order", book)}>
            Add to Cart
          </button>
          <button className="ask-copy">Ask about this copy</button>
        </section>
      </main>
    </>
  );
}
