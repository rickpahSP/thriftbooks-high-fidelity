import { useState } from "react";
import { BookCover } from "../components/BookCover";
import { Header, Icon } from "../components/Header";
import { books, type Book, type View } from "../data/books";

export default function WishListPage({ onNavigate }: { onNavigate: (view: View, book?: Book) => void }) {
  const [layout, setLayout] = useState<"list" | "grid">("list");
  const [selected, setSelected] = useState<number[]>([]);
  const toggle = (index: number) =>
    setSelected((items) =>
      items.includes(index) ? items.filter((item) => item !== index) : [...items, index],
    );
  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="wishlist-page">
        <div className="page-heading">
          <div>
            <span className="eyebrow">Saved for later</span>
            <h1>Wish List</h1>
            <p>{books.length} saved products</p>
          </div>
          <button
            className="view-toggle"
            onClick={() => setLayout((value) => (value === "list" ? "grid" : "list"))}
            aria-label={`Current view is ${layout}. Switch view`}
          >
            <Icon name={layout} /> <span>{layout === "list" ? "List" : "Grid"}</span>
          </button>
        </div>
        <div className={`wishlist-products wishlist-products--${layout}`}>
          {books.map((book, index) => (
            <article className="wishlist-item" key={book.title}>
              <label className="product-select">
                <input
                  type="checkbox"
                  checked={selected.includes(index)}
                  onChange={() => toggle(index)}
                />
                <span>
                  <Icon name="check" size={16} />
                </span>
                <i className="sr-only">Select {book.title}</i>
              </label>
              <BookCover book={book} />
              <div className="book-details">
                <span className="stock-status">In stock</span>
                <h2>{book.longTitle || book.title}</h2>
                <p>by {book.author}</p>
                <p className="isbn">ISBN: {book.isbn}</p>
                <div className="price-row">
                  <strong>{book.price}</strong>
                  <del>{book.list}</del>
                </div>
                <p className="edition">
                  {book.format} · {book.condition}
                </p>
                <button className="item-cart" onClick={() => onNavigate("order")}>
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
        <div className="wishlist-footer">
          <span>
            <strong>{selected.length}</strong> selected
          </span>
          <div>
            <button disabled={!selected.length}>Remove</button>
            <button disabled={!selected.length}>Move</button>
            <button
              className="primary"
              disabled={!selected.length}
              onClick={() => onNavigate("order")}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </main>
    </>
  );
}