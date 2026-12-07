import { BookCover } from "../components/BookCover";
import { Header, Icon } from "../components/Header";
import { books, primaryBook, type Book, type View } from "../data/books";

export default function EditionsPage({ onNavigate }: { onNavigate: (view: View, book?: Book) => void }) {
  const editionBooks = books.slice(0, 4);

  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="editions-page">
        <button className="subpage-back" onClick={() => onNavigate("product")}>
          Back to Title Page
        </button>

        <h1>All Formats &amp; Editions</h1>

        <section className="edition-filters">
          <label>
            <span>Format</span>
            <select>
              <option>All formats</option>
              <option>Hardcover</option>
              <option>Paperback</option>
              <option>Mass Market Paperback</option>
            </select>
          </label>
          <label>
            <span>Sort by</span>
            <select>
              <option>Featured</option>
              <option>Lowest price</option>
              <option>Highest price</option>
            </select>
          </label>
        </section>

        <p className="edition-count">4 editions · Prices reflect the selected condition</p>

        {editionBooks.map((book) => (
          <article className="edition-card" key={book.isbn}>
            <div className="edition-head">
              <BookCover book={book} />
              <div>
                <h2>{book.longTitle || book.title}</h2>
                <p>
                  {book.format} · 2020
                  <br />
                  ISBN {book.isbn}
                </p>
              </div>
            </div>

            <label className="edition-condition">
              <span>Condition for MinaLima illustrated edition</span>
              <select defaultValue={book.condition}>
                <option>Good · $17.49</option>
                <option>Very Good · $20.00</option>
                <option>Like New · $22.00</option>
                <option>Acceptable · $12.00</option>
              </select>
            </label>

            <section className="condition-note">
              <strong>Good:</strong> All pages and covers are intact. Expect possible spine wear,
              light notes, highlighting, or library labels.
              <button>Compare all conditions</button>
            </section>

            <button className="details-toggle">
              <Icon name="chevron" size={18} />
              More details
            </button>

            <button className="add-cart" onClick={() => onNavigate("order")}>
              Choose this edition · {book.price}
            </button>
          </article>
        ))}

        <button className="ask-copy" onClick={() => onNavigate("product", primaryBook)}>
          Back to main edition
        </button>
      </main>
    </>
  );
}
