import { useState } from "react";

type View = "home" | "rewards" | "wishlist" | "order" | "success";
type IconName =
  | "arrow"
  | "cart"
  | "check"
  | "chevron"
  | "grid"
  | "heart"
  | "list"
  | "menu"
  | "search"
  | "star";

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <path d="m14.5 5-7 7 7 7" />,
    cart: (
      <>
        <path d="M3 4h2l2.2 10h10.9l2-7H6.1" />
        <circle cx="9" cy="19" r="1" />
        <circle cx="17" cy="19" r="1" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m8 10 4 4 4-4" />,
    grid: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </>
    ),
    heart: (
      <path d="M20.8 4.7a5.5 5.5 0 0 0-7.8 0L12 5.8l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.4 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    list: (
      <>
        <path d="M9 6h11M9 12h11M9 18h11" />
        <path d="M4 6h.01M4 12h.01M4 18h.01" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    star: (
      <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 2.8Z" />
    ),
  };
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button className="logo" onClick={onClick} aria-label="ThriftBooks home">
      <svg viewBox="0 0 40 34" aria-hidden="true">
        <path d="M20 29C15 20 9 16 3 16V4c7 0 13 3 17 9 4-6 10-9 17-9v12c-6 0-12 4-17 13Z" />
        <path d="M20 13v16" />
      </svg>
      <span>
        <b>Thrift</b>Books
      </span>
    </button>
  );
}

function Header({
  onNavigate,
  showBack = false,
}: {
  onNavigate: (view: View) => void;
  showBack?: boolean;
}) {
  return (
    <header className="site-header">
      <div className="brand-bar">
        <div className="header-row">
          {showBack ? (
            <button className="back-button" onClick={() => onNavigate("home")}>
              <Icon name="arrow" />
              Back
            </button>
          ) : (
            <span />
          )}
          <Logo onClick={() => onNavigate("home")} />
          <nav className="header-actions" aria-label="Quick links">
            <button onClick={() => onNavigate("rewards")}>
              <Icon name="star" />
              <span>Rewards</span>
            </button>
            <button onClick={() => onNavigate("wishlist")}>
              <Icon name="heart" />
              <span>Wish</span>
            </button>
            <button className="cart-button" onClick={() => onNavigate("order")}>
              <Icon name="cart" />
              <span>Cart</span>
              <b>2</b>
            </button>
            <button className="menu-button" aria-label="Open menu">
              <Icon name="menu" />
              <span>Menu</span>
            </button>
          </nav>
        </div>
      </div>
      <div className="search-row">
        <label className="search-box">
          <span className="sr-only">Search books</span>
          <input placeholder="Search by title, author, or ISBN" />
          <button aria-label="Search">
            <Icon name="search" />
          </button>
        </label>
        <button className="scan-button">
          <span className="scan-corners" aria-hidden="true" />
          <span>Scan</span>
        </button>
      </div>
    </header>
  );
}

const books = [
  {
    title: "A Feast for Crows",
    author: "George R.R. Martin",
    isbn: "0553582038",
    price: "$6.89",
    list: "$9.99",
    format: "Paperback",
    condition: "Good",
    cover: "https://covers.openlibrary.org/b/isbn/0553582038-L.jpg",
  },
  {
    title: "A Storm of Swords",
    longTitle: "A Storm of Swords (A Song of Ice and Fire, Book 3)",
    author: "George R.R. Martin",
    isbn: "055357342X",
    price: "$5.29",
    list: "$9.99",
    format: "Mass Market Paperback",
    condition: "Very Good",
    cover: "https://covers.openlibrary.org/b/isbn/055357342X-L.jpg",
  },
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    isbn: "0525559493",
    price: "$7.49",
    list: "$18.00",
    format: "Hardcover",
    condition: "Like New",
    cover: "https://covers.openlibrary.org/b/isbn/0525559493-L.jpg",
  },
  {
    title: "Tomorrow, and Tomorrow, and Tomorrow",
    author: "Gabrielle Zevin",
    isbn: "0593321200",
    price: "$8.99",
    list: "$18.00",
    format: "Paperback",
    condition: "Very Good",
    cover: "https://covers.openlibrary.org/b/isbn/0593321200-L.jpg",
  },
];

function BookCover({ book, className = "" }: { book: (typeof books)[number]; className?: string }) {
  return (
    <img className={`book-cover ${className}`} src={book.cover} alt={`Cover of ${book.title}`} />
  );
}

function Home({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <>
      <Header onNavigate={onNavigate} />
      <main className="home-page">
        <section className="promo-card">
          <div className="promo-copy">
            <span className="eyebrow">A little something extra</span>
            <h1>Read &amp; Wrap!</h1>
            <p>
              Get your <strong>FREE Gift Wrap Kit</strong> with qualifying orders.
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
              <button key={book.title} onClick={() => onNavigate("wishlist")} className="book-tile">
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

function Rewards({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="rewards-page">
        <div className="rewards-title">
          <span>ThriftBooks</span>
          <h1>ReadingRewards</h1>
        </div>
        <section className="overview">
          <span className="eyebrow">Your reading pays off</span>
          <h2>My Overview</h2>
          <div className="progress-ring">
            <div>
              <strong>400</strong>
              <span>points from a</span>
              <b>
                FREE BOOK
                <br />
                REWARD
              </b>
            </div>
          </div>
        </section>
        <section className="status-panel">
          <div className="status-heading">
            <span className="reader-badge">
              <Icon name="star" size={28} />
            </span>
            <div>
              <p>
                Current status: <strong>Reader</strong>
              </p>
              <a href="#benefits">View My benefits</a>
            </div>
          </div>
          <dl className="stats">
            <div>
              <dt>Available Rewards</dt>
              <dd>0</dd>
            </div>
            <div>
              <dt>Expiring Rewards</dt>
              <dd>0</dd>
            </div>
            <div>
              <dt>Points Balance</dt>
              <dd>100</dd>
            </div>
          </dl>
          <a href="#history">My points history</a>
          <div className="status-progress">
            <h3>2027 Status Progress</h3>
            <p>Spend $75 by 12/31/26 to unlock Bookworm perks.</p>
            <div>
              <span />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function WishList({ onNavigate }: { onNavigate: (view: View) => void }) {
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

function OrderDetails({ onNavigate }: { onNavigate: (view: View) => void }) {
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState(false);
  const [reward, setReward] = useState(true);
  return (
    <>
      <Header onNavigate={onNavigate} showBack />
      <main className="order-page">
        <div className="page-heading order-heading">
          <div>
            <span className="eyebrow">Almost there</span>
            <h1>Order Details</h1>
            <p>2 items in your cart</p>
          </div>
        </div>
        <section className="cart-items">
          {books.slice(0, 2).map((book) => (
            <div key={book.title}>
              <BookCover book={book} />
              <p>
                <strong>{book.title}</strong>
                <span>
                  {book.condition} · {book.format}
                </span>
              </p>
              <b>{book.price}</b>
            </div>
          ))}
        </section>
        <section className="order-card promo-section">
          <h2>Promo code</h2>
          <div className="promo-form">
            <input
              aria-label="Promo code"
              value={promo}
              onChange={(event) => setPromo(event.target.value)}
              placeholder="Enter code"
            />
            <button onClick={() => setApplied(Boolean(promo))}>Apply</button>
          </div>
          {applied && (
            <p className="applied">
              <Icon name="check" size={16} /> Promo code applied
            </p>
          )}
        </section>
        <section className="order-card reward-redemption">
          <div>
            <span className="reward-icon">
              <Icon name="star" />
            </span>
            <p>
              <strong>Current Rewards</strong>
              <span>600 points available</span>
            </p>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={reward}
              onChange={(event) => setReward(event.target.checked)}
            />
            <span />
            <i>Redeem reward</i>
          </label>
        </section>
        <section className="order-card shipping">
          <div>
            <p>
              <strong>Shipping method</strong>
              <span>4–10 business days</span>
            </p>
            <b>$1.99</b>
          </div>
          <label>
            <select aria-label="Shipping method">
              <option>U.S. Standard</option>
            </select>
            <Icon name="chevron" />
          </label>
          <p>Allow up to 48 hours for processing. AK, HI, PR, and GU may take longer.</p>
        </section>
        <section className="summary">
          <h2>Order Summary</h2>
          <dl>
            <div>
              <dt>Items (2)</dt>
              <dd>$12.18</dd>
            </div>
            <div>
              <dt>Shipping · U.S. Standard</dt>
              <dd>$1.99</dd>
            </div>
            <div>
              <dt>Sales Tax</dt>
              <dd>Calculated at checkout</dd>
            </div>
            <div className="total">
              <dt>Estimated Total</dt>
              <dd>$14.17</dd>
            </div>
          </dl>
          <p>
            <Icon name="check" size={16} /> You’re saving $15.11 (68% off list price)
          </p>
        </section>
        <button className="checkout-button" onClick={() => onNavigate("success")}>
          Proceed to Checkout <span>→</span>
        </button>
        <p className="secure-note">Secure checkout · Satisfaction guaranteed</p>
      </main>
    </>
  );
}

function CheckoutSuccess({ onNavigate }: { onNavigate: (view: View) => void }) {
  return (
    <>
      <Header onNavigate={onNavigate} />
      <main className="success-page">
        <section className="success-hero">
          <span className="success-mark">
            <Icon name="check" size={42} />
          </span>
          <span className="eyebrow">Order confirmed</span>
          <h1>
            Your next great read
            <br />
            is on its way.
          </h1>
          <p>
            Thank you for your order. We’ll send shipping updates as soon as your books leave our
            shelves.
          </p>
        </section>
        <section className="confirmation-card">
          <div>
            <span>Confirmation number</span>
            <strong>TB-10482</strong>
          </div>
          <div>
            <span>Estimated delivery</span>
            <strong>May 18–22</strong>
          </div>
          <div>
            <span>Shipping method</span>
            <strong>U.S. Standard</strong>
          </div>
          <div className="confirmation-total">
            <span>Total paid</span>
            <strong>$14.17</strong>
          </div>
        </section>
        <section className="delivery-card">
          <span className="eyebrow">Shipping to</span>
          <h2>Delivery details</h2>
          <p>
            <strong>Reader Name</strong>
            <br />
            123 Book Street
            <br />
            Portland, OR 97205
          </p>
        </section>
        <div className="success-actions">
          <button className="checkout-button" onClick={() => onNavigate("home")}>
            Continue Shopping <span>→</span>
          </button>
          <button className="outline-button" onClick={() => onNavigate("home")}>
            Back to Home
          </button>
        </div>
      </main>
    </>
  );
}

export default function App() {
  const [view, setView] = useState<View>("home");
  return (
    <div className="app-shell">
      {
        {
          home: <Home onNavigate={setView} />,
          rewards: <Rewards onNavigate={setView} />,
          wishlist: <WishList onNavigate={setView} />,
          order: <OrderDetails onNavigate={setView} />,
          success: <CheckoutSuccess onNavigate={setView} />,
        }[view]
      }
    </div>
  );
}
