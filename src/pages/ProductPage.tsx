import { useMemo, useState } from "react";
import { BookCover } from "../components/BookCover";
import { Header, Icon } from "../components/Header";
import type { Book, View } from "../data/books";

const formatOptions = [
  { name: "Hardcover", price: "$17.49" },
  { name: "Paperback", price: "$4.49" },
  { name: "Mass Market Paperback", price: "$5.89" },
  { name: "Library Binding", price: "$36.49" },
];

const conditionOptions = [
  { name: "Like New", price: "$11.29" },
  { name: "Very Good", price: "$8.59" },
  { name: "Good", price: "$4.49" },
  { name: "Acceptable", price: "$3.79" },
  { name: "New", price: "$13.87" },
];

export default function ProductPage({
  book,
  onNavigate,
}: {
  book: Book;
  onNavigate: (view: View, book?: Book) => void;
}) {
  const [showPicker, setShowPicker] = useState(false);
  const [showConditionInfo, setShowConditionInfo] = useState(false);
  const [format, setFormat] = useState("Paperback");
  const [condition, setCondition] = useState("Good");
  const [qty, setQty] = useState(1);

  const selectedPrice = useMemo(() => {
    const conditionMatch = conditionOptions.find((option) => option.name === condition);
    return conditionMatch?.price ?? book.price;
  }, [book.price, condition]);

  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="product-page">
        <section className="points-banner">
          <strong>Get 2x points on all new books!</strong>
          <button>Learn More</button>
        </section>

        <section className="product-card">
          <BookCover book={book} className="product-cover" />
          <div>
            <h1>{book.title}</h1>
            <p className="subtitle">(Book #1 in the Harry Potter Series)</p>
            <p className="author">By {book.author}</p>
            <p className="main-price">
              {selectedPrice} <span>{condition}</span>
            </p>
            <p className="meta">Scholastic paperback edition · 1999</p>
            <p className="meta">ISBN {book.isbn}</p>
            <p className="rating">3.5 out of 5 · 27 reviews</p>
          </div>
        </section>

        <section className="product-block">
          <p className="block-title">Select Format</p>
          <button className="selection-line" onClick={() => setShowPicker(true)}>
            <span>
              {format} · {selectedPrice}
              <small>ISBN {book.isbn}</small>
            </span>
            <Icon name="chevron" size={18} />
          </button>
        </section>

        <section className="product-block">
          <p className="block-title">
            Select Condition <button onClick={() => setShowConditionInfo(true)}>Learn more</button>
          </p>
          <button className="selection-line" onClick={() => setShowPicker(true)}>
            <span>Condition: {condition + " " + selectedPrice}</span>
            <Icon name="chevron" size={18} />
          </button>
        </section>

        <section className="copy-card">
          <div className="copy-photo">Exact-copy photo placeholder</div>
          <h2>Ex-library copy</h2>
          <p>
            A copy that has been read, but remains in clean condition. All pages and covers are
            intact. The spine may show signs of wear.
          </p>
          <p className="copy-tag">Condition includes photo</p>
        </section>

        <section className="qty-row">
          <label htmlFor="qty">Qty:</label>
          <select id="qty" value={qty} onChange={(event) => setQty(Number(event.target.value))}>
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
          </select>
          <strong>Almost Gone, Only 1 Left!</strong>
        </section>

        <section className="selection-summary">
          <strong>Your selection</strong>
          <p>
            {format} · {condition} · ISBN {book.isbn} · Qty {qty} · {selectedPrice}
          </p>
        </section>

        <button className="add-cart" onClick={() => onNavigate("order", book)}>
          Add to Cart
        </button>
        <button className="wish-link" onClick={() => onNavigate("wishlist")}>
          Add to Wish List
        </button>

        <button className="extra-link" onClick={() => onNavigate("collectibles", book)}>
          Collectibles from $19.00
        </button>
        <button className="extra-link" onClick={() => onNavigate("editions", book)}>
          See All 4 Editions from $3.79
        </button>

        <section className="overview-section">
          <h2>Book Overview</h2>
          <p>
            Harry Potter has never been the star of a Quidditch team, scoring points while riding a
            broom far above the ground. He knows no spells and has never helped to hatch a dragon.
          </p>
          <a href="#">Read Full Overview</a>
        </section>

        <section className="review-section">
          <div className="review-title">
            <h2>Customer Reviews</h2>
            <a href="#">Write a Review</a>
          </div>
          <p className="rating">3.5 out of 5 · 333 customer ratings · 27 reviews</p>
          <article>
            <h3>4 out of 5 · Got it</h3>
            <p>By Aliyah W · March 24, 2025</p>
            <p>Received Philosopher's Stone.</p>
          </article>
          <article>
            <h3>5 out of 5 · I LOVE harry potter</h3>
            <p>By munirah · March 16, 2025</p>
            <p>I've watched and rewatched all the movies so I was very excited to make this purchase.</p>
          </article>
        </section>
      </main>

      {showPicker && (
        <section className="picker-overlay" role="dialog" aria-modal="true">
          <div className="picker-card">
            <div className="picker-header">
              <span />
              <button onClick={() => setShowPicker(false)}>Done</button>
            </div>
            <div className="picker-content">
              <h3>Select Format</h3>
              <p>Compare prices in Good condition.</p>
              <div className="picker-grid">
                {formatOptions.map((option) => (
                  <button
                    key={option.name}
                    className={format === option.name ? "is-selected" : ""}
                    onClick={() => setFormat(option.name)}
                  >
                    <strong>{option.name}</strong>
                    <span>{option.price}</span>
                  </button>
                ))}
              </div>

              <h3>Select Condition</h3>
              <p>
                <button onClick={() => setShowConditionInfo(true)}>Learn more</button>
              </p>
              <div className="picker-grid picker-grid--conditions">
                {conditionOptions.map((option) => (
                  <button
                    key={option.name}
                    className={condition === option.name ? "is-selected" : ""}
                    onClick={() => setCondition(option.name)}
                  >
                    <strong>{option.name}</strong>
                    <span>{option.price}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {showConditionInfo && (
        <section className="condition-info-modal" role="dialog" aria-modal="true" aria-label="About Our Conditions">
          <div className="condition-info-panel">
            <button
              className="condition-info-close"
              onClick={() => setShowConditionInfo(false)}
              aria-label="Close"
            >
              <span aria-hidden="true">X</span>
            </button>

            <h2>About Our Conditions</h2>

            <article className="condition-info-highlight">
              <strong>Selected grade: Good</strong>
              <p>
                All pages and covers are intact. Expect possible spine wear, light notes,
                highlighting, or library labels.
              </p>
            </article>

            <p>
              <strong>New:</strong> A brand-new, unused, unread copy in perfect condition.
            </p>
            <p>
              <strong>Like New:</strong> An apparently unread copy in excellent condition. The dust
              cover is intact, and the pages are clean and not marred by notes or folds of any kind.
            </p>
            <p>
              <strong>Very Good:</strong> A copy that has been read, but remains in excellent
              condition. May have writing on the inside cover but pages are unmarred.
            </p>
            <p>
              <strong>Good:</strong> A copy that has been read, but remains in clean condition. All
              pages and covers are intact. The spine may show signs of wear. Pages can include
              limited notes and highlighting, and the copy can include "from the library of" labels
              or previous owner inscriptions.
            </p>
            <p>
              <strong>Acceptable/Fair:</strong> A readable copy. All pages are intact, and the cover
              is intact although the dust cover may be missing. Pages may include considerable notes
              in pen or highlighter, but the notes will not obscure the text.
            </p>
            <p>
              <strong>ThriftBooks Deal:</strong> Items with a deal tag are rated as being Acceptable
              or Good as defined above.
            </p>
            <p>
              When purchasing a used item, we cannot guarantee it will come with all original
              accompanying content such as toys, necklaces, CDs, access codes or other bonus items.
              Cover art images are stock photos unless otherwise specified.
            </p>
          </div>
        </section>
      )}
    </>
  );
}
