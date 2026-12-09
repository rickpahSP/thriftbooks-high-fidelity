import { useState } from "react";
import { BookCover } from "../components/BookCover";
import { Header, Icon } from "../components/Header";
import { books as initialBooks, type Book, type View } from "../data/books";

export default function WishListPage({ onNavigate }: { onNavigate: (view: View, book?: Book) => void }) {
  const [layout, setLayout] = useState<"list" | "grid">("list");
  const [items, setItems] = useState<Book[]>(initialBooks);
  const [selected, setSelected] = useState<number[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [notifications, setNotifications] = useState<
    Record<string, { weekly: boolean; instant: boolean }>
  >({});
  const [openNotificationInfo, setOpenNotificationInfo] = useState<string | null>(null);

  const toggle = (index: number) =>
    setSelected((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index],
    );

  const toggleNotification = (
    isbn: string,
    kind: "weekly" | "instant",
  ) => {
    setNotifications((prev) => ({
      ...prev,
      [isbn]: {
        weekly: prev[isbn]?.weekly ?? false,
        instant: prev[isbn]?.instant ?? false,
        [kind]: !(prev[isbn]?.[kind] ?? false),
      },
    }));
  };

  const handleConfirmRemove = () => {
    setItems((prev) => prev.filter((_, idx) => !selected.includes(idx)));
    setSelected([]);
    setShowConfirm(false);
    setShowToast(true);
  };

  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="wishlist-page" style={{ position: "relative" }}>
        <div className="page-heading">
          <div>
            <span className="eyebrow">Saved for later</span>
            <h1>Wish List</h1>
            <p>{items.length} saved products</p>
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
          {items.map((book, index) => (
            <article className="wishlist-item" key={book.isbn}>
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
                <div className="wishlist-notifications" role="group" aria-label="Notifications">
                  <span className="notification-title">
                    Notifications
                    <button
                      type="button"
                      className="notification-info"
                      aria-label="About wishlist notifications"
                      aria-expanded={openNotificationInfo === book.isbn}
                      onClick={() =>
                        setOpenNotificationInfo((current) =>
                          current === book.isbn ? null : book.isbn,
                        )
                      }
                    >
                      ?
                    </button>
                  </span>
                  <label>
                    <input
                      type="checkbox"
                      checked={notifications[book.isbn]?.weekly ?? false}
                      onChange={() => toggleNotification(book.isbn, "weekly")}
                    />
                    <span>Weekly</span>
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      checked={notifications[book.isbn]?.instant ?? false}
                      onChange={() => toggleNotification(book.isbn, "instant")}
                    />
                    <span>Instant</span>
                  </label>
                  {openNotificationInfo === book.isbn && (
                    <div className="notification-popover" role="dialog" aria-label="Notifications">
                      <div className="notification-popover-header">
                        <button
                          type="button"
                          aria-label="Close notifications"
                          onClick={() => setOpenNotificationInfo(null)}
                        >
                          <span aria-hidden="true">(X)</span> Close
                        </button>
                      </div>
                      <h3>Notifications</h3>
                      <p>
                        <strong>Instant Notification:</strong> Receive a notification the moment we receive a copy of the book.
                      </p>
                      <p>
                        <strong>Weekly Notification:</strong> Include this book in a weekly email of the in-stock items on your list.
                      </p>
                    </div>
                  )}
                </div>
                <button className="item-cart" onClick={() => onNavigate("order")}>
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>

        {showConfirm && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 50,
              display: "grid",
              placeItems: "center",
              padding: "20px",
              background: "rgba(6, 35, 32, 0.72)",
              backdropFilter: "blur(2px)",
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: "360px",
                padding: "24px",
                background: "#ffffff",
                color: "#063e39",
                borderRadius: "12px",
                border: "2px solid #063e39",
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.35)",
              }}
            >
              <h2
                style={{
                  fontFamily: '"Libre Franklin", sans-serif',
                  fontSize: "20px",
                  fontWeight: 800,
                  marginBottom: "8px",
                }}
              >
                Remove from Wish List?
              </h2>
              <p
                style={{
                  fontSize: "14px",
                  lineHeight: 1.5,
                  color: "#40504c",
                  marginBottom: "22px",
                }}
              >
                Are you sure you want to remove{" "}
                <strong>
                  {selected.length} {selected.length === 1 ? "book" : "books"}
                </strong>{" "}
                from your saved list?
              </p>
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setShowConfirm(false)}
                  style={{
                    padding: "10px 16px",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#063e39",
                    background: "#eef2ee",
                    borderRadius: "6px",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmRemove}
                  style={{
                    padding: "10px 18px",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#ffffff",
                    background: "#b91c1c",
                    borderRadius: "6px",
                  }}
                >
                  Yes, Remove
                </button>
              </div>
            </div>
          </div>
        )}

        {showToast && (
          <div
            style={{
              position: "fixed",
              bottom: "92px",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 40,
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "12px 18px",
              background: "#18322d",
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 600,
              borderRadius: "8px",
              boxShadow: "0 10px 25px rgba(0, 0, 0, 0.25)",
              whiteSpace: "nowrap",
            }}
          >
            <span>Books removed.</span>
            <span
              style={{
                color: "#a5ce3a",
                textDecoration: "underline",
                cursor: "pointer",
                fontWeight: 700,
              }}
            >
              Redo
            </span>
            <button
              type="button"
              onClick={() => setShowToast(false)}
              aria-label="Dismiss notification"
              style={{
                marginLeft: "4px",
                color: "#bfd5d0",
                fontSize: "16px",
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )}

        <div className="wishlist-footer">
          <span>
            <strong>{selected.length}</strong> selected
          </span>
          <div>
            <button
              disabled={!selected.length}
              onClick={() => {
                setShowToast(false);
                setShowConfirm(true);
              }}
            >
              Remove
            </button>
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